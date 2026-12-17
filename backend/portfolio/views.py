import logging

from django.conf import settings
from django.core.mail import EmailMessage
from django.db.models import F
from rest_framework import status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .models import Achievement, Message, Project, ResumeStat, SkillGroup
from .serializers import (AchievementSerializer, ContactSerializer,
                          ProjectSerializer, SkillGroupSerializer)

log = logging.getLogger(__name__)


class HealthView(APIView):
    def get(self, request):
        return Response({"status": "ok"})


class ContentView(APIView):
    """Everything the site needs in one request."""

    def get(self, request):
        resp = Response({
            "projects": ProjectSerializer(Project.objects.all(), many=True).data,
            "skills": SkillGroupSerializer(SkillGroup.objects.all(), many=True).data,
            "achievements": AchievementSerializer(Achievement.objects.all(), many=True).data,
        })
        resp["Cache-Control"] = "public, max-age=60"
        return resp


class ContactView(APIView):
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def post(self, request):
        s = ContactSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        d = s.validated_data
        if d.get("website"):  # bots fill the hidden field; pretend it worked
            return Response({"ok": True}, status=status.HTTP_201_CREATED)
        name = " ".join(d["name"].split())
        Message.objects.create(name=name, email=d["email"], message=d["message"])
        try:
            EmailMessage(
                subject=f"Portfolio message from {name}",
                body=f"From: {name} <{d['email']}>\n\n{d['message']}",
                from_email=settings.DEFAULT_FROM_EMAIL,
                to=[settings.CONTACT_TO_EMAIL],
                reply_to=[d["email"]],
            ).send(fail_silently=False)
        except Exception:
            log.exception("Contact email failed; message is saved in the database.")
        return Response({"ok": True}, status=status.HTTP_201_CREATED)


class ResumeDownloadView(APIView):
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "resume"

    def post(self, request):
        ResumeStat.objects.get_or_create(pk=1)
        ResumeStat.objects.filter(pk=1).update(downloads=F("downloads") + 1)
        return Response({"downloads": ResumeStat.objects.get(pk=1).downloads})

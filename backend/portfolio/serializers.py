from rest_framework import serializers

from .models import Achievement, Project, SkillGroup


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ["slug", "title", "tag", "summary", "bullets", "tech", "live_url",
                  "repo_url", "cover", "featured", "detail"]


class SkillGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = SkillGroup
        fields = ["name", "items"]


class AchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Achievement
        fields = ["value", "label"]


class ContactSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    email = serializers.EmailField()
    message = serializers.CharField(min_length=10, max_length=4000)
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)  # honeypot

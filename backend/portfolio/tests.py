from django.core import mail
from django.core.cache import cache
from django.core.management import call_command
from rest_framework.test import APITestCase

from .models import Message, Project, ResumeStat


class ApiTests(APITestCase):
    def setUp(self):
        cache.clear()
        call_command("seed_content", verbosity=0)

    def test_seed_is_idempotent(self):# same result every time.
        n = Project.objects.count()
        call_command("seed_content", verbosity=0)
        self.assertEqual(Project.objects.count(), n)

    def test_content_endpoint(self):
        r = self.client.get("/api/content/")
        self.assertEqual(r.status_code, 200)
        self.assertEqual([p["slug"] for p in r.json()["projects"]], ["nodeflow", "cobrakai", "mycart"])
        self.assertTrue(r.json()["skills"])
        self.assertEqual(len(r.json()["achievements"]), 3)

    def test_contact_saves_and_emails(self):
        r = self.client.post("/api/contact/", {"name": "Asha", "email": "asha@example.com",
                                               "message": "Hi Rohit, we have an internship."}, format="json")
        self.assertEqual(r.status_code, 201)
        self.assertEqual(Message.objects.count(), 1)
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].reply_to, ["asha@example.com"])

    def test_contact_validation(self):
        r = self.client.post("/api/contact/", {"name": "A", "email": "nope", "message": "short"}, format="json")
        self.assertEqual(r.status_code, 400)
        self.assertEqual(Message.objects.count(), 0)

    def test_contact_honeypot(self):
        r = self.client.post("/api/contact/", {"name": "Bot", "email": "b@example.com",
                                               "message": "Buy cheap stuff now please", "website": "spam.com"}, format="json")
        self.assertEqual(r.status_code, 201)
        self.assertEqual(Message.objects.count(), 0)
        self.assertEqual(len(mail.outbox), 0)

    def test_contact_is_rate_limited(self):
        body = {"name": "Asha", "email": "asha@example.com", "message": "Hello there, long enough."}
        codes = [self.client.post("/api/contact/", body, format="json").status_code for _ in range(7)]
        self.assertEqual(codes[:5], [201] * 5)
        self.assertEqual(codes[-1], 429)

    def test_resume_counter(self):
        self.client.post("/api/resume-download/")
        r = self.client.post("/api/resume-download/")
        self.assertEqual(r.json()["downloads"], 2)
        self.assertEqual(ResumeStat.objects.get(pk=1).downloads, 2)

    def test_health(self):
        self.assertEqual(self.client.get("/api/health/").json(), {"status": "ok"})

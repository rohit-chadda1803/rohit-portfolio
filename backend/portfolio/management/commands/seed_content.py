import json
from pathlib import Path

from django.core.management.base import BaseCommand

from portfolio.models import Achievement, Project, SkillGroup


class Command(BaseCommand):
    help = "Load starter content, only into tables that are empty (never overwrites admin edits)."

    def handle(self, *args, **opts):
        path = Path(__file__).resolve().parents[2] / "seed" / "content.json"
        data = json.loads(path.read_text(encoding="utf-8"))
        for model, key in ((Project, "projects"), (SkillGroup, "skills"), (Achievement, "achievements")):
            if model.objects.exists():
                self.stdout.write(f"{key}: already has data, skipped")
                continue
            for row in data[key]:
                model.objects.create(**row)
            self.stdout.write(self.style.SUCCESS(f"{key}: loaded {len(data[key])}"))

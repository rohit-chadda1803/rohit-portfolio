from django.db import models


class Project(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=120)
    tag = models.CharField(max_length=160, blank=True)
    summary = models.TextField()
    bullets = models.JSONField(default=list, blank=True, help_text="List of strings")
    tech = models.JSONField(default=list, blank=True, help_text="List of strings")
    live_url = models.URLField(blank=True)
    repo_url = models.URLField(blank=True)
    cover = models.CharField(max_length=300, blank=True,
                             help_text="Path such as /projects/nodeflow/cover.png (file lives in frontend/public)")
    featured = models.BooleanField(default=False, help_text="Featured projects get the large card")
    order = models.PositiveIntegerField(default=0)
    detail = models.JSONField(default=dict, blank=True,
                              help_text="Case study: overview, role, architecture, stack, gallery")

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class SkillGroup(models.Model):
    name = models.CharField(max_length=80)
    items = models.JSONField(default=list, help_text="List of strings")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Achievement(models.Model):
    value = models.CharField(max_length=40)
    label = models.CharField(max_length=80)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.value} {self.label}"


class Message(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    message = models.TextField()
    created = models.DateTimeField(auto_now_add=True)
    handled = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created"]

    def __str__(self):
        return f"{self.name} ({self.created:%Y-%m-%d})"


class ResumeStat(models.Model):
    """Single row that counts resume downloads."""
    downloads = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.downloads} resume downloads"

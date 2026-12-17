from django.contrib import admin

from .models import Achievement, Message, Project, ResumeStat, SkillGroup

admin.site.site_header = "Portfolio admin"


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "featured", "order")
    list_editable = ("featured", "order")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(SkillGroup)
class SkillGroupAdmin(admin.ModelAdmin):
    list_display = ("name", "order")
    list_editable = ("order",)


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ("value", "label", "order")
    list_editable = ("order",)


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created", "handled")
    list_filter = ("handled",)
    list_editable = ("handled",)
    readonly_fields = ("name", "email", "message", "created")


@admin.register(ResumeStat)
class ResumeStatAdmin(admin.ModelAdmin):
    list_display = ("__str__",)

    def has_add_permission(self, request):
        return not ResumeStat.objects.exists()

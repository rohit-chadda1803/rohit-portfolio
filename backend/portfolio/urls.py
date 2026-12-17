from django.urls import path

from . import views

urlpatterns = [
    path("health/", views.HealthView.as_view()),
    path("content/", views.ContentView.as_view()),
    path("contact/", views.ContactView.as_view()),
    path("resume-download/", views.ResumeDownloadView.as_view()),
]

from django.db import models
from django.utils import timezone


class Video(models.Model):
    STATUS_DRAFT = "Draft"
    STATUS_PUBLISHED = "Published"
    STATUS_ARCHIVED = "Archived"
    STATUS_CHOICES = [
        (STATUS_DRAFT, "Draft"),
        (STATUS_PUBLISHED, "Published"),
        (STATUS_ARCHIVED, "Archived"),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField()
    category = models.CharField(max_length=100)
    language = models.CharField(max_length=50)
    related_crop = models.CharField(max_length=100, blank=True)
    product = models.CharField(max_length=255, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_DRAFT)
    views = models.PositiveIntegerField(default=0)
    duration_seconds = models.PositiveIntegerField(default=0)
    video_public_id = models.CharField(max_length=255, unique=True)
    video_url = models.URLField(max_length=500)
    thumbnail_public_id = models.CharField(max_length=255, blank=True)
    thumbnail_url = models.URLField(max_length=500, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-uploaded_at"]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if self.status == self.STATUS_PUBLISHED and self.published_at is None:
            self.published_at = timezone.now()
        if self.status == self.STATUS_DRAFT:
            self.published_at = None
        super().save(*args, **kwargs)

from django.contrib import admin

from .models import Video


@admin.register(Video)
class VideoAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "category",
        "language",
        "status",
        "views",
        "uploaded_at",
        "published_at",
    )
    list_filter = ("status", "category", "language")
    search_fields = ("title", "description", "related_crop", "product")
    readonly_fields = ("views", "duration_seconds", "video_public_id", "video_url", "uploaded_at", "updated_at")

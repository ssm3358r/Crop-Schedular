from django.utils import timezone
from rest_framework import serializers

from .models import Video
from .services import destroy_cloudinary_asset, upload_thumbnail_file, upload_video_file


class VideoSerializer(serializers.ModelSerializer):
    video_file = serializers.FileField(write_only=True, required=False)
    thumbnail_file = serializers.ImageField(write_only=True, required=False, allow_null=True)
    duration = serializers.SerializerMethodField()

    class Meta:
        model = Video
        fields = [
            "id",
            "title",
            "description",
            "category",
            "language",
            "related_crop",
            "product",
            "status",
            "views",
            "duration_seconds",
            "duration",
            "video_public_id",
            "video_url",
            "thumbnail_public_id",
            "thumbnail_url",
            "uploaded_at",
            "updated_at",
            "published_at",
            "video_file",
            "thumbnail_file",
        ]
        read_only_fields = [
            "id",
            "views",
            "duration_seconds",
            "duration",
            "video_public_id",
            "video_url",
            "thumbnail_public_id",
            "thumbnail_url",
            "uploaded_at",
            "updated_at",
            "published_at",
        ]

    def get_duration(self, obj):
        total_seconds = int(obj.duration_seconds or 0)
        hours, remainder = divmod(total_seconds, 3600)
        minutes, seconds = divmod(remainder, 60)
        if hours:
            return f"{hours}:{minutes:02d}:{seconds:02d}"
        return f"{minutes}:{seconds:02d}"

    def validate(self, attrs):
        if self.instance is None and not attrs.get("video_file"):
            raise serializers.ValidationError({"video_file": "Video file is required."})
        return attrs

    def _apply_uploads(self, instance, video_file=None, thumbnail_file=None):
        if video_file:
            old_public_id = instance.video_public_id
            upload_result = upload_video_file(video_file)
            instance.video_public_id = upload_result["public_id"]
            instance.video_url = upload_result.get("secure_url") or upload_result.get("url")
            instance.duration_seconds = int(round(upload_result.get("duration") or 0))
            if old_public_id and old_public_id != instance.video_public_id:
                destroy_cloudinary_asset(old_public_id, resource_type="video")

        if thumbnail_file:
            old_thumbnail_id = instance.thumbnail_public_id
            thumbnail_result = upload_thumbnail_file(thumbnail_file)
            instance.thumbnail_public_id = thumbnail_result["public_id"]
            instance.thumbnail_url = thumbnail_result.get("secure_url") or thumbnail_result.get("url")
            if old_thumbnail_id and old_thumbnail_id != instance.thumbnail_public_id:
                destroy_cloudinary_asset(old_thumbnail_id, resource_type="image")

    def create(self, validated_data):
        video_file = validated_data.pop("video_file")
        thumbnail_file = validated_data.pop("thumbnail_file", None)

        upload_result = upload_video_file(video_file)
        validated_data["video_public_id"] = upload_result["public_id"]
        validated_data["video_url"] = upload_result.get("secure_url") or upload_result.get("url")
        validated_data["duration_seconds"] = int(round(upload_result.get("duration") or 0))

        if validated_data.get("status") == Video.STATUS_PUBLISHED and validated_data.get("published_at") is None:
            validated_data["published_at"] = timezone.now()

        instance = Video.objects.create(**validated_data)

        if thumbnail_file:
            thumbnail_result = upload_thumbnail_file(thumbnail_file)
            instance.thumbnail_public_id = thumbnail_result["public_id"]
            instance.thumbnail_url = thumbnail_result.get("secure_url") or thumbnail_result.get("url")
            instance.save(update_fields=["thumbnail_public_id", "thumbnail_url", "updated_at"])

        return instance

    def update(self, instance, validated_data):
        video_file = validated_data.pop("video_file", None)
        thumbnail_file = validated_data.pop("thumbnail_file", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        self._apply_uploads(instance, video_file=video_file, thumbnail_file=thumbnail_file)
        instance.save()
        return instance

from io import BytesIO
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase
from PIL import Image
from rest_framework.test import APIClient

from .models import Video

User = get_user_model()


def make_image_file(name="thumb.jpg"):
    file_obj = BytesIO()
    Image.new("RGB", (10, 10), color="green").save(file_obj, format="JPEG")
    file_obj.seek(0)
    return SimpleUploadedFile(name, file_obj.read(), content_type="image/jpeg")


class VideoApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser(username="videoadmin", password="admin12345", email="video@example.com")

    @patch("videos.serializers.upload_video_file")
    @patch("videos.serializers.upload_thumbnail_file")
    def test_admin_can_upload_video(self, mock_thumbnail_upload, mock_video_upload):
        mock_video_upload.return_value = {
            "public_id": "videos/sample-video",
            "secure_url": "https://res.cloudinary.com/demo/video/upload/sample-video.mp4",
            "duration": 95.2,
        }
        mock_thumbnail_upload.return_value = {
            "public_id": "videos/thumbnails/sample-thumb",
            "secure_url": "https://res.cloudinary.com/demo/image/upload/sample-thumb.jpg",
        }

        self.client.force_authenticate(user=self.admin)
        response = self.client.post(
            "/api/videos/",
            {
                "title": "Cotton Care",
                "description": "Tips for cotton crop care.",
                "category": "Crop Management",
                "language": "Hindi",
                "related_crop": "Cotton",
                "product": "FPS Cotton Booster",
                "status": "Published",
                "video_file": SimpleUploadedFile("sample.mp4", b"fake video bytes", content_type="video/mp4"),
                "thumbnail_file": make_image_file(),
            },
            format="multipart",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(Video.objects.count(), 1)
        self.assertEqual(response.data["video_public_id"], "videos/sample-video")
        self.assertEqual(response.data["duration"], "1:35")
        self.assertEqual(response.data["status"], "Published")

    @patch("videos.views.destroy_cloudinary_asset")
    def test_admin_can_delete_video_and_cloudinary_assets(self, mock_destroy_cloudinary_asset):
        video = Video.objects.create(
            title="Delete Me",
            description="Remove this video",
            category="Crop Management",
            language="English",
            status="Published",
            video_public_id="videos/delete-me",
            video_url="https://res.cloudinary.com/demo/video/upload/delete-me.mp4",
            thumbnail_public_id="videos/thumbnails/delete-me",
            thumbnail_url="https://res.cloudinary.com/demo/image/upload/delete-me.jpg",
            duration_seconds=75,
        )

        self.client.force_authenticate(user=self.admin)
        response = self.client.delete(f"/api/videos/{video.id}/")

        self.assertEqual(response.status_code, 204)
        self.assertFalse(Video.objects.filter(id=video.id).exists())
        self.assertEqual(mock_destroy_cloudinary_asset.call_count, 2)
        mock_destroy_cloudinary_asset.assert_any_call("videos/delete-me", resource_type="video")
        mock_destroy_cloudinary_asset.assert_any_call("videos/thumbnails/delete-me", resource_type="image")

    def test_public_can_list_videos(self):
        Video.objects.create(
            title="Drip Irrigation Guide",
            description="Water management video",
            category="Irrigation",
            language="English",
            status="Published",
            video_public_id="videos/drip-guide",
            video_url="https://res.cloudinary.com/demo/video/upload/drip-guide.mp4",
            duration_seconds=120,
        )

        response = self.client.get("/api/videos/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["title"], "Drip Irrigation Guide")

    def test_public_can_retrieve_video_even_with_invalid_bearer_token(self):
        video = Video.objects.create(
            title="Open Access Video",
            description="Should stay public",
            category="Irrigation",
            language="English",
            status="Published",
            video_public_id="videos/open-access",
            video_url="https://res.cloudinary.com/demo/video/upload/open-access.mp4",
            duration_seconds=120,
        )

        self.client.credentials(HTTP_AUTHORIZATION="Bearer invalid-token")
        response = self.client.get(f"/api/videos/{video.id}/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["title"], "Open Access Video")

    def test_non_admin_cannot_upload_video(self):
        user = User.objects.create_user(username="regular", password="secret123")
        self.client.force_authenticate(user=user)

        response = self.client.post(
            "/api/videos/",
            {
                "title": "Not allowed",
                "description": "No upload",
                "category": "Irrigation",
                "language": "English",
                "status": "Draft",
                "video_file": SimpleUploadedFile("sample.mp4", b"fake video bytes", content_type="video/mp4"),
            },
            format="multipart",
        )

        self.assertEqual(response.status_code, 403)

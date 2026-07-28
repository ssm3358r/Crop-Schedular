from rest_framework import parsers, viewsets
from rest_framework.permissions import SAFE_METHODS

from .models import Video
from .permissions import IsAdminWriteOrReadOnly
from .serializers import VideoSerializer
from .services import destroy_cloudinary_asset


class VideoViewSet(viewsets.ModelViewSet):
    queryset = Video.objects.all().order_by("-uploaded_at")
    serializer_class = VideoSerializer
    permission_classes = [IsAdminWriteOrReadOnly]
    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]

    def get_authenticators(self):
        # Public read endpoints should not fail just because a stale token is present.
        if getattr(self.request, "method", None) in SAFE_METHODS:
            return []
        return super().get_authenticators()

    def perform_destroy(self, instance):
        destroy_cloudinary_asset(instance.video_public_id, resource_type="video")
        destroy_cloudinary_asset(instance.thumbnail_public_id, resource_type="image")
        instance.delete()

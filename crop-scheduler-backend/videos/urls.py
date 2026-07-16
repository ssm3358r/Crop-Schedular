from django.urls import path

from .views import VideoViewSet


video_list = VideoViewSet.as_view({"get": "list", "post": "create"})
video_detail = VideoViewSet.as_view({
    "get": "retrieve",
    "put": "update",
    "patch": "partial_update",
    "delete": "destroy",
})

urlpatterns = [
    path("videos/", video_list, name="video-list"),
    path("videos/<int:pk>/", video_detail, name="video-detail"),
]

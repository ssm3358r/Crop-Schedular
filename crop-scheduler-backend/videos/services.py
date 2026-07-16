import os

import cloudinary.uploader


VIDEO_FOLDER = os.getenv("CLOUDINARY_VIDEO_FOLDER", "crop-scheduler/videos")
THUMBNAIL_FOLDER = os.getenv("CLOUDINARY_VIDEO_THUMBNAIL_FOLDER", f"{VIDEO_FOLDER}/thumbnails")


def upload_video_file(file_obj):
    return cloudinary.uploader.upload_large(
        file_obj,
        resource_type="video",
        folder=VIDEO_FOLDER,
        overwrite=False,
    )


def upload_thumbnail_file(file_obj):
    return cloudinary.uploader.upload(
        file_obj,
        resource_type="image",
        folder=THUMBNAIL_FOLDER,
        overwrite=False,
    )


def destroy_cloudinary_asset(public_id, resource_type):
    if not public_id:
        return None
    return cloudinary.uploader.destroy(public_id, resource_type=resource_type, invalidate=True)

from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Video",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=255)),
                ("description", models.TextField()),
                ("category", models.CharField(max_length=100)),
                ("language", models.CharField(max_length=50)),
                ("related_crop", models.CharField(blank=True, max_length=100)),
                ("product", models.CharField(blank=True, max_length=255)),
                ("status", models.CharField(choices=[("Draft", "Draft"), ("Published", "Published"), ("Archived", "Archived")], default="Draft", max_length=20)),
                ("views", models.PositiveIntegerField(default=0)),
                ("duration_seconds", models.PositiveIntegerField(default=0)),
                ("video_public_id", models.CharField(max_length=255, unique=True)),
                ("video_url", models.URLField(max_length=500)),
                ("thumbnail_public_id", models.CharField(blank=True, max_length=255)),
                ("thumbnail_url", models.URLField(blank=True, max_length=500)),
                ("uploaded_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("published_at", models.DateTimeField(blank=True, null=True)),
            ],
            options={"ordering": ["-uploaded_at"]},
        ),
    ]

from rest_framework import serializers

from .models import Project

LIST_FIELDS = [
    "title", "slug", "short_description", "category", "technologies", "status",
    "thumbnail", "repository_url", "demo_url", "featured", "display_order",
]

DETAIL_FIELDS = LIST_FIELDS + [
    "description", "problem_statement", "objectives", "contribution",
    "dataset_preprocessing", "architecture", "workflow", "implementation_status",
    "evaluation_results", "challenges", "screenshots", "created_at", "updated_at",
]


class ProjectListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = LIST_FIELDS
        read_only_fields = fields


class ProjectDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = DETAIL_FIELDS
        read_only_fields = fields

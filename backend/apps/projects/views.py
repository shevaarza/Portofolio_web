from rest_framework import filters, generics

from .models import Project
from .serializers import ProjectDetailSerializer, ProjectListSerializer


class PublishedProjectMixin:
    def get_queryset(self):
        return Project.objects.filter(published=True)


class ProjectListView(PublishedProjectMixin, generics.ListAPIView):
    """GET /api/v1/projects/?category=ai_ml&search=term"""

    serializer_class = ProjectListSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "short_description", "description"]

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get("category")
        if category in Project.Category.values:
            qs = qs.filter(category=category)
        return qs


class ProjectDetailView(PublishedProjectMixin, generics.RetrieveAPIView):
    serializer_class = ProjectDetailSerializer
    lookup_field = "slug"

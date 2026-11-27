from django.contrib import admin

from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "status", "published", "featured", "display_order", "updated_at")
    list_filter = ("published", "category", "status", "featured")
    list_editable = ("published", "featured", "display_order")
    search_fields = ("title", "short_description", "description")
    prepopulated_fields = {"slug": ("title",)}
    fieldsets = (
        ("Listing", {"fields": ("title", "slug", "short_description", "category", "technologies", "status", "thumbnail", "published", "featured", "display_order")}),
        ("Links", {"fields": ("repository_url", "demo_url")}),
        ("Detail page (blank sections are hidden)", {"fields": ("description", "problem_statement", "objectives", "contribution", "dataset_preprocessing", "architecture", "workflow", "implementation_status", "evaluation_results", "challenges", "screenshots")}),
    )

from django.db import models

from .validators import (
    validate_evaluation_results,
    validate_implementation_status,
    validate_screenshots,
    validate_string_list,
)


class Project(models.Model):
    class Category(models.TextChoices):
        AI_ML = "ai_ml", "AI / Machine Learning"
        COMPUTER_VISION = "computer_vision", "Computer Vision"
        WEB = "web", "Web Development"

    class Status(models.TextChoices):
        PLANNED = "planned", "Planned"
        IN_PROGRESS = "in_progress", "In progress"
        PROTOTYPE = "prototype", "Prototype"
        EXPERIMENTAL = "experimental", "Experimental"
        COMPLETED = "completed", "Completed"
        ARCHIVED = "archived", "Archived"

    # Card / listing fields
    title = models.CharField(max_length=140)
    slug = models.SlugField(max_length=160, unique=True)
    short_description = models.CharField(max_length=300)
    category = models.CharField(max_length=30, choices=Category.choices)
    technologies = models.JSONField(default=list, blank=True, validators=[validate_string_list])
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.IN_PROGRESS)
    thumbnail = models.CharField(
        max_length=500, blank=True, help_text="Path under the frontend's /public (e.g. /images/x.png) or an https URL."
    )
    repository_url = models.URLField(blank=True)
    demo_url = models.URLField(blank=True)
    featured = models.BooleanField(default=False)
    display_order = models.PositiveIntegerField(default=100, help_text="Lower numbers appear first.")
    published = models.BooleanField(default=False)

    # Detail page sections. Leave blank to hide a section on the site.
    description = models.TextField(blank=True, help_text="Project overview. Blank line = new paragraph.")
    problem_statement = models.TextField(blank=True)
    objectives = models.JSONField(default=list, blank=True, validators=[validate_string_list])
    contribution = models.TextField(blank=True)
    dataset_preprocessing = models.TextField(blank=True)
    architecture = models.TextField(blank=True)
    workflow = models.TextField(blank=True)
    implementation_status = models.JSONField(
        default=list,
        blank=True,
        validators=[validate_implementation_status],
        help_text='List of {"label": "...", "state": "implemented|in_progress|planned|simulated|not_implemented|unverified", "note": "..."}',
    )
    evaluation_results = models.JSONField(
        default=list,
        blank=True,
        validators=[validate_evaluation_results],
        help_text='Verified results only: [{"label": "Test accuracy", "value": "0.00", "note": "Where it came from"}]',
    )
    challenges = models.TextField(blank=True)
    screenshots = models.JSONField(
        default=list, blank=True, validators=[validate_screenshots], help_text='[{"url": "/images/a.png", "alt": "..."}]'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "-created_at"]

    def __str__(self):
        return self.title

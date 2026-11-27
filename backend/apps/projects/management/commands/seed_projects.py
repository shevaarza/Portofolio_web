from django.core.management.base import BaseCommand

from apps.projects.models import Project
from apps.projects.seed_data import PROJECTS


class Command(BaseCommand):
    help = "Create the initial portfolio projects. Existing projects are left untouched unless --update is given."

    def add_arguments(self, parser):
        parser.add_argument("--update", action="store_true", help="Overwrite existing projects with seed values.")

    def handle(self, *args, **options):
        for data in PROJECTS:
            data = dict(data)
            slug = data["slug"]
            if options["update"]:
                _, created = Project.objects.update_or_create(slug=slug, defaults=data)
            else:
                _, created = Project.objects.get_or_create(slug=slug, defaults=data)
            self.stdout.write(f"{'Created' if created else 'Skipped/updated'}: {slug}")

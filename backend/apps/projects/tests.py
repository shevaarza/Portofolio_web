from django.test import TestCase
from django.urls import reverse

from .models import Project


def make(slug, **kw):
    defaults = dict(title=slug.title(), slug=slug, short_description="Short", category="ai_ml", published=True)
    defaults.update(kw)
    return Project.objects.create(**defaults)


class ProjectApiTests(TestCase):
    def test_list_only_returns_published(self):
        make("public")
        make("private", published=False)
        res = self.client.get(reverse("project-list"))
        self.assertEqual(res.status_code, 200)
        self.assertEqual([p["slug"] for p in res.json()["results"]], ["public"])

    def test_list_excludes_detail_only_fields(self):
        make("public", problem_statement="secret-ish detail")
        item = self.client.get(reverse("project-list")).json()["results"][0]
        self.assertNotIn("problem_statement", item)
        self.assertNotIn("published", item)

    def test_category_filter_and_ordering(self):
        make("b", category="web", display_order=2)
        make("a", category="ai_ml", display_order=1)
        res = self.client.get(reverse("project-list"), {"category": "web"}).json()["results"]
        self.assertEqual([p["slug"] for p in res], ["b"])
        res = self.client.get(reverse("project-list")).json()["results"]
        self.assertEqual([p["slug"] for p in res], ["a", "b"])

    def test_search(self):
        make("alpha", short_description="fire detection")
        make("beta", short_description="lost items")
        res = self.client.get(reverse("project-list"), {"search": "fire"}).json()["results"]
        self.assertEqual([p["slug"] for p in res], ["alpha"])

    def test_detail_and_unpublished_404(self):
        make("public", problem_statement="Why it matters")
        make("private", published=False)
        ok = self.client.get(reverse("project-detail", args=["public"]))
        self.assertEqual(ok.status_code, 200)
        self.assertEqual(ok.json()["problem_statement"], "Why it matters")
        missing = self.client.get(reverse("project-detail", args=["private"]))
        self.assertEqual(missing.status_code, 404)
        self.assertEqual(missing.json()["error"]["code"], "not_found")

    def test_json_field_validation(self):
        from django.core.exceptions import ValidationError

        p = make("bad", implementation_status=[{"label": "x", "state": "nonsense"}])
        with self.assertRaises(ValidationError):
            p.full_clean()


class HealthTests(TestCase):
    def test_health(self):
        res = self.client.get(reverse("health"))
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "ok")

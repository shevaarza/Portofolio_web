from django.test import TestCase, override_settings
from django.urls import reverse

from .models import ContactMessage

VALID = {
    "name": "Ada",
    "email": "ada@example.com",
    "subject": "Hello",
    "message": "I would like to talk about a project.",
}


class ContactApiTests(TestCase):
    def post(self, payload, **extra):
        return self.client.post(reverse("contact"), payload, content_type="application/json", **extra)

    def test_valid_submission_is_saved(self):
        res = self.post(VALID)
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.json()["status"], "received")
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertNotIn("127.0.0.1", ContactMessage.objects.first().ip_hash)

    def test_validation_errors_use_consistent_shape(self):
        res = self.post({"name": "", "email": "not-an-email", "subject": "", "message": "short"})
        self.assertEqual(res.status_code, 400)
        err = res.json()["error"]
        self.assertEqual(err["code"], "validation_error")
        self.assertEqual(set(err["details"]), {"name", "email", "subject", "message"})
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_malformed_json_is_rejected(self):
        res = self.client.post(reverse("contact"), "{bad", content_type="application/json")
        self.assertEqual(res.status_code, 400)
        self.assertIn("error", res.json())

    def test_honeypot_is_not_stored(self):
        res = self.post({**VALID, "website": "http://spam.example"})
        self.assertEqual(res.status_code, 202)
        self.assertEqual(ContactMessage.objects.count(), 0)

    @override_settings(CONTACT_MAX_PER_HOUR=2)
    def test_rate_limit(self):
        self.assertEqual(self.post(VALID).status_code, 201)
        self.assertEqual(self.post(VALID).status_code, 201)
        res = self.post(VALID)
        self.assertEqual(res.status_code, 429)
        self.assertEqual(res.json()["error"]["code"], "rate_limited")

    @override_settings(CONTACT_MAX_BODY_BYTES=50)
    def test_oversized_body(self):
        self.assertEqual(self.post(VALID).status_code, 413)

    def test_get_not_allowed(self):
        self.assertEqual(self.client.get(reverse("contact")).status_code, 405)

from django.core.exceptions import ValidationError
from django.utils.deconstruct import deconstructible


def validate_string_list(value):
    if not isinstance(value, list) or not all(isinstance(v, str) and v.strip() for v in value):
        raise ValidationError('Must be a JSON list of non-empty strings, e.g. ["Python", "TensorFlow"].')


@deconstructible
class DictListValidator:
    """Validate a JSON list of flat string-valued objects with fixed keys."""

    def __init__(self, required_keys, optional_keys=(), choices=None):
        self.required_keys = tuple(required_keys)
        self.optional_keys = tuple(optional_keys)
        self.choices = dict(choices or {})

    def __eq__(self, other):
        return isinstance(other, DictListValidator) and self.__dict__ == other.__dict__

    def __call__(self, value):
        allowed = set(self.required_keys) | set(self.optional_keys)
        if not isinstance(value, list):
            raise ValidationError("Must be a JSON list of objects.")
        for item in value:
            if not isinstance(item, dict) or not set(self.required_keys) <= set(item) or not set(item) <= allowed:
                raise ValidationError(
                    f"Each item needs keys {sorted(self.required_keys)} (optional: {sorted(self.optional_keys)})."
                )
            if not all(isinstance(v, str) for v in item.values()):
                raise ValidationError("All values must be strings.")
            for key, valid in self.choices.items():
                if key in item and item[key] not in valid:
                    raise ValidationError(f"'{key}' must be one of: {', '.join(valid)}.")


IMPLEMENTATION_STATES = ("implemented", "in_progress", "planned", "simulated", "not_implemented", "unverified")

validate_implementation_status = DictListValidator(["label", "state"], ["note"], {"state": IMPLEMENTATION_STATES})
validate_evaluation_results = DictListValidator(["label", "value"], ["note"])
validate_screenshots = DictListValidator(["url", "alt"])

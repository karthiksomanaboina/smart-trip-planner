from django.db import models


class Destination(models.Model):
    name = models.CharField(max_length=150)

    country = models.CharField(max_length=100)

    state = models.CharField(
        max_length=100,
        blank=True,
    )

    description = models.TextField()

    image = models.URLField(
        blank=True,
        null=True,
    )

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
    )

    best_time_to_visit = models.CharField(
        max_length=150,
        blank=True,
    )

    average_budget = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    is_featured = models.BooleanField(
        default=False,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["-is_featured", "name"]
        indexes = [
            models.Index(fields=["name"]),
            models.Index(fields=["country"]),
            models.Index(fields=["state"]),
        ]

    def __str__(self):
        if self.state:
            return f"{self.name}, {self.state}, {self.country}"

        return f"{self.name}, {self.country}"
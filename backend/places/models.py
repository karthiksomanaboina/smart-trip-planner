from django.db import models
from destinations.models import Destination
class Place(models.Model):
    CATEGORY_CHOICES = [
        ("attraction", "Attraction"),
        ("hotel", "Hotel"),
        ("restaurant", "Restaurant"),
        ("cafe", "Cafe"),
        ("shopping", "Shopping"),
        ("activity", "Activity"),
        ("other", "Other"),
    ]
    destination = models.ForeignKey(
        Destination,
        on_delete=models.CASCADE,
        related_name="places",
    )

    name = models.CharField(max_length=200)

    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES,
    )

    description = models.TextField(blank=True)

    address = models.TextField(blank=True)

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
    )

    image = models.URLField(
        blank=True,
        null=True,
    )

    rating = models.DecimalField(
        max_digits=3,
        decimal_places=2,
        default=0,
    )
    price_level = models.PositiveSmallIntegerField(
        default=1,
        help_text="1 = Budget, 2 = Moderate, 3 = Expensive, 4 = Premium",
    )

    opening_time = models.TimeField(
        null=True,
        blank=True,
    )

    closing_time = models.TimeField(
        null=True,
        blank=True,
    )

    phone = models.CharField(
        max_length=20,
        blank=True,
    )

    website = models.URLField(
        blank=True,
        null=True,
    )

    # NEW FIELDS
    best_time_to_visit = models.CharField(
        max_length=200,
        blank=True,
    )

    estimated_duration_minutes = models.PositiveIntegerField(
        null=True,
        blank=True,
        help_text="Recommended visit duration in minutes.",
    )

    entry_fee = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
    )

    activities = models.JSONField(
        default=list,
        blank=True,
    )

    tags = models.JSONField(
        default=list,
        blank=True,
    )

    facilities = models.JSONField(
        default=list,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["-rating", "name"]

        indexes = [
            models.Index(
                fields=["destination", "category"]
            ),
            models.Index(fields=["name"]),
        ]

    def __str__(self):
        return f"{self.name} - {self.destination.name}"
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator
from django.db import models

from destinations.models import Destination
from places.models import Place


class Trip(models.Model):
    STATUS_CHOICES = [
        ("draft", "Draft"),
        ("planned", "Planned"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    ]

    TRAVEL_STYLE_CHOICES = [
        ("budget", "Budget"),
        ("adventure", "Adventure"),
        ("relaxation", "Relaxation"),
        ("luxury", "Luxury"),
        ("family", "Family"),
        ("solo", "Solo"),
        ("backpacking", "Backpacking"),
    ]

    TRANSPORT_CHOICES = [
        ("flight", "Flight"),
        ("train", "Train"),
        ("bus", "Bus"),
        ("car", "Car"),
        ("bike", "Bike"),
        ("other", "Other"),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="trips",
    )

    destination = models.ForeignKey(
        Destination,
        on_delete=models.PROTECT,
        related_name="trips",
    )
    selected_places = models.ManyToManyField(
        Place,
        blank=True,
        related_name="selected_in_trips",
    )

    starting_location_name = models.CharField(
    max_length=200,
    blank=True,
    )

    starting_latitude = models.DecimalField(
    max_digits=12,
    decimal_places=6,
    null=True,
    blank=True,
    )

    starting_longitude = models.DecimalField(
        max_digits=12,
        decimal_places=6,
        null=True,
        blank=True,
    )

    title = models.CharField(
        max_length=200,
    )

    start_date = models.DateField()

    end_date = models.DateField()

    travelers = models.PositiveIntegerField(
        default=1,
        validators=[
            MinValueValidator(1)
        ],
    )

    budget = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        validators=[
            MinValueValidator(0)
        ],
    )

    travel_style = models.CharField(
        max_length=30,
        choices=TRAVEL_STYLE_CHOICES,
        default="budget",
    )

    transportation = models.CharField(
        max_length=30,
        choices=TRANSPORT_CHOICES,
        default="other",
    )

    interests = models.JSONField(
    blank=True,
    default=list,
    null=True,
)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="draft",
    )


    selected_places = models.ManyToManyField(
    Place,
    blank=True,
    related_name="selected_in_trips",
)


    ai_generated = models.BooleanField(
        default=False,
    )

    notes = models.TextField(
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["-created_at"]

        indexes = [
            models.Index(
                fields=["user", "-created_at"]
            ),
            models.Index(
                fields=["destination"]
            ),
            models.Index(
                fields=["status"]
            ),
        ]

    def __str__(self):
        return f"{self.title} - {self.user.username}"

    @property
    def duration_days(self):
        return (
            self.end_date - self.start_date
        ).days + 1


class TripDay(models.Model):
    trip = models.ForeignKey(
        Trip,
        on_delete=models.CASCADE,
        related_name="days",
    )

    day_number = models.PositiveIntegerField(
        validators=[
            MinValueValidator(1)
        ],
    )

    date = models.DateField()

    title = models.CharField(
        max_length=200,
        blank=True,
    )

    description = models.TextField(
        blank=True,
    )

    class Meta:
        ordering = ["day_number"]

        constraints = [
            models.UniqueConstraint(
                fields=[
                    "trip",
                    "day_number",
                ],
                name="unique_trip_day_number",
            ),
            models.UniqueConstraint(
                fields=[
                    "trip",
                    "date",
                ],
                name="unique_trip_day_date",
            ),
        ]

    def __str__(self):
        return (
            f"{self.trip.title} - "
            f"Day {self.day_number}"
        )


class Activity(models.Model):
    trip_day = models.ForeignKey(
        TripDay,
        on_delete=models.CASCADE,
        related_name="activities",
    )

    place = models.ForeignKey(
        Place,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="trip_activities",
    )

    title = models.CharField(
        max_length=200,
    )

    description = models.TextField(
        blank=True,
    )

    start_time = models.TimeField(
        null=True,
        blank=True,
    )

    end_time = models.TimeField(
        null=True,
        blank=True,
    )

    estimated_cost = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
        validators=[
            MinValueValidator(0)
        ],
    )

    order = models.PositiveIntegerField(
        default=1,
    )

    notes = models.TextField(
        blank=True,
    )

    class Meta:
        ordering = [
            "order",
            "start_time",
        ]

    def __str__(self):
        return (
            f"{self.trip_day} - "
            f"{self.title}"
        )


class BudgetItem(models.Model):
    CATEGORY_CHOICES = [
        ("transport", "Transport"),
        ("accommodation", "Accommodation"),
        ("food", "Food"),
        ("activity", "Activity"),
        ("shopping", "Shopping"),
        ("other", "Other"),
    ]

    trip = models.ForeignKey(
        Trip,
        on_delete=models.CASCADE,
        related_name="budget_items",
    )

    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES,
    )

    description = models.CharField(
        max_length=255,
    )

    estimated_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
        validators=[
            MinValueValidator(0)
        ],
    )

    actual_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
        validators=[
            MinValueValidator(0)
        ],
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = [
            "category",
            "description",
        ]

    def __str__(self):
        return (
            f"{self.trip.title} - "
            f"{self.description}"
        )
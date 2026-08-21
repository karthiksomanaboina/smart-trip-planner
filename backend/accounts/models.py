from django.contrib.auth.models import User
from django.db import models


class Profile(models.Model):
    TRAVEL_STYLE_CHOICES = [
        ("adventure", "Adventure"),
        ("relaxation", "Relaxation"),
        ("luxury", "Luxury"),
        ("budget", "Budget"),
        ("family", "Family"),
        ("solo", "Solo"),
        ("backpacking", "Backpacking"),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile",
    )

    profile_image = models.URLField(
        blank=True,
        null=True,
    )

    phone = models.CharField(
        max_length=20,
        blank=True,
    )

    bio = models.TextField(
        blank=True,
    )

    preferred_budget = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    preferred_travel_style = models.CharField(
        max_length=30,
        choices=TRAVEL_STYLE_CHOICES,
        default="budget",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Profile"
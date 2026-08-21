from django.contrib import admin

from .models import Destination


@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "country",
        "state",
        "is_featured",
        "average_budget",
        "created_at",
    )

    search_fields = (
        "name",
        "country",
        "state",
    )

    list_filter = (
        "country",
        "is_featured",
    )

    ordering = (
        "-is_featured",
        "name",
    )
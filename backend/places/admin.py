from django.contrib import admin

from .models import Place


@admin.register(Place)
class PlaceAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "destination",
        "category",
        "rating",
        "price_level",
        "created_at",
    )

    search_fields = (
        "name",
        "destination__name",
    )

    list_filter = (
        "category",
        "price_level",
        "destination",
    )

    ordering = (
        "-rating",
        "name",
    )
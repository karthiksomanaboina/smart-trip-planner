from rest_framework import serializers

from .models import Place


class PlaceSerializer(serializers.ModelSerializer):
    destination_name = serializers.CharField(
        source="destination.name",
        read_only=True,
    )

    category_display = serializers.CharField(
        source="get_category_display",
        read_only=True,
    )

    class Meta:
        model = Place

        fields = [
            "id",
            "destination",
            "destination_name",
            "name",
            "category",
            "category_display",
            "description",
            "address",
            "latitude",
            "longitude",
            "image",
            "rating",
            "price_level",
            "opening_time",
            "closing_time",
            "phone",
            "website",

            # NEW
            "best_time_to_visit",
            "estimated_duration_minutes",
            "entry_fee",
            "activities",
            "tags",
            "facilities",

            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
            "destination_name",
            "category_display",
        ]
from rest_framework import serializers

from .models import Destination


class DestinationListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = [
            "id",
            "name",
            "country",
            "state",
            "image",
            "latitude",
            "longitude",
            "best_time_to_visit",
            "average_budget",
            "is_featured",
        ]


class DestinationDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = [
            "id",
            "name",
            "country",
            "state",
            "description",
            "image",
            "latitude",
            "longitude",
            "best_time_to_visit",
            "average_budget",
            "is_featured",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "created_at",
            "updated_at",
        ]
from rest_framework import serializers

from places.models import Place

from .models import (
    Activity,
    BudgetItem,
    Trip,
    TripDay,
)


class ActivitySerializer(serializers.ModelSerializer):
    place_name = serializers.CharField(
        source="place.name",
        read_only=True,
    )

    class Meta:
        model = Activity

        fields = [
            "id",
            "trip_day",
            "place",
            "place_name",
            "title",
            "description",
            "start_time",
            "end_time",
            "estimated_cost",
            "order",
            "notes",
        ]

        read_only_fields = [
            "id",
            "place_name",
        ]


class TripDaySerializer(serializers.ModelSerializer):
    activities = ActivitySerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = TripDay

        fields = [
            "id",
            "trip",
            "day_number",
            "date",
            "title",
            "description",
            "activities",
        ]

        read_only_fields = [
            "id",
            "activities",
        ]


class BudgetItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = BudgetItem

        fields = [
            "id",
            "trip",
            "category",
            "description",
            "estimated_amount",
            "actual_amount",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
        ]


class TripSerializer(serializers.ModelSerializer):
    destination_name = serializers.CharField(
        source="destination.name",
        read_only=True,
    )

    duration_days = serializers.IntegerField(
        read_only=True,
    )

    days = TripDaySerializer(
        many=True,
        read_only=True,
    )

    budget_items = BudgetItemSerializer(
        many=True,
        read_only=True,
    )

    # User-selected tourist places
    selected_places = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Place.objects.all(),
        required=False,
    )

    

    class Meta:
        model = Trip

        fields = [
            "id",
            "user",

            # Destination
            "destination",
            "destination_name",

            # Selected tourist places
            "selected_places",

            # Starting location
            "starting_location_name",
            "starting_latitude",
            "starting_longitude",

            # Trip details
            "title",
            "start_date",
            "end_date",
            "duration_days",
            "travelers",
            "budget",
            "travel_style",
            "transportation",
            "interests",
            "status",
            "ai_generated",
            "notes",

            # Nested data
            "days",
            "budget_items",

            # Metadata
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "user",
            "destination_name",
            "duration_days",
            "days",
            "budget_items",
            "ai_generated",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):
        # ---------------------------------------------
        # Validate dates
        # ---------------------------------------------

        start_date = attrs.get(
            "start_date",
            getattr(
                self.instance,
                "start_date",
                None,
            ),
        )

        end_date = attrs.get(
            "end_date",
            getattr(
                self.instance,
                "end_date",
                None,
            ),
        )

        if start_date and end_date:
            if end_date < start_date:
                raise serializers.ValidationError(
                    {
                        "end_date": (
                            "End date must be on or after "
                            "the start date."
                        )
                    }
                )

        # ---------------------------------------------
        # Validate travelers
        # ---------------------------------------------

        travelers = attrs.get("travelers")

        if travelers is not None and travelers < 1:
            raise serializers.ValidationError(
                {
                    "travelers": (
                        "There must be at least one "
                        "traveler."
                    )
                }
            )

        # ---------------------------------------------
        # Validate selected places
        # ---------------------------------------------

        destination = attrs.get(
            "destination",
            getattr(
                self.instance,
                "destination",
                None,
            ),
        )

        selected_places = attrs.get(
            "selected_places"
        )

        if (
            destination
            and selected_places is not None
        ):
            invalid_places = [
                place.name
                for place in selected_places
                if place.destination_id
                != destination.id
            ]

            if invalid_places:
                raise serializers.ValidationError(
                    {
                        "selected_places": (
                            "All selected places must "
                            "belong to the chosen destination."
                        )
                    }
                )

        return attrs

    def create(self, validated_data):
        request = self.context["request"]

        selected_places = validated_data.pop(
            "selected_places",
            [],
        )

        trip = Trip.objects.create(
            user=request.user,
            **validated_data,
        )

        trip.selected_places.set(
            selected_places
        )

        return trip

    def update(self, instance, validated_data):
        selected_places = validated_data.pop(
            "selected_places",
            None,
        )

        instance = super().update(
            instance,
            validated_data,
        )

        if selected_places is not None:
            instance.selected_places.set(
                selected_places
            )

        return instance
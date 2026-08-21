from datetime import timedelta

from django.db import transaction
from rest_framework import generics, permissions, status
from rest_framework.response import Response

from .models import (
    Activity,
    BudgetItem,
    Trip,
    TripDay,
)
from .serializers import (
    ActivitySerializer,
    BudgetItemSerializer,
    TripDaySerializer,
    TripSerializer,
)


# =================================================
# TRIPS
# =================================================


class MyTripListCreateView(
    generics.ListCreateAPIView
):
    serializer_class = TripSerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            Trip.objects.filter(
                user=self.request.user
            )
            .select_related("destination")
            .prefetch_related(
                "selected_places",
                "days__activities__place",
                "budget_items",
            )
        )


class MyTripDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    serializer_class = TripSerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            Trip.objects.filter(
                user=self.request.user
            )
            .select_related("destination")
            .prefetch_related(
                "selected_places",
                "days__activities__place",
                "budget_items",
            )
        )


# =================================================
# ITINERARY GENERATOR
# =================================================


class GenerateTripItineraryView(
    generics.GenericAPIView
):
    serializer_class = TripSerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            Trip.objects.filter(
                user=self.request.user
            )
            .select_related("destination")
            .prefetch_related(
                "selected_places",
                "days__activities__place",
                "budget_items",
            )
        )

    @transaction.atomic
    def post(self, request, pk):
        # Find user's trip
        try:
            trip = self.get_queryset().get(
                pk=pk
            )
        except Trip.DoesNotExist:
            return Response(
                {
                    "detail": "Trip not found."
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        # Get selected places
        selected_places = list(
            trip.selected_places.all()
        )

        if not selected_places:
            return Response(
                {
                    "detail": (
                        "Please select at least one "
                        "place before generating "
                        "the itinerary."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Validate dates
        if (
            not trip.start_date
            or not trip.end_date
        ):
            return Response(
                {
                    "detail": (
                        "Trip start and end dates "
                        "are required."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        duration = trip.duration_days

        if duration <= 0:
            return Response(
                {
                    "detail": (
                        "Trip dates are invalid."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Delete existing itinerary
        trip.days.all().delete()

        total_places = len(
            selected_places
        )

        places_per_day = max(
            1,
            (
                total_places
                + duration
                - 1
            )
            // duration,
        )

        place_index = 0

        # Create trip days
        for day_number in range(
            1,
            duration + 1,
        ):
            current_date = (
                trip.start_date
                + timedelta(
                    days=day_number - 1
                )
            )

            if day_number == 1:
                day_title = (
                    "Arrival & Exploration"
                )

                starting_point = (
                    trip.starting_location_name
                    or "your starting location"
                )

                day_description = (
                    f"Start from "
                    f"{starting_point} "
                    f"and begin exploring "
                    f"{trip.destination.name}."
                )

            elif day_number == duration:
                day_title = (
                    "Final Day & Departure"
                )

                day_description = (
                    "Enjoy the remaining "
                    "selected places and "
                    "prepare for departure."
                )

            else:
                day_title = (
                    f"Explore "
                    f"{trip.destination.name}"
                )

                day_description = (
                    "Explore your selected "
                    "places according to "
                    "your trip preferences."
                )

            trip_day = TripDay.objects.create(
                trip=trip,
                day_number=day_number,
                date=current_date,
                title=day_title,
                description=day_description,
            )

            if place_index >= total_places:
                continue

            day_places = selected_places[
                place_index:
                place_index + places_per_day
            ]

            for order, place in enumerate(
                day_places,
                start=1,
            ):
                Activity.objects.create(
                    trip_day=trip_day,
                    place=place,
                    title=place.name,
                    description=(
                        place.description
                        or f"Visit {place.name}."
                    ),
                    start_time=None,
                    end_time=None,
                    estimated_cost=(
                        place.entry_fee
                        or 0
                    ),
                    order=order,
                    notes=(
                        "Scheduled from your "
                        "selected places."
                    ),
                )

            place_index += len(
                day_places
            )

        trip.ai_generated = False

        trip.save(
            update_fields=[
                "ai_generated",
                "updated_at",
            ]
        )

        trip.refresh_from_db()

        return Response(
            TripSerializer(
                trip,
                context={
                    "request": request
                },
            ).data,
            status=status.HTTP_200_OK,
        )


# =================================================
# TRIP DAYS
# =================================================


class TripDayListCreateView(
    generics.ListCreateAPIView
):
    serializer_class = TripDaySerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            TripDay.objects.filter(
                trip__user=self.request.user
            )
            .select_related("trip")
            .prefetch_related(
                "activities__place"
            )
        )

    def perform_create(self, serializer):
        trip = serializer.validated_data[
            "trip"
        ]

        if trip.user != self.request.user:
            raise permissions.PermissionDenied(
                "You can only add days to your own trips."
            )

        serializer.save()


class TripDayDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    serializer_class = TripDaySerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            TripDay.objects.filter(
                trip__user=self.request.user
            )
            .select_related("trip")
            .prefetch_related(
                "activities__place"
            )
        )


# =================================================
# ACTIVITIES
# =================================================


class ActivityListCreateView(
    generics.ListCreateAPIView
):
    serializer_class = ActivitySerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            Activity.objects.filter(
                trip_day__trip__user=self.request.user
            )
            .select_related(
                "trip_day",
                "place",
            )
        )

    def perform_create(self, serializer):
        trip_day = serializer.validated_data[
            "trip_day"
        ]

        if (
            trip_day.trip.user
            != self.request.user
        ):
            raise permissions.PermissionDenied(
                "You can only add activities "
                "to your own trips."
            )

        serializer.save()


class ActivityDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    serializer_class = ActivitySerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            Activity.objects.filter(
                trip_day__trip__user=self.request.user
            )
            .select_related(
                "trip_day",
                "place",
            )
        )


# =================================================
# BUDGET ITEMS
# =================================================


class BudgetItemListCreateView(
    generics.ListCreateAPIView
):
    serializer_class = BudgetItemSerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            BudgetItem.objects.filter(
                trip__user=self.request.user
            )
            .select_related("trip")
        )

    def perform_create(self, serializer):
        trip = serializer.validated_data[
            "trip"
        ]

        if trip.user != self.request.user:
            raise permissions.PermissionDenied(
                "You can only add budget items "
                "to your own trips."
            )

        serializer.save()


class BudgetItemDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    serializer_class = BudgetItemSerializer
    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):
        return (
            BudgetItem.objects.filter(
                trip__user=self.request.user
            )
            .select_related("trip")
        )
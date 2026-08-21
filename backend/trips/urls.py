from django.urls import path

from .views import (
    ActivityDetailView,
    ActivityListCreateView,
    BudgetItemDetailView,
    BudgetItemListCreateView,
    GenerateTripItineraryView,
    MyTripDetailView,
    MyTripListCreateView,
    TripDayDetailView,
    TripDayListCreateView,
)


urlpatterns = [

    # =================================================
    # TRIP DAYS
    # =================================================

    path(
        "days/",
        TripDayListCreateView.as_view(),
        name="trip-day-list-create",
    ),

    path(
        "days/<int:pk>/",
        TripDayDetailView.as_view(),
        name="trip-day-detail",
    ),

    # =================================================
    # ACTIVITIES
    # =================================================

    path(
        "activities/",
        ActivityListCreateView.as_view(),
        name="activity-list-create",
    ),

    path(
        "activities/<int:pk>/",
        ActivityDetailView.as_view(),
        name="activity-detail",
    ),

    # =================================================
    # BUDGET ITEMS
    # =================================================

    path(
        "budget-items/",
        BudgetItemListCreateView.as_view(),
        name="budget-item-list-create",
    ),

    path(
        "budget-items/<int:pk>/",
        BudgetItemDetailView.as_view(),
        name="budget-item-detail",
    ),

    # =================================================
    # TRIPS
    # =================================================

    path(
        "",
        MyTripListCreateView.as_view(),
        name="trip-list-create",
    ),

    path(
        "<int:pk>/",
        MyTripDetailView.as_view(),
        name="trip-detail",
    ),

    # =================================================
    # ITINERARY GENERATOR
    # =================================================

    path(
        "<int:pk>/generate-itinerary/",
        GenerateTripItineraryView.as_view(),
        name="trip-generate-itinerary",
    ),
]
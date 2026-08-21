from django.contrib import admin
from django.urls import include, path

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


urlpatterns = [
    # =========================
    # Django Admin
    # =========================
    path(
        "admin/",
        admin.site.urls,
    ),

    # =========================
    # Authentication
    # =========================
    path(
        "api/auth/",
        include("accounts.urls"),
    ),

    path(
        "api/auth/token/",
        TokenObtainPairView.as_view(),
        name="token_obtain_pair",
    ),

    path(
        "api/auth/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh",
    ),

    # =========================
    # Destinations
    # =========================
    path(
        "api/destinations/",
        include("destinations.urls"),
    ),

    # =========================
    # Places
    # =========================
    path(
        "api/places/",
        include("places.urls"),
    ),

    # =========================
    # Trips
    # =========================
    path(
        "api/trips/",
        include("trips.urls"),
    ),
]
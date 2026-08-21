from django.db.models import Q
from rest_framework import generics

from .models import Destination
from .serializers import (
    DestinationDetailSerializer,
    DestinationListSerializer,
)


class DestinationListView(generics.ListAPIView):
    serializer_class = DestinationListSerializer

    def get_queryset(self):
        queryset = Destination.objects.all()

        search = self.request.query_params.get("search")
        country = self.request.query_params.get("country")
        state = self.request.query_params.get("state")
        featured = self.request.query_params.get("featured")

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search)
                | Q(country__icontains=search)
                | Q(state__icontains=search)
            )

        if country:
            queryset = queryset.filter(
                country__iexact=country
            )

        if state:
            queryset = queryset.filter(
                state__iexact=state
            )

        if featured is not None:
            queryset = queryset.filter(
                is_featured=featured.lower() == "true"
            )

        return queryset


class DestinationDetailView(generics.RetrieveAPIView):
    queryset = Destination.objects.all()
    serializer_class = DestinationDetailSerializer
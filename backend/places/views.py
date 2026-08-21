from rest_framework import generics

from .models import Place
from .serializers import PlaceSerializer


class PlaceListView(generics.ListAPIView):
    serializer_class = PlaceSerializer

    def get_queryset(self):
        queryset = Place.objects.select_related(
            "destination"
        ).all()

        destination = self.request.query_params.get(
            "destination"
        )

        category = self.request.query_params.get(
            "category"
        )

        search = self.request.query_params.get(
            "search"
        )

        min_rating = self.request.query_params.get(
            "min_rating"
        )

        if destination:
            queryset = queryset.filter(
                destination_id=destination
            )

        if category:
            queryset = queryset.filter(
                category__iexact=category
            )

        if search:
            queryset = queryset.filter(
                name__icontains=search
            )

        if min_rating:
            try:
                queryset = queryset.filter(
                    rating__gte=float(min_rating)
                )
            except ValueError:
                pass

        return queryset


class PlaceDetailView(generics.RetrieveAPIView):
    queryset = Place.objects.select_related(
        "destination"
    )
    serializer_class = PlaceSerializer
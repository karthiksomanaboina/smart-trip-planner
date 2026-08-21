from django.core.management.base import BaseCommand

from destinations.models import Destination
from places.models import Place


LEH_PLACES = [
    {
        "name": "Shanti Stupa",
        "category": "attraction",
        "description": (
            "A hilltop Buddhist stupa overlooking Leh and the surrounding "
            "mountains. A popular Leh local sightseeing stop with panoramic views."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 60,
        "activities": ["sightseeing", "photography", "sunset"],
        "tags": ["Leh", "Buddhist", "viewpoint", "photography"],
        "facilities": ["parking", "restrooms"],
    },
    {
        "name": "Leh Palace",
        "category": "attraction",
        "description": (
            "Historic royal palace in Leh offering cultural insight and views "
            "over Leh town."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 90,
        "activities": ["history", "sightseeing", "photography"],
        "tags": ["Leh", "heritage", "palace", "history"],
        "facilities": ["parking"],
    },
    {
        "name": "Tsemo Castle",
        "category": "attraction",
        "description": (
            "Historic hilltop site above Leh with panoramic views of the town "
            "and surrounding Himalayan landscape."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 60,
        "activities": ["sightseeing", "photography", "history"],
        "tags": ["Leh", "heritage", "viewpoint"],
        "facilities": [],
    },
    {
        "name": "Leh Market",
        "category": "shopping",
        "description": (
            "Central market area for exploring local food, souvenirs, "
            "crafts and everyday life in Leh."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 90,
        "activities": ["shopping", "food", "walking", "photography"],
        "tags": ["Leh", "shopping", "local-food", "culture"],
        "facilities": ["shops", "restaurants"],
    },
    {
        "name": "Hall of Fame",
        "category": "attraction",
        "description": (
            "A military museum and memorial in Leh presenting exhibits related "
            "to the Indian armed forces and Ladakh."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 90,
        "activities": ["history", "museum", "sightseeing"],
        "tags": ["Leh", "museum", "history"],
        "facilities": ["parking", "restrooms"],
    },
    {
        "name": "Magnetic Hill",
        "category": "attraction",
        "description": (
            "A famous roadside attraction on the Leh-Srinagar route known "
            "for its unusual magnetic hill phenomenon."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 30,
        "activities": ["sightseeing", "photography", "road-trip"],
        "tags": ["Ladakh", "road-trip", "photography"],
        "facilities": ["parking"],
    },
    {
        "name": "Gurudwara Pathar Sahib",
        "category": "attraction",
        "description": (
            "A Sikh gurdwara located along the Leh-Srinagar route and a notable "
            "religious and cultural stop."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 45,
        "activities": ["culture", "spirituality", "sightseeing"],
        "tags": ["Ladakh", "gurudwara", "culture"],
        "facilities": ["parking"],
    },
    {
        "name": "Indus–Zanskar Confluence",
        "category": "attraction",
        "description": (
            "Scenic viewpoint where the Indus and Zanskar rivers meet, "
            "forming one of the most photographed landscapes around Leh."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 45,
        "activities": ["sightseeing", "photography"],
        "tags": ["Ladakh", "rivers", "viewpoint", "photography"],
        "facilities": ["parking"],
    },
    {
        "name": "Alchi Monastery",
        "category": "attraction",
        "description": (
            "Historic Buddhist monastery complex in the Alchi area, known "
            "for its distinctive art and cultural heritage."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 120,
        "activities": ["culture", "history", "photography"],
        "tags": ["Ladakh", "monastery", "Buddhist", "heritage"],
        "facilities": ["parking"],
    },
    {
        "name": "Khardung La",
        "category": "attraction",
        "description": (
            "High mountain pass traditionally used as the route toward "
            "Nubra Valley and a major scenic stop on Ladakh road trips."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 45,
        "activities": ["sightseeing", "photography", "road-trip"],
        "tags": ["Ladakh", "Nubra", "mountain-pass"],
        "facilities": ["parking"],
    },
    {
        "name": "Diskit Monastery",
        "category": "attraction",
        "description": (
            "Major Buddhist monastery in Nubra Valley overlooking the valley "
            "and surrounding mountains."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 90,
        "activities": ["culture", "history", "photography", "sightseeing"],
        "tags": ["Nubra", "monastery", "Buddhist", "heritage"],
        "facilities": ["parking"],
    },
    {
        "name": "Hunder Sand Dunes",
        "category": "activity",
        "description": (
            "Distinctive cold-desert sand dunes in Nubra Valley, known for "
            "scenic views and camel-riding experiences."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 120,
        "activities": ["camel-ride", "photography", "desert", "sightseeing"],
        "tags": ["Nubra", "Hunder", "sand-dunes", "camel-ride"],
        "facilities": ["parking"],
    },
    {
        "name": "Pangong Lake",
        "category": "attraction",
        "description": (
            "High-altitude lake famous for its dramatic blue waters and "
            "mountain scenery, forming a major part of a Ladakh itinerary."
        ),
        "best_time_to_visit": "May to September",
        "estimated_duration_minutes": 180,
        "activities": ["sightseeing", "photography", "sunrise", "camping"],
        "tags": ["Ladakh", "Pangong", "lake", "photography"],
        "facilities": ["parking", "accommodation nearby"],
    },
]


class Command(BaseCommand):
    help = "Seed major Leh-Ladakh places"

    def handle(self, *args, **options):
        destination = Destination.objects.filter(
            name__iexact="Leh",
            country__iexact="India",
        ).first()

        if not destination:
            self.stdout.write(
                self.style.ERROR(
                    "Leh destination was not found. "
                    "Run seed_destinations first."
                )
            )
            return

        for data in LEH_PLACES:
            place, created = Place.objects.update_or_create(
                destination=destination,
                name=data["name"],
                defaults=data,
            )

            if created:
                self.stdout.write(
                    self.style.SUCCESS(
                        f"Created: {place.name}"
                    )
                )
            else:
                self.stdout.write(
                    self.style.WARNING(
                        f"Updated: {place.name}"
                    )
                )

        self.stdout.write(
            self.style.SUCCESS(
                "Leh places seeded successfully."
            )
        )
        
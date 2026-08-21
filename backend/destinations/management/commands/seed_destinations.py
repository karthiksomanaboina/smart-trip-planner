from django.core.management.base import BaseCommand

from destinations.models import Destination


DESTINATIONS = [
    {
        "name": "Leh",
        "country": "India",
        "state": "Ladakh",
        "description": (
            "A high-altitude Himalayan destination known for "
            "Leh Palace, Shanti Stupa, mountain landscapes, "
            "Nubra Valley and Pangong Lake. A 7-day plan "
            "allows time for acclimatization and major "
            "Ladakh excursions."
        ),
        "image": "",
        "latitude": 34.1526,
        "longitude": 77.5771,
        "best_time_to_visit": "May to September",
        "average_budget": 37500,
        "is_featured": True,
    },
    {
        "name": "Srinagar",
        "country": "India",
        "state": "Jammu and Kashmir",
        "description": (
            "A Kashmir destination centered around Dal Lake, "
            "Mughal Gardens, Shikara rides, Gulmarg, Pahalgam "
            "and Sonamarg. A 7-day plan combines sightseeing, "
            "culture and surrounding valleys."
        ),
        "image": "",
        "latitude": 34.0837,
        "longitude": 74.7973,
        "best_time_to_visit": "March to October",
        "average_budget": 37500,
        "is_featured": True,
    },
    {
        "name": "Gulmarg",
        "country": "India",
        "state": "Jammu and Kashmir",
        "description": (
            "A mountain destination known for its meadows, "
            "Gondola, Apharwat area, snow activities, "
            "horse riding and scenic Himalayan surroundings."
        ),
        "image": "",
        "latitude": 34.0484,
        "longitude": 74.3805,
        "best_time_to_visit": "December to March",
        "average_budget": 36000,
        "is_featured": True,
    },
    {
        "name": "Manali",
        "country": "India",
        "state": "Himachal Pradesh",
        "description": (
            "A Himalayan destination featuring Old Manali, "
            "Hadimba Temple, Solang Valley, Atal Tunnel, "
            "Sissu and mountain adventure activities."
        ),
        "image": "",
        "latitude": 32.2396,
        "longitude": 77.1887,
        "best_time_to_visit": (
            "March to June and October to February"
        ),
        "average_budget": 27000,
        "is_featured": True,
    },
    {
        "name": "Shimla",
        "country": "India",
        "state": "Himachal Pradesh",
        "description": (
            "A hill destination featuring Mall Road, the Ridge, "
            "Christ Church, Jakhu Temple, Kufri, Mashobra, "
            "Naldehra and colonial-era attractions."
        ),
        "image": "",
        "latitude": 31.1048,
        "longitude": 77.1734,
        "best_time_to_visit": (
            "March to June and September to November"
        ),
        "average_budget": 21500,
        "is_featured": True,
    },
]


class Command(BaseCommand):
    help = "Seed SmartTrip destinations"

    def handle(self, *args, **options):
        for data in DESTINATIONS:
            destination, created = (
                Destination.objects.update_or_create(
                    name=data["name"],
                    country=data["country"],
                    defaults=data,
                )
            )

            if created:
                self.stdout.write(
                    self.style.SUCCESS(
                        f"Created: {destination.name}"
                    )
                )
            else:
                self.stdout.write(
                    self.style.WARNING(
                        f"Updated: {destination.name}"
                    )
                )

        self.stdout.write(
            self.style.SUCCESS(
                "Destination seeding completed successfully."
            )
        )
from django.core.management.base import BaseCommand

from destinations.models import Destination
from places.models import Place


DESTINATION_PLACES = {
    "Gulmarg": [
        ("Gulmarg Meadow", "attraction"),
        ("Gulmarg Golf Course", "attraction"),
        ("Gulmarg Gondola", "activity"),
        ("Apharwat Area", "attraction"),
        ("Horse Riding", "activity"),
        ("Snow Activities", "activity"),
        ("Gulmarg Local Sightseeing", "attraction"),
    ],
    "Srinagar": [
        ("Dal Lake", "attraction"),
        ("Shikara Ride", "activity"),
        ("Nishat Bagh", "attraction"),
        ("Shalimar Bagh", "attraction"),
        ("Chashme Shahi", "attraction"),
        ("Pari Mahal", "attraction"),
        ("Gulmarg", "attraction"),
        ("Betaab Valley", "attraction"),
        ("Aru Valley", "attraction"),
        ("Chandanwari", "attraction"),
        ("Sonamarg", "attraction"),
        ("Thajiwas Glacier Area", "attraction"),
        ("Sind River", "attraction"),
        ("Hazratbal Shrine", "attraction"),
        ("Old Srinagar", "attraction"),
        ("Jama Masjid", "attraction"),
        ("Kashmiri Handicrafts", "shopping"),
        ("Srinagar Local Food", "restaurant"),
        ("Boulevard Road", "attraction"),
    ],
    "Manali": [
        ("Mall Road", "shopping"),
        ("Old Manali", "attraction"),
        ("Hadimba Temple", "attraction"),
        ("Manu Temple", "attraction"),
        ("Van Vihar", "attraction"),
        ("Tibetan Monastery", "attraction"),
        ("Solang Valley", "attraction"),
        ("Solang Valley Ropeway", "activity"),
        ("Nehru Kund", "attraction"),
        ("Atal Tunnel", "attraction"),
        ("Sissu", "attraction"),
        ("Lahaul Valley", "attraction"),
        ("Rohtang Pass", "attraction"),
        ("River-side Cafes", "cafe"),
        ("Old Manali Cafes", "cafe"),
        ("Manali Shopping", "shopping"),
    ],
    "Shimla": [
        ("Mall Road", "shopping"),
        ("The Ridge", "attraction"),
        ("Christ Church", "attraction"),
        ("Jakhu Temple", "attraction"),
        ("Scandal Point", "attraction"),
        ("Gaiety Theatre", "attraction"),
        ("Lakkar Bazaar", "shopping"),
        ("Kufri", "attraction"),
        ("Himalayan Nature Park", "attraction"),
        ("Green Valley", "attraction"),
        ("Mashobra", "attraction"),
        ("Naldehra", "attraction"),
        ("Mahasu Peak Area", "attraction"),
        ("Viceregal Lodge", "attraction"),
        ("State Museum", "attraction"),
        ("Annandale", "attraction"),
    ],
}


class Command(BaseCommand):
    help = (
        "Seed tourist places for Gulmarg, Srinagar, "
        "Manali and Shimla"
    )

    def handle(self, *args, **options):
        total_created = 0
        total_updated = 0

        for destination_name, places in DESTINATION_PLACES.items():

            destination = (
                Destination.objects.filter(
                    name__iexact=destination_name,
                    country__iexact="India",
                ).first()
            )

            if not destination:
                self.stdout.write(
                    self.style.ERROR(
                        f"Destination not found: "
                        f"{destination_name}"
                    )
                )
                continue

            self.stdout.write(
                self.style.SUCCESS(
                    f"\nProcessing {destination_name}..."
                )
            )

            for place_name, category in places:

                place, created = (
                    Place.objects.update_or_create(
                        destination=destination,
                        name=place_name,
                        defaults={
                            "category": category,
                            "description": "",
                            "best_time_to_visit": "",
                            "estimated_duration_minutes": None,
                            "entry_fee": None,
                            "activities": [],
                            "tags": [],
                            "facilities": [],
                        },
                    )
                )

                if created:
                    total_created += 1

                    self.stdout.write(
                        self.style.SUCCESS(
                            f"  Created: {place.name}"
                        )
                    )

                else:
                    total_updated += 1

                    self.stdout.write(
                        self.style.WARNING(
                            f"  Updated: {place.name}"
                        )
                    )

        self.stdout.write("")
        self.stdout.write(
            self.style.SUCCESS(
                "----------------------------------------"
            )
        )
        self.stdout.write(
            self.style.SUCCESS(
                "Tourist place seeding completed."
            )
        )
        self.stdout.write(
            self.style.SUCCESS(
                f"Created: {total_created}"
            )
        )
        self.stdout.write(
            self.style.SUCCESS(
                f"Updated: {total_updated}"
            )
        )   
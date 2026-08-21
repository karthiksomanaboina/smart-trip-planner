from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ("trips", "0002_alter_trip_interests"),
    ]

    operations = [
        migrations.RunSQL(
            sql="""
                ALTER TABLE "trips_trip"
                ADD COLUMN "notes" text NOT NULL DEFAULT '';
                
                ALTER TABLE "trips_trip"
                ALTER COLUMN "notes" DROP DEFAULT;
            """,
            reverse_sql="""
                ALTER TABLE "trips_trip"
                DROP COLUMN "notes";
            """,
        ),
    ]
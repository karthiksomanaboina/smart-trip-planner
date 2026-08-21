from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ("trips", "0001_initial"),
    ]

    operations = [
        migrations.RunSQL(
            sql="""
                ALTER TABLE "trips_trip"
                ADD COLUMN "interests" jsonb NOT NULL DEFAULT '[]'::jsonb;
            """,
            reverse_sql="""
                ALTER TABLE "trips_trip"
                DROP COLUMN "interests";
            """,
        ),
    ]
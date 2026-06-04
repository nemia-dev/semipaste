import os
from django.core.management.base import BaseCommand
from api.schema import schema  # Import Twojego Strawberry schema


class Command(BaseCommand):
    help = "Generuje plik schema.graphql bezpośrednio do folderu frontendu"

    def handle(self, *args, **options):
        base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        frontend_schema_path = os.path.join(base_dir, "..", "frontend", "src", "schema.graphql")

        # Normalizacja ścieżki, żeby usunąć kropki ".."
        target_path = os.path.abspath(frontend_schema_path)

        with open(target_path, "w", encoding="utf-8") as f:
            f.write(str(schema))

        self.stdout.write(self.style.SUCCESS(f"Sukces! Schema zapisana w: {target_path}"))

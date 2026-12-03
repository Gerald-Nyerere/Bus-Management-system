from django.db import models

# Create your models here.
class Route(models.Model):

    source = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)

    distance_km = models.FloatField()

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0.00
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.source} → {self.destination}"

from django.db import models

# Create your models here.
class Driver(models.Model):

    STATUS_CHOICES = (
        ('available', 'Available'),
        ('on_trip', 'On Trip'),
        ('inactive', 'Inactive'),
    )

    full_name = models.CharField(max_length=100)

    phone_number = models.CharField(max_length=20, unique=True)

    license_number = models.CharField(max_length=50, unique=True)

    experience_years = models.PositiveIntegerField(default=0)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='available'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name
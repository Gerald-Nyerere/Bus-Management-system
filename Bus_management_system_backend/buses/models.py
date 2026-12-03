from django.db import models

# Create your models here.
class Bus(models.Model):

    STATUS_CHOICES = (
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('maintenance', 'Maintenance'),
    )

    plate_number = models.CharField(
        max_length=20,
        unique=True
    )

    bus_name = models.CharField(
        max_length=100
    )

    capacity = models.PositiveIntegerField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='active'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.bus_name} ({self.plate_number})"
    
    class Meta:
        verbose_name = "Bus"
        verbose_name_plural = "Buses"
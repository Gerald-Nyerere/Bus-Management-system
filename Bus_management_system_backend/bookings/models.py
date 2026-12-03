from django.db import models
from django.contrib.auth import get_user_model
from trips.models import Trip

User = get_user_model()

# Create your models here.
class Booking(models.Model):

    STATUS_CHOICES = (
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    )

    passenger = models.ForeignKey(User, on_delete=models.CASCADE)
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE)

    seat_number = models.PositiveIntegerField()

    booking_date = models.DateTimeField(auto_now_add=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='confirmed'
    )

    class Meta:
        unique_together = ('trip', 'seat_number')  # IMPORTANT RULE

    def __str__(self):
        return f"{self.passenger} - Seat {self.seat_number}"

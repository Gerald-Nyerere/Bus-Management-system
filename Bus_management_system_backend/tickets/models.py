from django.db import models
from bookings.models import Booking
import uuid

# Create your models here.
class Ticket(models.Model):

    ticket_number = models.CharField(max_length=50, unique=True)
    booking = models.OneToOneField(Booking, on_delete=models.CASCADE)

    issued_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.ticket_number

    @staticmethod
    def generate_ticket_number():
        return f"TCK-{uuid.uuid4().hex[:10].upper()}"

    def save(self, *args, **kwargs):
        if not self.ticket_number:
            self.ticket_number = self.generate_ticket_number()
        super().save(*args, **kwargs)
    
   
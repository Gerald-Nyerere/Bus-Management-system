from django.contrib import admin
from .models import Booking

# Register your models here.
@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'passenger',
        'trip',
        'seat_number',
        'status',
        'booking_date'
    )

    list_filter = (
        'status',
        'trip',
    )

    search_fields = (
        'passenger__username',
        'trip__route__source',
        'trip__route__destination'
    )

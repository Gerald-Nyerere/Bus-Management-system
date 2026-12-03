from django.contrib import admin
from .models import Trip

# Register your models here.
@admin.register(Trip)
class TripAdmin(admin.ModelAdmin):
    list_display = (
        'bus',
        'route',
        'driver',
        'departure_time',
        'arrival_time',
        'status',
        'fare'
    )

    list_filter = (
        'status',
        'route',
    )

    search_fields = (
        'bus__bus_name',
        'route__source',
        'route__destination',
        'driver__full_name'
    )
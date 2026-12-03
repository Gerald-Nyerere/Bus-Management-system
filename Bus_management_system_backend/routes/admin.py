from django.contrib import admin
from .models import Route
# Register your models here.
@admin.register(Route)
class RouteAdmin(admin.ModelAdmin):
    list_display = (
        'source',
        'destination',
        'distance_km',
        'price',
        'is_active'
    )

    search_fields = (
        'source',
        'destination'
    )

    list_filter = (
        'is_active',
    )
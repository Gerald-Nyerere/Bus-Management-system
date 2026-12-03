from django.contrib import admin
from .models import Bus

# Register your models here.
@admin.register(Bus)
class BusAdmin(admin.ModelAdmin):
    list_display = (
        'bus_name',
        'plate_number',
        'capacity',
        'status'
    )

    search_fields = (
        'bus_name',
        'plate_number'
    )

    list_filter = (
        'status',
    )
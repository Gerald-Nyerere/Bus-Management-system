from django.contrib import admin
from .models import Driver

# Register your models here.
@admin.register(Driver)
class DriverAdmin(admin.ModelAdmin):
    list_display = (
        'full_name',
        'phone_number',
        'license_number',
        'experience_years',
        'status'
    )

    search_fields = (
        'full_name',
        'phone_number',
        'license_number'
    )

    list_filter = (
        'status',
        'experience_years',
    )
from django.contrib import admin
from .models import Ticket

# Register your models here.
@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = (
        'ticket_number',
        'booking',
        'issued_at'
    )

    search_fields = (
        'ticket_number',
        'booking__passenger__username',
    )

    list_filter = (
        'issued_at',
    )
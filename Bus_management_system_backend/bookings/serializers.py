from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Booking

        fields = [
            "id",
            "passenger",
            "trip",
            "seat_number",
            "booking_date",
            "status",
        ]

        read_only_fields = [
            "id",
            "passenger",
            "booking_date",
            "status",
        ]
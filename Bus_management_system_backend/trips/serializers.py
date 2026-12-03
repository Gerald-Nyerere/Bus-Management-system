from rest_framework import serializers
from .models import Trip
from buses.models import Bus


class BusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bus
        fields = [
            "id",
            "bus_name",
            "plate_number",
            "capacity",
            "status",
        ]


class TripSerializer(serializers.ModelSerializer):
    bus_details = BusSerializer(source="bus", read_only=True)

    class Meta:
        model = Trip
        fields = [
            "id",
            "bus",
            "bus_details",
            "route",
            "driver",
            "departure_time",
            "arrival_time",
            "fare",
            "status",
            "created_at",
        ]
from django.shortcuts import render
from rest_framework import viewsets
from .models import Booking
from .serializers import BookingSerializer
from .permissions import IsAuthenticatedUser
from django.core.exceptions import ValidationError

# Create your views here.
class BookingViewSet(viewsets.ModelViewSet):

    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticatedUser]

    # AUTO-SET PASSENGER
    def perform_create(self, serializer):
        serializer.save(passenger=self.request.user)

    # SEAT + CAPACITY VALIDATION
    def perform_create(self, serializer):

        trip = serializer.validated_data['trip']
        seat_number = serializer.validated_data['seat_number']

        # 1. Check seat range
        if seat_number > trip.bus.capacity:
            raise ValidationError(
                f"Seat exceeds bus capacity ({trip.bus.capacity})"
            )

        if seat_number < 1:
            raise ValidationError("Invalid seat number")

        # 2. Check if seat already booked
        if Booking.objects.filter(
            trip=trip,
            seat_number=seat_number,
            status='confirmed'
        ).exists():
            raise ValidationError("Seat already booked")

        # 3. Save booking
        serializer.save(passenger=self.request.user)
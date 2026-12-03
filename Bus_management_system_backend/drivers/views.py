from django.shortcuts import render
from rest_framework import viewsets
from .models import Driver
from .serializers import DriverSerializer
from .permissions import IsAdminUserOnly

# Create your views here.
class DriverViewSet(viewsets.ModelViewSet):

    queryset = Driver.objects.all()
    serializer_class = DriverSerializer

    def get_permissions(self):

        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUserOnly()]

        return []
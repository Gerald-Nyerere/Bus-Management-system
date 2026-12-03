from django.shortcuts import render
from rest_framework import viewsets
from .models import Bus
from .serializers import BusSerializer
from .permissions import IsAdminUserOnly

# Create your views here.
class BusViewSet(viewsets.ModelViewSet):

    queryset = Bus.objects.all()
    serializer_class = BusSerializer

    def get_permissions(self):

        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUserOnly()]

        return []
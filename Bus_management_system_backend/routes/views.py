from django.shortcuts import render
from rest_framework import viewsets
from .models import Route
from .serializers import RouteSerializer
from .permissions import IsAdminUserOnly

# Create your views here.
class RouteViewSet(viewsets.ModelViewSet):
    queryset = Route.objects.all()
    serializer_class = RouteSerializer

    def get_permissions(self):

        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUserOnly()]

        return []
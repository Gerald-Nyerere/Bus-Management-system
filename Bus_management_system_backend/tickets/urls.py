from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TicketViewSet, TicketPDFView

router = DefaultRouter()
router.register(r'', TicketViewSet)

urlpatterns = [
    path('', include(router.urls)),

    path(
        'download/<int:ticket_id>/',
        TicketPDFView.as_view(),
        name='ticket-download'
    ),
]
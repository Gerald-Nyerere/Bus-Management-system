from django.shortcuts import render
from django.http import HttpResponse
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework import viewsets
from .utils import generate_ticket_pdf
from .models import Ticket

from .models import Ticket
from .serializers import TicketSerializer
from rest_framework.permissions import IsAuthenticated

# Create your views here.
class TicketViewSet(viewsets.ReadOnlyModelViewSet):

    queryset = Ticket.objects.all()
    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated]

# ticket pdf view
class TicketPDFView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, ticket_id):

        try:
            ticket = Ticket.objects.get(id=ticket_id)

            pdf_buffer = generate_ticket_pdf(ticket)

            response = HttpResponse(
                pdf_buffer,
                content_type='application/pdf'
            )

            response['Content-Disposition'] = f'attachment; filename="ticket_{ticket.ticket_number}.pdf"'

            return response

        except Ticket.DoesNotExist:
            return HttpResponse("Ticket not found", status=404)
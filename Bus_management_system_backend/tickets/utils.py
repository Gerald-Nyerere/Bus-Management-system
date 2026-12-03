from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from io import BytesIO
from django.http import HttpResponse


def generate_ticket_pdf(ticket):

    buffer = BytesIO()
    p = canvas.Canvas(buffer, pagesize=A4)

    width, height = A4

    # Title
    p.setFont("Helvetica-Bold", 18)
    p.drawString(200, 800, "BUS TICKET")

    # Ticket Info
    p.setFont("Helvetica", 12)

    p.drawString(50, 750, f"Ticket Number: {ticket.ticket_number}")
    p.drawString(50, 730, f"Passenger: {ticket.booking.passenger.username}")

    p.drawString(50, 710, f"Route: {ticket.booking.trip.route}")
    p.drawString(50, 690, f"Bus: {ticket.booking.trip.bus.bus_name}")

    p.drawString(50, 670, f"Seat Number: {ticket.booking.seat_number}")

    p.drawString(50, 650, f"Departure: {ticket.booking.trip.departure_time}")
    p.drawString(50, 630, f"Arrival: {ticket.booking.trip.arrival_time}")

    p.drawString(50, 610, f"Fare: {ticket.booking.trip.fare}")

    # Footer
    p.setFont("Helvetica-Oblique", 10)
    p.drawString(50, 100, "Thank you for choosing our bus service!")

    p.showPage()
    p.save()

    buffer.seek(0)
    return buffer
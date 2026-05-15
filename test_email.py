from backend.app.services.email_service import (
    send_booking_confirmation_email,
)

send_booking_confirmation_email(
    "sarathkumarrk9@gmail.com",
    "Tech Conference 2026",
    "2026-12-20 10:00 AM",
    "Chennai Trade Center",
    "uploads/qrcodes/ticket_1.png",
)

print("Test email sent successfully!")
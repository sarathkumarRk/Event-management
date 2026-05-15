from backend.app.models.user import User
from backend.app.models.event import Event
from backend.app.models.booking import Booking
from backend.app.models.ticket import Ticket
from backend.app.models.payment import Payment

from backend.app.services.reminder_service import send_event_reminders


def main():
    try:
        print("Checking for upcoming events and sending reminder emails...")
        send_event_reminders()
        print("Reminder process completed.")
    except Exception as e:
        print(f"Error: {e}")


if __name__ == "__main__":
    main()
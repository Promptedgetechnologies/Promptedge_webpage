"""
Email service for sending confirmation emails
"""
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime

class EmailService:
    def __init__(self):
        self.smtp_server = os.getenv("SMTP_SERVER", "smtpout.secureserver.net")
        self.smtp_port = int(os.getenv("SMTP_PORT", "465"))
        self.smtp_username = os.getenv("SMTP_USERNAME")
        self.smtp_password = os.getenv("SMTP_PASSWORD")
        self.sender_email = os.getenv("SENDER_EMAIL")

    def send_booking_confirmation(self, booking_details):
        if not all([self.smtp_username, self.smtp_password, self.sender_email]):
            raise ValueError("Email configuration is missing. Please set SMTP_USERNAME, SMTP_PASSWORD, and SENDER_EMAIL in .env file")

        subject = "Your PromptEdge Demo Booking Confirmation"
        
        # Create the email content
        message = MIMEMultipart()
        message["From"] = self.sender_email
        message["To"] = booking_details.email
        message["Subject"] = subject

        # Email body
        body = f"""
        Dear {booking_details.name},

        Thank you for booking a demo with PromptEdge!

        Your demo is scheduled for:
        Date: {booking_details.date}
        Time: {booking_details.time}

        Details:
        - Name: {booking_details.name}
        - Email: {booking_details.email}
        - Company: {booking_details.company or 'Not specified'}
        - Phone: {booking_details.phone or 'Not specified'}
        
        Message: {booking_details.message or 'No additional message'}

        We look forward to meeting with you!

        Best regards,
        The PromptEdge Team
        """

        message.attach(MIMEText(body, "plain"))

        # Send the email
        try:
            print(f"Attempting to connect to {self.smtp_server}:{self.smtp_port}")
            with smtplib.SMTP_SSL(self.smtp_server, self.smtp_port) as server:
                print("SSL Connection established")
                server.set_debuglevel(1)  # Enable debugging
                print("Attempting login")
                server.login(self.smtp_username, self.smtp_password)
                print("Login successful, sending message")
                server.send_message(message)
                print("Message sent successfully")
            return True
        except Exception as e:
            print(f"Failed to send email: {str(e)}")
            print(f"SMTP Server: {self.smtp_server}")
            print(f"SMTP Port: {self.smtp_port}")
            print(f"Username: {self.smtp_username}")
            return False

    def test_connection(self):
        """Test the email connection and settings"""
        try:
            print(f"Testing connection to {self.smtp_server}:{self.smtp_port}")
            with smtplib.SMTP_SSL(self.smtp_server, self.smtp_port) as server:
                print("SSL Connection established")
                server.set_debuglevel(1)  # Enable debugging
                print("Testing connection")
                print("Attempting login...")
                server.login(self.smtp_username, self.smtp_password)
                print("Login successful!")
                
                # Send a test email
                message = MIMEMultipart()
                message["From"] = self.sender_email
                message["To"] = self.smtp_username  # Send to self
                message["Subject"] = "Email Configuration Test"
                
                body = "This is a test email to verify the SMTP configuration is working correctly."
                message.attach(MIMEText(body, "plain"))
                
                print("Sending test email...")
                server.send_message(message)
                print("Test email sent successfully!")
                return True
        except Exception as e:
            print(f"Connection test failed: {str(e)}")
            return False
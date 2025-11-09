from dotenv import load_dotenv
from email_service import EmailService

# Load environment variables
load_dotenv()

# Create email service instance
email_service = EmailService()

# Run the test
print("Starting email configuration test...")
result = email_service.test_connection()

if result:
    print("\nEmail configuration test passed! ✓")
    print("Your email settings are working correctly.")
else:
    print("\nEmail configuration test failed! ✗")
    print("Please check your email settings and try again.")
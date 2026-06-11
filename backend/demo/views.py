import logging
from datetime import datetime
import pytz
from threading import Thread
from queue import Queue
import asyncio
from concurrent.futures import ThreadPoolExecutor

from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from django.conf import settings

# Set up logging
logger = logging.getLogger(__name__)

def _get_sendgrid_api_key() -> str:
    return getattr(settings, "SENDGRID_API_KEY", "") or ""


def _get_admin_email() -> str:
    return getattr(settings, "ADMIN_EMAIL", "sales@advolcano.io") or "sales@advolcano.io"


def _get_demo_notification_emails() -> list[str]:
    emails = getattr(settings, "DEMO_NOTIFICATION_EMAILS", None) or []
    if emails:
        return list(emails)
    return [_get_admin_email()]


def _get_verified_sender_email() -> str:
    return (
        getattr(settings, "VERIFIED_SENDER_EMAIL", "")
        or getattr(settings, "FROM_EMAIL", "")
        or "noreply@advolcano.io"
    )

# Global thread pool for async email sending
email_executor = ThreadPoolExecutor(max_workers=3, thread_name_prefix="email_sender")


def _send_single_email_sync(to_email: str, subject: str, html_content: str) -> None:
    """Send one email (e.g. confirmation to user). Used from executor."""
    try:
        key = _get_sendgrid_api_key()
        if not key:
            logger.error("SendGrid API key not set - cannot send confirmation")
            return
        mail = Mail(
            from_email=_get_verified_sender_email(),
            to_emails=to_email,
            subject=subject,
            html_content=html_content,
        )
        sg = SendGridAPIClient(key)
        sg.send(mail)
        logger.info(f"Confirmation email sent to {to_email}")
    except Exception as e:
        logger.error(f"Failed to send confirmation to {to_email}: {e}")


def send_email_async(email_data):
    """Send email in background thread with enhanced error handling"""
    try:
        # Validate API key exists
        sendgrid_api_key = _get_sendgrid_api_key()
        if not sendgrid_api_key:
            logger.error("SendGrid API key is not set")
            return
        
        mail = Mail(
            from_email=_get_verified_sender_email(),  # Use verified sender
            to_emails=_get_demo_notification_emails(),
            subject='[AdVolcano] New Demo Request',
            html_content=email_data['content']
        )
        
        sg = SendGridAPIClient(sendgrid_api_key)
        response = sg.send(mail)
        
        logger.info(f"Email sent successfully. Status: {response.status_code}")
        logger.info(f"Response headers: {response.headers}")
        
    except Exception as e:
        logger.error(f"Background email sending failed: {str(e)}")
        logger.error(f"Error type: {type(e).__name__}")
        
        # Enhanced error logging for debugging
        if hasattr(e, 'response') and e.response:
            logger.error(f"HTTP Status: {e.response.status_code}")
            logger.error(f"Response body: {e.response.body}")
        
        # Log API key status (first 10 chars only for security)
        key = _get_sendgrid_api_key()
        if key:
            logger.info(f"API Key present (starts with): {key[:10]}...")
        else:
            logger.error("API Key is missing!")

def test_sendgrid_connection():
    """Test function to verify SendGrid setup"""
    try:
        sendgrid_api_key = _get_sendgrid_api_key()
        if not sendgrid_api_key:
            logger.error("SendGrid API key is not configured")
            return False
            
        sg = SendGridAPIClient(sendgrid_api_key)
        mail = Mail(
            from_email=_get_verified_sender_email(),
            to_emails=_get_demo_notification_emails(),
            subject='SendGrid Connection Test',
            html_content='<p>This is a test email to verify SendGrid configuration.</p>'
        )
        response = sg.send(mail)
        logger.info(f"SendGrid test successful: Status {response.status_code}")
        return True
    except Exception as e:
        logger.error(f"SendGrid test failed: {e}")
        return False

@method_decorator(csrf_exempt, name="dispatch")
class RequestDemoAPIView(APIView):
    """
    Optimized endpoint for demo requests with async email sending.
    """

    def post(self, request):
        data = request.data
        interest = data.get('interest')
        full_name = data.get('full_name')
        email = data.get('email')
        company = data.get('company', 'N/A')
        message = data.get('message', 'N/A')

        # Validate required fields (fast validation)
        if not all([interest, full_name, email]):
            return Response(
                {"error": "interest, full_name, and email are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Enhanced email format validation
        if not email or '@' not in email or '.' not in email.split('@')[-1]:
            return Response(
                {"error": "Please provide a valid email address."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Validate email length and basic format
        if len(email) > 254 or len(email.split('@')[0]) > 64:
            return Response(
                {"error": "Email address is too long."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Log the demo request (minimal logging)
        logger.info(f"Demo request received from {email} for {interest}")

        # Pre-calculate timestamp (optimize timezone handling)
        try:
            tz = pytz.timezone('Asia/Kolkata')
            now = datetime.now(tz)
            timestamp = now.strftime("on %d %b, %Y %I:%M:%S %p UTC%z")
            timestamp = timestamp[:-2] + ':' + timestamp[-2:]
        except Exception as e:
            logger.error(f"Timezone conversion failed: {e}")
            # Fallback to UTC
            now = datetime.utcnow()
            timestamp = now.strftime("on %d %b, %Y %I:%M:%S %p UTC")

        # Email content with improved HTML structure
        email_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Demo Request</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
    <div style="max-width: 650px; margin: 0 auto; padding: 40px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 32px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <h2 style="color: #4a5568; font-size: 20px; font-weight: 600; margin: 0 0 24px 0; display: flex; align-items: center;">
                <span style="margin-right: 8px;">📩</span> New Demo Request
            </h2>
            <p style="font-size: 16px; color: #2d3748; margin: 0 0 24px 0;">
                You've received a new demo request from <a href="https://advolcano.io" style="color: #3182ce; text-decoration: none;">advolcano.io</a>
            </p>
            <div style="background-color: #f7fafc; padding: 20px; border-radius: 6px; margin: 24px 0;">
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 8px 0; color: #4a5568; font-weight: 600; width: 140px; vertical-align: top;">Interest</td>
                        <td style="padding: 8px 0; color: #2d3748;">: {interest}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #4a5568; font-weight: 600; vertical-align: top;">Full Name</td>
                        <td style="padding: 8px 0; color: #2d3748;">: {full_name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #4a5568; font-weight: 600; vertical-align: top;">Email</td>
                        <td style="padding: 8px 0; color: #2d3748;">: <a href="mailto:{email}" style="color: #3182ce; text-decoration: none;">{email}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #4a5568; font-weight: 600; vertical-align: top;">Company</td>
                        <td style="padding: 8px 0; color: #2d3748;">: {company}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #4a5568; font-weight: 600; vertical-align: top;">Message</td>
                        <td style="padding: 8px 0; color: #2d3748;">: {message}</td>
                    </tr>
                </table>
            </div>
            <p style="margin: 24px 0 0 0; font-size: 14px; color: #718096;">
                This demo request generated from <strong>Advolcano.io</strong> {timestamp}
            </p>
        </div>
    </div>
</body>
</html>"""

        # Check if SendGrid is properly configured
        api_key = _get_sendgrid_api_key()
        if not api_key:
            logger.error("SendGrid API key not configured - email will not be sent")
            return Response(
                {"message": "Demo request submitted. Our team will contact you soon."},
                status=status.HTTP_200_OK,
            )

        # Send email to admin asynchronously (non-blocking)
        try:
            email_data = {'content': email_content}
            email_executor.submit(send_email_async, email_data)
            logger.info(f"Email queued for sending to {', '.join(_get_demo_notification_emails())}")
        except Exception as e:
            logger.error(f"Failed to queue email: {e}")

        # Send confirmation email to the user who submitted
        try:
            user_confirmation_html = f"""<!DOCTYPE html><html><body style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
<h2>We received your demo request</h2>
<p>Hi {full_name},</p>
<p>Thank you for your interest in AdVolcano. We have received your request for <strong>{interest}</strong> and our team will get back to you within 24–48 hours.</p>
<p>If you have any urgent questions, reply to this email or contact <a href="mailto:sales@advolcano.io">sales@advolcano.io</a>.</p>
<p>Best regards,<br>The AdVolcano Team</p>
</body></html>"""
            email_executor.submit(
                _send_single_email_sync,
                to_email=email,
                subject="We received your AdVolcano demo request",
                html_content=user_confirmation_html,
            )
        except Exception as e:
            logger.warning(f"Could not queue confirmation email to user: {e}")

        # Return response immediately without waiting for email
        return Response(
            {"message": "Demo request submitted successfully. Our team will contact you soon."},
            status=status.HTTP_200_OK,
        )

    def get(self, request):
        """Health check endpoint"""
        return Response({
            "status": "healthy",
            "sendgrid_configured": bool(_get_sendgrid_api_key()),
            "demo_notification_emails": _get_demo_notification_emails(),
            "sender_email": _get_verified_sender_email(),
        })


# Management command to test SendGrid configuration
# Save this in management/commands/test_sendgrid.py
"""
from django.core.management.base import BaseCommand
from your_app.views import test_sendgrid_connection

class Command(BaseCommand):
    help = 'Test SendGrid email configuration'

    def handle(self, *args, **options):
        self.stdout.write('Testing SendGrid configuration...')
        if test_sendgrid_connection():
            self.stdout.write(self.style.SUCCESS('SendGrid test passed!'))
        else:
            self.stdout.write(self.style.ERROR('SendGrid test failed!'))
"""


# Alternative implementation using Celery for production environments
"""
# Add this to your tasks.py if using Celery
from celery import shared_task
import logging

logger = logging.getLogger(__name__)

@shared_task(bind=True, max_retries=3, default_retry_delay=60)
def send_demo_email_task(self, email_content, recipient_email=None):
    try:
        mail = Mail(
            from_email=VERIFIED_SENDER_EMAIL,
            to_emails=recipient_email or ADMIN_EMAIL,
            subject='[AdVolcano] New Demo Request',
            html_content=email_content
        )
        sg = SendGridAPIClient(SENDGRID_API_KEY)
        response = sg.send(mail)
        logger.info(f"Celery email sent successfully. Status: {response.status_code}")
        return f"Email sent with status: {response.status_code}"
    except Exception as e:
        logger.error(f"Celery email failed: {str(e)}")
        # Retry the task if it fails
        if self.request.retries < self.max_retries:
            logger.info(f"Retrying email send (attempt {self.request.retries + 1})")
            raise self.retry(exc=e)
        else:
            logger.error("Max retries reached for email sending")
            raise

# Then in your view, replace the executor.submit line with:
# send_demo_email_task.delay(email_content)
"""


# Environment variables setup guide
"""
# Add these to your .env file or environment variables:

# SendGrid Configuration
SENDGRID_API_KEY=your_sendgrid_api_key_here

# Email Configuration
ADMIN_EMAIL=basilsabu268@gmail.com
VERIFIED_SENDER_EMAIL=basilsabu268@gmail.com

# Django Settings
DEBUG=False  # Set to False in production
ALLOWED_HOSTS=your-domain.com,www.your-domain.com

# In your settings.py:
SENDGRID_API_KEY = os.environ.get('SENDGRID_API_KEY')
"""
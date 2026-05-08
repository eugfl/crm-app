import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from app.core.config import settings


def send_reset_password_email(to_email: str, token: str) -> None:
    reset_link = f"{settings.FRONTEND_URL}/reset-password?token={token}"

    # Log no console para garantir visibilidade no desenvolvimento
    print(f"\n[EMAIL] Enviando para: {to_email}")
    print(f"[EMAIL] Link: {reset_link}\n")

    message = MIMEMultipart("alternative")
    message["Subject"] = "Recuperação de senha"
    message["From"] = settings.EMAILS_FROM_EMAIL
    message["To"] = to_email

    html_content = f"""
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
            <h2>Recuperação de senha</h2>
            <p>Recebemos uma solicitação para redefinir sua senha.</p>
            <p>Clique no botão abaixo para criar uma nova senha.
               Este link expira em <strong>30 minutos</strong>.</p>
            <a href="{reset_link}"
               style="display:inline-block;padding:12px 24px;
                      background:#6366f1;color:#fff;border-radius:8px;
                      text-decoration:none;font-weight:600;">
                Redefinir senha
            </a>
            <p style="margin-top:24px;color:#888;font-size:13px;">
                Se você não solicitou isso, ignore este e-mail.
            </p>
        </div>
    """
    
    part = MIMEText(html_content, "html")
    message.attach(part)

    try:
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
            if settings.SMTP_USER and settings.SMTP_PASSWORD:
                server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.sendmail(settings.EMAILS_FROM_EMAIL, to_email, message.as_string())
    except Exception as e:
        print(f"[EMAIL ERROR] Falha ao enviar e-mail via SMTP: {e}")

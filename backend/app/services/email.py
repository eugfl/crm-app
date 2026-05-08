import resend

from app.core.config import settings

resend.api_key = settings.RESEND_API_KEY


def send_reset_password_email(to_email: str, token: str) -> None:
    reset_link = f"{settings.FRONTEND_URL}/reset-password?token={token}"

    resend.Emails.send({
        "from": settings.RESEND_FROM_EMAIL,
        "to": to_email,
        "subject": "Recuperação de senha",
        "html": f"""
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
        """,
    })

import uuid
from datetime import datetime

from sqlalchemy import String, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.db.session import Base


class PasswordReset(Base):
    """
    Modelo de dados para a tabela de Recuperação de Senha.
    Armazena os tokens temporários gerados quando o usuário esquece a senha.
    """
    __tablename__ = "password_resets"

    # Identificador único
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    
    # Usuário que solicitou a recuperação
    user_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    
    # Token seguro gerado e data de expiração
    token: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime)
    
    # Controle para saber se o token já foi utilizado
    used: Mapped[bool] = mapped_column(Boolean, default=False)
    
    # Data de criação da solicitação
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

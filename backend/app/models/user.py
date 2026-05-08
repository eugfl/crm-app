import uuid
from datetime import datetime

from sqlalchemy import String, DateTime
from sqlalchemy.orm import Mapped, mapped_column

from app.db.session import Base


class User(Base):
    """
    Modelo de dados para a tabela de Usuários.
    Representa as pessoas que vão acessar e utilizar o sistema CRM.
    """
    __tablename__ = "users"

    # Identificador único (UUID)
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    
    # Credenciais de acesso
    username: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    
    # Data de criação do usuário
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

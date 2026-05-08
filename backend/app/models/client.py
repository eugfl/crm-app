import uuid
from datetime import datetime

from sqlalchemy import String, DateTime, ARRAY
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.session import Base


class Client(Base):
    """
    Modelo de dados para a tabela de Clientes.
    Armazena as informações principais de empresas ou pessoas que são clientes.
    """
    __tablename__ = "clients"

    # Identificador único (UUID)
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    
    # Nome completo ou Razão Social
    full_name: Mapped[str] = mapped_column(String(255), index=True)
    
    # Listas de e-mails e telefones (usando o tipo ARRAY do PostgreSQL)
    emails: Mapped[list[str]] = mapped_column(ARRAY(String))
    phones: Mapped[list[str]] = mapped_column(ARRAY(String))
    
    # Datas de registro e criação no sistema
    registered_at: Mapped[datetime] = mapped_column(DateTime)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    # Relacionamento 1:N com a tabela de Contatos
    contacts: Mapped[list["Contact"]] = relationship(
        "Contact", back_populates="client", cascade="all, delete-orphan"
    )

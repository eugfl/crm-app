import uuid
from datetime import datetime

from sqlalchemy import String, DateTime, ARRAY, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.session import Base


class Contact(Base):
    """
    Modelo de dados para a tabela de Contatos.
    Um Cliente pode ter vários contatos (Ex: Gerente, Diretor, Vendedor).
    """
    __tablename__ = "contacts"

    # Identificador único (UUID)
    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    
    # Chave estrangeira referenciando o Cliente
    client_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("clients.id", ondelete="CASCADE"), index=True
    )
    
    # Dados do contato
    full_name: Mapped[str] = mapped_column(String(255), index=True)
    emails: Mapped[list[str]] = mapped_column(ARRAY(String))
    phones: Mapped[list[str]] = mapped_column(ARRAY(String))
    
    # Data de registro
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    # Relacionamento de volta para o Cliente
    client: Mapped["Client"] = relationship("Client", back_populates="contacts")

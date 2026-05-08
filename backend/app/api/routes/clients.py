import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.deps import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.client import ClientCreate, ClientUpdate, ClientResponse, ClientWithContacts
from app.services import client as client_service

"""
Rotas para o CRUD de Clientes.
Requer autenticação via token (Dependencies de get_current_user).
"""

router = APIRouter(prefix="/clients", tags=["Clients"])


@router.get("", response_model=list[ClientResponse])
def list_clients(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return client_service.get_all(db)


@router.get("/report", response_model=list[ClientWithContacts])
def report(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return client_service.get_report(db)


@router.get("/{client_id}", response_model=ClientWithContacts)
def get_client(
    client_id: uuid.UUID,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return client_service.get_by_id(db, client_id)


@router.post("", response_model=ClientResponse, status_code=201)
def create_client(
    body: ClientCreate,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return client_service.create(db, body)


@router.put("/{client_id}", response_model=ClientResponse)
def update_client(
    client_id: uuid.UUID,
    body: ClientUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return client_service.update(db, client_id, body)


@router.delete("/{client_id}", status_code=204)
def delete_client(
    client_id: uuid.UUID,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    client_service.delete(db, client_id)

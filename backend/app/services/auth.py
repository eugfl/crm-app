from datetime import datetime, timedelta

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    generate_reset_token,
)
from app.models.user import User
from app.models.password_reset import PasswordReset
from app.services.email import send_reset_password_email


def register_user(db: Session, username: str, email: str, password: str) -> str:
    if db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=400, detail="E-mail já cadastrado")
    if db.query(User).filter(User.username == username).first():
        raise HTTPException(status_code=400, detail="Username já em uso")

    user = User(
        username=username,
        email=email,
        hashed_password=hash_password(password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return create_access_token(str(user.id))


def login_user(db: Session, username: str, password: str) -> str:
    user = db.query(User).filter(User.username == username).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciais inválidas",
        )
    return create_access_token(str(user.id))


def forgot_password(db: Session, email: str) -> None:
    user = db.query(User).filter(User.email == email).first()

    # Sempre retornamos 200 mesmo se o e-mail não existir
    # Isso evita enumeração de usuários por atores maliciosos
    if not user:
        return

    # Invalida tokens anteriores do usuário
    db.query(PasswordReset).filter(
        PasswordReset.user_id == user.id,
        PasswordReset.used == False,
    ).update({"used": True})

    token = generate_reset_token()
    expires_at = datetime.utcnow() + timedelta(
        minutes=settings.RESET_TOKEN_EXPIRE_MINUTES
    )

    reset = PasswordReset(
        user_id=user.id,
        token=token,
        expires_at=expires_at,
    )
    db.add(reset)
    db.commit()

    send_reset_password_email(user.email, token)


def reset_password(db: Session, token: str, new_password: str) -> None:
    reset = db.query(PasswordReset).filter(
        PasswordReset.token == token,
        PasswordReset.used == False,
    ).first()

    if not reset or reset.expires_at < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Token inválido ou expirado",
        )

    user = db.query(User).filter(User.id == reset.user_id).first()
    user.hashed_password = hash_password(new_password)
    reset.used = True

    db.commit()

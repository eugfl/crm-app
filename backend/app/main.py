from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes import auth, clients, contacts

tags_metadata = [
    {
        "name": "Auth",
        "description": "Operações de autenticação: login, registro e recuperação de senha.",
    },
    {
        "name": "Clients",
        "description": "Gerenciamento de Clientes. Requer autenticação.",
    },
    {
        "name": "Contacts",
        "description": "Gerenciamento de Contatos vinculados aos clientes. Requer autenticação.",
    },
]

app = FastAPI(
    title="CRM API",
    description="""
API moderna para gerenciamento de clientes e contatos.

### Recursos:
* **Autenticação**: Registro de usuários, JWT token e recuperação de senha por e-mail.
* **Clientes**: Cadastro e listagem de clientes (empresas ou pessoas físicas).
* **Contatos**: Inclusão de diversos contatos vinculados a um único cliente.
""",
    version="1.0.0",
    openapi_tags=tags_metadata,
    contact={
        "name": "Gabriel Figueiredo",
        "email": "gabrielfigueiredolima911@gmail.com",
    },
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(clients.router)
app.include_router(contacts.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}

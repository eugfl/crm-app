from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes import auth, clients, contacts

app = FastAPI(
    title="CRM API",
    description="API para gerenciamento de clientes e contatos",
    version="1.0.0",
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

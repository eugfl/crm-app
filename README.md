# CRM Moderno - Gerenciamento de Clientes e Contatos

Um sistema de CRM completo, moderno e responsivo, desenvolvido com foco em experiência do usuário (UX) e performance. A aplicação permite o gerenciamento centralizado de clientes e seus respectivos contatos, com suporte a autenticação, recuperação de senha e relatórios dinâmicos.

## 🚀 Tecnologias Utilizadas

### Frontend
- **React + Vite**: Framework moderno para interfaces rápidas.
- **Tailwind CSS**: Estilização utilitária com design premium (Dark Mode).
- **Shadcn UI**: Componentes de interface de alta qualidade.
- **Framer Motion**: Animações fluidas e interações dinâmicas.
- **TanStack Query (React Query)**: Gerenciamento de estado e cache de dados.
- **React Hook Form + Zod**: Validação de formulários robusta.
- **Sonner**: Notificações tipo Toast elegantes.

### Backend
- **FastAPI**: Framework Python de alta performance.
- **SQLAlchemy + PostgreSQL**: Persistência de dados relacional.
- **Pydantic**: Validação de dados e tipos.
- **JWT (JSON Web Tokens)**: Autenticação segura.
- **Aiosmtplib + MailHog**: Sistema de e-mail para testes locais.

### Infraestrutura
- **Docker & Docker Compose**: Orquestração completa do ambiente (App, DB, Mail).

## ✨ Funcionalidades

### 🔐 Autenticação
- Registro de novos usuários.
- Login seguro com JWT persistido.
- Recuperação de senha via e-mail (Fluxo completo com token).

### 👥 Gestão de Clientes
- Cadastro de clientes (Nome, múltiplos E-mails e Telefones).
- Edição em tempo real com máscara de telefone brasileira.
- Exclusão segura com diálogo de confirmação.
- Listagem com busca e formatação de datas relativas.

### 📞 Gestão de Contatos
- Vinculação de múltiplos contatos a cada cliente.
- CRUD completo de contatos dentro da página de detalhes do cliente.
- Suporte a múltiplos meios de contato por pessoa.

### 📊 Relatórios Dinâmicos
- Visão mestre-detalhe expansível.
- Busca global instantânea.
- Exportação de dados consolidados para CSV.

## 🛠️ Como Executar

### Pré-requisitos
- Docker e Docker Compose instalados.

### Passo a Passo

1.  **Configurar o ambiente**:
    ```bash
    cp .env.example .env
    ```
    *Nota: Os valores padrão no .env.example já estão configurados para funcionar com o Docker Compose.*

2.  **Subir os containers**:
    ```bash
    docker compose up --build
    ```

3.  **Acessar a aplicação**:
    - **Frontend**: [http://localhost:5173](http://localhost:5173)
    - **API (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)
    - **MailHog (E-mails)**: [http://localhost:8025](http://localhost:8025)

## 🏗️ Arquitetura do Sistema

```mermaid
graph TD
    User((Usuário)) --> Frontend[React Frontend]
    Frontend --> API[FastAPI Backend]
    API --> DB[(PostgreSQL)]
    API --> MailHog[MailHog SMTP]
    
    subgraph "Docker Compose"
        Frontend
        API
        DB
        MailHog
    end
```

## 🔒 Segurança
- Senhas são criptografadas com `bcrypt`.
- Rotas da API protegidas por middleware de autenticação.
- CORS configurado para aceitar apenas a origem do frontend.
- Expiração automática de tokens de acesso e de reset de senha.

---
Desenvolvido como um projeto de CRM de alto nível.

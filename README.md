# 🏢 CRM App - Full Stack

Um sistema de CRM (Customer Relationship Management) moderno e escalável, focado na gestão de Clientes e seus Contatos vinculados. 

Este projeto foi desenvolvido como uma solução completa, contando com uma API robusta no backend e uma interface moderna no frontend, seguindo as melhores práticas de desenvolvimento, arquitetura e segurança. O projeto atende requisitos complexos de relacionamentos de banco de dados e autenticação segura.

---

## ✨ Funcionalidades (Features)

A aplicação cumpre com todos os requisitos operacionais para gestão de CRM:

* **Autenticação**: Sistema de Login e Registro com segurança JWT e recuperação de senha via e-mail transacional.
* **Gestão de Clientes (CRUD)**: Cadastro completo contendo Nome Completo, E-mails, Telefones e Data de Registro.
* **Gestão de Contatos (CRUD)**: Múltiplos contatos (Nome, E-mails, Telefones) podem ser vinculados a um único cliente (`Relacionamento 1:N`).
* **Relatório Dinâmico**: Visualização consolidada em tela, exibindo cada cliente e listando todos os seus contatos associados.

---

## 🏗️ Arquitetura do Sistema

O diagrama abaixo ilustra a arquitetura da aplicação, evidenciando a clara separação de responsabilidades entre Frontend, API e Banco de Dados:

```mermaid
graph LR
    subgraph Frontend
        UI[React / Vite]
        UI --> |HTTP / REST| API
    end
    
    subgraph Backend
        API[FastAPI]
        Auth[Autenticação JWT]
        ORM[SQLAlchemy]
        
        API --> Auth
        API --> ORM
        ORM --> |PostgreSQL Protocol| DB[(PostgreSQL)]
        Auth --> |API Externa| Email[Resend API]
    end
```

---

## 🛠️ Tecnologias Utilizadas

### Backend
* **FastAPI**: Framework web em Python de altíssima performance.
* **PostgreSQL**: Banco de dados relacional poderoso (orquestrado via Docker).
* **SQLAlchemy & Alembic**: ORM para mapeamento de dados e controle rigoroso de migrações.
* **Pydantic**: Validação de schemas e tipagem estática rigorosa.
* **Resend**: Integração para disparos rápidos e confiáveis de e-mails de recuperação.

### Frontend
* **React + Vite**: Construção de interfaces velozes, modulares e focadas na experiência do usuário (UI/UX).
* *(Em breve mais tecnologias de estilização serão listadas aqui)*

### Infraestrutura
* **Docker & Docker Compose**: Containerização para garantir reprodutibilidade. "Funciona na minha máquina e na sua também".

---

## 🚀 Como Rodar o Projeto na Sua Máquina

A maneira mais fácil e segura de rodar o projeto localmente é através do **Docker Compose**. Ele cuidará de instalar as dependências e criar o banco de dados de forma isolada.

### 1. Pré-requisitos
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados.
- [Git](https://git-scm.com/) para clonar o repositório.

### 2. Passo a Passo Inicial

**Clone o repositório e acesse a pasta:**
```bash
git clone https://github.com/eugfl/crm-app.git
cd crm-app
```

**Configure as Variáveis de Ambiente:**
Crie uma cópia do arquivo de configuração base. Na raiz do projeto, copie o `.env.example` e renomeie-o para `.env`:
```bash
# No Linux/Mac:
cp .env.example .env

# No Windows (PowerShell):
Copy-Item .env.example -Destination .env
```
*(O arquivo gerado já possui valores padrão perfeitos para o ambiente local. Caso queira testar a função de "Esqueci minha senha", você poderá preencher os campos do Resend no `.env` posteriormente).*

### 3. Subindo a Aplicação

Para iniciar os containers (Banco de Dados, Backend e Frontend), execute na raiz do projeto:
```bash
docker compose up --build
```
*A primeira execução pode levar alguns minutos, pois o Docker fará o download das imagens do PostgreSQL, Node e Python.*

### 4. Acessando as Interfaces
Com o comando rodando no terminal, o sistema estará operando nestes endereços:
- 💻 **Frontend (Aplicação Web)**: [http://localhost:5173](http://localhost:5173)
- ⚙️ **Backend (Documentação Interativa da API via Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🗄️ Estrutura do Banco de Dados e Migrations

Se você for contribuir com código e alterar os modelos de dados (localizados em `backend/app/models`), será necessário informar o banco de dados sobre as mudanças. Utilizamos o **Alembic** para versionamento do banco.

Execute as migrações **de dentro do container do backend** rodando:

```bash
# Gera o script de migração automático
docker compose exec backend alembic revision --autogenerate -m "sua_modificacao"

# Aplica a migração no banco de dados local
docker compose exec backend alembic upgrade head
```

# 🏢 CRM App - Full Stack

Um sistema de CRM (Customer Relationship Management) moderno e escalável, focado na gestão de Clientes e seus Contatos vinculados. 

Este projeto foi desenvolvido como uma solução completa, contando com uma API robusta no backend e uma interface moderna no frontend, seguindo as melhores práticas de desenvolvimento, arquitetura e segurança.

---

## ✨ Funcionalidades (Features)

* **Autenticação Segura**: Login e Registro com JWT e proteção de rotas.
* **Recuperação de Senha**: Fluxo completo de "Esqueci minha senha" com envio de e-mail transacional (testado localmente com MailHog).
* **Gestão de Clientes (CRUD)**: Cadastro completo contendo Nome, E-mails, Telefones e Data de Registro.
* **Gestão de Contatos (CRUD)**: Múltiplos contatos vinculados a um cliente (`Relacionamento 1:N`).
* **Relatório Dinâmico**: Visualização consolidada exibindo cada cliente e seus contatos associados.
* **Interface Dark Mode**: Design premium e moderno com suporte total a modo escuro.

---

## 🏗️ Arquitetura do Sistema

O sistema utiliza uma arquitetura desacoplada, facilitando a manutenção e escala:

```mermaid
graph LR
    subgraph Frontend
        UI[React / Vite]
        Tailwind[Tailwind CSS]
        UI --> |HTTP / REST| API
    end
    
    subgraph Backend
        API[FastAPI]
        Auth[Autenticação JWT]
        ORM[SQLAlchemy]
        
        API --> Auth
        API --> ORM
        ORM --> |PostgreSQL Protocol| DB[(PostgreSQL)]
        Auth --> |SMTP Local| Mail[MailHog]
    end
```

---

## 🛠️ Tecnologias Utilizadas

### Backend
* **FastAPI**: Performance extrema com tipagem estática.
* **PostgreSQL**: Banco de dados relacional robusto.
* **SQLAlchemy & Alembic**: ORM e controle de migrações.
* **Passlib (Bcrypt)**: Hashing de senhas seguro.
* **MailHog**: Ferramenta de teste de e-mail para ambiente de desenvolvimento.

### Frontend
* **React 18 + Vite**: Frontend rápido e reativo.
* **TypeScript**: Segurança e produtibilidade no código.
* **Tailwind CSS**: Estilização moderna e responsiva.
* **Shadcn UI**: Componentes de interface premium e acessíveis.
* **TanStack Query (React Query)**: Gerenciamento de estado e cache de API.

---

## 🚀 Como Rodar o Projeto

A aplicação é totalmente containerizada com Docker.

### 1. Configuração Inicial
Clone o repositório e crie o arquivo `.env` na raiz:
```bash
git clone https://github.com/eugfl/crm-app.git
cd crm-app
Copy-Item .env.example -Destination .env
```

### 2. Subindo os Containers
Execute o comando abaixo para construir e iniciar todos os serviços:
```bash
docker compose up --build
```

### 3. Endereços da Aplicação
- 💻 **Aplicação Web (Frontend)**: [http://localhost:5173](http://localhost:5173)
- ⚙️ **Documentação API (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)
- 📧 **Interface de E-mail (MailHog)**: [http://localhost:8025](http://localhost:8025)

---

## 📧 Testando o Fluxo de E-mail (Recuperação de Senha)

Não é necessário configurar nenhum serviço externo para testar o envio de e-mails. O projeto utiliza o **MailHog** como um servidor SMTP "falso" para desenvolvimento:

1. Na tela de Login, clique em **"Esqueci minha senha"**.
2. Informe o e-mail cadastrado e clique em enviar.
3. Acesse **[http://localhost:8025](http://localhost:8025)**.
4. Você verá o e-mail de recuperação instantaneamente na caixa de entrada do MailHog.
5. Abra o e-mail e clique no link para redefinir sua senha.

---

## 🗄️ Migrations
As migrações do banco de dados são executadas automaticamente ao subir o container do backend. Para criar novas revisões:
```bash
docker compose exec backend alembic revision --autogenerate -m "descricao"
docker compose exec backend alembic upgrade head
```

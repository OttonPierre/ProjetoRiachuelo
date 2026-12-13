# S.O.S Animais de Riachuelo

Plataforma web para apoiar a comunidade de Riachuelo na divulgação de animais para adoção e no registro de alertas de pets desaparecidos.

- **Equipe:** [Otton Pierre](https://github.com/OttonPierre), [Gustavo Lunnyê](https://github.com/Gusta567u) e [João Pedro](https://github.com/oi-jotape)
- **Repositório:** https://github.com/OttonPierre/ProjetoRiachuelo

## Documentação
- [Manual Técnico](docs/manual-tecnico.md) — Informações como a arquitetura do projeto, o modelo de dados da plataforma e a solução de possíveis problemas.
- [Manual do Usuário](docs/manual-usuario.pdf) — Guia de uso do sistema.
## Tecnologias

- **Backend:** Python 3.10+, Django 5.2, Django REST Framework, Pillow, SQLite
- **Frontend:** React 19, React Router 7, Vite 8

## Instalação rápida

### 1. Clonar o repositório

```bash
git clone [https://github.com/OttonPierre/ProjetoRiachuelo.git](https://github.com/OttonPierre/ProjetoRiachuelo.git)
cd ProjetoRiachuelo
```

### 2. Criar ambiente virtual e instalar dependências Python

**Windows (PowerShell):**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

**Linux / macOS:**

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 3. Configurar variáveis de ambiente (`.env`)

Copie o arquivo de exemplo na raiz do projeto para criar a configuração local (detalhes sobre `SECRET_KEY` e `DEBUG` no [Manual Técnico](docs/manual-tecnico.md)):

```bash
cp .env.example .env
```

### 4. Preparar o banco de dados e criar um administrador

```bash
python manage.py migrate
python manage.py createsuperuser
```

> **Importante:** o login do site utiliza e-mail e senha. Ao criar o superusuário, preencha o campo "Email address" com um e-mail válido.

### 5. Executar o servidor

```bash
python manage.py runserver
```
Acesse:
- **Site:** `http://127.0.0.1:8000/`
- **Django Admin:** `http://127.0.0.1:8000/admin/`

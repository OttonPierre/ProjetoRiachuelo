# Manual Técnico — S.O.S Animais de Riachuelo

Documentação técnica de arquitetura, instalação, configuração, modelo de dados, endpoints e manutenção do sistema.

## 1. Visão Geral

Plataforma web para apoiar a comunidade de Riachuelo na divulgação de animais para adoção e no registro de alertas de pets desaparecidos.

## 2. Requisitos

* **Backend:** Python 3.10+, Django 5.2, Django REST Framework (DRF), Pillow, SQLite
* **Frontend:** React 19, React Router 7, Vite 8
* **Sistema Operacional:** Windows, Linux ou macOS (Node.js 18+ necessário apenas para recompilar alterações em `assets/`)

## 3. Instalação
### 1. Clonar o repositório
Baixa o código-fonte do projeto e acessa a pasta criada (`ProjetoRiachuelo`).
```bash
git clone https://github.com/OttonPierre/ProjetoRiachuelo.git
cd ProjetoRiachuelo
```

### 2. Criar e ativar o ambiente virtual
Cria um ambiente isolado para os pacotes Python. Ao ativar, o prefixo `(venv)` aparece no início da linha do terminal.
- **Windows (PowerShell):**
  ```powershell
  python -m venv venv
  .\venv\Scripts\Activate.ps1
  ```
- **Linux / macOS:**
  ```bash
  python3 -m venv venv
  source venv/bin/activate
  ```

### 3. Instalar dependências Python
Instala o Django, Django REST Framework, Pillow e demais bibliotecas listadas no `requirements.txt` sem exibir erros no terminal.
```bash
pip install -r requirements.txt
```

### 4. Preparar banco de dados e administrador
Cria as tabelas no banco SQLite (exibindo `OK` para cada migração) e registra a conta de administrador (`Superuser created successfully.`).
```bash
python manage.py migrate
python manage.py createsuperuser
```

### 5. Validar e iniciar o servidor
Confirma que não há pendências de configuração (`System check identified no issues`) e sobe o servidor local em `http://127.0.0.1:8000/`.
```bash
python manage.py check
python manage.py runserver
```
- **Aplicação web:** `http://127.0.0.1:8000/` | **Admin:** `http://127.0.0.1:8000/admin/`

*(Opcional: caso altere arquivos React em `assets/`, execute `npm install && npm run build` para atualizar `static/`.)*

## 4. Configuração (`.env`)

Nenhuma senha ou chave de produção deve ser versionada. Para configurar o ambiente local, copie o arquivo de exemplo na raiz do projeto:

```bash
cp .env.example .env
```

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `SECRET_KEY` | Chave secreta usada pelo Django | `django-insecure-chave-local` |
| `DEBUG` | Modo de depuração (`True` apenas local) | `True` |

## 5. Arquitetura

O backend em Django + Django REST Framework expõe a API REST (`/api/`) consumida pelo frontend React. Os apps Django estão divididos da seguinte forma:

- **`main`:** gerencia os modelos principais (`Animal`, `Adocao` e `Desaparecido`), listagens públicas, cadastro de publicações e ações administrativas (concluir adoções e excluir registros).
- **`user`:** gerencia o perfil do usuário (`Perfil`), cadastro de novas contas e autenticação via e-mail e senha (`TokenAuthentication`).
- **`config`:** centraliza as configurações globais do projeto (`settings.py`), rotas da API e o carregamento da interface React.

## 6. Modelo de Dados

![Modelo de Dados](diagramas/diagrama-er.png)

## 7. Perfis e Permissões

| Perfil | Permissões no Sistema |
| :--- | :--- |
| **Visitante (sem login)** | Visualiza `/`, `/adotar`, `/desaparecidos`, `/manual/` e acessa contatos/WhatsApp. |
| **Usuário comum** | Tudo do visitante + cadastra adoções (`/cadastrar-adocao`) e alertas de desaparecidos (`/cadastrar-desaparecido`). |
| **Administrador (`is_staff` / `is_superuser`)** | Acesso completo ao `/dashboard` (indicadores, concluir adoções e excluir registros) e ao `/admin/`. |

## 8. Solução de Problemas Comuns

* **Erro de execução de script ao ativar `venv` no Windows:** execute `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` no PowerShell e tente ativar novamente.
* **Erro 401/403 ao acessar o Painel (`/dashboard`):** verifique se o usuário possui `is_staff = True` ou `is_superuser = True` em `/admin/`.
* **Superusuário não consegue entrar no site:** usuários criados sem e-mail no Django não logam pela interface web até que um e-mail seja cadastrado em `/admin/`.
* **Fotos não aparecem:** confirme que `MEDIA_URL = 'media/'` e `MEDIA_ROOT = BASE_DIR / 'media'` estão ativos em `config/settings.py` com `DEBUG = True`.
* **Alterações no React não refletem no navegador:** execute `npm run build` para atualizar `static/` e recarregue a página com `Ctrl + F5`.
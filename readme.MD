# TestAI: Testes Automatizados Visuais com Playwright, Applitools Eyes e Docker

Projeto prático acadêmico que demonstra a execução de testes automatizados funcionais e visuais com **Playwright** e **Applitools Eyes**, isolados em um contêiner **Docker** para padronizar o ambiente sem instalações locais complexas.

---

## Pré-requisitos

- **Docker Desktop** instalado e em execução.
- **Git** instalado para clonar o repositório.
- Conta gratuita (*Free Trial*) no **Applitools Eyes**.

---

## Como executar

### 1. Configurar o Docker Desktop (Windows + WSL)

1. Abra o **Docker Desktop** e aguarde o status **Engine running** no canto inferior esquerdo.
2. Caso utilize o terminal **WSL 2 (Ubuntu)**:
   1. Clique no ícone de engrenagem (**Settings**) no topo do Docker Desktop.
   2. Acesse **Resources > WSL integration**.
   3. Ative a opção **Enable integration with my default WSL distro** e habilite a chave da sua distribuição Linux.
   4. Clique em **Apply & restart**.

### 2. Clonar o repositório

No terminal (WSL ou PowerShell), clone o projeto e entre na pasta raiz:

```bash
git clone https://github.com/Marcosvbs11/TESTIA.git
cd TESTIA
```

### 3. Construir a imagem Docker

Na raiz do projeto (onde está o `Dockerfile`), gere a imagem do ambiente de testes:

```bash
docker build -t testai-applitools .
```

### 4. Obter a API Key do Applitools

1. Acesse [applitools.com](https://applitools.com) e crie uma conta gratuita (**Start Free Trial**).
2. Após fazer login no painel do Applitools Eyes, clique no ícone do seu perfil no canto superior direito.
3. Selecione **My API Key** e copie a sua chave pessoal.

### 5. Executar os testes no contêiner

Execute o comando abaixo, substituindo `SUA_API_KEY_AQUI` pela chave copiada no passo anterior:

```bash
docker run --rm --ipc=host -e APPLITOOLS_API_KEY="SUA_API_KEY_AQUI" testai-applitools
```

### 6. Aprovar a baseline no Dashboard

1. Acesse o painel do Applitools Eyes (ou abra o link exibido no terminal ao final da execução).
2. Abra o batch **TestAI - Login** para visualizar os cenários executados e suas capturas de tela:
   - Login com dados corretos
   - Login com senha incorreta
   - Login com campos vazios
3. Selecione os testes ou passos capturados, clique em **Accept** (polegar para cima) e depois no ícone de **Salvar**, no canto superior direito, para confirmar as imagens como baseline oficial.

---

## Estrutura do projeto

```text
TESTIA/
├── site/                  # Aplicação web estática (tela de login)
├── tests/                 # Especificações de teste (Playwright + Applitools Eyes)
├── Dockerfile             # Imagem leve com Node.js e Chromium
├── package.json           # Dependências e scripts de execução
└── playwright.config.js   # Configuração do Playwright, servidor local e reporter do Eyes
```
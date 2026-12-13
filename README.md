FinControl — Gestor Financeiro | Controle de Dispensa

Aplicação web completa para controle financeiro pessoal, permitindo o registro de entradas e saídas, categorização de lançamentos, cálculo automático de saldo e persistência em banco de dados relacional.

Tecnologias Utilizadas

• Front-end: HTML5, CSS3, JavaScript (ES6+ / Fetch API)
• Back-end: Node.js, Express, TypeScript
• Banco de Dados: PostgreSQL (pg)

Arquitetura do Projeto

• backend/: API REST tipada em TypeScript com separação em camadas (routes, controllers, types) e consultas SQL parametrizadas.
• frontend/: Interface responsiva em tema escuro consumindo a API de forma assíncrona.

Como Rodar o Projeto Localmente

1. Configurar o Banco de Dados (PostgreSQL)

Crie um banco chamado gestor_financeiro e execute o seguinte comando SQL:

## SQL:

---

CREATE TABLE transacoes (
id SERIAL PRIMARY KEY,
descricao VARCHAR(150) NOT NULL,
valor NUMERIC(10, 2) NOT NULL,
tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('entrada', 'saida')),
categoria VARCHAR(50) NOT NULL,
data_transacao DATE NOT NULL DEFAULT CURRENT_DATE,
criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

---

2. Configurar e Iniciar o Back-end

## BASH

---

cd backend
npm install

---

Use o código com cuidado.
Crie um arquivo .env dentro de backend/ baseado no .env.example com suas credenciais do PostgreSQL e inicie o servidor:

## BASH:

---

npm run dev
Use o código com cuidado.

---

3. Abrir o Front-end

Abra o arquivo frontend/index.html no navegador (ou utilize a extensão Live Server no VS Code).

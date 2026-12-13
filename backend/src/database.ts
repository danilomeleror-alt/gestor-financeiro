import { Pool } from 'pg'; //1. Importa o Pool do pacote 'pg' para criar a coneção com o banco de dados PostgreSQL
import dotenv from 'dotenv'; //2. Importa o pacote 'dotenv' para ler variáveis de ambiente do arquivo .env

dotenv.config(); //3. Carrega as variáveis de ambiente do arquivo .env para o processo Node.js

export const pool = new Pool({
  user: process.env.DB_USER, // Busca a variável de ambiente DB_USER para definir o usuário do banco de dados
  host: process.env.DB_HOST, // Busca a variável de ambiente DB_HOST para definir o host do banco de dados
  database: process.env.DB_NAME, // Busca a variável de ambiente DB_NAME para definir o nome do banco de dados
  password: process.env.DB_PASSWORD, // Busca a variável de ambiente DB_PASSWORD para definir a senha do banco de dados
  port: Number(process.env.DB_PORT) || 5432, // Busca a variável de ambiente DB_PORT para definir a porta do banco de dados, ou usa 5432 como padrão
});

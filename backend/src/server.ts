import express from 'express'; //1. Importa o framework express para criar o servidor e as rotas
import cors from 'cors'; //2. Importa o 'roteiro' de segurança do navegador
import { pool } from './database'; //3. Importa a coneção com o banco de dados
import transacaoRoutes from './routes/transacaoRoutes'; // Importa as rotas de transações

const app = express(); //4. Cria a aplição do servidor express
const PORT = process.env.PORT || 3000; //5. Define a porta (3000) onde o servidor vai escutar 

app.use(cors()); //6. Vai liberar o Front-end (que está rodando em outra porta) para fazer pedidos aqui
app.use(express.json()); //7. Ensina o servidor (express) a entender dados enviados no formato JSON

//8. Cria uma rota do tipo GET (leitura) no endereço '/health'
//9. Pool faz a coneção como o banco de dados e faz uma consulta rapida e simples para verificar se o banco existe e está online.

app.get('/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ status: 'API online!', horario_banco: result.rows[0].now });
  } catch (error) {
    res.status(500).json({ status: 'Erro ao conectar no banco', error });
  }
});

app.use(transacaoRoutes); //11. Adiciona as rotas de transações ao servidor

//10. Liga o servidor para a porta escolhida e avisa o terminal
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

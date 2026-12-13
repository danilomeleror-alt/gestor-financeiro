import { Request, Response } from 'express'; // Tipos oficiais do Express para pedido (req) e resposta (res)
import { pool } from '../database'; // Nossa conexão com o PostgreSQL
import { NovaTransacaoDTO } from '../types/transacao'; // Nosso molde criado para validar os dados que o Front-end envia para criar uma transação

export class TransacaoController {
  // FUNÇÃO 1: Buscar todas as transações no banco (GET)
  async listar(req: Request, res: Response) {
    try {
      // Busca tudo ordenado da data mais recente para a mais antiga
      const result = await pool.query(
        'SELECT * FROM transacoes ORDER BY data_transacao DESC, id DESC'
      );

      // Devolve a lista em formato JSON com status 200 (OK)
      return res.status(200).json(result.rows);
    } catch (error) {
      console.error('Erro ao listar transações:', error);
      return res.status(500).json({ erro: 'Erro interno ao buscar transações.' });
    }
  }

  // FUNÇÃO 2: Cadastrar uma nova transação no banco (POST)
  async criar(req: Request, res: Response) {
    try {
      // Extrai os dados enviados pelo Front-end no corpo (body) da requisição JSON
      const { descricao, valor, tipo, categoria, data_transacao }: NovaTransacaoDTO = req.body;

      // REGRA DE NEGÓCIO 1: Validar campos obrigatórios
      if (!descricao || !valor || !tipo || !categoria) {
        return res.status(400).json({
          erro: 'Preencha todos os campos obrigatórios: descricao, valor, tipo e categoria.'
        });
      }

      // REGRA DE NEGÓCIO 2: Impedir valor zero ou negativo
      if (valor <= 0) {
        return res.status(400).json({ erro: 'O valor da transação deve ser maior que zero.' });
      }

      // REGRA DE NEGÓCIO 3: Garantir que o tipo seja válido
      if (tipo !== 'entrada' && tipo !== 'saida') {
        return res.status(400).json({ erro: 'O tipo deve ser "entrada" ou "saida".' });
      }

      // Comando SQL seguro usando $1, $2... (isso bloqueia ataques de SQL Injection!)
      const query = `
        INSERT INTO transacoes 
            (descricao, valor, tipo, categoria, data_transacao)
        VALUES ($1, $2, $3, $4, COALESCE($5, CURRENT_DATE))
        RETURNING *
      `;
      const valores = [descricao, valor, tipo, categoria, data_transacao || null];

      const result = await pool.query(query, valores);

      // Status 201 significa "Created" (Criado com sucesso) e devolve o item recém-criado
      return res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error('Erro ao criar transação:', error);
      return res.status(500).json({ erro: 'Erro interno ao salvar transação.' });
    }
  }
    // FUNÇÃO 3: Calcular total de entradas, saídas e saldo (GET)
  async resumo(req: Request, res: Response) {
    try {
      // O SQL faz a soma condicional direto no banco de dados (muito mais rápido que somar no JS)
      // COALESCE(..., 0) garante que se não houver nenhuma transação, retorne 0 em vez de null
      const query = `
        SELECT
          COALESCE(SUM(CASE WHEN tipo = 'entrada' THEN valor ELSE 0 END), 0) AS total_entradas,
          COALESCE(SUM(CASE WHEN tipo = 'saida' THEN valor ELSE 0 END), 0) AS total_saidas
        FROM transacoes
      `;

      const result = await pool.query(query);

      // O PostgreSQL devolve valores NUMERIC como texto para não perder centavos; convertemos com Number()
      const totalEntradas = Number(result.rows[0].total_entradas);
      const totalSaidas = Number(result.rows[0].total_saidas);
      const saldo = totalEntradas - totalSaidas;

      return res.status(200).json({
        total_entradas: totalEntradas,
        total_saidas: totalSaidas,
        saldo: saldo
      });
    } catch (error) {
      console.error('Erro ao calcular resumo:', error);
      return res.status(500).json({ erro: 'Erro interno ao calcular resumo financeiro.' });
    }
  }

  // FUNÇÃO 4: Excluir uma transação pelo ID (DELETE)
  async excluir(req: Request, res: Response) {
    try {
      // Pega o ":id" que vem na URL (ex: /transacoes/1 -> id = "1")
      const { id } = req.params;

      // Deleta no banco e pede para retornar o item deletado (RETURNING *) para sabermos se ele existia
      const result = await pool.query('DELETE FROM transacoes WHERE id = $1 RETURNING *', [id]);

      // Se rowCount for 0, significa que ninguém tinha aquele ID
      if (result.rowCount === 0) {
        return res.status(404).json({ erro: 'Transação não encontrada.' });
      }

      return res.status(200).json({ mensagem: 'Transação excluída com sucesso!' });
    } catch (error) {
      console.error('Erro ao excluir transação:', error);
      return res.status(500).json({ erro: 'Erro interno ao excluir transação.' });
    }
  }
}

import { Router } from 'express';
import { TransacaoController } from '../controllers/transacaocontroller';

const router = Router();
const transacaoController = new TransacaoController();

// Quando alguém acessar GET /transacoes -> chama o método listar
router.get('/transacoes', (req, res) => transacaoController.listar(req, res));

// Quando alguém enviar dados via POST /transacoes -> chama o método criar
router.post('/transacoes', (req, res) => transacaoController.criar(req, res));


// Quando alguém acessar GET /transacoes/resumo -> chama o método resumo
router.get('/transacoes/resumo', (req, res) => transacaoController.resumo(req, res));

// Quando alguém acessar DELETE /transacoes/:id -> chama o método excluir
router.delete('/transacoes/:id', (req, res) => transacaoController.excluir(req, res));

export default router;

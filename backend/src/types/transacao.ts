// Define que o campo "tipo" só pode receber essas duas palavras exatas (evita erro de digitação)
export type TipoTransacao = 'entrada' | 'saida';

// Molde completo de uma transação que vem do banco de dados
export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  categoria: string;
  data_transacao: string;
}

// Molde dos dados que o Front-end envia para CRIAR uma transação (ainda não tem "id")
export interface NovaTransacaoDTO {
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  categoria: string;
  data_transacao?: string; // O "?" indica que é opcional (se não vier, o banco usa a data de hoje)
}

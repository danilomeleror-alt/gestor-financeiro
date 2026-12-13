const API_URL = 'http://localhost:3000';

const form = document.getElementById('form-transacao');
const listaTransacoes = document.getElementById('lista-transacoes');
const contadorItens = document.getElementById('contador-itens');
const statusApi = document.getElementById('status-api');

function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function formatarData(dataISO) {
  if (!dataISO) return '-';
  const data = new Date(dataISO);
  return data.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

async function carregarResumo() {
  const resposta = await fetch(`${API_URL}/transacoes/resumo`);
  const resumo = await resposta.json();

  document.getElementById('total-entradas').textContent = formatarMoeda(resumo.total_entradas);
  document.getElementById('total-saidas').textContent = formatarMoeda(resumo.total_saidas);

  const elSaldo = document.getElementById('saldo-total');
  elSaldo.textContent = formatarMoeda(resumo.saldo);
  elSaldo.style.color = resumo.saldo < 0 ? '#ef4444' : '#f9fafb';
}

async function carregarTransacoes() {
  try {
    const resposta = await fetch(`${API_URL}/transacoes`);
    const transacoes = await resposta.json();

    statusApi.textContent = 'API Online';
    contadorItens.textContent = `${transacoes.length} registro(s)`;

    if (transacoes.length === 0) {
      listaTransacoes.innerHTML = `
        <tr>
          <td colspan="5" class="empty-state">Nenhuma transação cadastrada ainda.</td>
        </tr>
      `;
      return;
    }

    listaTransacoes.innerHTML = transacoes.map((item) => {
      const classeValor = item.tipo === 'entrada' ? 'valor-entrada' : 'valor-saida';
      const sinal = item.tipo === 'entrada' ? '+' : '-';

      return `
        <tr>
          <td><strong>${item.descricao}</strong></td>
          <td><span class="tag-categoria">${item.categoria}</span></td>
          <td>${formatarData(item.data_transacao)}</td>
          <td class="${classeValor}">${sinal} ${formatarMoeda(item.valor)}</td>
          <td>
            <button class="btn-delete" onclick="deletarTransacao(${item.id})">Excluir</button>
          </td>
        </tr>
      `;
    }).join('');
  } catch (erro) {
    statusApi.textContent = 'API Offline';
    statusApi.style.color = '#ef4444';
    statusApi.style.background = 'rgba(239, 68, 68, 0.14)';
  }
}

async function atualizarTela() {
  await Promise.all([carregarResumo(), carregarTransacoes()]);
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const novaTransacao = {
    descricao: document.getElementById('descricao').value,
    valor: Number(document.getElementById('valor').value),
    tipo: document.getElementById('tipo').value,
    categoria: document.getElementById('categoria').value,
    data_transacao: document.getElementById('data_transacao').value || undefined
  };

  const resposta = await fetch(`${API_URL}/transacoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(novaTransacao)
  });

  if (resposta.ok) {
    form.reset();
    await atualizarTela();
  } else {
    const erro = await resposta.json();
    alert(erro.erro || 'Erro ao salvar transação.');
  }
});

async function deletarTransacao(id) {
  const resposta = await fetch(`${API_URL}/transacoes/${id}`, {
    method: 'DELETE'
  });

  if (resposta.ok) {
    await atualizarTela();
  }
}

// Carrega os dados assim que a página abre
atualizarTela();

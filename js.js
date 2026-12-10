let carrinho = [];

const botoesPedir = document.querySelectorAll('.botao');
const textoCarrinho = document.querySelector('.carrinho h4');
const botaoFlutuanteCarrinho = document.querySelector('.carrinho');

const tela = document.querySelector('.tela') || document.getElementById('carrinho');
const botaoFechar = document.querySelector('.fechar-btn');
const containerItens = document.getElementById('itens-do-carrinho');
const valorTT = document.getElementById('valor-total');
const botaoFinalizarPedido = document.querySelector('.botao-finalizar');
const botaoCancelarPedido = document.querySelector('.botao-cancelar')

botoesPedir.forEach(botao => {
    botao.addEventListener('click', (evento) => {
        const card = evento.target.closest('.card');
        const nomeProduto = card.querySelector('h3').textContent.trim();
        const precoTexto = card.querySelector('.preco').textContent;
        const precoNumero = parseFloat(precoTexto.replace('R$', '').trim());

        adicionarAoCarrinho(nomeProduto, precoNumero);
    });
});

function adicionarAoCarrinho(nome, preco) {
    const itemExistente = carrinho.find(item => item.nome === nome);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ nome: nome, preco: preco, quantidade: 1 });
    }

    atualizarInterfaceCarrinho();
}

function atualizarInterfaceCarrinho() {
    const totalItens = carrinho.reduce((acumulador, item) => acumulador + item.quantidade, 0);
    const valorTotal = carrinho.reduce((acumulador, item) => acumulador + (item.preco * item.quantidade), 0);

    if (totalItens > 0) {
        textoCarrinho.textContent = `Carrinho (${totalItens})`;
    } else {
        textoCarrinho.textContent = 'Carrinho';
    }

    if (valorTT) {
        valorTT.textContent = `R$ ${valorTotal.toFixed(2)}`;
    }

    renderizarItens();
}


function renderizarItens() {
    if (!containerItens) return;
    
    containerItens.innerHTML = ''; 

    if (carrinho.length === 0) {
        containerItens.innerHTML = '<p style="text-align:center; color:#999; margin: 20px 0;">Seu carrinho está vazio.</p>';
        return;
    }

    carrinho.forEach((item, index) => {
        const linha = document.createElement('div');
        linha.classList.add('item-carrinho-linha');

        linha.innerHTML = `
            <div class="item-info">
                <h4>${item.nome}</h4>
                <span>R$ ${(item.preco * item.quantidade).toFixed(2)}</span>
            </div>
            <div class="item-acoes">
                <button onclick="alterarQuantidade(${index}, -1)">-</button>
                <span>${item.quantidade}</span>
                <button onclick="alterarQuantidade(${index}, 1)">+</button>
            </div>
        `;
        containerItens.appendChild(linha);
    });
}


window.alterarQuantidade = function(index, mudanca) {
    carrinho[index].quantidade += mudanca;

    if (carrinho[index].quantidade <= 0) {
        carrinho.splice(index, 1);
    }

    atualizarInterfaceCarrinho();
};


botaoFlutuanteCarrinho.addEventListener('click', () => {
    atualizarInterfaceCarrinho(); 
    if (tela) tela.classList.add('ativo');
});

if (botaoFechar) {
    botaoFechar.addEventListener('click', () => {
        tela.classList.remove('ativo');
    });
}

if (tela) {
    tela.addEventListener('click', (evento) => {
        if (evento.target === modal) {
            modal.classList.remove('ativo');
        }
    });
}


if (botaoFinalizarPedido) {
    botaoFinalizarPedido.addEventListener('click', () => {
        if (carrinho.length === 0) {
            alert('Seu carrinho está vazio! Adicione pelo menos um lanche antes de finalizar.');
            return;
        }

        alert('Pedido finalizado!');

        carrinho = [];

        atualizarInterfaceCarrinho();

        if (tela) tela.classList.remove('ativo');
    });
}

if (botaoCancelarPedido) {
    botaoCancelarPedido.addEventListener('click', () => {
        if (carrinho.length === 0) {
            alert('Seu carrinho está vazio!.');
            return;
        }

        alert('Pedido cancelado!')

        carrinho = [];

        atualizarInterfaceCarrinho()

        if (tela) tela.classList.remove('ativo');
    });
}

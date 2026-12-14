let carrinho = JSON.parse(localStorage.getItem('carrinhoTudoLanches')) || [];

const botoesPedir = document.querySelectorAll('.botao');
const textoCarrinho = document.querySelector('.carrinho h4');
const botaoFlutuanteCarrinho = document.querySelector('.carrinho');

const tela = document.querySelector('.tela') || document.getElementById('carrinho');
const botaoFechar = document.querySelector('.fechar-btn');
const containerItens = document.getElementById('itens-do-carrinho');
const valorTT = document.getElementById('valor-total');
const botaoFinalizarPedido = document.querySelector('.botao-finalizar');
const botaoCancelarPedido = document.querySelector('.botao-cancelar');

function salvarCarrinho() {
    localStorage.setItem('carrinhoTudoLanches', JSON.stringify(carrinho));
}

botoesPedir.forEach(botao => {
    botao.addEventListener('click', (evento) => {
        const card = evento.target.closest('.card');
        if (!card) return;

        const nomeProduto = card.querySelector('h3').textContent.trim();
        const precoTexto = card.querySelector('.preco').textContent;
        const precoNumero = parseFloat(precoTexto.replace('R$', '').replace(',', '.').trim());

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

    salvarCarrinho();
    atualizarInterfaceCarrinho();
}

function atualizarInterfaceCarrinho() {
    const totalItens = carrinho.reduce((acumulador, item) => acumulador + item.quantidade, 0);
    const valorTotal = carrinho.reduce((acumulador, item) => acumulador + (item.preco * item.quantidade), 0);

    if (textoCarrinho) {
        textoCarrinho.textContent = totalItens > 0 ? `Carrinho (${totalItens})` : 'Carrinho';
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

    salvarCarrinho();
    atualizarInterfaceCarrinho();
};

if (botaoFlutuanteCarrinho) {
    botaoFlutuanteCarrinho.addEventListener('click', () => {
        atualizarInterfaceCarrinho(); 
        if (tela) tela.classList.add('ativo');
    });
}

if (botaoFechar) {
    botaoFechar.addEventListener('click', () => {
        if (tela) tela.classList.remove('ativo');
    });
}

if (tela) {
    tela.addEventListener('click', (evento) => {
        if (evento.target === tela) {
            tela.classList.remove('ativo');
        }
    });
}

if (botaoFinalizarPedido) {
    botaoFinalizarPedido.addEventListener('click', () => {
        if (carrinho.length === 0) {
            alert('Seu carrinho está vazio! Adicione pelo menos um item antes de finalizar.');
            return;
        }

        alert('Pedido finalizado!');
        carrinho = [];
        salvarCarrinho();
        atualizarInterfaceCarrinho();
        if (tela) tela.classList.remove('ativo');
    });
}

if (botaoCancelarPedido) {
    botaoCancelarPedido.addEventListener('click', () => {
        if (carrinho.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }

        alert('Pedido cancelado!');
        carrinho = [];
        salvarCarrinho();
        atualizarInterfaceCarrinho();
        if (tela) tela.classList.remove('ativo');
    });
}

const btnAlternarMenu = document.getElementById('btn-alternar-menu');
const menuPaginas = document.getElementById('menu-paginas');
const menuSubcategorias = document.getElementById('menu-subcategorias');

if (btnAlternarMenu && menuPaginas && menuSubcategorias) {
    btnAlternarMenu.addEventListener('click', () => {
        const paginasAbertas = !menuPaginas.classList.contains('menu-oculto');

        if (paginasAbertas) {
            menuPaginas.classList.add('menu-oculto');
            menuSubcategorias.classList.remove('menu-oculto');
            btnAlternarMenu.textContent = '⇄ Outras Páginas';
        } else {
            menuPaginas.classList.remove('menu-oculto');
            menuSubcategorias.classList.add('menu-oculto');
            btnAlternarMenu.textContent = '⇄ Categorias';
        }
    });
}

atualizarInterfaceCarrinho();

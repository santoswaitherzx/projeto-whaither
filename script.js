let carrinho = [];
let modoBolsasAtivo = false;

// ================= TELA DE BOAS-VINDAS =================
function fecharBoasVindas() {
    const popup = document.getElementById('popup-boas-vindas');
    if (popup) {
        popup.classList.remove('ativo');
    }
}

function fecharBoasVindasFora(event) {
    if (event.target.id === 'popup-boas-vindas') {
        fecharBoasVindas();
    }
}

// ================= ALTERNAR LOJA (WHAITHER / SHOPPING DAS BOLSAS) =================
function alternarLoja() {
    const topoSite = document.getElementById('topo-site');
    const logoSite = document.getElementById('logo-site');
    const btnAlternar = document.getElementById('btn-alternar-loja');
    const menuCategorias = document.getElementById('menu-categorias');
    const banner = document.querySelector('.banner');
    const tituloBanner = document.getElementById('titulo-banner');
    const subtituloBanner = document.getElementById('subtitulo-banner');
    const cards = document.querySelectorAll('.produto-card');

    modoBolsasAtivo = !modoBolsasAtivo;

    if (modoBolsasAtivo) {
        topoSite.style.backgroundColor = '#800040';
        logoSite.innerText = '👜 SHOPPING DAS BOLSAS';
        btnAlternar.innerText = '⬅ Voltar para WHAITHER';
        btnAlternar.style.backgroundColor = '#111111';
        
        banner.classList.add('modo-bolsas');
        tituloBanner.innerText = '👜 Shopping das Bolsas';
        subtituloBanner.innerText = 'Estilo, elegância e modelos exclusivos.';
        menuCategorias.style.display = 'none';

        cards.forEach(card => {
            if (card.getAttribute('data-categoria') === 'bolsas') {
                card.classList.remove('escondido');
            } else {
                card.classList.add('escondido');
            }
        });
    } else {
        topoSite.style.backgroundColor = '#111111';
        logoSite.innerText = 'WHAITHER';
        btnAlternar.innerText = '👜 Shopping das Bolsas';
        btnAlternar.style.backgroundColor = '#800040';

        banner.classList.remove('modo-bolsas');
        tituloBanner.innerText = 'WHAITHER Store';
        subtituloBanner.innerText = 'Tudo que você precisa.';
        menuCategorias.style.display = 'flex';

        const botoes = document.querySelectorAll('.aba-btn');
        botoes.forEach(btn => btn.classList.remove('ativo'));
        botoes[0].classList.add('ativo');

        cards.forEach(card => card.classList.remove('escondido'));
    }
}

// ================= FILTRO DE CATEGORIAS =================
function filtrarCategoria(categoria, botaoClicado) {
    const botoes = document.querySelectorAll('.aba-btn');
    botoes.forEach(btn => btn.classList.remove('ativo'));
    botaoClicado.classList.add('ativo');

    const cards = document.querySelectorAll('.produto-card');
    cards.forEach(card => {
        const categoriaCard = card.getAttribute('data-categoria');
        if (categoria === 'todos' || categoriaCard === categoria) {
            card.classList.remove('escondido');
        } else {
            card.classList.add('escondido');
        }
    });
}
// ================= ALTERNAR LOJA (WHAITHER / SHOPPING DAS BOLSAS) =================
function alternarLoja() {
    const topoSite = document.getElementById('topo-site');
    const logoSite = document.getElementById('logo-site');
    const btnAlternar = document.getElementById('btn-alternar-loja');
    const menuCategorias = document.getElementById('menu-categorias');
    const menuBolsas = document.getElementById('menu-categorias-bolsas');
    const banner = document.querySelector('.banner');
    const tituloBanner = document.getElementById('titulo-banner');
    const subtituloBanner = document.getElementById('subtitulo-banner');
    const cards = document.querySelectorAll('.produto-card');

    modoBolsasAtivo = !modoBolsasAtivo;

    if (modoBolsasAtivo) {
        topoSite.style.backgroundColor = '#800040';
        logoSite.innerText = '👜 SHOPPING DAS BOLSAS';
        btnAlternar.innerText = '⬅ Voltar para WHAITHER';
        btnAlternar.style.backgroundColor = '#111111';
        
        banner.classList.add('modo-bolsas');
        tituloBanner.innerText = '👜 Shopping das Bolsas';
        subtituloBanner.innerText = 'Estilo, elegância e modelos exclusivos.';
        
        menuCategorias.style.display = 'none';
        menuBolsas.style.display = 'flex';

        // Reseta aba ativa das bolsas para "Todas as Bolsas"
        const botoesBolsas = menuBolsas.querySelectorAll('.aba-btn');
        botoesBolsas.forEach(btn => btn.classList.remove('ativo'));
        botoesBolsas[0].classList.add('ativo');

        cards.forEach(card => {
            if (card.getAttribute('data-categoria') === 'bolsas') {
                card.classList.remove('escondido');
            } else {
                card.classList.add('escondido');
            }
        });
    } else {
        topoSite.style.backgroundColor = '#111111';
        logoSite.innerText = 'WHAITHER';
        btnAlternar.innerText = '👜 Shopping das Bolsas';
        btnAlternar.style.backgroundColor = '#800040';

        banner.classList.remove('modo-bolsas');
        tituloBanner.innerText = 'WHAITHER Store';
        subtituloBanner.innerText = 'Tudo que você precisa.';
        
        menuCategorias.style.display = 'flex';
        menuBolsas.style.display = 'none';

        const botoes = menuCategorias.querySelectorAll('.aba-btn');
        botoes.forEach(btn => btn.classList.remove('ativo'));
        botoes[0].classList.add('ativo');

        cards.forEach(card => card.classList.remove('escondido'));
    }
}

// ================= FILTRO EXCLUSIVO DAS BOLSAS =================
function filtrarBolsas(subcategoria, botaoClicado) {
    const botoes = document.querySelectorAll('#menu-categorias-bolsas .aba-btn');
    botoes.forEach(btn => btn.classList.remove('ativo'));
    botaoClicado.classList.add('ativo');

    const cards = document.querySelectorAll('.produto-card');
    cards.forEach(card => {
        const ehBolsa = card.getAttribute('data-categoria') === 'bolsas';
        const subCard = card.getAttribute('data-subcategoria');

        if (ehBolsa && (subcategoria === 'todos' || subCard === subcategoria)) {
            card.classList.remove('escondido');
        } else {
            card.classList.add('escondido');
        }
    });
}

// ================= MODAL DE DETALHES DO PRODUTO (LENDO ARQUIVO .TXT) =================
async function abrirDetalhesProduto(elementoClicado) {
    const card = elementoClicado.closest('.produto-card');
    if (!card) return;

    const imagem = card.querySelector('img').src;
    const titulo = card.querySelector('h3').innerText;
    const precoTexto = card.querySelector('.preco').innerText;
    const caminhoArquivo = card.getAttribute('data-arquivo');

    const precoNumerico = parseFloat(
        precoTexto.replace('R$', '').replace(/\./g, '').replace(',', '.').trim()
    );

    document.getElementById('modal-img').src = imagem;
    document.getElementById('modal-titulo').innerText = titulo;
    document.getElementById('modal-preco').innerText = precoTexto;
    document.getElementById('modal-descricao').innerText = "Carregando descrição...";

    const btnComprarModal = document.getElementById('modal-btn-comprar');
    btnComprarModal.onclick = function () {
        adicionarAoCarrinho(titulo, precoNumerico);
        fecharDetalhesProduto();
    };

    document.getElementById('modal-produto').classList.add('ativo');

    if (caminhoArquivo) {
        try {
            const resposta = await fetch(caminhoArquivo);
            if (!resposta.ok) throw new Error();
            const textoArquivo = await resposta.text();
            document.getElementById('modal-descricao').innerText = textoArquivo;
        } catch (erro) {
            document.getElementById('modal-descricao').innerText = "Produto de alta qualidade disponível na WHAITHER Store.";
        }
    }
}

function fecharDetalhesProduto() {
    document.getElementById('modal-produto').classList.remove('ativo');
}

function fecharModalFora(event) {
    if (event.target.id === 'modal-produto') {
        fecharDetalhesProduto();
    }
}

// ================= CARRINHO DE COMPRAS =================
function alternarCarrinho() {
    const aba = document.getElementById('aba-carrinho');
    if (aba) aba.classList.toggle('aberto');
}

function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById('lista-itens');
    const contador = document.getElementById('contador-carrinho');
    const totalElemento = document.getElementById('valor-total');

    if (!lista) return;

    lista.innerHTML = '';
    let total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.nome} - R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
            <button onclick="removerItem(${index})" style="color:red; border:none; background:none; cursor:pointer;">Remover</button>
        `;
        lista.appendChild(li);
    });

    contador.innerText = carrinho.length;
    totalElemento.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer um pedido na *WHAITHER Store*:%0A%0A";
    let total = 0;

    carrinho.forEach(item => {
        mensagem += `- ${item.nome} (R$ ${item.preco.toFixed(2).replace('.', ',')})%0A`;
        total += item.preco;
    });

    mensagem += `%0A*Total: R$ ${total.toFixed(2).replace('.', ',')}*`;

    const telefone = "5541988966558"; 
    window.open(`https://wa.me/${telefone}?text=${mensagem}`, '_blank');
}

// ================= SISTEMA DE AVALIAÇÃO (ESTILO PRINCIPAL) =================
let notaEscolhida = 0;
let avaliacoes = JSON.parse(localStorage.getItem('avaliacoes_whaither')) || [];

function selecionarEstrela(nota) {
    notaEscolhida = nota;
    const botoes = document.querySelectorAll('#estrelas-clique button');
    botoes.forEach((btn, index) => {
        if (index < nota) {
            btn.classList.add('selecionada');
        } else {
            btn.classList.remove('selecionada');
        }
    });
}

function enviarAvaliacao() {
    const nomeInput = document.getElementById('nome-avaliador');
    const comentarioInput = document.getElementById('comentario-avaliador');

    const nome = nomeInput.value.trim();
    const comentario = comentarioInput.value.trim();

    if (notaEscolhida === 0) {
        alert("Por favor, clique nas estrelas para escolher uma nota de 1 a 5!");
        return;
    }
    if (nome === "" || comentario === "") {
        alert("Por favor, preencha seu nome e um breve comentário.");
        return;
    }

    avaliacoes.unshift({ nome, nota: notaEscolhida, comentario });
    localStorage.setItem('avaliacoes_whaither', JSON.stringify(avaliacoes));

    nomeInput.value = "";
    comentarioInput.value = "";
    selecionarEstrela(0);

    atualizarPainelAvaliacoes();
    alert("Obrigado! Sua avaliação foi publicada com sucesso.");
}

function deletarAvaliacao(index) {
    avaliacoes.splice(index, 1);
    localStorage.setItem('avaliacoes_whaither', JSON.stringify(avaliacoes));
    atualizarPainelAvaliacoes();
}

function atualizarPainelAvaliacoes() {
    const total = avaliacoes.length;

    const contadorTopo = document.getElementById('contador-avaliacoes');
    if (contadorTopo) {
        contadorTopo.innerText = total;
    }

    const mediaGeralEl = document.getElementById('media-geral');
    if (!mediaGeralEl) return;

    let soma = 0;
    const contagem = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    avaliacoes.forEach(av => {
        soma += av.nota;
        contagem[av.nota]++;
    });

    const media = total > 0 ? (soma / total).toFixed(1) : "0.0";
    mediaGeralEl.innerText = media;
    document.getElementById('total-avaliacoes').innerText = `Baseado em ${total} avaliações`;

    for (let i = 1; i <= 5; i++) {
        const percentual = total > 0 ? (contagem[i] / total) * 100 : 0;
        document.getElementById(`barra-${i}`).style.width = `${percentual}%`;
        document.getElementById(`qtd-${i}`).innerText = contagem[i];
    }

    const lista = document.getElementById('lista-comentarios');
    lista.innerHTML = '';

    if (total === 0) {
        lista.innerHTML = '<p style="text-align:center; color:#777;">Nenhuma avaliação ainda. Seja o primeiro a avaliar!</p>';
        return;
    }

    avaliacoes.forEach((av, index) => {
        const estrelasTexto = '★'.repeat(av.nota) + '☆'.repeat(5 - av.nota);
        const div = document.createElement('div');
        div.className = 'comentario-item';
        div.innerHTML = `
            <div class="comentario-topo">
                <div>
                    <span>${av.nome}</span>
                    <span class="comentario-estrelas">${estrelasTexto}</span>
                </div>
                <button type="button" class="btn-excluir-avaliacao" onclick="deletarAvaliacao(${index})">Excluir</button>
            </div>
            <p>${av.comentario}</p>
        `;
        lista.appendChild(div);
    });
}

atualizarPainelAvaliacoes();
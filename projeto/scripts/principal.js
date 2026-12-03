// Menu responsivo

const menu = document.querySelector("#menu");
const navegacao = document.querySelector("#navegacao");

function alternarMenu() {
    const aberto = navegacao.classList.toggle("aberto");

    menu.textContent = aberto ? "✕" : "☰";

    menu.setAttribute("aria-expanded", `${aberto}`);

    menu.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );
}

if (menu && navegacao) {
    menu.addEventListener("click", alternarMenu);
}

// Informações do rodapé

function atualizarRodape() {
    const ano = document.querySelector("#ano");
    const ultimaModificacao = document.querySelector("#ultimaModificacao");

    if (ano) {
        ano.textContent = `${new Date().getFullYear()}`;
    }

    if (ultimaModificacao) {
        ultimaModificacao.textContent =
            `Última modificação: ${document.lastModified}`;
    }
}

atualizarRodape();


const servicos = [
    {
        nome: "Casamentos",
        categoria: "casamento",
        imagem: "imagens/casamento.webp",
        descricao: "Planejamento e organização para tornar seu grande dia inesquecível."
    },
    {
        nome: "Festas de 15 anos",
        categoria: "quinze-anos",
        imagem: "imagens/quinze-anos.webp",
        descricao: "Celebrações personalizadas para realizar os sonhos da debutante."
    },
    {
        nome: "Eventos especiais",
        categoria: "eventos",
        imagem: "imagens/eventos.webp",
        descricao: "Organização de eventos com dedicação e atenção a cada detalhe."
    }
];

function exibirServicos(categoria) {
    const lista = document.querySelector("#lista-servicos");

    if (!lista) {
        return;
    }

    const filtrados = categoria === "todos"
        ? servicos
        : servicos.filter(servico => servico.categoria === categoria);

    lista.innerHTML = filtrados.map(servico => `
        <article class="card">
            <img src="${servico.imagem}"
                 alt="${servico.nome}"
                 loading="lazy">

            <h3>${servico.nome}</h3>

            <p>${servico.descricao}</p>

            <a href="contato.html">Solicite seu orçamento</a>
        </article>
    `).join("");
}

const botoesFiltros = document.querySelectorAll(".filtros button");

function selecionarCategoria(categoria) {
    exibirServicos(categoria);

    botoesFiltros.forEach(botao => {
        const ativo = botao.dataset.categoria === categoria;

        botao.classList.toggle("ativo", ativo);
        botao.setAttribute("aria-pressed", `${ativo}`);
    });

    localStorage.setItem("categoriaSelecionada", categoria);
}

if (botoesFiltros.length > 0) {

    const categoriaSalva =
        localStorage.getItem("categoriaSelecionada") || "todos";

    selecionarCategoria(categoriaSalva);

    botoesFiltros.forEach(botao => {
        botao.addEventListener("click", () => {
            selecionarCategoria(botao.dataset.categoria);
        });
    });
}

// Formulário de contato

const formulario = document.querySelector("#formulario-contato");

function confirmarSolicitacao(evento) {
    evento.preventDefault();

    const nome = document.querySelector("#nome").value;
    const confirmacao = document.querySelector("#mensagem-confirmacao");

    confirmacao.textContent =
        `${nome}, seu formulário foi preenchido com sucesso! Esta é uma demonstração e nenhum dado foi enviado.`;

    formulario.reset();
}

if (formulario) {
    formulario.addEventListener("submit", confirmarSolicitacao);
}
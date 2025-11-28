let cardContainer = document.querySelector(".card-container");
let logoContainer = document.querySelector(".logo-container");
let campoBusca = document.querySelector("input[type='search']");
let dados = [];

async function carregarDados() {
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }
}

async function iniciarBusca() {
    // Garante que os dados foram carregados
    await carregarDados();

    // Oculta os logos ao iniciar a busca
    if (logoContainer) {
        logoContainer.style.display = 'none';
    }
    cardContainer.style.display = 'flex';
    
    const termoBusca = campoBusca.value.toLowerCase();

    const dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) || 
               dado.descricao.toLowerCase().includes(termoBusca);
    });

    if (termoBusca.trim() === '') {
        cardContainer.innerHTML = "";
        cardContainer.style.display = 'none';
        logoContainer.style.display = 'flex';
    } else {
        renderizarCards(dadosFiltrados);
    }
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba Mais</a>
        `
        cardContainer.appendChild(article);  
    }
}

function renderizarLogos(dados) {
    if (!logoContainer) return;
    logoContainer.innerHTML = "";
    for (let dado of dados) {
        let img = document.createElement("img");
        // Converte o nome para um formato de arquivo (ex: "Louis Vuitton" -> "louis-vuitton.png")
        let nomeArquivo = dado.nome.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-') + '.png';
        img.src = `images/${nomeArquivo}`;
        img.alt = `Logo ${dado.nome}`;
        img.classList.add("logo-marca");

        img.addEventListener('click', () => {
            if (logoContainer) {
                logoContainer.style.display = 'none';
            }
            renderizarCards([dado]);
            cardContainer.style.display = 'flex';
            document.getElementById('cards')?.scrollIntoView({ behavior: 'smooth' });
        });

        logoContainer.appendChild(img);
    }
}

async function inicializar() {
    await carregarDados();
    renderizarLogos(dados);
    cardContainer.style.display = 'none'; // Esconde os cards inicialmente

    // Adiciona evento para limpar a busca e mostrar os logos novamente
    campoBusca.addEventListener('input', (e) => {
        if (e.target.value.trim() === '') {
            iniciarBusca();
        }
    });
}

inicializar();
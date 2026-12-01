const botaoTema = document.getElementById('botao-tema');

function aplicarTemaSalvo() {
    const temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'escuro') {
        document.body.classList.add('modo-escuro');
        botaoTema.textContent = 'Modo Claro';
    }
}

botaoTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-escuro');
    const escuroAtivo = document.body.classList.contains('modo-escuro');
    botaoTema.textContent = escuroAtivo ? 'Modo Claro' : 'Modo Escuro';
    localStorage.setItem('tema', escuroAtivo ? 'escuro' : 'claro');
});

function atualizarBoasVindas() {
    const elementoBoasVindas = document.getElementById('mensagem-boas-vindas');
    const hora = new Date().getHours();
    let saudacao = 'Olá';

    if (hora >= 5 && hora < 12) {
        saudacao = 'Bom dia';
    } else if (hora >= 12 && hora < 18) {
        saudacao = 'Boa tarde';
    } else {
        saudacao = 'Boa noite';
    }

    elementoBoasVindas.textContent = `${saudacao}! Seja muito bem-vindo(a) ao meu portfólio interativo.`;
}

function atualizarDataHora() {
    const elementoDataHora = document.getElementById('data-hora');
    const agora = new Date();
    const opcoes = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    elementoDataHora.textContent = agora.toLocaleDateString('pt-BR', opcoes);
}

async function carregarRepositoriosGitHub(usuario = 'NelsinhoSSS') {
    const statusEl = document.getElementById('status-repositorios');
    const listaEl = document.getElementById('lista-repositorios');

    try {
        const resposta = await fetch(`https://api.github.com/users/${usuario}/repos?sort=updated&per_page=6`);
        if (!resposta.ok) {
            throw new Error('Falha ao consultar a API do GitHub.');
        }

        const repos = await resposta.json();
        listaEl.innerHTML = '';

        if (!Array.isArray(repos) || repos.length === 0) {
            statusEl.textContent = 'Nenhum repositório público encontrado no momento.';
            return;
        }

        statusEl.textContent = `Exibindo ${repos.length} repositórios públicos de ${usuario}:`;

        repos.forEach(repo => {
            const item = document.createElement('li');
            item.className = 'cartao';

            const titulo = document.createElement('h3');
            titulo.textContent = repo.name;

            const desc = document.createElement('p');
            desc.textContent = repo.description || 'Repositório público no GitHub.';

            const link = document.createElement('a');
            link.href = repo.html_url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'Abrir no GitHub';

            item.appendChild(titulo);
            item.appendChild(desc);
            item.appendChild(link);
            listaEl.appendChild(item);
        });
    } catch (erro) {
        statusEl.textContent = 'Não foi possível carregar os repositórios da API no momento.';
    }
}

const formContato = document.getElementById('form-contato');

formContato.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');

    const erroNome = document.getElementById('erro-nome');
    const erroEmail = document.getElementById('erro-email');
    const erroMensagem = document.getElementById('erro-mensagem');
    const confirmacao = document.getElementById('confirmacao');

    let valido = true;
    confirmacao.textContent = '';

    if (nome.value.trim().length < 3) {
        erroNome.textContent = 'O nome deve ter pelo menos 3 caracteres.';
        valido = false;
    } else {
        erroNome.textContent = '';
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email.value.trim())) {
        erroEmail.textContent = 'Digite um endereço de e-mail válido.';
        valido = false;
    } else {
        erroEmail.textContent = '';
    }

    if (mensagem.value.trim().length < 10) {
        erroMensagem.textContent = 'A mensagem deve conter no mínimo 10 caracteres.';
        valido = false;
    } else {
        erroMensagem.textContent = '';
    }

    if (valido) {
        confirmacao.textContent = 'Mensagem enviada com sucesso! Obrigado pelo contato.';
        formContato.reset();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    aplicarTemaSalvo();
    atualizarBoasVindas();
    atualizarDataHora();
    setInterval(atualizarDataHora, 1000);
    carregarRepositoriosGitHub('NelsinhoSSS');
});
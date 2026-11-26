let usuario = {
  nome: 'Estudante Inatel',
  email: 'estudante@example.com',
  matricula: '637',
  curso: 'Engenharia de Software',
  acessibilidade: false
};

let logado = true;
let vagaSelecionada = null;
let candidaturas = JSON.parse(localStorage.getItem('candidaturas-inatel') || '[]');
let filtros = { area: '', modalidade: '', cidade: '' };

const vagas = [
  {
    id: 1,
    titulo: 'Estágio em Dev Web',
    empresa: 'Empresa parceira A',
    area: 'Tecnologia',
    modalidade: 'Híbrido',
    cidade: 'Santa Rita do Sapucaí',
    atividades: 'Desenvolver aplicações web e colaborar na manutenção de sistemas.',
    requisitos: 'Cursar Engenharia de Software e ter conhecimentos em HTML, CSS e JavaScript.',
    beneficios: 'Bolsa de estágio e auxílio-transporte.'
  },
  {
    id: 2,
    titulo: 'Estágio em Testes de Software',
    empresa: 'Empresa parceira B',
    area: 'Tecnologia',
    modalidade: 'Remoto',
    cidade: 'Remoto',
    atividades: 'Executar testes, registrar defeitos e acompanhar correções.',
    requisitos: 'Conhecimentos básicos de programação e atenção aos detalhes.',
    beneficios: 'Bolsa de estágio e auxílio-internet.'
  },
  {
    id: 3,
    titulo: 'Estágio em Suporte de TI',
    empresa: 'Empresa parceira C',
    area: 'TI',
    modalidade: 'Presencial',
    cidade: 'Pouso Alegre',
    atividades: 'Auxiliar usuários e realizar manutenção de equipamentos.',
    requisitos: 'Conhecimentos de redes e sistemas operacionais.',
    beneficios: 'Bolsa de estágio e auxílio-alimentação.'
  },
  {
    id: 4,
    titulo: 'Estágio em Automação',
    empresa: 'Empresa parceira D',
    area: 'Engenharia',
    modalidade: 'Presencial',
    cidade: 'Santa Rita do Sapucaí',
    atividades: 'Acompanhar testes de equipamentos e projetos de automação.',
    requisitos: 'Conhecimentos básicos de eletrônica e lógica de programação.',
    beneficios: 'Bolsa de estágio e auxílio-transporte.'
  }
];

const aulas = [
  { disciplina: 'S05 - Interface Homem-máquina', local: 'P1-S17', horario: '10:00', prova: '', frequencia: '10/25', nota: 10 },
  { disciplina: 'E01 - Circuitos Elétricos em Corrente Contínua', local: 'P1-S17', horario: '10:00', prova: '12/05', frequencia: '10/25', nota: 5 },
  { disciplina: 'M02 - Álgebra e Geometria Analítica', local: 'P1-S17', horario: '10:00', prova: '12/05', frequencia: '10/25', nota: 7 }
];

const eventos = [
  {
    titulo: 'Semana do Software 2025',
    data: '12/05 às 10:00',
    local: 'Salão de Eventos',
    descricao: 'Palestras, workshops e atividades de tecnologia.',
    imagem: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800&h=400'
  },
  {
    titulo: 'Workshop de IoT',
    data: '12/01 às 08:00',
    local: 'Laboratório CS&I',
    descricao: 'Internet das Coisas e aplicações na indústria.',
    imagem: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=400'
  },
  {
    titulo: 'Festa dos Alunos 2025',
    data: '18/05 às 19:00',
    local: 'Área Esportiva',
    descricao: 'Evento de integração dos estudantes.',
    imagem: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800&h=400'
  },
  {
    titulo: 'Feira de Oportunidades',
    data: '04/05 às 10:00',
    local: 'Salão de Eventos',
    descricao: 'Conheça empresas e projetos de engenharia.',
    imagem: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=400'
  }
];

const armarios = [
  { id: 1, formato: 'padrao', status: true, acessivel: false },
  { id: 2, formato: 'padrao', status: true, acessivel: false },
  { id: 3, formato: 'padrao', status: true, acessivel: false },
  { id: 4, formato: 'padrao', status: false, acessivel: true },
  { id: 5, formato: 'padrao', status: false, acessivel: true },
  { id: 6, formato: 'duplo', status: true, acessivel: true },
  { id: 7, formato: 'duplo', status: false, acessivel: true },
  { id: 8, formato: 'duplo', status: false, acessivel: true }
];

let tipoSelecionado = '';
let reserva = null;
let index = 0;
let startX = 0;
let dataCalendario = new Date();

function abrirTela(id) {
  if (!logado && id !== 'login' && id !== 'cadastro') {
    id = 'login';
  }

  document.querySelectorAll('.tela').forEach(tela => {
    tela.hidden = tela.id !== id;
  });

  document.getElementById('navegacao').hidden = !logado;
  document.getElementById('head').hidden = !logado;

  if (id === 'vagas') {
    listarVagas();
  }

  if (id === 'candidaturas') {
    listarCandidaturas();
  }

  if (id === 'perfil' || id === 'inicio') {
    atualizarPerfil();
  }

  if (id === 'calendario') {
    mostrarCalendario();
  }

  window.scrollTo(0, 0);
}

function atualizarPerfil() {
  document.getElementById('user_name').textContent = 'Olá, ' + usuario.nome.split(' ')[0] + '!';
  document.getElementById('nome-perfil').textContent = usuario.nome;
  document.getElementById('curso-perfil').textContent = usuario.curso + ' • Matrícula ' + usuario.matricula;
}

function entrar(event) {
  event.preventDefault();
  const matricula = document.getElementById('login-matricula').value.trim();

  if (matricula !== usuario.matricula) {
    usuario.nome = 'Estudante Inatel';
    usuario.email = 'estudante@example.com';
    usuario.matricula = matricula;
  }

  logado = true;
  document.getElementById('senha').value = '';
  abrirTela('inicio');
}

function cadastrar(event) {
  event.preventDefault();
  usuario.nome = document.getElementById('cad-nome').value.trim();
  usuario.email = document.getElementById('cad-email').value.trim();
  usuario.matricula = document.getElementById('cad-matricula').value.trim();
  document.getElementById('cad-senha').value = '';
  logado = true;
  abrirTela('inicio');
}

function sair() {
  logado = false;
  abrirTela('login');
}

function mudarTema(tema) {
  const temas = {
    inatel: ['#126ae2', '#0a599b', '#16263b', '#edf2f4', '#ffffff', '#eaf2fd', '#526276', '#d5dfe8', '#ffffff'],
    limao: ['#38184c', '#9b0a59', '#38184c', '#cef09d', '#ffffff', '#edf7d9', '#55505d', '#b6d48c', '#ffffff'],
    dark: ['#cef09d', '#9b0a59', '#f7f0fc', '#38184c', '#47295a', '#58376a', '#e2d5ec', '#745384', '#38184c']
  };

  const variaveis = ['--cor-click', '--cor-sombra', '--cor-text', '--cor-back1', '--superficie', '--suave', '--muted', '--borda', '--texto-botao'];

  variaveis.forEach((variavel, i) => {
    document.documentElement.style.setProperty(variavel, temas[tema][i]);
  });

  localStorage.setItem('tema-inatel', tema);
  document.getElementById('tema-atual').textContent = 'Tema selecionado: ' + tema;
}

function mostrarAulas() {
  const lista = document.getElementById('aulas');

  lista.innerHTML = aulas.map(aula => {
    let classeNota = 'nota-verde';

    if (aula.nota < 6) {
      classeNota = 'nota-vermelha';
    } else if (aula.nota < 8) {
      classeNota = 'nota-laranja';
    }

    return `
      <div class="comp-aula">
        ${aula.prova ? `<span class="p_lable prova">PROVA: ${aula.prova}</span>` : ''}
        <h2>${aula.disciplina}</h2>
        <p>Local e horário: <strong>${aula.local} - ${aula.horario}</strong></p>
        <div class="lables">
          <span class="p_lable">FALTAS: ${aula.frequencia}</span>
          <span class="p_lable ${classeNota}">CR: ${aula.nota}</span>
        </div>
      </div>
    `;
  }).join('');
}

function criarCards() {
  document.getElementById('carousel').innerHTML = eventos.map(evento => `
    <div class="card">
      <img src="${evento.imagem}" alt="${evento.titulo}">
      <div class="info">
        <h2>${evento.titulo}</h2>
        <p>${evento.descricao}</p>
        <small>${evento.data} • ${evento.local}</small>
      </div>
    </div>
  `).join('');

  document.getElementById('lista-noticias').innerHTML = eventos.map(evento => `
    <div class="container">
      <h2>${evento.titulo}</h2>
      <p>${evento.descricao}</p>
      <small>${evento.data} • ${evento.local}</small>
    </div>
  `).join('');
}

function mudarEvento(direcao) {
  index = (index + direcao + eventos.length) % eventos.length;
  document.getElementById('carousel').style.transform = `translateX(-${index * 100}%)`;
}

function selecionarArmario(tipo, botao) {
  tipoSelecionado = tipo;
  document.querySelectorAll('.tipo').forEach(item => item.classList.remove('selected'));
  botao.classList.add('selected');
}

function reservarArmario() {
  const resultado = document.getElementById('resultado');

  if (reserva) {
    resultado.textContent = 'Você já possui uma reserva ativa. Armário Nº ' + reserva.id;
    return;
  }

  if (!tipoSelecionado) {
    resultado.textContent = 'Selecione um tipo de armário antes de reservar.';
    return;
  }

  const disponiveis = armarios.filter(armario => {
    return armario.formato === tipoSelecionado && armario.status && (!usuario.acessibilidade || armario.acessivel);
  });

  if (disponiveis.length === 0) {
    resultado.textContent = 'Nenhum armário disponível para esse tipo.';
    return;
  }

  reserva = disponiveis[Math.floor(Math.random() * disponiveis.length)];
  reserva.status = false;
  const agora = new Date();
  const entrega = new Date(agora.getTime() + 24 * 60 * 60 * 1000);
  resultado.textContent = `Armário Nº ${reserva.id}\nReserva: ${agora.toLocaleString('pt-BR')}\nEntrega: ${entrega.toLocaleString('pt-BR')}`;
}

function aplicarFiltros(event) {
  event.preventDefault();
  filtros.area = document.getElementById('area').value;
  filtros.modalidade = document.getElementById('modalidade').value;
  filtros.cidade = document.getElementById('cidade').value;
  abrirTela('vagas');
}

function limparFiltros() {
  document.getElementById('form-filtros').reset();
  document.getElementById('busca').value = '';
  filtros = { area: '', modalidade: '', cidade: '' };
  abrirTela('vagas');
}

function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function listarVagas() {
  const busca = normalizar(document.getElementById('busca').value.trim());
  const resultados = vagas.filter(vaga => {
    const texto = normalizar(vaga.titulo + ' ' + vaga.empresa + ' ' + vaga.area);

    return texto.includes(busca)
      && (!filtros.area || vaga.area === filtros.area)
      && (!filtros.modalidade || vaga.modalidade === filtros.modalidade)
      && (!filtros.cidade || vaga.cidade === filtros.cidade);
  });

  document.getElementById('total-vagas').textContent = resultados.length + (resultados.length === 1 ? ' vaga' : ' vagas');
  document.getElementById('filtros-ativos').textContent = Object.values(filtros).filter(Boolean).join(' • ');
  const lista = document.getElementById('lista-vagas');

  if (resultados.length === 0) {
    lista.innerHTML = `
      <div class="container">
        <h2>Nenhuma vaga encontrada</h2>
        <p>Altere os filtros ou tente outro termo de pesquisa.</p>
        <button class="secundario largura" onclick="limparFiltros()">Limpar filtros e busca</button>
      </div>
    `;
    return;
  }

  lista.innerHTML = resultados.map(vaga => `
    <div class="container">
      <h2>${vaga.titulo}</h2>
      <small>${vaga.empresa} • ${vaga.cidade}</small>
      <span class="etiqueta">${vaga.modalidade} · ${vaga.area}</span>
      <button class="linha" onclick="mostrarVaga(${vaga.id})">Ver detalhes <span>›</span></button>
    </div>
  `).join('');
}

function mostrarVaga(id) {
  vagaSelecionada = vagas.find(vaga => vaga.id === id);
  const vaga = vagaSelecionada;
  const jaEnviada = candidaturas.some(item => item.vagaId === id && item.matricula === usuario.matricula);

  document.getElementById('detalhes-vaga').innerHTML = `
    <div class="container">
      <h2>${vaga.titulo}</h2>
      <small>${vaga.empresa} • ${vaga.cidade}</small>
      <span class="etiqueta">${vaga.modalidade} · ${vaga.area}</span>
      <div class="detalhe-bloco"><h2>Atividades</h2><p>${vaga.atividades}</p></div>
      <div class="detalhe-bloco"><h2>Requisitos</h2><p>${vaga.requisitos}</p></div>
      <div class="detalhe-bloco"><h2>Benefícios</h2><p>${vaga.beneficios}</p></div>
      ${jaEnviada
      ? '<p>Você já se candidatou a esta vaga.</p><button class="primario" onclick="abrirTela(\'candidaturas\')">Minhas candidaturas</button>'
      : '<button class="primario" onclick="iniciarCandidatura()">Candidatar-se</button>'}
    </div>
  `;

  abrirTela('detalhes');
}

function iniciarCandidatura() {
  document.getElementById('form-candidatura').reset();
  document.getElementById('vaga-candidatura').textContent = vagaSelecionada.titulo;
  document.getElementById('nome').value = usuario.nome;
  document.getElementById('email').value = usuario.email;
  document.getElementById('matricula').value = usuario.matricula;
  document.getElementById('matricula').readOnly = true;
  document.getElementById('curso').value = usuario.curso;
  document.getElementById('erro-candidatura').textContent = '';
  abrirTela('candidatura');
}

function enviarCandidatura(event) {
  event.preventDefault();
  const erro = document.getElementById('erro-candidatura');
  const arquivo = document.getElementById('curriculo').files[0];
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const curso = document.getElementById('curso').value.trim();

  if (!nome || !email || !curso) {
    erro.textContent = 'Confira os dados obrigatórios.';
    return;
  }

  if (!arquivo || !arquivo.name.toLowerCase().endsWith('.pdf') || (arquivo.type && arquivo.type !== 'application/pdf')) {
    erro.textContent = 'Selecione um currículo em PDF.';
    return;
  }

  if (arquivo.size > 5 * 1024 * 1024) {
    erro.textContent = 'O currículo deve ter até 5 MB.';
    return;
  }

  if (candidaturas.some(item => item.vagaId === vagaSelecionada.id && item.matricula === usuario.matricula)) {
    erro.textContent = 'Você já enviou uma candidatura para esta vaga.';
    return;
  }

  const candidatura = {
    id: Date.now(),
    vagaId: vagaSelecionada.id,
    matricula: usuario.matricula,
    nome: nome,
    email: email,
    curso: curso,
    curriculo: arquivo.name,
    data: new Date().toLocaleString('pt-BR'),
    status: 'Recebida'
  };

  candidaturas.push(candidatura);
  localStorage.setItem('candidaturas-inatel', JSON.stringify(candidaturas));
  document.getElementById('protocolo').textContent = 'Protocolo: ' + candidatura.id;
  abrirTela('confirmacao');
}

function listarCandidaturas() {
  const lista = document.getElementById('lista-candidaturas');
  const minhas = candidaturas.filter(item => item.matricula === usuario.matricula);

  if (minhas.length === 0) {
    lista.innerHTML = '<div class="container"><h2>Nenhuma candidatura ainda</h2><p>Encontre uma vaga e acompanhe seu processo por aqui.</p></div>';
    return;
  }

  lista.innerHTML = minhas.map(item => {
    const vaga = vagas.find(vaga => vaga.id === item.vagaId);

    return `
      <div class="container">
        <h2>${vaga.titulo}</h2>
        <span class="etiqueta">${item.status}</span>
        <small>Enviada em ${item.data}</small>
        <button class="linha" onclick="mostrarStatus(${item.id})">Ver detalhes <span>›</span></button>
      </div>
    `;
  }).join('');
}

function mostrarStatus(id) {
  const item = candidaturas.find(candidatura => candidatura.id === id && candidatura.matricula === usuario.matricula);
  const vaga = vagas.find(vaga => vaga.id === item.vagaId);
  const painel = document.getElementById('status-candidatura');
  painel.innerHTML = '<h2></h2><p></p><p></p><p></p><p></p><small>O status é demonstrativo; não existe integração com empresas.</small>';
  painel.querySelector('h2').textContent = vaga.titulo;
  const campos = painel.querySelectorAll('p');
  campos[0].textContent = 'Status: ' + item.status;
  campos[1].textContent = 'Protocolo: ' + item.id;
  campos[2].textContent = 'Data: ' + item.data;
  campos[3].textContent = 'Currículo: ' + item.curriculo;
  abrirTela('status');
}

function mostrarCalendario() {
  const ano = dataCalendario.getFullYear();
  const mes = dataCalendario.getMonth();
  const primeiro = new Date(ano, mes, 1).getDay();
  const quantidade = new Date(ano, mes + 1, 0).getDate();
  let dias = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(dia => `<strong>${dia}</strong>`).join('');

  document.getElementById('mes').textContent = dataCalendario.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  for (let i = 0; i < primeiro; i++) {
    dias += '<span></span>';
  }

  for (let dia = 1; dia <= quantidade; dia++) {
    dias += `<span>${dia}</span>`;
  }

  document.getElementById('dias').innerHTML = dias;
}

function mudarMes(direcao) {
  dataCalendario = new Date(dataCalendario.getFullYear(), dataCalendario.getMonth() + direcao, 1);
  mostrarCalendario();
}

function enviarMensagem(event) {
  event.preventDefault();
  const input = document.getElementById('mensagem');
  const conversa = document.getElementById('conversa');
  const mensagem = document.createElement('p');
  mensagem.textContent = 'Você: ' + input.value;
  conversa.appendChild(mensagem);
  const resposta = document.createElement('p');
  resposta.textContent = 'Atendimento: Mensagem registrada na simulação.';
  conversa.appendChild(resposta);
  input.value = '';
}

const carousel = document.getElementById('carousel');

carousel.addEventListener('touchstart', event => {
  startX = event.touches[0].clientX;
});

carousel.addEventListener('touchend', event => {
  const endX = event.changedTouches[0].clientX;

  if (startX - endX > 50) {
    mudarEvento(1);
  } else if (endX - startX > 50) {
    mudarEvento(-1);
  }
});

mostrarAulas();
criarCards();
atualizarPerfil();
mudarTema(localStorage.getItem('tema-inatel') || 'inatel');
setInterval(() => mudarEvento(1), 5000);

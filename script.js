(function () {
  // Se o Firebase nao carregou (sem internet, CDN bloqueado...), avisa em vez de ficar
  // eternamente em "Carregando..." (era uma das causas do app "travado").
  if (typeof firebase === 'undefined') {
    var rootErr = document.getElementById('ct-root');
    if (rootErr) {
      rootErr.innerHTML = '<div class="ct-empty"><b>Não foi possível carregar o app</b>' +
        'Verifique sua conexão com a internet e tente de novo.' +
        '<div class="ct-form-actions ct-center-actions"><button class="ct-btn" onclick="location.reload()">Tentar novamente</button></div></div>';
    }
    return;
  }

  var firebaseConfig = {
    apiKey: "AIzaSyB5HuNy4UcuFGAHubZS8b8aEo6pAhGPwNo",
    authDomain: "bancodetecidos-511eb.firebaseapp.com",
    projectId: "bancodetecidos-511eb",
    storageBucket: "bancodetecidos-511eb.firebasestorage.app",
    messagingSenderId: "207051802838",
    appId: "1:207051802838:web:21ba8c9e38640fa1492177",
    measurementId: "G-DX0HYP81XG"
  };

  firebase.initializeApp(firebaseConfig);
  var auth = firebase.auth();
  var db = firebase.firestore();
  auth.languageCode = 'pt-BR'; // e-mails de redefinição de senha em português

  // Mantém o login salvo no aparelho. Se o armazenamento (IndexedDB) falhar na WebView,
  // cai para sessão e nunca deixa a promessa pendurada.
  try {
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function () {
      return auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
    }).catch(function () {});
  } catch (e) { console.warn('Persistência de login indisponível', e); }

  // Firestore em WebView/redes com proxy: o canal padrão (WebChannel) pode ficar mudo e os
  // listeners nunca respondem ("Carregando..." infinito). Detecta e usa long polling.
  try { db.settings({ experimentalAutoDetectLongPolling: true, merge: true }); } catch (e) { console.warn('Firestore settings', e); }
  // Cache offline: depois do primeiro acesso o catálogo abre na hora, mesmo com internet ruim.
  try {
    db.enablePersistence({ synchronizeTabs: true }).catch(function (e) {
      console.warn('Cache offline indisponível', e && e.code);
    });
  } catch (e) {}

  var CATEGORY_COLORS = [
    { color: '#B23A2E', bg: '#F4E0DD' },
    { color: '#3A4A6B', bg: '#DEE3EC' },
    { color: '#B9812A', bg: '#F2E4CC' },
    { color: '#5C6B4E', bg: '#E1E6DA' },
    { color: '#7C4A8A', bg: '#E9DDEC' }
  ];
  var EMPTY_DRAFT = { nome: '', categoria: '', quantidade: '', valor: '', estoqueMinimo: '', marca: '', tipoModelo: '', tamanho: '', corEstampa: '', foto: '' };
  var ESTOQUE_MINIMO_PADRAO = 0; // usado quando o tecido antigo não possui esse campo

  // Cores editáveis do site. Ficam salvas em usuarios/{uid}.tema e são aplicadas como
  // variáveis CSS em #catalogo-app, então mudam tudo que já usa var(--thread) etc.
  var TEMA_PADRAO = {
    thread: '#B23A2E',
    indigo: '#3A4A6B',
    mustard: '#B9812A',
    sage: '#5C6B4E',
    bg: '#EDE6D8',
    surface: '#FBF8F2',
    ink: '#2B2419'
  };

  var NAV_ITEMS = [
    { key: 'dashboard', label: 'Dashboard', icon: '&#9635;' },
    { key: 'tecidos', label: 'Tecidos', icon: '&#9986;' },
    { key: 'roupas', label: 'Roupas', icon: '&#128085;' },
    { key: 'moldes', label: 'Moldes', icon: '&#128204;' },
    { key: 'config', label: 'Configurações', icon: '&#9881;' }
  ];

  var state = {
    items: [],
    categories: [],
    loaded: false,
    search: '',
    filterCat: null,
    formOpen: false,
    editingId: null,
    showOptional: false,
    addingCategory: false,
    newCategoryDraft: '',
    draft: null,
    dataError: null,

    activeTab: 'dashboard',
    entradaOpenId: null,
    entradaDraft: '',
    tema: Object.assign({}, TEMA_PADRAO),

    roupas: [],
    roupasLoaded: false,
    roupaFormOpen: false,
    roupaEditingId: null,
    roupaDraft: null,
    consumoDraft: {},
    historicoOpen: {},
    historicoCache: {},

    // Moldes: catálogo global (cadastrado no site admin), só leitura aqui.
    // Cada molde diz de quais materiais precisa. A pessoa escolhe manualmente,
    // em cada material, qual tecido do próprio estoque vai usar (moldeSelecao),
    // pra poder fazer a mesma camisa com "qualquer tecido" que ela tenha.
    moldes: [],
    moldesLoaded: false,
    moldeFilterCat: null,
    moldeSearch: '',
    moldeSelecao: {}, // { [moldeId]: { [indiceDoMaterial]: tecidoId } }

    sort: 'recentes',      // ordenação da lista de tecidos
    onlyLow: false,        // filtro "estoque baixo"
    conexaoLenta: false    // true quando o servidor demorou a responder após o login
  };

  var currentUser = null;
  var userRef = null;
  var itemsRef = null;
  var roupasRef = null;
  var movimentacoesRef = null;
  var moldesRef = null;
  var unsubUser = null;
  var unsubItems = null;
  var unsubRoupas = null;
  var unsubMoldes = null;
  var carregamentoTimer = null;
  var renderTimer = null;
  var searchTimer = null;
  var loginModo = 'entrar'; // 'entrar' | 'criar'
  var loginBusy = false;
  var loginMsg = null;

  function catColor(cat) {
    cat = String(cat == null ? '' : cat);
    var idx = 0;
    for (var i = 0; i < cat.length; i++) idx += cat.charCodeAt(i);
    return CATEGORY_COLORS[idx % CATEGORY_COLORS.length];
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function toNumber(str) {
    if (str === undefined || str === null || str === '') return NaN;
    return parseFloat(String(str).replace(',', '.'));
  }

  function fmtMoney(v) {
    var n = toNumber(v);
    if (isNaN(n)) n = 0;
    return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtMetros(v) {
    var n = toNumber(v);
    if (isNaN(n)) n = 0;
    return n.toLocaleString('pt-BR', { maximumFractionDigits: 3 }) + ' m';
  }

  // ---------- Números x texto (padrão brasileiro na tela, Number no Firestore) ----------
  // Compatível com documentos antigos: toNumber() já converte tanto "15,5" (string antiga)
  // quanto 15.5 (Number novo), então toda leitura de dado existente continua funcionando.

  function roundQty(n) {
    return Math.round(n * 1000) / 1000;
  }

  // Converte um valor (string digitada ou número vindo do Firestore) para um Number válido,
  // pronto para ser salvo. Retorna null se inválido ou negativo (nunca faz sentido aqui).
  function parseQuantidade(str) {
    if (str === undefined || str === null || String(str).trim() === '') return null;
    var n = toNumber(str);
    if (isNaN(n) || n < 0) return null;
    return roundQty(n);
  }

  function parseValor(str) {
    if (str === undefined || str === null || String(str).trim() === '') return null;
    var n = toNumber(str);
    if (isNaN(n) || n < 0) return null;
    return Math.round(n * 100) / 100;
  }

  // Formata um número (ou string antiga) para exibir dentro de um campo editável, com vírgula
  // e sem unidade nem símbolo de moeda (diferente de fmtMetros/fmtMoney, que são só leitura).
  function formatarQuantidade(v) {
    var n = toNumber(v);
    if (isNaN(n)) return '';
    return String(roundQty(n)).replace('.', ',');
  }

  function formatarValorInput(v) {
    var n = toNumber(v);
    if (isNaN(n)) return '';
    return n.toFixed(2).replace('.', ',');
  }

  // Número formatado só para leitura (sem unidade), usado em quantidades genéricas nos cards.
  function formatarNumero(v) {
    var n = toNumber(v);
    if (isNaN(n)) n = 0;
    return n.toLocaleString('pt-BR', { maximumFractionDigits: 3 });
  }

  // ---------- Estoque mínimo / status do estoque ----------

  function getEstoqueMinimo(it) {
    var n = toNumber(it.estoqueMinimo);
    if (isNaN(n) || n < 0) return ESTOQUE_MINIMO_PADRAO;
    return n;
  }

  function obterStatusEstoque(it) {
    var qtd = toNumber(it.quantidade);
    if (isNaN(qtd)) qtd = 0;
    var min = getEstoqueMinimo(it);
    if (qtd <= 0) return { key: 'sem', label: 'Sem estoque' };
    if (qtd <= min) return { key: 'baixo', label: 'Estoque baixo' };
    return { key: 'normal', label: 'Estoque normal' };
  }

  function fmtData(ts) {
    if (!ts || !ts.toDate) return '';
    return ts.toDate().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  // ---------- Utilidades de render / tempo ----------

  // Os 4 listeners do Firestore chegam quase juntos logo após o login. Em vez de refazer a
  // tela 4 vezes seguidas (cada vez recriando todas as fotos), junta tudo em uma só.
  function renderSoon() {
    if (renderTimer) return;
    renderTimer = setTimeout(render, 40);
  }

  // Garante que nenhuma operação de rede deixa a tela "presa" para sempre.
  function comTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var t = setTimeout(function () { reject({ code: 'timeout', message: 'timeout' }); }, ms);
      Promise.resolve(promise).then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
    });
  }

  // Mais recentes primeiro. Documentos antigos sem "criadoEm" vão para o fim (antes o
  // orderBy no Firestore simplesmente escondia esses documentos).
  function porMaisRecente(a, b) {
    function t(x) {
      var c = x.criadoEm;
      if (c === undefined) return 0;
      if (c === null) return Infinity; // acabou de ser criado (timestamp do servidor pendente)
      return c.toMillis ? c.toMillis() : 0;
    }
    var ta = t(a), tb = t(b);
    if (ta === tb) return 0;
    return ta > tb ? -1 : 1;
  }

  function escurecerHex(hex, f) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return hex;
    var n = parseInt(m[1], 16);
    var parts = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (x) {
      return ('0' + Math.round(x * (1 - f)).toString(16)).slice(-2);
    });
    return '#' + parts.join('');
  }

  // ---------- Autenticação ----------

  // O redirect só é usado no navegador (fallback quando o popup é bloqueado). No app nativo
  // getRedirectResult não faz sentido e podia atrasar a inicialização.
  if (!estaNoAppNativo()) {
    auth.getRedirectResult().catch(function (err) {
      console.error('Erro no login via redirect', err);
      mostrarErroLogin(err);
    });
  }

  function fazerLogout() {
    auth.signOut().catch(function (e) { console.error('Erro ao sair', e); });
    // No app, também encerra a sessão nativa do Google; senão o próximo login reaproveita
    // a mesma conta sem deixar escolher outra.
    if (estaNoAppNativo()) {
      var p = obterPluginLogin();
      if (p && typeof p.signOut === 'function') {
        try { Promise.resolve(p.signOut()).catch(function () {}); } catch (e) {}
      }
    }
  }

  function renderAuthBar() {
    var bar = document.getElementById('ct-authbar');
    if (!bar) return;
    if (currentUser) {
      var nome = currentUser.displayName || currentUser.email || 'Minha conta';
      var avatar = currentUser.photoURL
        ? '<img class="ct-avatar" src="' + esc(currentUser.photoURL) + '" alt="" referrerpolicy="no-referrer" />'
        : '<span class="ct-avatar ct-avatar-ini">' + esc(nome.charAt(0).toUpperCase()) + '</span>';
      bar.innerHTML =
        '<div class="ct-authbar">' +
          '<div class="ct-authbar-user">' +
            avatar +
            '<div class="ct-authbar-text"><span class="ct-authbar-name">' + esc(nome) + '</span>' +
            (currentUser.displayName && currentUser.email ? '<small>' + esc(currentUser.email) + '</small>' : '') + '</div>' +
          '</div>' +
          '<button class="ct-btn ct-btn-ghost" id="ct-logout-btn">Sair</button>' +
        '</div>';
      var logoutBtn = document.getElementById('ct-logout-btn');
      if (logoutBtn) logoutBtn.addEventListener('click', fazerLogout);
    } else {
      bar.innerHTML = '';
    }
  }

  var GOOGLE_SVG = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

  function mostrarMsgLogin(texto, tipo) {
    loginMsg = { texto: texto, tipo: tipo || 'erro' };
    var el = document.getElementById('ct-login-msg');
    if (el) {
      el.textContent = texto;
      el.className = 'ct-login-msg ct-login-msg-' + loginMsg.tipo;
    }
  }

  function setLoginBusy(busy) {
    loginBusy = busy;
    ['ct-google-login', 'ct-login-submit', 'ct-forgot', 'ct-toggle-modo'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.disabled = busy;
    });
    var sub = document.getElementById('ct-login-submit');
    if (sub) sub.textContent = busy ? 'Aguarde...' : (loginModo === 'criar' ? 'Criar conta' : 'Entrar');
    var box = document.querySelector('.ct-login-box');
    if (box) box.classList.toggle('ct-busy', busy);
  }

  function renderLoginScreen() {
    var root = document.getElementById('ct-root');
    var criar = loginModo === 'criar';
    root.innerHTML =
      '<div class="ct-login-box">' +
        '<div class="ct-login-logo"><span class="ct-brand-dot"></span></div>' +
        '<h1 class="ct-login-title">Catálogo de tecidos</h1>' +
        '<p class="ct-login-sub">' + (criar
          ? 'Crie sua conta para guardar o seu estoque na nuvem, em qualquer aparelho.'
          : 'Entre para acessar seu catálogo. Cada conta tem o seu próprio estoque, salvo automaticamente.') + '</p>' +
        '<button type="button" class="ct-google-btn" id="ct-google-login">' + GOOGLE_SVG + '<span>Continuar com Google</span></button>' +
        '<div class="ct-login-divider"><span>ou com e-mail</span></div>' +
        '<form class="ct-login-form" id="ct-login-form" novalidate>' +
          '<div class="ct-field"><label for="ct-login-email">E-mail</label>' +
            '<input id="ct-login-email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" placeholder="voce@exemplo.com" /></div>' +
          '<div class="ct-field"><label for="ct-login-senha">Senha</label>' +
            '<div class="ct-pass-wrap"><input id="ct-login-senha" type="password" autocomplete="' + (criar ? 'new-password' : 'current-password') + '" placeholder="' + (criar ? 'Mínimo de 6 caracteres' : 'Sua senha') + '" />' +
            '<button type="button" class="ct-pass-toggle" id="ct-pass-toggle" aria-label="Mostrar senha">Mostrar</button></div></div>' +
          (criar ? '<div class="ct-field"><label for="ct-login-senha2">Repita a senha</label><input id="ct-login-senha2" type="password" autocomplete="new-password" /></div>' : '') +
          '<div class="ct-login-msg" id="ct-login-msg" role="alert" aria-live="polite"></div>' +
          '<button type="submit" class="ct-btn ct-btn-block" id="ct-login-submit">' + (criar ? 'Criar conta' : 'Entrar') + '</button>' +
        '</form>' +
        '<div class="ct-login-links">' +
          (criar ? '<span></span>' : '<button type="button" class="ct-link-btn" id="ct-forgot">Esqueci minha senha</button>') +
          '<button type="button" class="ct-link-btn" id="ct-toggle-modo">' + (criar ? 'Já tenho conta' : 'Criar uma conta') + '</button>' +
        '</div>' +
        '<details class="ct-login-diag"><summary>Informações técnicas</summary><p>' + esc(diagnosticoApp()) + '</p></details>' +
      '</div>';

    var g = document.getElementById('ct-google-login');
    if (g) g.addEventListener('click', fazerLoginGoogle);
    var form = document.getElementById('ct-login-form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); enviarLoginEmail(); });
    var toggle = document.getElementById('ct-toggle-modo');
    if (toggle) toggle.addEventListener('click', function () { loginModo = criar ? 'entrar' : 'criar'; loginMsg = null; renderLoginScreen(); });
    var forgot = document.getElementById('ct-forgot');
    if (forgot) forgot.addEventListener('click', recuperarSenha);
    var passToggle = document.getElementById('ct-pass-toggle');
    if (passToggle) passToggle.addEventListener('click', function () {
      var inp = document.getElementById('ct-login-senha');
      var mostrar = inp.type === 'password';
      inp.type = mostrar ? 'text' : 'password';
      var inp2 = document.getElementById('ct-login-senha2');
      if (inp2) inp2.type = inp.type;
      passToggle.textContent = mostrar ? 'Ocultar' : 'Mostrar';
      passToggle.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
    });

    if (loginMsg) mostrarMsgLogin(loginMsg.texto, loginMsg.tipo);
    if (loginBusy) setLoginBusy(true);
  }

  // ---------- Login com e-mail e senha ----------
  // Funciona igual no site e no app (é só HTTPS do Firebase, não depende de plugin nativo).
  // Precisa estar ativado em: Firebase > Authentication > Método de login > E-mail/senha.

  function enviarLoginEmail() {
    if (loginBusy) return;
    var criar = loginModo === 'criar';
    var email = (document.getElementById('ct-login-email').value || '').trim();
    var senha = document.getElementById('ct-login-senha').value || '';
    if (!email || email.indexOf('@') < 1) { mostrarMsgLogin('Informe um e-mail válido.'); return; }
    if (!senha) { mostrarMsgLogin('Informe a senha.'); return; }
    if (criar) {
      if (senha.length < 6) { mostrarMsgLogin('A senha precisa ter pelo menos 6 caracteres.'); return; }
      var s2 = document.getElementById('ct-login-senha2');
      if (s2 && s2.value !== senha) { mostrarMsgLogin('As senhas não são iguais.'); return; }
    }
    mostrarMsgLogin('', 'info');
    setLoginBusy(true);
    var p = criar ? auth.createUserWithEmailAndPassword(email, senha) : auth.signInWithEmailAndPassword(email, senha);
    comTimeout(p, 30000).catch(mostrarErroLogin);
  }

  function recuperarSenha() {
    if (loginBusy) return;
    var email = (document.getElementById('ct-login-email').value || '').trim();
    if (!email || email.indexOf('@') < 1) { mostrarMsgLogin('Digite seu e-mail no campo acima e toque em "Esqueci minha senha" de novo.', 'info'); return; }
    setLoginBusy(true);
    comTimeout(auth.sendPasswordResetEmail(email), 30000).then(function () {
      setLoginBusy(false);
      mostrarMsgLogin('Enviamos um link para redefinir a senha (se esse e-mail tiver conta). Confira também o spam.', 'ok');
    }).catch(mostrarErroLogin);
  }

  function traduzirErroAuth(err) {
    var code = (err && err.code) || '';
    var msg = String((err && err.message) || err || '');
    var mapa = {
      'auth/invalid-email': 'E-mail inválido.',
      'auth/user-not-found': 'E-mail ou senha incorretos. Se você criou a conta com Google, use o botão "Continuar com Google".',
      'auth/wrong-password': 'E-mail ou senha incorretos.',
      'auth/invalid-credential': 'E-mail ou senha incorretos. Se você criou a conta com Google, use o botão "Continuar com Google".',
      'auth/invalid-login-credentials': 'E-mail ou senha incorretos. Se você criou a conta com Google, use o botão "Continuar com Google".',
      'auth/email-already-in-use': 'Esse e-mail já tem conta. Toque em "Já tenho conta" para entrar (ou use o Google, se foi assim que você cadastrou).',
      'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
      'auth/missing-password': 'Informe a senha.',
      'auth/user-disabled': 'Esta conta foi desativada.',
      'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos e tente de novo.',
      'auth/network-request-failed': 'Sem conexão com a internet. Verifique e tente de novo.',
      'auth/popup-closed-by-user': 'Login cancelado.',
      'auth/cancelled-popup-request': 'Login cancelado.',
      'auth/user-cancelled': 'Login cancelado.',
      'auth/popup-blocked': 'O navegador bloqueou a janela de login. Libere os pop-ups e tente de novo.',
      'auth/operation-not-allowed': 'Este tipo de login não está ativado no Firebase (Authentication > Método de login).',
      'auth/unauthorized-domain': 'Este endereço não está autorizado no Firebase (Authentication > Configurações > Domínios autorizados).',
      'auth/account-exists-with-different-credential': 'Já existe uma conta com esse e-mail usando outro método de login.',
      'timeout': 'O login demorou demais. Verifique sua internet e tente de novo.'
    };
    if (mapa[code]) return mapa[code];
    if (/cancel/i.test(msg) || /12501/.test(msg)) return 'Login cancelado.';
    if (/DEVELOPER_ERROR|ApiException: 10|developer console is not set up/i.test(msg)) {
      return 'O login do Google não está configurado para este app. No Firebase, cadastre o SHA-1 e o SHA-256 do app e use o google-services.json atualizado.';
    }
    return 'Não foi possível entrar (' + (code || msg || 'erro desconhecido') + '). Tente novamente.';
  }

  // Converte qualquer erro do login em texto legível no Android e na tela.
  // Evita que o Capacitor registre apenas "[object Object]".
  function mostrarErroLogin(err) {
    setLoginBusy(false);

    var props = {};
    if (err && typeof err === 'object') {
      Object.getOwnPropertyNames(err).forEach(function (chave) {
        try {
          var valor = err[chave];
          props[chave] = typeof valor === 'function' ? '[function]' : valor;
        } catch (e) {
          props[chave] = '[indisponível]';
        }
      });
    } else {
      props.valor = err;
    }

    var detalhes;
    try {
      detalhes = JSON.stringify(props, null, 2);
    } catch (e) {
      detalhes = String(err);
    }

    var codigo = err && err.code ? String(err.code) : '';
    var mensagem = err && err.message ? String(err.message) : String(err || '');

    console.error(
      'GOOGLE_LOGIN_ERRO | codigo=' + (codigo || 'sem código') +
      ' | mensagem=' + (mensagem || 'sem mensagem') +
      ' | detalhes=' + detalhes
    );

    mostrarMsgLogin(traduzirErroAuth(err), 'erro');
  }

  // ---------- Login com Google ----------
  // No app instalado (Capacitor) o login abre a tela nativa de escolha de conta do
  // Google, dentro do próprio app, sem sair para o navegador. O Google bloqueia o
  // login por popup/redirect dentro de uma WebView (erro "disallowed_useragent"),
  // por isso o app usa o plugin nativo. No site aberto pelo navegador, continua o
  // popup normal.

  var VERSAO_SCRIPT = '20261202-login-debug-1';

  // Texto curto mostrado na tela de login: confirma qual script o app carregou e
  // o que o Capacitor expõe (ajuda a achar o problema quando o login nativo falha).
  function diagnosticoApp() {
    var cap = window.Capacitor;
    if (!cap) return 'v' + VERSAO_SCRIPT + ' · navegador (sem Capacitor)';
    var plataforma = typeof cap.getPlatform === 'function' ? cap.getPlatform() : '?';
    var nativo = typeof cap.isNativePlatform === 'function' ? cap.isNativePlatform() : '?';
    return 'v' + VERSAO_SCRIPT + ' · plataforma: ' + plataforma + ' · nativo: ' + nativo +
      ' · registerPlugin: ' + (typeof cap.registerPlugin === 'function' ? 'sim' : 'não') +
      ' · nativePromise: ' + (typeof cap.nativePromise === 'function' ? 'sim' : 'não') +
      ' · Plugins: [' + Object.keys(cap.Plugins || {}).join(', ') + ']';
  }

  function estaNoAppNativo() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  function detalharErroGoogle(erro) {
    var detalhes;
    try {
      detalhes = JSON.stringify(erro, Object.getOwnPropertyNames(erro), 2);
    } catch (jsonError) {
      detalhes = String(erro);
    }
    var mensagem =
      'GOOGLE_LOGIN_ERRO\n' +
      'tipo: ' + typeof erro + '\n' +
      'detalhes: ' + detalhes + '\n' +
      'codigo: ' + (erro && erro.code ? erro.code : 'sem código') + '\n' +
      'mensagem: ' + (erro && erro.message ? erro.message : 'sem mensagem');
    console.error(mensagem);
    return mensagem;
  }

  function fazerLoginGoogle() {
    if (loginBusy) return;
    mostrarMsgLogin('', 'info');
    if (estaNoAppNativo()) loginGoogleNativo();
    else loginGoogleWeb();
  }

  function loginGoogleWeb() {
    var provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' }); // deixa escolher a conta
    setLoginBusy(true);
    // signInWithPopup em vez de signInWithRedirect: o redirect depende de storage
    // compartilhado entre o domínio do site e o authDomain (*.firebaseapp.com), e
    // navegadores com bloqueio de storage de terceiros descartam esse fluxo
    // silenciosamente. O popup roda tudo na mesma janela e evita esse problema.
    // Só se o popup for bloqueado/não suportado é que cai para o redirect.
    auth.signInWithPopup(provider).catch(function (err) {
      var code = err && err.code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        mostrarMsgLogin('Abrindo o login do Google...', 'info');
        return auth.signInWithRedirect(provider).catch(mostrarErroLogin);
      }
      mostrarErroLogin(err);
    });
  }

  // Usa o plugin @capacitor-firebase/authentication, que abre o seletor de conta do
  // Google de verdade (fora da WebView) e devolve um idToken. Esse idToken vira uma
  // credencial do Firebase JS SDK, então o resto do app (Firestore,
  // onAuthStateChanged etc.) funciona exatamente igual.
  // Como falar com o plugin nativo de login. O site é um JS puro (sem o @capacitor/core
  // empacotado), então Capacitor.registerPlugin pode não existir. Tentamos, em ordem:
  //  1) Capacitor.Plugins.FirebaseAuthentication
  //  2) Capacitor.registerPlugin('FirebaseAuthentication')
  //  3) a ponte nativa direta (Capacitor.nativePromise), que sempre existe dentro do app
  var firebaseAuthPlugin = null;
    function obterPluginLogin() {
    if (firebaseAuthPlugin) return firebaseAuthPlugin;

    // plugin empacotado no auth-bridge.bundle.js
    if (window.FirebaseAuthentication) {
      firebaseAuthPlugin = window.FirebaseAuthentication;
      return firebaseAuthPlugin;
    }

    var cap = window.Capacitor;
    if (!cap) return null;
    if (cap.Plugins && cap.Plugins.FirebaseAuthentication && typeof cap.Plugins.FirebaseAuthentication.signInWithGoogle === 'function') {
      firebaseAuthPlugin = cap.Plugins.FirebaseAuthentication;
    } else if (typeof cap.registerPlugin === 'function') {
      try { firebaseAuthPlugin = cap.registerPlugin('FirebaseAuthentication'); } catch (e) { console.error(e); }
    }
    if (!firebaseAuthPlugin && typeof cap.nativePromise === 'function') {
      firebaseAuthPlugin = {
        signInWithGoogle: function (opts) { return cap.nativePromise('FirebaseAuthentication', 'signInWithGoogle', opts || {}); }
      };
    }
    return firebaseAuthPlugin;
  }
  

  function loginGoogleNativo() {
    var plugin = obterPluginLogin();
    if (!plugin) {
      mostrarErroLogin({ message: 'ponte nativa do Capacitor indisponível — ' + diagnosticoApp() });
      return;
    }
    setLoginBusy(true);
    var chamada;
    try {
      chamada = plugin.signInWithGoogle({ skipNativeAuth: true });
    } catch (e) {
      mostrarErroLogin(e);
      return;
    }
    // Timeout: se o seletor de contas nunca responder (plugin mal configurado), a tela
    // volta ao normal em vez de ficar travada em "Aguarde...".
    comTimeout(chamada, 90000).then(function (result) {
      var cred = result && result.credential;
      var idToken = cred && cred.idToken;
      if (!idToken) throw new Error('Não recebi o token de login do Google.');
      return comTimeout(auth.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(idToken, cred.accessToken || null)), 30000);
    }).catch(function (err) {
      var msg = String((err && (err.message || err.code)) || err || '');
      // Plugin não está dentro do APK instalado
      if (/not implemented|not available|UNIMPLEMENTED|not found/i.test(msg)) {
        err = { message: 'o plugin de login não está neste APK (' + msg + '). Rode "npx cap sync android", "gradlew.bat clean" e gere o APK de novo' };
      }
      mostrarErroLogin(err);
    });
  }

  auth.onAuthStateChanged(function (user) {
    currentUser = user;
    if (unsubUser) { unsubUser(); unsubUser = null; }
    if (unsubItems) { unsubItems(); unsubItems = null; }
    if (unsubRoupas) { unsubRoupas(); unsubRoupas = null; }
    if (unsubMoldes) { unsubMoldes(); unsubMoldes = null; }
    clearTimeout(carregamentoTimer);
    renderAuthBar();

    var shell = document.querySelector('.ct-shell');
    if (shell) shell.classList.toggle('ct-shell-noauth', !user);

    if (user) {
      state.loaded = false;
      state.roupasLoaded = false;
      state.dataError = null;
      state.conexaoLenta = false;
      loginBusy = false;
      loginMsg = null;
      // Rede de segurança: se o servidor não responder em 12s, libera a tela (em vez de
      // "Carregando..." para sempre) e avisa. Quando os dados chegarem, a tela atualiza sozinha.
      carregamentoTimer = setTimeout(function () {
        if (!currentUser) return;
        if (!state.loaded || !state.roupasLoaded) {
          state.loaded = true;
          state.roupasLoaded = true;
          state.conexaoLenta = true;
          render();
        }
      }, 12000);
      userRef = db.collection('usuarios').doc(user.uid);
      itemsRef = userRef.collection('itens');
      roupasRef = userRef.collection('roupas');
      movimentacoesRef = userRef.collection('movimentacoes');
      // 'moldes' é uma coleção global (fora de usuarios/{uid}): o catálogo é o
      // mesmo pra qualquer conta, e só é editado pelo site admin.
      moldesRef = db.collection('moldes');

      unsubUser = userRef.onSnapshot(function (doc) {
        state.categories = (doc.exists && doc.data().categorias) || [];
        state.tema = Object.assign({}, TEMA_PADRAO, (doc.exists && doc.data().tema) || {});
        applyTema(state.tema);
        state.loaded = true;
        state.dataError = null;
        state.conexaoLenta = false;
        renderSoon();
      }, function (err) {
        console.error('Erro ao ler categorias', err);
        state.loaded = true;
        state.dataError = err.code || err.message;
        renderSoon();
      });

      unsubItems = itemsRef.onSnapshot(function (snap) {
        state.items = snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(porMaisRecente);
        state.loaded = true;
        state.dataError = null;
        state.conexaoLenta = false;
        renderSoon();
      }, function (err) {
        console.error('Erro ao ler itens', err);
        state.loaded = true;
        state.dataError = err.code || err.message;
        renderSoon();
      });

      unsubRoupas = roupasRef.onSnapshot(function (snap) {
        state.roupas = snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(porMaisRecente);
        state.roupasLoaded = true;
        state.dataError = null;
        state.conexaoLenta = false;
        renderSoon();
      }, function (err) {
        console.error('Erro ao ler roupas', err);
        state.roupasLoaded = true;
        state.dataError = err.code || err.message;
        renderSoon();
      });

      unsubMoldes = moldesRef.where('ativo', '==', true).onSnapshot(function (snap) {
        state.moldes = snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
        state.moldesLoaded = true;
        renderSoon();
      }, function (err) {
        console.error('Erro ao ler moldes', err);
        state.moldes = [];
        state.moldesLoaded = true;
        renderSoon();
      });
    } else {
      userRef = null;
      itemsRef = null;
      roupasRef = null;
      movimentacoesRef = null;
      moldesRef = null;
      state.items = [];
      state.categories = [];
      state.roupas = [];
      state.moldes = [];
      state.moldesLoaded = false;
      state.moldeSelecao = {};
      state.formOpen = false;
      state.draft = null;
      state.roupaFormOpen = false;
      state.roupaDraft = null;
      state.consumoDraft = {};
      state.loaded = true;
      state.roupasLoaded = true;
      state.tema = Object.assign({}, TEMA_PADRAO);
      applyTema(state.tema);
      state.conexaoLenta = false;
      loginBusy = false;
      document.body.classList.remove('ct-modal-open');
      var nav = document.getElementById('ct-nav');
      if (nav) nav.innerHTML = '';
      renderLoginScreen();
    }
  });

  // ---------- Persistência ----------

  function saveCategories() {
    if (!userRef) return;
    userRef.set({ categorias: state.categories }, { merge: true }).catch(function (e) {
      console.error('Erro ao salvar categorias', e);
    });
  }

  // ---------- Tema (cores editáveis, salvas por conta) ----------

  function applyTema(tema) {
    var app = document.getElementById('catalogo-app');
    if (!app) return;
    Object.keys(TEMA_PADRAO).forEach(function (key) {
      app.style.setProperty('--' + key, (tema && tema[key]) || TEMA_PADRAO[key]);
    });
    // Tons derivados: o hover/valores acompanham a cor de destaque escolhida
    var thread = (tema && tema.thread) || TEMA_PADRAO.thread;
    app.style.setProperty('--thread-dark', escurecerHex(thread, 0.32));
    var bg = (tema && tema.bg) || TEMA_PADRAO.bg;
    document.body.style.background = bg; // sem faixa branca ao rolar além do conteúdo (celular)
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', bg);
  }

  function saveTema() {
    if (!userRef) return;
    userRef.set({ tema: state.tema }, { merge: true }).catch(function (e) {
      console.error('Erro ao salvar tema', e);
    });
  }

  // ---------- Movimentações de estoque (histórico independente de entradas/consumos/cancelamentos) ----------
  // Sempre gravadas dentro da mesma transação que altera o estoque, então nunca ficam
  // dessincronizadas do saldo real. tipo: 'entrada' | 'consumo' | 'cancelamento' (futuramente 'ajuste').

  function montarMovimentacao(campos) {
    return Object.assign({ data: firebase.firestore.FieldValue.serverTimestamp() }, campos);
  }

  // ---------- Rascunho do formulário (evita perder o que já foi digitado) ----------

  var FIELD_MAP = {
    'ct-f-nome': 'nome',
    'ct-f-quantidade': 'quantidade',
    'ct-f-valor': 'valor',
    'ct-f-estoquemin': 'estoqueMinimo',
    'ct-f-marca': 'marca',
    'ct-f-tipo': 'tipoModelo',
    'ct-f-tamanho': 'tamanho',
    'ct-f-cor': 'corEstampa'
  };

  function syncDraftFromDOM() {
    if (!state.formOpen || !state.draft) return;
    Object.keys(FIELD_MAP).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) state.draft[FIELD_MAP[id]] = el.value;
    });
    var catEl = document.getElementById('ct-f-categoria');
    if (catEl) state.draft.categoria = catEl.value;
  }

  // ---------- Foto do tecido (galeria ou câmera) ----------
  // A imagem é redimensionada e comprimida no próprio aparelho e guardada como texto
  // (data URL) no documento do tecido, então não precisa do Firebase Storage.
  var FOTO_MAX_LADO = 900;       // maior lado, em pixels
  var FOTO_MAX_CHARS = 450000;   // limite de tamanho do texto da imagem (bem abaixo de 1 MB do Firestore)

  function comprimirImagem(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type || '')) { reject(new Error('Escolha um arquivo de imagem.')); return; }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var w = img.naturalWidth, h = img.naturalHeight;
        var escala = Math.min(1, FOTO_MAX_LADO / Math.max(w, h));
        var cw = Math.max(1, Math.round(w * escala)), ch = Math.max(1, Math.round(h * escala));
        var canvas = document.createElement('canvas');
        canvas.width = cw; canvas.height = ch;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, 0, 0, cw, ch);
        var q = 0.8;
        var data = canvas.toDataURL('image/jpeg', q);
        while (data.length > FOTO_MAX_CHARS && q > 0.4) { q -= 0.1; data = canvas.toDataURL('image/jpeg', q); }
        if (data.length > FOTO_MAX_CHARS) reject(new Error('A foto é muito grande. Tente outra.'));
        else resolve(data);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('Não foi possível ler essa imagem.')); };
      img.src = url;
    });
  }

  function mostrarErroFoto(msg) {
    var errEl = document.getElementById('ct-form-error');
    if (errEl) errEl.textContent = msg;
  }

  function aplicarFoto(file) {
    if (!file || !state.draft) return;
    syncDraftFromDOM();
    mostrarErroFoto('Processando foto...');
    comprimirImagem(file).then(function (data) {
      if (!state.draft) return;
      state.draft.foto = data;
      render();
    }).catch(function (e) {
      console.error('Erro ao processar foto', e);
      mostrarErroFoto(e.message || 'Não foi possível usar essa foto.');
    });
  }

  function removerFoto() {
    syncDraftFromDOM();
    if (state.draft) state.draft.foto = '';
    render();
  }

  // Toque na foto do card: abre ampliada, toque de novo para fechar
  function abrirFotoGrande(src) {
    var box = document.createElement('div');
    box.className = 'ct-lightbox';
    var im = document.createElement('img');
    im.src = src;
    box.appendChild(im);
    box.addEventListener('click', function () { box.remove(); });
    document.body.appendChild(box);
  }

  function openNewForm() {
    state.formOpen = true;
    state.editingId = null;
    state.showOptional = false;
    state.addingCategory = false;
    state.newCategoryDraft = '';
    state.draft = Object.assign({}, EMPTY_DRAFT);
    render();
    setTimeout(function () {
      var el = document.getElementById('ct-f-nome');
      if (el) el.focus();
    }, 0);
  }

  function openEditForm(id) {
    var it = state.items.find(function (x) { return x.id === id; });
    if (!it) return;
    state.formOpen = true;
    state.editingId = id;
    state.showOptional = true;
    state.addingCategory = false;
    state.newCategoryDraft = '';
    state.draft = Object.assign({}, EMPTY_DRAFT, it, {
      quantidade: formatarQuantidade(it.quantidade),
      valor: formatarValorInput(it.valor),
      estoqueMinimo: it.estoqueMinimo === undefined ? '' : formatarQuantidade(it.estoqueMinimo)
    });
    render();
  }

  function closeForm() {
    state.formOpen = false;
    state.editingId = null;
    state.draft = null;
    render();
  }

  function deleteItem(id) {
    if (!itemsRef) return;
    var alvo = state.items.find(function (x) { return x.id === id; });
    if (!window.confirm('Excluir "' + (alvo ? alvo.nome : 'este item') + '"?\n\nEsta ação não pode ser desfeita.')) return;
    itemsRef.doc(id).delete().catch(function (e) { console.error('Erro ao excluir', e); });
  }

  // ---------- Entrada de estoque ----------

  function abrirEntrada(id) {
    state.entradaOpenId = id;
    state.entradaDraft = '';
    render();
    setTimeout(function () {
      var el = document.getElementById('ct-entrada-input');
      if (el) el.focus();
    }, 0);
  }

  function fecharEntrada() {
    state.entradaOpenId = null;
    state.entradaDraft = '';
    render();
  }

  function confirmarEntrada(id) {
    var entradaInput = document.getElementById('ct-entrada-input');
    if (entradaInput) state.entradaDraft = entradaInput.value;
    var errEl = document.getElementById('ct-entrada-error-' + id);
    var qtd = parseQuantidade(state.entradaDraft);
    if (qtd === null || qtd <= 0) {
      if (errEl) errEl.textContent = 'Informe uma quantidade válida, maior que zero.';
      return;
    }
    if (!itemsRef || !movimentacoesRef) return;
    if (errEl) errEl.textContent = 'Registrando...';

    var itemRef = itemsRef.doc(id);
    db.runTransaction(function (tx) {
      return tx.get(itemRef).then(function (doc) {
        if (!doc.exists) throw { message: 'Este tecido não existe mais.' };
        var estoqueAtual = toNumber(doc.data().quantidade);
        if (isNaN(estoqueAtual)) estoqueAtual = 0;
        var novoEstoque = roundQty(estoqueAtual + qtd);
        tx.update(itemRef, { quantidade: novoEstoque });
        var movRef = movimentacoesRef.doc();
        tx.set(movRef, montarMovimentacao({
          tipo: 'entrada',
          tecidoId: id,
          tecidoNome: doc.data().nome,
          quantidade: qtd
        }));
      });
    }).then(function () {
      state.entradaOpenId = null;
      state.entradaDraft = '';
      render();
    }).catch(function (e) {
      console.error('Erro ao registrar entrada', e);
      var errEl2 = document.getElementById('ct-entrada-error-' + id);
      if (errEl2) errEl2.textContent = e.message || 'Não foi possível registrar a entrada.';
    });
  }

  function submitForm() {
    syncDraftFromDOM();
    var v = state.draft;
    var errEl = document.getElementById('ct-form-error');
    if (!v.nome || !v.categoria || !v.quantidade || !v.valor || !v.marca) {
      errEl.textContent = 'Preencha nome, categoria, quantidade, valor e marca.';
      return;
    }
    var qtd = parseQuantidade(v.quantidade);
    var valor = parseValor(v.valor);
    var estoqueMin = (v.estoqueMinimo === undefined || v.estoqueMinimo === null || String(v.estoqueMinimo).trim() === '')
      ? ESTOQUE_MINIMO_PADRAO
      : parseQuantidade(v.estoqueMinimo);
    if (qtd === null || valor === null || estoqueMin === null) {
      errEl.textContent = 'Quantidade, valor e estoque mínimo precisam ser números válidos (0 ou mais).';
      return;
    }
    errEl.textContent = '';
    if (!itemsRef) return;

    var isNewCategory = state.categories.indexOf(v.categoria) === -1;
    if (isNewCategory) state.categories.push(v.categoria);

    var payload = {
      nome: v.nome, categoria: v.categoria, quantidade: qtd, valor: valor, estoqueMinimo: estoqueMin,
      marca: v.marca, tipoModelo: v.tipoModelo, tamanho: v.tamanho, corEstampa: v.corEstampa
    };
    // Foto (já reduzida/comprimida): grava junto no documento do tecido. Se estava
    // editando e a foto foi removida, apaga o campo no Firestore.
    if (v.foto) payload.foto = v.foto;
    else if (state.editingId) payload.foto = firebase.firestore.FieldValue.delete();

    var promise;
    if (state.editingId) {
      promise = itemsRef.doc(state.editingId).set(payload, { merge: true });
    } else {
      payload.criadoEm = firebase.firestore.FieldValue.serverTimestamp();
      promise = itemsRef.add(payload);
    }

    errEl.textContent = 'Salvando...';
    var submitBtn = document.getElementById('ct-submit-form');
    if (submitBtn) submitBtn.disabled = true;

    promise.then(function () {
      if (isNewCategory) saveCategories();
      state.formOpen = false;
      state.editingId = null;
      state.draft = null;
      render();
    }).catch(function (e) {
      console.error('Erro ao salvar item', e);
      var errEl2 = document.getElementById('ct-form-error');
      if (errEl2) errEl2.textContent = 'Não foi possível salvar (' + (e.code || e.message) + '). Confira se as regras do Firestore foram publicadas.';
      var submitBtn2 = document.getElementById('ct-submit-form');
      if (submitBtn2) submitBtn2.disabled = false;
    });
  }

  function confirmNewCategory() {
    syncDraftFromDOM();
    var name = state.newCategoryDraft.trim();
    if (!name) return;
    if (state.categories.indexOf(name) === -1) {
      state.categories.push(name);
      saveCategories();
    }
    state.addingCategory = false;
    state.newCategoryDraft = '';
    state.draft.categoria = name;
    render();
  }

  // ---------- Roupas: rascunho do formulário ----------

  function syncRoupaDraftFromDOM() {
    if (!state.roupaFormOpen || !state.roupaDraft) return;
    var nomeEl = document.getElementById('ct-r-nome');
    if (nomeEl) state.roupaDraft.nome = nomeEl.value;
    var checks = document.querySelectorAll('.ct-r-tecido-check');
    if (checks.length) {
      var arr = [];
      checks.forEach(function (c) { if (c.checked) arr.push(c.value); });
      state.roupaDraft.tecidosVinculados = arr;
    }
  }

  function openNewRoupaForm() {
    state.roupaFormOpen = true;
    state.roupaEditingId = null;
    state.roupaDraft = { nome: '', tecidosVinculados: [] };
    render();
    setTimeout(function () {
      var el = document.getElementById('ct-r-nome');
      if (el) el.focus();
    }, 0);
  }

  function openEditRoupaForm(id) {
    var r = state.roupas.find(function (x) { return x.id === id; });
    if (!r) return;
    state.roupaFormOpen = true;
    state.roupaEditingId = id;
    state.roupaDraft = { nome: r.nome, tecidosVinculados: (r.tecidosVinculados || []).slice() };
    render();
  }

  function closeRoupaForm() {
    state.roupaFormOpen = false;
    state.roupaEditingId = null;
    state.roupaDraft = null;
    render();
  }

  function deleteRoupa(id) {
    if (!roupasRef) return;
    var roupa = state.roupas.find(function (r) { return r.id === id; });
    var possuiHistorico = roupa && ((toNumber(roupa.totalConsumidoMetros) || 0) > 0 || (toNumber(roupa.totalConsumidoValor) || 0) > 0);
    if (possuiHistorico) {
      var ok = window.confirm(
        'Esta roupa possui registros de consumo.\n\nExcluir a roupa não devolverá os tecidos ao estoque.\n\nDeseja realmente continuar?'
      );
      if (!ok) return;
    } else if (!window.confirm('Excluir a roupa "' + (roupa ? roupa.nome : '') + '"?')) {
      return;
    }
    roupasRef.doc(id).delete().catch(function (e) { console.error('Erro ao excluir roupa', e); });
  }

  function submitRoupaForm() {
    syncRoupaDraftFromDOM();
    var v = state.roupaDraft;
    var errEl = document.getElementById('ct-roupa-form-error');
    if (!v.nome || !v.nome.trim()) { errEl.textContent = 'Informe o nome da roupa.'; return; }
    if (!v.tecidosVinculados || v.tecidosVinculados.length === 0) { errEl.textContent = 'Selecione ao menos um tecido.'; return; }
    errEl.textContent = '';
    if (!roupasRef) return;

    var payload = { nome: v.nome.trim(), tecidosVinculados: v.tecidosVinculados };
    var promise;
    if (state.roupaEditingId) {
      promise = roupasRef.doc(state.roupaEditingId).set(payload, { merge: true });
    } else {
      payload.criadoEm = firebase.firestore.FieldValue.serverTimestamp();
      promise = roupasRef.add(payload);
    }

    errEl.textContent = 'Salvando...';
    var submitBtn = document.getElementById('ct-roupa-submit-form');
    if (submitBtn) submitBtn.disabled = true;

    promise.then(function () {
      state.roupaFormOpen = false;
      state.roupaEditingId = null;
      state.roupaDraft = null;
      render();
    }).catch(function (e) {
      console.error('Erro ao salvar roupa', e);
      var errEl2 = document.getElementById('ct-roupa-form-error');
      if (errEl2) errEl2.textContent = 'Não foi possível salvar (' + (e.code || e.message) + ').';
      var submitBtn2 = document.getElementById('ct-roupa-submit-form');
      if (submitBtn2) submitBtn2.disabled = false;
    });
  }

  // ---------- Consumo de tecido pelas roupas ----------

  function syncConsumoDraftFromDOM() {
    document.querySelectorAll('.ct-consumo-input').forEach(function (el) {
      var key = el.getAttribute('data-key');
      if (key) state.consumoDraft[key] = el.value;
    });
  }

  // Monta a lista de usos válidos a partir do que o usuário digitou nos campos de consumo,
  // sem tocar no Firestore ainda. Reaproveitada tanto para o preview de custo quanto para
  // validar antes de abrir a confirmação.
  function coletarUsosConsumo(roupa, roupaId) {
    var usages = [];
    var erro = null;
    (roupa.tecidosVinculados || []).forEach(function (tecidoId) {
      var tecido = state.items.find(function (it) { return it.id === tecidoId; });
      if (!tecido) return; // tecido removido do estoque, ignora
      var raw = state.consumoDraft[roupaId + ':' + tecidoId];
      if (raw === undefined || raw === '' || raw === null) return;
      var qty = parseQuantidade(raw);
      if (qty === null) { erro = 'Informe valores válidos (0 ou mais).'; return; }
      if (qty > 0) {
        var valorUnitario = toNumber(tecido.valor);
        if (isNaN(valorUnitario)) valorUnitario = 0;
        usages.push({ tecidoId: tecidoId, tecidoNome: tecido.nome, qty: qty, valorUnitarioPreview: valorUnitario });
      }
    });
    return { usages: usages, erro: erro };
  }

  function registrarConsumo(roupaId) {
    syncConsumoDraftFromDOM();
    var roupa = state.roupas.find(function (r) { return r.id === roupaId; });
    var errEl = document.getElementById('ct-roupa-error-' + roupaId);
    if (!roupa || !itemsRef || !roupasRef || !movimentacoesRef) return;

    var coleta = coletarUsosConsumo(roupa, roupaId);
    if (coleta.erro) { if (errEl) errEl.textContent = coleta.erro; return; }
    var usages = coleta.usages;
    if (usages.length === 0) { if (errEl) errEl.textContent = 'Informe ao menos uma quantidade utilizada.'; return; }

    var totalPreview = 0;
    var resumo = usages.map(function (u) {
      var custo = u.qty * u.valorUnitarioPreview;
      totalPreview += custo;
      return u.tecidoNome + ': ' + formatarNumero(u.qty) + ' m (' + fmtMoney(custo) + ')';
    }).join('\n');
    var confirmado = window.confirm(
      'Confirmar consumo?\n\nRoupa: ' + roupa.nome + '\n' + resumo + '\n\nTotal: ' + fmtMoney(totalPreview)
    );
    if (!confirmado) return;

    if (errEl) errEl.textContent = 'Registrando...';

    var roupaRef = roupasRef.doc(roupaId);

    db.runTransaction(function (tx) {
      var reads = usages.map(function (u) {
        return tx.get(itemsRef.doc(u.tecidoId)).then(function (doc) {
          if (!doc.exists) throw { message: 'O tecido "' + u.tecidoNome + '" não existe mais no estoque.' };
          var estoqueAtual = toNumber(doc.data().quantidade);
          if (isNaN(estoqueAtual)) estoqueAtual = 0;
          if (u.qty > estoqueAtual) {
            throw { message: 'Estoque insuficiente de "' + u.tecidoNome + '" (disponível: ' + formatarNumero(estoqueAtual) + ').' };
          }
          var valorUnitario = toNumber(doc.data().valor);
          if (isNaN(valorUnitario)) valorUnitario = 0;
          return { ref: itemsRef.doc(u.tecidoId), novoEstoque: roundQty(estoqueAtual - u.qty), valorUnitario: valorUnitario, u: u };
        });
      });
      return Promise.all(reads).then(function (results) {
        var somaMetros = 0, somaValor = 0;
        var roupaUpdates = {};
        results.forEach(function (r) {
          tx.update(r.ref, { quantidade: r.novoEstoque });
          var valorGasto = Math.round(r.u.qty * r.valorUnitario * 100) / 100;
          somaMetros += r.u.qty;
          somaValor += valorGasto;
          var consumoRef = roupaRef.collection('consumos').doc();
          tx.set(consumoRef, {
            tecidoId: r.u.tecidoId,
            tecidoNome: r.u.tecidoNome,
            quantidade: r.u.qty,
            valorUnitario: r.valorUnitario,
            valorGasto: valorGasto,
            status: 'ativo',
            data: firebase.firestore.FieldValue.serverTimestamp()
          });
          var movRef = movimentacoesRef.doc();
          tx.set(movRef, montarMovimentacao({
            tipo: 'consumo',
            roupaId: roupaId,
            roupaNome: roupa.nome,
            tecidoId: r.u.tecidoId,
            tecidoNome: r.u.tecidoNome,
            quantidade: r.u.qty,
            valorUnitario: r.valorUnitario,
            valorTotal: valorGasto,
            consumoId: consumoRef.id
          }));
          roupaUpdates['consumoPorTecido.' + r.u.tecidoId] = firebase.firestore.FieldValue.increment(r.u.qty);
        });
        roupaUpdates.totalConsumidoMetros = firebase.firestore.FieldValue.increment(somaMetros);
        roupaUpdates.totalConsumidoValor = firebase.firestore.FieldValue.increment(somaValor);
        tx.update(roupaRef, roupaUpdates);
      });
    }).then(function () {
      usages.forEach(function (u) { delete state.consumoDraft[roupaId + ':' + u.tecidoId]; });
      if (state.historicoOpen[roupaId]) fetchHistorico(roupaId);
      var errEl2 = document.getElementById('ct-roupa-error-' + roupaId);
      if (errEl2) errEl2.textContent = '';
      render();
    }).catch(function (e) {
      console.error('Erro ao registrar consumo', e);
      var errEl2 = document.getElementById('ct-roupa-error-' + roupaId);
      if (errEl2) errEl2.textContent = e.message || 'Não foi possível registrar o consumo.';
    });
  }

  // ---------- Cancelar/desfazer um consumo ----------
  // Nunca apaga o registro: marca status: 'cancelado', devolve a quantidade ao tecido
  // (se ele ainda existir) e grava uma movimentação de cancelamento. Tudo em uma transação
  // para impedir que o mesmo consumo seja cancelado duas vezes (checa status dentro dela).

  function cancelarConsumo(roupaId, consumoId) {
    var roupa = state.roupas.find(function (r) { return r.id === roupaId; });
    if (!roupa || !roupasRef || !itemsRef || !movimentacoesRef) return;

    var confirmado = window.confirm('Desfazer este consumo?\n\nA quantidade será devolvida ao estoque do tecido, se ele ainda existir.');
    if (!confirmado) return;

    var roupaRef = roupasRef.doc(roupaId);
    var consumoRef = roupaRef.collection('consumos').doc(consumoId);

    db.runTransaction(function (tx) {
      return tx.get(consumoRef).then(function (consumoDoc) {
        if (!consumoDoc.exists) throw { message: 'Este registro de consumo não foi encontrado.' };
        var consumo = consumoDoc.data();
        if (consumo.status === 'cancelado') throw { message: 'Este consumo já foi cancelado.' };

        var qty = toNumber(consumo.quantidade);
        if (isNaN(qty)) qty = 0;
        var valorGasto = toNumber(consumo.valorGasto);
        if (isNaN(valorGasto)) valorGasto = 0;

        return tx.get(itemsRef.doc(consumo.tecidoId)).then(function (tecidoDoc) {
          if (tecidoDoc.exists) {
            var estoqueAtual = toNumber(tecidoDoc.data().quantidade);
            if (isNaN(estoqueAtual)) estoqueAtual = 0;
            tx.update(itemsRef.doc(consumo.tecidoId), { quantidade: roundQty(estoqueAtual + qty) });
          }

          tx.update(consumoRef, { status: 'cancelado' });

          var campoConsumoTecido = 'consumoPorTecido.' + consumo.tecidoId;
          var decremento = {};
          decremento[campoConsumoTecido] = firebase.firestore.FieldValue.increment(-qty);
          tx.update(roupaRef, Object.assign({
            totalConsumidoMetros: firebase.firestore.FieldValue.increment(-qty),
            totalConsumidoValor: firebase.firestore.FieldValue.increment(-valorGasto)
          }, decremento));

          var movRef = movimentacoesRef.doc();
          tx.set(movRef, montarMovimentacao({
            tipo: 'cancelamento',
            roupaId: roupaId,
            roupaNome: roupa.nome,
            tecidoId: consumo.tecidoId,
            tecidoNome: consumo.tecidoNome,
            quantidade: qty,
            valorTotal: valorGasto,
            consumoId: consumoId,
            estoqueDevolvido: tecidoDoc.exists
          }));
        });
      });
    }).then(function () {
      if (state.historicoOpen[roupaId]) fetchHistorico(roupaId);
      render();
    }).catch(function (e) {
      console.error('Erro ao cancelar consumo', e);
      var errEl = document.getElementById('ct-roupa-error-' + roupaId);
      if (errEl) errEl.textContent = e.message || 'Não foi possível cancelar o consumo.';
      render();
    });
  }

  function fetchHistorico(roupaId) {
    if (!roupasRef) return;
    roupasRef.doc(roupaId).collection('consumos').orderBy('data', 'desc').limit(20).get().then(function (snap) {
      state.historicoCache[roupaId] = snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
      render();
    }).catch(function (e) {
      console.error('Erro ao buscar histórico', e);
      state.historicoCache[roupaId] = [];
      render();
    });
  }

  function toggleHistorico(roupaId) {
    var isOpen = !!state.historicoOpen[roupaId];
    if (isOpen) {
      state.historicoOpen[roupaId] = false;
      render();
    } else {
      state.historicoOpen[roupaId] = true;
      render();
      fetchHistorico(roupaId);
    }
  }

  // ---------- Render ----------

  function renderChips() {
    var cats = state.categories.slice().sort();
    var html = '<div class="ct-chips">';
    html += '<div class="ct-chip' + (state.filterCat === null ? ' active' : '') + '" style="background:var(--line);color:var(--ink)" data-allchip="1">Todos</div>';
    cats.forEach(function (c) {
      var cc = catColor(c);
      html += '<div class="ct-chip' + (state.filterCat === c ? ' active' : '') + '" style="background:' + cc.bg + ';color:' + cc.color + '" data-catchip="' + esc(c) + '">' + esc(c) + '</div>';
    });
    html += '<div class="ct-chip ct-chip-alert' + (state.onlyLow ? ' active' : '') + '" data-lowchip="1">&#9888; Estoque baixo</div>';
    html += '</div>';
    return html;
  }

  function renderCard(it) {
    var cc = catColor(it.categoria);
    var status = obterStatusEstoque(it);
    var extras = '';
    if (it.tipoModelo) extras += '<div class="ct-card-row"><span>Tipo/modelo</span><span>' + esc(it.tipoModelo) + '</span></div>';
    if (it.tamanho) extras += '<div class="ct-card-row"><span>Tamanho</span><span>' + esc(it.tamanho) + '</span></div>';
    if (it.corEstampa) extras += '<div class="ct-card-row"><span>Cor/estampa</span><span>' + esc(it.corEstampa) + '</span></div>';

    var entradaBlock = '';
    if (state.entradaOpenId === it.id) {
      entradaBlock =
        '<div class="ct-entrada-form">' +
        '<div class="ct-field"><label>Quantidade a adicionar</label><input id="ct-entrada-input" value="' + esc(state.entradaDraft) + '" placeholder="10" /></div>' +
        '<div id="ct-entrada-error-' + it.id + '" class="ct-error"></div>' +
        '<div class="ct-form-actions">' +
        '<button class="ct-btn" data-confirmar-entrada="' + it.id + '">Confirmar entrada</button>' +
        '<button class="ct-btn ct-btn-ghost" data-cancelar-entrada="1">Cancelar</button>' +
        '</div>' +
        '</div>';
    }

    return '' +
      '<div class="ct-card">' +
      '<div class="ct-pinked" style="--tag-color:' + cc.color + '"></div>' +
      '<div class="ct-card-body">' +
      (it.foto ? '<img class="ct-tecido-foto" data-foto-view="1" src="' + esc(it.foto) + '" alt="Foto de ' + esc(it.nome) + '" loading="lazy" decoding="async" />' : '') +
      '<div class="ct-card-top">' +
      '<div class="ct-card-name">' + esc(it.nome) + '</div>' +
      '<div class="ct-card-actions">' +
      '<button class="ct-icon-btn" data-open-entrada="' + it.id + '" aria-label="Registrar entrada" title="Registrar entrada">&#43;</button>' +
      '<button class="ct-icon-btn" data-edit="' + it.id + '" aria-label="Editar" title="Editar">&#9998;</button>' +
      '<button class="ct-icon-btn" data-del="' + it.id + '" aria-label="Excluir" title="Excluir">&#10005;</button>' +
      '</div>' +
      '</div>' +
      '<span class="ct-tag" style="--tag-color:' + cc.color + ';--tag-bg:' + cc.bg + '">' + esc(it.categoria) + '</span>' +
      '<div class="ct-card-row"><span>Marca</span><span>' + esc(it.marca) + '</span></div>' +
      '<div class="ct-card-row"><span>Quantidade</span><span>' + formatarNumero(it.quantidade) + '</span></div>' +
      '<div class="ct-stock-row"><span class="ct-stock-dot ct-stock-' + status.key + '"></span><span class="ct-stock-label ct-stock-' + status.key + '">' + status.label + '</span></div>' +
      extras +
      '<div class="ct-card-row" style="border-top:1px solid var(--line);margin-top:6px;padding-top:8px"><span>Valor</span><span class="ct-valor">' + fmtMoney(it.valor) + '</span></div>' +
      '<div class="ct-card-row"><span>Valor em estoque</span><span>' + fmtMoney(toNumber(it.quantidade) * toNumber(it.valor)) + '</span></div>' +
      entradaBlock +
      '</div>' +
      '</div>';
  }

  function valorEmEstoque(it) {
    var q = toNumber(it.quantidade), v = toNumber(it.valor);
    return (isNaN(q) ? 0 : q) * (isNaN(v) ? 0 : v);
  }

  function filteredItems() {
    var lista = state.items.filter(function (it) {
      if (state.filterCat && it.categoria !== state.filterCat) return false;
      if (state.onlyLow && obterStatusEstoque(it).key === 'normal') return false;
      if (state.search) {
        var q = state.search.toLowerCase();
        var hay = ((it.nome || '') + ' ' + (it.marca || '') + ' ' + (it.categoria || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    // "recentes" mantém a ordem que já vem do Firestore
    if (state.sort === 'nome') {
      lista.sort(function (a, b) { return String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR'); });
    } else if (state.sort === 'estoque') {
      lista.sort(function (a, b) { return (toNumber(a.quantidade) || 0) - (toNumber(b.quantidade) || 0); });
    } else if (state.sort === 'valor') {
      lista.sort(function (a, b) { return valorEmEstoque(b) - valorEmEstoque(a); });
    }
    return lista;
  }

  function renderForm() {
    var v = state.draft || Object.assign({}, EMPTY_DRAFT);
    var catOptions = state.categories.slice().sort().map(function (c) {
      return '<option value="' + esc(c) + '"' + (c === v.categoria ? ' selected' : '') + '>' + esc(c) + '</option>';
    }).join('');

    var catField = state.addingCategory ?
      '<div class="ct-newcat-row"><input id="ct-newcat-input" placeholder="Nome da nova categoria" value="' + esc(state.newCategoryDraft) + '" /><button class="ct-btn ct-btn-ghost" id="ct-confirm-newcat" type="button">Adicionar</button></div>' :
      '<select id="ct-f-categoria">' +
      '<option value="">Selecione...</option>' +
      catOptions +
      '</select>' +
      '<span class="ct-optional-toggle" id="ct-open-newcat">+ criar nova categoria</span>';

    var html = '' +
      '<div class="ct-overlay">' +
      '<p class="ct-form-title">' + (state.editingId ? 'Editar item' : 'Novo item') + '</p>' +
      '<div class="ct-field ct-foto-field"><label>Foto do tecido</label>' +
      (v.foto ? '<img class="ct-foto-preview" src="' + esc(v.foto) + '" alt="Foto do tecido" />' : '<div class="ct-foto-vazio">Nenhuma foto</div>') +
      '<div class="ct-foto-actions">' +
      '<button type="button" class="ct-btn ct-btn-ghost" data-foto-pick="camera">&#128247; Tirar foto</button>' +
      '<button type="button" class="ct-btn ct-btn-ghost" data-foto-pick="galeria">&#128444; Galeria</button>' +
      (v.foto ? '<button type="button" class="ct-btn ct-btn-ghost" id="ct-foto-remove">Remover</button>' : '') +
      '</div>' +
      '<input type="file" id="ct-foto-camera" accept="image/*" capture="environment" hidden />' +
      '<input type="file" id="ct-foto-galeria" accept="image/*" hidden />' +
      '</div>' +
      '<div class="ct-field"><label>Nome *</label><input id="ct-f-nome" value="' + esc(v.nome) + '" placeholder="Tricoline Floral" /></div>' +
      '<div class="ct-field"><label>Categoria *</label>' + catField + '</div>' +
      '<div class="ct-row2">' +
      '<div class="ct-field"><label>Quantidade *</label><input id="ct-f-quantidade" value="' + esc(v.quantidade) + '" placeholder="15" /></div>' +
      '<div class="ct-field"><label>Valor *</label><input id="ct-f-valor" value="' + esc(v.valor) + '" placeholder="25,90" /></div>' +
      '</div>' +
      '<div class="ct-field"><label>Estoque mínimo</label><input id="ct-f-estoquemin" value="' + esc(v.estoqueMinimo) + '" placeholder="0" /></div>' +
      '<div class="ct-field"><label>Marca *</label><input id="ct-f-marca" value="' + esc(v.marca) + '" placeholder="Círculo" /></div>' +
      (state.showOptional ? '' : '<span class="ct-optional-toggle" id="ct-show-optional">+ tipo, tamanho e cor (opcional)</span>') +
      '<div style="' + (state.showOptional ? '' : 'display:none') + '">' +
      '<div class="ct-field"><label>Tipo / modelo</label><input id="ct-f-tipo" value="' + esc(v.tipoModelo) + '" placeholder="Tricoline" /></div>' +
      '<div class="ct-row2">' +
      '<div class="ct-field"><label>Tamanho / medida</label><input id="ct-f-tamanho" value="' + esc(v.tamanho) + '" placeholder="1,50 m" /></div>' +
      '<div class="ct-field"><label>Cor / estampa</label><input id="ct-f-cor" value="' + esc(v.corEstampa) + '" placeholder="Azul floral" /></div>' +
      '</div>' +
      '</div>' +
      '<div id="ct-form-error" class="ct-error"></div>' +
      '<div class="ct-form-actions">' +
      '<button class="ct-btn" id="ct-submit-form">' + (state.editingId ? 'Salvar alterações' : 'Adicionar item') + '</button>' +
      '<button class="ct-btn ct-btn-ghost" id="ct-cancel-form">Cancelar</button>' +
      '</div>' +
      '</div>';
    return html;
  }

  function renderTecidosTab() {
    var items = filteredItems();
    var html = '<div class="ct-page-header"><h2>Tecidos</h2><p>Seu estoque de tecidos, linhas e aviamentos.</p></div>';
    html += '<div class="ct-toolbar">' +
      '<input class="ct-search" id="ct-search-input" type="search" placeholder="Buscar por nome, marca ou categoria" value="' + esc(state.search) + '" />' +
      '<select class="ct-sort" id="ct-sort-select" aria-label="Ordenar">' +
        [['recentes', 'Mais recentes'], ['nome', 'Nome (A–Z)'], ['estoque', 'Menor estoque'], ['valor', 'Maior valor em estoque']].map(function (o) {
          return '<option value="' + o[0] + '"' + (state.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
        }).join('') +
      '</select>' +
      '<button class="ct-btn" id="ct-open-new">+ Novo item</button>' +
      '</div>';
    html += renderChips();

    if (items.length > 0) {
      var totalM = 0, totalV = 0;
      items.forEach(function (it) {
        var q = toNumber(it.quantidade);
        if (!isNaN(q)) {
          totalM += q;
          var v = toNumber(it.valor);
          if (!isNaN(v)) totalV += q * v;
        }
      });
      html += '<div class="ct-summary-bar"><span>Em estoque: <b>' + fmtMetros(totalM) + '</b></span><span>Valor em estoque: <b>' + fmtMoney(totalV) + '</b></span></div>';
    }

    if (items.length === 0) {
      html += '<div class="ct-empty"><b>' + (state.items.length === 0 ? 'Nenhum item cadastrado' : 'Nada encontrado') + '</b>' +
        (state.items.length === 0 ? 'Cadastre seu primeiro tecido, linha ou aviamento.' : 'Tente outra busca ou categoria.') + '</div>';
    } else {
      html += '<div class="ct-grid">' + items.map(renderCard).join('') + '</div>';
    }

    if (state.formOpen) html += renderForm();
    return html;
  }

  function renderRoupaForm() {
    var v = state.roupaDraft || { nome: '', tecidosVinculados: [] };
    var checkboxes = state.items.length === 0
      ? '<p style="font-size:13px;color:var(--ink-soft)">Cadastre tecidos na aba Tecidos antes de criar uma roupa.</p>'
      : state.items.slice().sort(function (a, b) { return String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR'); }).map(function (it) {
          var checked = v.tecidosVinculados.indexOf(it.id) > -1;
          return '<label class="ct-check-row"><input type="checkbox" class="ct-r-tecido-check" value="' + esc(it.id) + '"' + (checked ? ' checked' : '') + ' /> ' +
            esc(it.nome) + ' <span class="ct-check-stock">(' + formatarNumero(it.quantidade) + ' disponível)</span></label>';
        }).join('');

    return '' +
      '<div class="ct-overlay">' +
      '<p class="ct-form-title">' + (state.roupaEditingId ? 'Editar roupa' : 'Nova roupa') + '</p>' +
      '<div class="ct-field"><label>Nome *</label><input id="ct-r-nome" value="' + esc(v.nome) + '" placeholder="Camisa X" /></div>' +
      '<div class="ct-field"><label>Tecidos que podem ser usados *</label><div class="ct-check-list">' + checkboxes + '</div></div>' +
      '<div id="ct-roupa-form-error" class="ct-error"></div>' +
      '<div class="ct-form-actions">' +
      '<button class="ct-btn" id="ct-roupa-submit-form">' + (state.roupaEditingId ? 'Salvar alterações' : 'Criar roupa') + '</button>' +
      '<button class="ct-btn ct-btn-ghost" id="ct-roupa-cancel-form">Cancelar</button>' +
      '</div>' +
      '</div>';
  }

  function renderRoupaCard(roupa) {
    var linked = (roupa.tecidosVinculados || [])
      .map(function (id) { return state.items.find(function (it) { return it.id === id; }); })
      .filter(Boolean);

    var consumoPorTecido = roupa.consumoPorTecido || {};

    var rows = linked.length === 0
      ? '<p style="font-size:12.5px;color:var(--ink-soft)">Nenhum tecido vinculado disponível (pode ter sido removido do estoque).</p>'
      : linked.map(function (it) {
          var key = roupa.id + ':' + it.id;
          var val = state.consumoDraft[key] !== undefined ? state.consumoDraft[key] : '';
          var valorUnitario = toNumber(it.valor);
          if (isNaN(valorUnitario)) valorUnitario = 0;
          var custoAtual = isNaN(toNumber(val)) ? 0 : toNumber(val) * valorUnitario;
          var consumidoNestaRoupa = toNumber(consumoPorTecido[it.id]) || 0;
          return '<div class="ct-roupa-tecido-row">' +
            '<span class="ct-roupa-tecido-name">' + esc(it.nome) +
            '<small>Disponível: ' + formatarNumero(it.quantidade) + ' m · Consumido nesta roupa: ' + formatarNumero(consumidoNestaRoupa) + ' m</small>' +
            '</span>' +
            '<span class="ct-consumo-col">' +
            '<input class="ct-consumo-input" data-key="' + esc(key) + '" data-valorunit="' + valorUnitario + '" value="' + esc(val) + '" placeholder="0" />' +
            '<span class="ct-consumo-custo" data-costfor="' + esc(key) + '">' + fmtMoney(custoAtual) + '</span>' +
            '</span>' +
            '</div>';
        }).join('');

    return '' +
      '<div class="ct-roupa-card">' +
      '<div class="ct-card-top">' +
      '<div class="ct-card-name">' + esc(roupa.nome) + '</div>' +
      '<div class="ct-card-actions">' +
      '<button class="ct-icon-btn" data-edit-roupa="' + roupa.id + '" aria-label="Editar" title="Editar">&#9998;</button>' +
      '<button class="ct-icon-btn" data-del-roupa="' + roupa.id + '" aria-label="Excluir" title="Excluir">&#10005;</button>' +
      '</div>' +
      '</div>' +
      '<div class="ct-roupa-total">Já consumido: <b>' + fmtMetros(roupa.totalConsumidoMetros || 0) + '</b> · <b>' + fmtMoney(roupa.totalConsumidoValor || 0) + '</b></div>' +
      rows +
      '<div id="ct-roupa-error-' + roupa.id + '" class="ct-error"></div>' +
      '<div class="ct-form-actions">' +
      '<button class="ct-btn" data-registrar-consumo="' + roupa.id + '">Registrar consumo</button>' +
      '<button class="ct-btn ct-btn-ghost" data-toggle-historico="' + roupa.id + '">' + (state.historicoOpen[roupa.id] ? 'Ocultar histórico' : 'Ver histórico') + '</button>' +
      '</div>' +
      '</div>';
  }

  // O histórico não fica dentro do box da roupa: é um painel separado, que ocupa a
  // largura inteira da grade (grid-column: 1 / -1 no CSS). Assim o tamanho do card da
  // roupa nunca muda quando o histórico abre/fecha, e não desalinha os cards vizinhos
  // nem os próximos boxes que forem adicionados aqui no futuro.
  function renderHistoricoPanel(roupa) {
    var cache = state.historicoCache[roupa.id];
    var body;
    if (!cache) {
      body = '<p class="ct-dash-empty">Carregando histórico...</p>';
    } else if (cache.length === 0) {
      body = '<p class="ct-dash-empty">Nenhum consumo registrado ainda.</p>';
    } else {
      body = cache.map(function (c) {
        var cancelado = c.status === 'cancelado';
        var statusLabel = cancelado ? 'Cancelado' : 'Ativo';
        var desfazerBtn = cancelado ? '' :
          '<button class="ct-icon-btn" data-cancel-consumo="' + roupa.id + ':' + c.id + '" title="Desfazer consumo">&#8617;</button>';
        return '<div class="ct-historico-row' + (cancelado ? ' ct-historico-cancelado' : '') + '">' +
          '<span>' + esc(c.tecidoNome) + ' — ' + formatarNumero(c.quantidade) + ' m — ' + fmtMoney(c.valorGasto) + ' · ' + statusLabel + '</span>' +
          '<span>' + esc(fmtData(c.data)) + desfazerBtn + '</span>' +
          '</div>';
      }).join('');
    }
    return '<div class="ct-historico-panel"><h3>Histórico de consumo — ' + esc(roupa.nome) + '</h3>' + body + '</div>';
  }

  function renderRoupasTab() {
    var html = '<div class="ct-page-header"><h2>Roupas</h2><p>Peças cadastradas e consumo de tecido em cada uma.</p></div>';
    html += '<div class="ct-toolbar"><button class="ct-btn" id="ct-open-new-roupa">+ Nova roupa</button></div>';

    if (state.roupas.length > 0) {
      var totalM = 0, totalV = 0;
      state.roupas.forEach(function (r) {
        totalM += toNumber(r.totalConsumidoMetros || 0) || 0;
        totalV += toNumber(r.totalConsumidoValor || 0) || 0;
      });
      html += '<div class="ct-summary-bar"><span>Total consumido (todas as roupas): <b>' + fmtMetros(totalM) + '</b></span><span>Valor total gasto: <b>' + fmtMoney(totalV) + '</b></span></div>';
    }

    if (state.roupas.length === 0) {
      html += '<div class="ct-empty"><b>Nenhuma roupa cadastrada</b>Crie uma roupa e vincule os tecidos que ela usa.</div>';
    } else {
      var gridItems = state.roupas.map(function (r) {
        var itemHtml = renderRoupaCard(r);
        if (state.historicoOpen[r.id]) itemHtml += renderHistoricoPanel(r);
        return itemHtml;
      }).join('');
      html += '<div class="ct-grid">' + gridItems + '</div>';
    }

    if (state.roupaFormOpen) html += renderRoupaForm();
    return html;
  }

  // ---------- Moldes (catálogo global, somente leitura aqui — cadastro é no site admin) ----------
  // Cada molde tem uma lista "materiais": [{ nome, quantidade, unidade }]. Como o catálogo
  // é global e o estoque é por conta, a comparação casa pelo NOME do material com os
  // tecidos/itens do usuário logado (busca por substring, sem exigir IDs iguais).

  // Sugestão inicial: primeiro tecido do estoque cujo nome bate com o nome do material
  // do molde (substring nos dois sentidos). Só usada pra pré-selecionar o <select> antes
  // da pessoa escolher manualmente — ela pode trocar por qualquer outro tecido do estoque.
  function sugerirTecidoParaMaterial(nomeMaterial) {
    var termo = String(nomeMaterial || '').toLowerCase().trim();
    if (!termo) return '';
    var achado = state.items.find(function (it) {
      var nomeIt = String(it.nome || '').toLowerCase();
      return nomeIt.indexOf(termo) > -1 || termo.indexOf(nomeIt) > -1;
    });
    return achado ? achado.id : '';
  }

  function calcularDisponibilidadeMolde(molde) {
    var materiais = molde.materiais || [];
    var selecao = state.moldeSelecao[molde.id] || {};
    var linhas = materiais.map(function (m, idx) {
      var necessario = toNumber(m.quantidade) || 0;
      var tecidoId = selecao[idx] !== undefined ? selecao[idx] : sugerirTecidoParaMaterial(m.nome);
      var tecido = tecidoId ? state.items.find(function (it) { return it.id === tecidoId; }) : null;

      var disponivel = tecido ? (toNumber(tecido.quantidade) || 0) : 0;
      var valorUnit = tecido ? (toNumber(tecido.valor) || 0) : null;
      var custo = tecido ? necessario * valorUnit : null;

      return {
        nome: m.nome, unidade: m.unidade || '', necessario: necessario,
        tecidoId: tecidoId, tecidoNome: tecido ? tecido.nome : '',
        disponivel: disponivel, ok: !!tecido && disponivel >= necessario,
        custo: custo
      };
    });
    var completo = linhas.length > 0 && linhas.every(function (l) { return l.ok; });

    var custoTotal = 0, custoConhecido = false, faltaEscolher = false;
    linhas.forEach(function (l) {
      if (l.custo !== null) { custoTotal += l.custo; custoConhecido = true; }
      else if (l.necessario > 0) faltaEscolher = true;
    });

    return { linhas: linhas, completo: completo, custoTotal: custoTotal, custoConhecido: custoConhecido, faltaEscolher: faltaEscolher };
  }

  function renderMoldeCard(molde) {
    var disp = calcularDisponibilidadeMolde(molde);
    var statusKey = disp.linhas.length === 0 ? 'baixo' : (disp.completo ? 'normal' : 'sem');
    var statusLabel = disp.linhas.length === 0 ? 'Sem lista de materiais' : (disp.completo ? 'Você tem tudo' : (disp.faltaEscolher ? 'Escolha o tecido de cada material' : 'Faltam materiais'));

    var itensOrdenados = state.items.slice().sort(function (a, b) { return String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR'); });

    var materiaisHtml = disp.linhas.map(function (l, idx) {
      var options = '<option value="">Selecione o tecido...</option>' +
        itensOrdenados.map(function (it) {
          return '<option value="' + esc(it.id) + '"' + (it.id === l.tecidoId ? ' selected' : '') + '>' +
            esc(it.nome) + ' (' + formatarNumero(it.quantidade) + ' disponível)' + '</option>';
        }).join('');

      return '<div class="ct-molde-mat-row">' +
        '<div class="ct-molde-mat-top">' +
        '<span>' + esc(l.nome) + (l.unidade ? ' · precisa de ' + formatarNumero(l.necessario) + ' ' + esc(l.unidade) : '') + '</span>' +
        (l.tecidoId ? '<span class="' + (l.ok ? 'ct-stock-label ct-stock-normal' : 'ct-stock-label ct-stock-sem') + '">' + formatarNumero(l.disponivel) + ' disponível</span>' : '') +
        '</div>' +
        '<select class="ct-molde-mat-select" data-molde="' + esc(molde.id) + '" data-idx="' + idx + '">' + options + '</select>' +
        '</div>';
    }).join('');

    var cc = catColor(molde.categoria || 'Molde');

    var custoHtml = '';
    if (disp.custoConhecido) {
      custoHtml = '<div class="ct-card-row" style="border-top:1px solid var(--line);margin-top:6px;padding-top:8px">' +
        '<span>' + (disp.completo ? 'Sai por (com os tecidos escolhidos)' : 'Custo estimado' + (disp.faltaEscolher ? ' (parcial — falta escolher tecido)' : '')) + '</span>' +
        '<span class="ct-valor">' + fmtMoney(disp.custoTotal) + '</span></div>';
    }

    return '' +
      '<div class="ct-card">' +
      '<div class="ct-pinked" style="--tag-color:' + cc.color + '"></div>' +
      '<div class="ct-card-body">' +
      (molde.fotoUrl ? '<img class="ct-molde-foto" src="' + esc(molde.fotoUrl) + '" alt="" />' : '') +
      '<div class="ct-card-top"><div class="ct-card-name">' + esc(molde.nome) + '</div></div>' +
      (molde.categoria ? '<span class="ct-tag" style="--tag-color:' + cc.color + ';--tag-bg:' + cc.bg + '">' + esc(molde.categoria) + '</span>' : '') +
      (molde.descricao ? '<p style="font-size:12.5px;color:var(--ink-soft);margin:0 0 8px">' + esc(molde.descricao) + '</p>' : '') +
      '<div class="ct-stock-row"><span class="ct-stock-dot ct-stock-' + statusKey + '"></span><span class="ct-stock-label ct-stock-' + statusKey + '">' + statusLabel + '</span></div>' +
      materiaisHtml +
      custoHtml +
      '</div>' +
      '</div>';
  }

  function moldeCategorias() {
    var set = {};
    state.moldes.forEach(function (m) { if (m.categoria) set[m.categoria] = true; });
    return Object.keys(set).sort();
  }

  function filteredMoldes() {
    return state.moldes.filter(function (m) {
      if (state.moldeFilterCat && m.categoria !== state.moldeFilterCat) return false;
      if (state.moldeSearch) {
        var q = state.moldeSearch.toLowerCase();
        var hay = ((m.nome || '') + ' ' + (m.categoria || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderMoldesTab() {
    if (!state.moldesLoaded) return '<div class="ct-loading">Carregando moldes...</div>';

    var cats = moldeCategorias();
    var chips = '<div class="ct-chips">' +
      '<div class="ct-chip' + (state.moldeFilterCat === null ? ' active' : '') + '" style="background:var(--line);color:var(--ink)" data-moldechip="">Todos</div>' +
      cats.map(function (c) {
        var cc = catColor(c);
        return '<div class="ct-chip' + (state.moldeFilterCat === c ? ' active' : '') + '" style="background:' + cc.bg + ';color:' + cc.color + '" data-moldechip="' + esc(c) + '">' + esc(c) + '</div>';
      }).join('') + '</div>';

    var items = filteredMoldes();
    var html = '<div class="ct-page-header"><h2>Moldes</h2><p>Escolha uma roupa e veja se você tem tecido e material suficiente. Catálogo cadastrado pelo site admin.</p></div>';
    html += '<div class="ct-toolbar"><input class="ct-search" id="ct-molde-search-input" placeholder="Buscar molde" value="' + esc(state.moldeSearch) + '" /></div>';
    html += chips;

    if (items.length === 0) {
      html += '<div class="ct-empty"><b>' + (state.moldes.length === 0 ? 'Nenhum molde publicado ainda' : 'Nada encontrado') + '</b>' +
        (state.moldes.length === 0 ? 'Cadastre moldes pelo site admin.' : 'Tente outra busca ou categoria.') + '</div>';
    } else {
      html += '<div class="ct-grid">' + items.map(renderMoldeCard).join('') + '</div>';
    }
    return html;
  }

  // ---------- Sidebar (navegação) ----------

  function renderSidebarNav() {
    return NAV_ITEMS.map(function (item) {
      return '<div class="ct-nav-item' + (state.activeTab === item.key ? ' active' : '') + '" data-tab="' + item.key + '">' +
        '<span class="ct-nav-icon">' + item.icon + '</span><span>' + item.label + '</span>' +
        '</div>';
    }).join('');
  }

  function attachSidebarEvents() {
    var nav = document.getElementById('ct-nav');
    if (!nav) return;
    nav.querySelectorAll('[data-tab]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.activeTab = el.getAttribute('data-tab');
        render();
      });
    });
  }

  // ---------- Dashboard ----------

  function statCard(label, value, accent) {
    return '<div class="ct-stat-card">' +
      '<div class="ct-stat-label">' + esc(label) + '</div>' +
      '<div class="ct-stat-value' + (accent ? ' ct-accent' : '') + '">' + esc(value) + '</div>' +
      '</div>';
  }

  function renderDashboardTab() {
    var totalMetros = 0, totalValorEstoque = 0;
    var porCategoria = {};
    state.items.forEach(function (it) {
      var q = toNumber(it.quantidade); if (isNaN(q)) q = 0;
      var v = toNumber(it.valor); if (isNaN(v)) v = 0;
      totalMetros += q;
      totalValorEstoque += q * v;
      var cat = it.categoria || 'Sem categoria';
      porCategoria[cat] = (porCategoria[cat] || 0) + q;
    });

    var totalConsumidoMetros = 0, totalConsumidoValor = 0;
    state.roupas.forEach(function (r) {
      totalConsumidoMetros += toNumber(r.totalConsumidoMetros) || 0;
      totalConsumidoValor += toNumber(r.totalConsumidoValor) || 0;
    });

    var statCards = '<div class="ct-stat-grid">' +
      statCard('Tecidos cadastrados', state.items.length) +
      statCard('Em estoque', fmtMetros(totalMetros)) +
      statCard('Valor em estoque', fmtMoney(totalValorEstoque), true) +
      statCard('Roupas cadastradas', state.roupas.length) +
      statCard('Consumido no total', fmtMetros(totalConsumidoMetros)) +
      statCard('Gasto total em consumo', fmtMoney(totalConsumidoValor), true) +
      '</div>';

    var alertas = state.items
      .filter(function (it) { return obterStatusEstoque(it).key !== 'normal'; })
      .sort(function (a, b) { return toNumber(a.quantidade) - toNumber(b.quantidade); })
      .slice(0, 6);

    var alertasHtml = alertas.length === 0
      ? '<p class="ct-dash-empty">Nenhum tecido com estoque baixo ou zerado.</p>'
      : alertas.map(function (it) {
          var s = obterStatusEstoque(it);
          return '<div class="ct-dash-alert-row">' +
            '<span><span class="ct-stock-dot ct-stock-' + s.key + '" style="display:inline-block;margin-right:6px"></span>' + esc(it.nome) + '</span>' +
            '<span>' + formatarNumero(it.quantidade) + ' m</span>' +
            '</div>';
        }).join('');

    var categorias = Object.keys(porCategoria);
    var maxCat = categorias.reduce(function (m, c) { return Math.max(m, porCategoria[c]); }, 0);
    var categoriaRows = categorias.length === 0
      ? '<p class="ct-dash-empty">Cadastre tecidos para ver a distribuição por categoria.</p>'
      : categorias.sort(function (a, b) { return porCategoria[b] - porCategoria[a]; }).map(function (cat) {
          var cc = catColor(cat);
          var pct = maxCat > 0 ? Math.round((porCategoria[cat] / maxCat) * 100) : 0;
          return '<div class="ct-bar-row">' +
            '<span>' + esc(cat) + '</span>' +
            '<span class="ct-bar-track"><span class="ct-bar-fill" style="width:' + pct + '%;background:' + cc.color + '"></span></span>' +
            '<span class="ct-bar-value">' + formatarNumero(porCategoria[cat]) + ' m</span>' +
            '</div>';
        }).join('');

    return '' +
      '<div class="ct-page-header"><h2>Dashboard</h2><p>Visão geral do seu estoque de tecidos e roupas.</p></div>' +
      statCards +
      '<div class="ct-dash-section"><h3>Alertas de estoque</h3>' + alertasHtml + '</div>' +
      '<div class="ct-dash-section"><h3>Estoque por categoria</h3>' + categoriaRows + '</div>';
  }

  // ---------- Configurações (tema) ----------

  var TEMA_CAMPOS = [
    { key: 'thread', label: 'Cor de destaque' },
    { key: 'indigo', label: 'Cor secundária' },
    { key: 'mustard', label: 'Cor de aviso' },
    { key: 'sage', label: 'Cor de sucesso' },
    { key: 'bg', label: 'Fundo da página' },
    { key: 'surface', label: 'Fundo dos cards' },
    { key: 'ink', label: 'Cor do texto' }
  ];

  function renderConfigTab() {
    var t = state.tema || TEMA_PADRAO;
    var swatches = TEMA_CAMPOS.map(function (c) {
      return '<div class="ct-theme-swatch">' +
        '<label>' + c.label + '</label>' +
        '<input type="color" class="ct-tema-input" data-tema-key="' + c.key + '" value="' + esc(t[c.key] || TEMA_PADRAO[c.key]) + '" />' +
        '</div>';
    }).join('');

    return '' +
      '<div class="ct-page-header"><h2>Configurações</h2><p>Personalize as cores do catálogo. Fica salvo na sua conta e vale para qualquer aparelho.</p></div>' +
      '<div class="ct-dash-section">' +
      '<h3>Aparência</h3>' +
      '<div class="ct-theme-grid">' + swatches + '</div>' +
      '<div class="ct-form-actions"><button class="ct-btn ct-btn-ghost" id="ct-tema-restaurar">Restaurar cores padrão</button></div>' +
      '</div>';
  }

  function fecharModalAtual() {
    if (state.activeTab === 'tecidos' && state.formOpen) closeForm();
    else if (state.activeTab === 'roupas' && state.roupaFormOpen) closeRoupaForm();
  }

  function render() {
    clearTimeout(renderTimer);
    renderTimer = null;
    if (!currentUser) return;
    syncDraftFromDOM();
    syncRoupaDraftFromDOM();
    syncConsumoDraftFromDOM();

    var nav = document.getElementById('ct-nav');
    if (nav) {
      nav.innerHTML = renderSidebarNav();
      attachSidebarEvents();
    }

    var root = document.getElementById('ct-root');
    if (!state.loaded || !state.roupasLoaded) {
      document.body.classList.remove('ct-modal-open');
      root.innerHTML = '<div class="ct-loading">Carregando catálogo...</div>';
      return;
    }

    if (state.dataError) {
      document.body.classList.remove('ct-modal-open');
      root.innerHTML =
        '<div class="ct-empty"><b>Não foi possível acessar seus dados</b>' +
        'Erro: ' + esc(state.dataError) + '.<br/>Confira se as regras do Firestore foram <b>publicadas</b> no console do Firebase (Firestore Database &gt; Regras &gt; botão Publicar).' +
        '<div class="ct-form-actions ct-center-actions"><button class="ct-btn" id="ct-retry">Tentar novamente</button><button class="ct-btn ct-btn-ghost" id="ct-erro-sair">Sair da conta</button></div>' +
        '</div>';
      var retry = document.getElementById('ct-retry');
      if (retry) retry.addEventListener('click', function () { location.reload(); });
      var sair = document.getElementById('ct-erro-sair');
      if (sair) sair.addEventListener('click', fazerLogout);
      return;
    }

    // Guarda foco, cursor e rolagem do formulário: quando chega um dado novo do Firestore
    // a tela é redesenhada e o usuário não pode perder o que estava digitando.
    var foco = null;
    var ae = document.activeElement;
    if (ae && ae !== root && root.contains(ae)) {
      foco = { id: ae.id || '', key: (ae.getAttribute && ae.getAttribute('data-key')) || '', s: null, e: null };
      try { foco.s = ae.selectionStart; foco.e = ae.selectionEnd; } catch (err) {}
    }
    var wrapAntigo = root.querySelector('.ct-modal-wrap');
    var wrapScroll = wrapAntigo ? wrapAntigo.scrollTop : 0;

    try {
      var html;
      if (state.activeTab === 'roupas') html = renderRoupasTab();
      else if (state.activeTab === 'moldes') html = renderMoldesTab();
      else if (state.activeTab === 'config') html = renderConfigTab();
      else if (state.activeTab === 'dashboard') html = renderDashboardTab();
      else html = renderTecidosTab();

      if (state.conexaoLenta) {
        html = '<div class="ct-banner">Conectando ao servidor... seus dados aparecem assim que a conexão responder.</div>' + html;
      }

      root.innerHTML = html;

      // Formulários viram uma janela (modal) por cima da página: fica visível sem precisar rolar
      var ov = root.querySelector('.ct-overlay');
      if (ov) {
        var wrap = document.createElement('div');
        wrap.className = 'ct-modal-wrap';
        ov.parentNode.insertBefore(wrap, ov);
        wrap.appendChild(ov);
        wrap.scrollTop = wrapScroll;
      }
      document.body.classList.toggle('ct-modal-open', !!ov);

      attachEvents();
    } catch (err) {
      // Qualquer erro de desenho vira uma mensagem com saída, nunca uma tela congelada
      console.error('Erro ao desenhar a tela', err);
      document.body.classList.remove('ct-modal-open');
      root.innerHTML = '<div class="ct-empty"><b>Algo deu errado ao montar a tela</b>' + esc(err && err.message) +
        '<div class="ct-form-actions ct-center-actions"><button class="ct-btn" id="ct-retry">Recarregar</button></div></div>';
      var r2 = document.getElementById('ct-retry');
      if (r2) r2.addEventListener('click', function () { location.reload(); });
      return;
    }

    if (foco) {
      var el = foco.id ? document.getElementById(foco.id) : (foco.key ? root.querySelector('[data-key="' + foco.key + '"]') : null);
      if (el && el !== document.activeElement && typeof el.focus === 'function') {
        try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
        if (foco.s !== null && foco.s !== undefined) { try { el.setSelectionRange(foco.s, foco.e); } catch (err) {} }
      }
    }

    if (state.activeTab === 'tecidos' && state.formOpen && state.addingCategory) {
      var nc = document.getElementById('ct-newcat-input');
      if (nc) nc.focus();
    }
  }

  function attachEvents() {
    var root = document.getElementById('ct-root');

    var searchInput = document.getElementById('ct-search-input');
    if (searchInput) {
      // Espera a pessoa parar de digitar um instante: redesenhar a lista (com fotos) a cada
      // letra deixava o app pesado. Foco e cursor são devolvidos pelo render().
      searchInput.addEventListener('input', function (e) {
        state.search = e.target.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(render, 160);
      });
    }

    var openNew = document.getElementById('ct-open-new');
    if (openNew) openNew.addEventListener('click', openNewForm);

    var sortSel = document.getElementById('ct-sort-select');
    if (sortSel) sortSel.addEventListener('change', function (e) { state.sort = e.target.value; render(); });
    var lowChip = root.querySelector('[data-lowchip]');
    if (lowChip) lowChip.addEventListener('click', function () { state.onlyLow = !state.onlyLow; render(); });

    root.querySelectorAll('[data-catchip]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.filterCat = el.getAttribute('data-catchip');
        render();
      });
    });
    var allChip = root.querySelector('[data-allchip]');
    if (allChip) allChip.addEventListener('click', function () { state.filterCat = null; render(); });

    root.querySelectorAll('[data-edit]').forEach(function (el) {
      el.addEventListener('click', function () { openEditForm(el.getAttribute('data-edit')); });
    });
    root.querySelectorAll('[data-del]').forEach(function (el) {
      el.addEventListener('click', function () { deleteItem(el.getAttribute('data-del')); });
    });

    root.querySelectorAll('[data-open-entrada]').forEach(function (el) {
      el.addEventListener('click', function () { abrirEntrada(el.getAttribute('data-open-entrada')); });
    });
    root.querySelectorAll('[data-confirmar-entrada]').forEach(function (el) {
      el.addEventListener('click', function () { confirmarEntrada(el.getAttribute('data-confirmar-entrada')); });
    });
    root.querySelectorAll('[data-cancelar-entrada]').forEach(function (el) {
      el.addEventListener('click', fecharEntrada);
    });
    var entradaInput = document.getElementById('ct-entrada-input');
    if (entradaInput) entradaInput.addEventListener('input', function (e) { state.entradaDraft = e.target.value; });

    // ---- Foto do tecido ----
    root.querySelectorAll('[data-foto-pick]').forEach(function (el) {
      el.addEventListener('click', function () {
        var input = document.getElementById('ct-foto-' + el.getAttribute('data-foto-pick'));
        if (input) input.click();
      });
    });
    ['ct-foto-camera', 'ct-foto-galeria'].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.addEventListener('change', function (e) {
        var f = e.target.files && e.target.files[0];
        e.target.value = '';
        aplicarFoto(f);
      });
    });
    var fotoRemove = document.getElementById('ct-foto-remove');
    if (fotoRemove) fotoRemove.addEventListener('click', removerFoto);
    root.querySelectorAll('[data-foto-view]').forEach(function (el) {
      el.addEventListener('click', function () { abrirFotoGrande(el.getAttribute('src')); });
    });

    var submitBtn = document.getElementById('ct-submit-form');
    if (submitBtn) submitBtn.addEventListener('click', submitForm);
    var cancelBtn = document.getElementById('ct-cancel-form');
    if (cancelBtn) cancelBtn.addEventListener('click', closeForm);

    var showOpt = document.getElementById('ct-show-optional');
    if (showOpt) showOpt.addEventListener('click', function () { state.showOptional = true; render(); });

    var openNewCat = document.getElementById('ct-open-newcat');
    if (openNewCat) openNewCat.addEventListener('click', function () { state.addingCategory = true; render(); });

    var newcatInput = document.getElementById('ct-newcat-input');
    if (newcatInput) newcatInput.addEventListener('input', function (e) { state.newCategoryDraft = e.target.value; });

    var confirmNewCat = document.getElementById('ct-confirm-newcat');
    if (confirmNewCat) confirmNewCat.addEventListener('click', confirmNewCategory);

    // ---- Roupas ----
    var openNewRoupa = document.getElementById('ct-open-new-roupa');
    if (openNewRoupa) openNewRoupa.addEventListener('click', openNewRoupaForm);

    var roupaSubmit = document.getElementById('ct-roupa-submit-form');
    if (roupaSubmit) roupaSubmit.addEventListener('click', submitRoupaForm);
    var roupaCancel = document.getElementById('ct-roupa-cancel-form');
    if (roupaCancel) roupaCancel.addEventListener('click', closeRoupaForm);

    root.querySelectorAll('[data-edit-roupa]').forEach(function (el) {
      el.addEventListener('click', function () { openEditRoupaForm(el.getAttribute('data-edit-roupa')); });
    });
    root.querySelectorAll('[data-del-roupa]').forEach(function (el) {
      el.addEventListener('click', function () { deleteRoupa(el.getAttribute('data-del-roupa')); });
    });
    root.querySelectorAll('[data-registrar-consumo]').forEach(function (el) {
      el.addEventListener('click', function () { registrarConsumo(el.getAttribute('data-registrar-consumo')); });
    });
    root.querySelectorAll('[data-toggle-historico]').forEach(function (el) {
      el.addEventListener('click', function () { toggleHistorico(el.getAttribute('data-toggle-historico')); });
    });

    root.querySelectorAll('.ct-consumo-input').forEach(function (el) {
      el.addEventListener('input', function (e) {
        var key = e.target.getAttribute('data-key');
        state.consumoDraft[key] = e.target.value;
        var valorUnitario = toNumber(e.target.getAttribute('data-valorunit')) || 0;
        var qty = toNumber(e.target.value);
        var custoEl = root.querySelector('[data-costfor="' + key + '"]');
        if (custoEl) custoEl.textContent = fmtMoney(isNaN(qty) ? 0 : qty * valorUnitario);
      });
    });

    root.querySelectorAll('[data-cancel-consumo]').forEach(function (el) {
      el.addEventListener('click', function () {
        var parts = el.getAttribute('data-cancel-consumo').split(':');
        cancelarConsumo(parts[0], parts[1]);
      });
    });

    var rNome = document.getElementById('ct-r-nome');
    if (rNome) rNome.addEventListener('input', function (e) { if (state.roupaDraft) state.roupaDraft.nome = e.target.value; });

    // ---- Moldes ----
    var moldeSearch = document.getElementById('ct-molde-search-input');
    if (moldeSearch) {
      moldeSearch.addEventListener('input', function (e) {
        state.moldeSearch = e.target.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(render, 160);
      });
    }
    root.querySelectorAll('[data-moldechip]').forEach(function (el) {
      el.addEventListener('click', function () {
        var v = el.getAttribute('data-moldechip');
        state.moldeFilterCat = v ? v : null;
        render();
      });
    });
    root.querySelectorAll('.ct-molde-mat-select').forEach(function (el) {
      el.addEventListener('change', function (e) {
        var moldeId = el.getAttribute('data-molde');
        var idx = el.getAttribute('data-idx');
        if (!state.moldeSelecao[moldeId]) state.moldeSelecao[moldeId] = {};
        state.moldeSelecao[moldeId][idx] = e.target.value;
        render();
      });
    });

    // ---- Configurações (tema) ----
    root.querySelectorAll('.ct-tema-input').forEach(function (el) {
      el.addEventListener('input', function (e) {
        var key = e.target.getAttribute('data-tema-key');
        state.tema[key] = e.target.value;
        applyTema(state.tema);
      });
      el.addEventListener('change', function () { saveTema(); });
    });
    var restaurarTema = document.getElementById('ct-tema-restaurar');
    if (restaurarTema) restaurarTema.addEventListener('click', function () {
      state.tema = Object.assign({}, TEMA_PADRAO);
      applyTema(state.tema);
      saveTema();
      render();
    });

    // ---- Atalhos de teclado ----
    root.querySelectorAll('.ct-overlay input:not([type="file"]):not([type="checkbox"])').forEach(function (el) {
      el.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var btn = e.target.id === 'ct-newcat-input'
          ? document.getElementById('ct-confirm-newcat')
          : (document.getElementById('ct-submit-form') || document.getElementById('ct-roupa-submit-form'));
        if (btn && !btn.disabled) btn.click();
      });
    });
    if (entradaInput) entradaInput.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      var ok = root.querySelector('[data-confirmar-entrada]');
      if (ok) ok.click();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && currentUser) fecharModalAtual();
  });
})();av.querySelectorAll('[data-tab]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.activeTab = el.getAttribute('data-tab');
        render();
      });
    });
  }

  // ---------- Dashboard ----------

  function statCard(label, value, accent) {
    return '<div class="ct-stat-card">' +
      '<div class="ct-stat-label">' + esc(label) + '</div>' +
      '<div class="ct-stat-value' + (accent ? ' ct-accent' : '') + '">' + esc(value) + '</div>' +
      '</div>';
  }

  function renderDashboardTab() {
    var totalMetros = 0, totalValorEstoque = 0;
    var porCategoria = {};
    state.items.forEach(function (it) {
      var q = toNumber(it.quantidade); if (isNaN(q)) q = 0;
      var v = toNumber(it.valor); if (isNaN(v)) v = 0;
      totalMetros += q;
      totalValorEstoque += q * v;
      var cat = it.categoria || 'Sem categoria';
      porCategoria[cat] = (porCategoria[cat] || 0) + q;
    });

    var totalConsumidoMetros = 0, totalConsumidoValor = 0;
    state.roupas.forEach(function (r) {
      totalConsumidoMetros += toNumber(r.totalConsumidoMetros) || 0;
      totalConsumidoValor += toNumber(r.totalConsumidoValor) || 0;
    });

    var statCards = '<div class="ct-stat-grid">' +
      statCard('Tecidos cadastrados', state.items.length) +
      statCard('Em estoque', fmtMetros(totalMetros)) +
      statCard('Valor em estoque', fmtMoney(totalValorEstoque), true) +
      statCard('Roupas cadastradas', state.roupas.length) +
      statCard('Consumido no total', fmtMetros(totalConsumidoMetros)) +
      statCard('Gasto total em consumo', fmtMoney(totalConsumidoValor), true) +
      '</div>';

    var alertas = state.items
      .filter(function (it) { return obterStatusEstoque(it).key !== 'normal'; })
      .sort(function (a, b) { return toNumber(a.quantidade) - toNumber(b.quantidade); })
      .slice(0, 6);

    var alertasHtml = alertas.length === 0
      ? '<p class="ct-dash-empty">Nenhum tecido com estoque baixo ou zerado.</p>'
      : alertas.map(function (it) {
          var s = obterStatusEstoque(it);
          return '<div class="ct-dash-alert-row">' +
            '<span><span class="ct-stock-dot ct-stock-' + s.key + '" style="display:inline-block;margin-right:6px"></span>' + esc(it.nome) + '</span>' +
            '<span>' + formatarNumero(it.quantidade) + ' m</span>' +
            '</div>';
        }).join('');

    var categorias = Object.keys(porCategoria);
    var maxCat = categorias.reduce(function (m, c) { return Math.max(m, porCategoria[c]); }, 0);
    var categoriaRows = categorias.length === 0
      ? '<p class="ct-dash-empty">Cadastre tecidos para ver a distribuição por categoria.</p>'
      : categorias.sort(function (a, b) { return porCategoria[b] - porCategoria[a]; }).map(function (cat) {
          var cc = catColor(cat);
          var pct = maxCat > 0 ? Math.round((porCategoria[cat] / maxCat) * 100) : 0;
          return '<div class="ct-bar-row">' +
            '<span>' + esc(cat) + '</span>' +
            '<span class="ct-bar-track"><span class="ct-bar-fill" style="width:' + pct + '%;background:' + cc.color + '"></span></span>' +
            '<span class="ct-bar-value">' + formatarNumero(porCategoria[cat]) + ' m</span>' +
            '</div>';
        }).join('');

    return '' +
      '<div class="ct-page-header"><h2>Dashboard</h2><p>Visão geral do seu estoque de tecidos e roupas.</p></div>' +
      statCards +
      '<div class="ct-dash-section"><h3>Alertas de estoque</h3>' + alertasHtml + '</div>' +
      '<div class="ct-dash-section"><h3>Estoque por categoria</h3>' + categoriaRows + '</div>';
  }

  // ---------- Configurações (tema) ----------

  var TEMA_CAMPOS = [
    { key: 'thread', label: 'Cor de destaque' },
    { key: 'indigo', label: 'Cor secundária' },
    { key: 'mustard', label: 'Cor de aviso' },
    { key: 'sage', label: 'Cor de sucesso' },
    { key: 'bg', label: 'Fundo da página' },
    { key: 'surface', label: 'Fundo dos cards' },
    { key: 'ink', label: 'Cor do texto' }
  ];

  function renderConfigTab() {
    var t = state.tema || TEMA_PADRAO;
    var swatches = TEMA_CAMPOS.map(function (c) {
      return '<div class="ct-theme-swatch">' +
        '<label>' + c.label + '</label>' +
        '<input type="color" class="ct-tema-input" data-tema-key="' + c.key + '" value="' + esc(t[c.key] || TEMA_PADRAO[c.key]) + '" />' +
        '</div>';
    }).join('');

    return '' +
      '<div class="ct-page-header"><h2>Configurações</h2><p>Personalize as cores do catálogo. Fica salvo na sua conta e vale para qualquer aparelho.</p></div>' +
      '<div class="ct-dash-section">' +
      '<h3>Aparência</h3>' +
      '<div class="ct-theme-grid">' + swatches + '</div>' +
      '<div class="ct-form-actions"><button class="ct-btn ct-btn-ghost" id="ct-tema-restaurar">Restaurar cores padrão</button></div>' +
      '</div>';
  }

  function fecharModalAtual() {
    if (state.activeTab === 'tecidos' && state.formOpen) closeForm();
    else if (state.activeTab === 'roupas' && state.roupaFormOpen) closeRoupaForm();
  }

  function render() {
    clearTimeout(renderTimer);
    renderTimer = null;
    if (!currentUser) return;
    syncDraftFromDOM();
    syncRoupaDraftFromDOM();
    syncConsumoDraftFromDOM();

    var nav = document.getElementById('ct-nav');
    if (nav) {
      nav.innerHTML = renderSidebarNav();
      attachSidebarEvents();
    }

    var root = document.getElementById('ct-root');
    if (!state.loaded || !state.roupasLoaded) {
      document.body.classList.remove('ct-modal-open');
      root.innerHTML = '<div class="ct-loading">Carregando catálogo...</div>';
      return;
    }

    if (state.dataError) {
      document.body.classList.remove('ct-modal-open');
      root.innerHTML =
        '<div class="ct-empty"><b>Não foi possível acessar seus dados</b>' +
        'Erro: ' + esc(state.dataError) + '.<br/>Confira se as regras do Firestore foram <b>publicadas</b> no console do Firebase (Firestore Database &gt; Regras &gt; botão Publicar).' +
        '<div class="ct-form-actions ct-center-actions"><button class="ct-btn" id="ct-retry">Tentar novamente</button><button class="ct-btn ct-btn-ghost" id="ct-erro-sair">Sair da conta</button></div>' +
        '</div>';
      var retry = document.getElementById('ct-retry');
      if (retry) retry.addEventListener('click', function () { location.reload(); });
      var sair = document.getElementById('ct-erro-sair');
      if (sair) sair.addEventListener('click', fazerLogout);
      return;
    }

    // Guarda foco, cursor e rolagem do formulário: quando chega um dado novo do Firestore
    // a tela é redesenhada e o usuário não pode perder o que estava digitando.
    var foco = null;
    var ae = document.activeElement;
    if (ae && ae !== root && root.contains(ae)) {
      foco = { id: ae.id || '', key: (ae.getAttribute && ae.getAttribute('data-key')) || '', s: null, e: null };
      try { foco.s = ae.selectionStart; foco.e = ae.selectionEnd; } catch (err) {}
    }
    var wrapAntigo = root.querySelector('.ct-modal-wrap');
    var wrapScroll = wrapAntigo ? wrapAntigo.scrollTop : 0;

    try {
      var html;
      if (state.activeTab === 'roupas') html = renderRoupasTab();
      else if (state.activeTab === 'moldes') html = renderMoldesTab();
      else if (state.activeTab === 'config') html = renderConfigTab();
      else if (state.activeTab === 'dashboard') html = renderDashboardTab();
      else html = renderTecidosTab();

      if (state.conexaoLenta) {
        html = '<div class="ct-banner">Conectando ao servidor... seus dados aparecem assim que a conexão responder.</div>' + html;
      }

      root.innerHTML = html;

      // Formulários viram uma janela (modal) por cima da página: fica visível sem precisar rolar
      var ov = root.querySelector('.ct-overlay');
      if (ov) {
        var wrap = document.createElement('div');
        wrap.className = 'ct-modal-wrap';
        ov.parentNode.insertBefore(wrap, ov);
        wrap.appendChild(ov);
        wrap.scrollTop = wrapScroll;
      }
      document.body.classList.toggle('ct-modal-open', !!ov);

      attachEvents();
    } catch (err) {
      // Qualquer erro de desenho vira uma mensagem com saída, nunca uma tela congelada
      console.error('Erro ao desenhar a tela', err);
      document.body.classList.remove('ct-modal-open');
      root.innerHTML = '<div class="ct-empty"><b>Algo deu errado ao montar a tela</b>' + esc(err && err.message) +
        '<div class="ct-form-actions ct-center-actions"><button class="ct-btn" id="ct-retry">Recarregar</button></div></div>';
      var r2 = document.getElementById('ct-retry');
      if (r2) r2.addEventListener('click', function () { location.reload(); });
      return;
    }

    if (foco) {
      var el = foco.id ? document.getElementById(foco.id) : (foco.key ? root.querySelector('[data-key="' + foco.key + '"]') : null);
      if (el && el !== document.activeElement && typeof el.focus === 'function') {
        try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
        if (foco.s !== null && foco.s !== undefined) { try { el.setSelectionRange(foco.s, foco.e); } catch (err) {} }
      }
    }

    if (state.activeTab === 'tecidos' && state.formOpen && state.addingCategory) {
      var nc = document.getElementById('ct-newcat-input');
      if (nc) nc.focus();
    }
  }

  function attachEvents() {
    var root = document.getElementById('ct-root');

    var searchInput = document.getElementById('ct-search-input');
    if (searchInput) {
      // Espera a pessoa parar de digitar um instante: redesenhar a lista (com fotos) a cada
      // letra deixava o app pesado. Foco e cursor são devolvidos pelo render().
      searchInput.addEventListener('input', function (e) {
        state.search = e.target.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(render, 160);
      });
    }

    var openNew = document.getElementById('ct-open-new');
    if (openNew) openNew.addEventListener('click', openNewForm);

    var sortSel = document.getElementById('ct-sort-select');
    if (sortSel) sortSel.addEventListener('change', function (e) { state.sort = e.target.value; render(); });
    var lowChip = root.querySelector('[data-lowchip]');
    if (lowChip) lowChip.addEventListener('click', function () { state.onlyLow = !state.onlyLow; render(); });

    root.querySelectorAll('[data-catchip]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.filterCat = el.getAttribute('data-catchip');
        render();
      });
    });
    var allChip = root.querySelector('[data-allchip]');
    if (allChip) allChip.addEventListener('click', function () { state.filterCat = null; render(); });

    root.querySelectorAll('[data-edit]').forEach(function (el) {
      el.addEventListener('click', function () { openEditForm(el.getAttribute('data-edit')); });
    });
    root.querySelectorAll('[data-del]').forEach(function (el) {
      el.addEventListener('click', function () { deleteItem(el.getAttribute('data-del')); });
    });

    root.querySelectorAll('[data-open-entrada]').forEach(function (el) {
      el.addEventListener('click', function () { abrirEntrada(el.getAttribute('data-open-entrada')); });
    });
    root.querySelectorAll('[data-confirmar-entrada]').forEach(function (el) {
      el.addEventListener('click', function () { confirmarEntrada(el.getAttribute('data-confirmar-entrada')); });
    });
    root.querySelectorAll('[data-cancelar-entrada]').forEach(function (el) {
      el.addEventListener('click', fecharEntrada);
    });
    var entradaInput = document.getElementById('ct-entrada-input');
    if (entradaInput) entradaInput.addEventListener('input', function (e) { state.entradaDraft = e.target.value; });

    // ---- Foto do tecido ----
    root.querySelectorAll('[data-foto-pick]').forEach(function (el) {
      el.addEventListener('click', function () {
        var input = document.getElementById('ct-foto-' + el.getAttribute('data-foto-pick'));
        if (input) input.click();
      });
    });
    ['ct-foto-camera', 'ct-foto-galeria'].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.addEventListener('change', function (e) {
        var f = e.target.files && e.target.files[0];
        e.target.value = '';
        aplicarFoto(f);
      });
    });
    var fotoRemove = document.getElementById('ct-foto-remove');
    if (fotoRemove) fotoRemove.addEventListener('click', removerFoto);
    root.querySelectorAll('[data-foto-view]').forEach(function (el) {
      el.addEventListener('click', function () { abrirFotoGrande(el.getAttribute('src')); });
    });

    var submitBtn = document.getElementById('ct-submit-form');
    if (submitBtn) submitBtn.addEventListener('click', submitForm);
    var cancelBtn = document.getElementById('ct-cancel-form');
    if (cancelBtn) cancelBtn.addEventListener('click', closeForm);

    var showOpt = document.getElementById('ct-show-optional');
    if (showOpt) showOpt.addEventListener('click', function () { state.showOptional = true; render(); });

    var openNewCat = document.getElementById('ct-open-newcat');
    if (openNewCat) openNewCat.addEventListener('click', function () { state.addingCategory = true; render(); });

    var newcatInput = document.getElementById('ct-newcat-input');
    if (newcatInput) newcatInput.addEventListener('input', function (e) { state.newCategoryDraft = e.target.value; });

    var confirmNewCat = document.getElementById('ct-confirm-newcat');
    if (confirmNewCat) confirmNewCat.addEventListener('click', confirmNewCategory);

    // ---- Roupas ----
    var openNewRoupa = document.getElementById('ct-open-new-roupa');
    if (openNewRoupa) openNewRoupa.addEventListener('click', openNewRoupaForm);

    var roupaSubmit = document.getElementById('ct-roupa-submit-form');
    if (roupaSubmit) roupaSubmit.addEventListener('click', submitRoupaForm);
    var roupaCancel = document.getElementById('ct-roupa-cancel-form');
    if (roupaCancel) roupaCancel.addEventListener('click', closeRoupaForm);

    root.querySelectorAll('[data-edit-roupa]').forEach(function (el) {
      el.addEventListener('click', function () { openEditRoupaForm(el.getAttribute('data-edit-roupa')); });
    });
    root.querySelectorAll('[data-del-roupa]').forEach(function (el) {
      el.addEventListener('click', function () { deleteRoupa(el.getAttribute('data-del-roupa')); });
    });
    root.querySelectorAll('[data-registrar-consumo]').forEach(function (el) {
      el.addEventListener('click', function () { registrarConsumo(el.getAttribute('data-registrar-consumo')); });
    });
    root.querySelectorAll('[data-toggle-historico]').forEach(function (el) {
      el.addEventListener('click', function () { toggleHistorico(el.getAttribute('data-toggle-historico')); });
    });

    root.querySelectorAll('.ct-consumo-input').forEach(function (el) {
      el.addEventListener('input', function (e) {
        var key = e.target.getAttribute('data-key');
        state.consumoDraft[key] = e.target.value;
        var valorUnitario = toNumber(e.target.getAttribute('data-valorunit')) || 0;
        var qty = toNumber(e.target.value);
        var custoEl = root.querySelector('[data-costfor="' + key + '"]');
        if (custoEl) custoEl.textContent = fmtMoney(isNaN(qty) ? 0 : qty * valorUnitario);
      });
    });

    root.querySelectorAll('[data-cancel-consumo]').forEach(function (el) {
      el.addEventListener('click', function () {
        var parts = el.getAttribute('data-cancel-consumo').split(':');
        cancelarConsumo(parts[0], parts[1]);
      });
    });

    var rNome = document.getElementById('ct-r-nome');
    if (rNome) rNome.addEventListener('input', function (e) { if (state.roupaDraft) state.roupaDraft.nome = e.target.value; });

    // ---- Moldes ----
    var moldeSearch = document.getElementById('ct-molde-search-input');
    if (moldeSearch) {
      moldeSearch.addEventListener('input', function (e) {
        state.moldeSearch = e.target.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(render, 160);
      });
    }
    root.querySelectorAll('[data-moldechip]').forEach(function (el) {
      el.addEventListener('click', function () {
        var v = el.getAttribute('data-moldechip');
        state.moldeFilterCat = v ? v : null;
        render();
      });
    });
    root.querySelectorAll('.ct-molde-mat-select').forEach(function (el) {
      el.addEventListener('change', function (e) {
        var moldeId = el.getAttribute('data-molde');
        var idx = el.getAttribute('data-idx');
        if (!state.moldeSelecao[moldeId]) state.moldeSelecao[moldeId] = {};
        state.moldeSelecao[moldeId][idx] = e.target.value;
        render();
      });
    });

    // ---- Configurações (tema) ----
    root.querySelectorAll('.ct-tema-input').forEach(function (el) {
      el.addEventListener('input', function (e) {
        var key = e.target.getAttribute('data-tema-key');
        state.tema[key] = e.target.value;
        applyTema(state.tema);
      });
      el.addEventListener('change', function () { saveTema(); });
    });
    var restaurarTema = document.getElementById('ct-tema-restaurar');
    if (restaurarTema) restaurarTema.addEventListener('click', function () {
      state.tema = Object.assign({}, TEMA_PADRAO);
      applyTema(state.tema);
      saveTema();
      render();
    });

    // ---- Atalhos de teclado ----
    root.querySelectorAll('.ct-overlay input:not([type="file"]):not([type="checkbox"])').forEach(function (el) {
      el.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var btn = e.target.id === 'ct-newcat-input'
          ? document.getElementById('ct-confirm-newcat')
          : (document.getElementById('ct-submit-form') || document.getElementById('ct-roupa-submit-form'));
        if (btn && !btn.disabled) btn.click();
      });
    });
    if (entradaInput) entradaInput.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      var ok = root.querySelector('[data-confirmar-entrada]');
      if (ok) ok.click();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && currentUser) fecharModalAtual();
  });
})();
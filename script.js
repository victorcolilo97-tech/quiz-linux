const questions = [
  {
    category: "NAVEGAÇÃO E ARQUIVOS",
    question: "Qual comando mostra o caminho completo do diretório em que você está?",
    options: ["ls", "pwd", "cd", "whoami"],
    answer: 1,
    explanation: "pwd significa ‘print working directory’. Ele imprime o caminho absoluto do diretório de trabalho atual, por exemplo /home/aluno/projetos."
  },
  {
    category: "NAVEGAÇÃO E ARQUIVOS",
    question: "O que o comando <code>ls -l</code> mostra?",
    options: ["Uma listagem detalhada de arquivos e diretórios", "O conteúdo de todos os arquivos", "O caminho do diretório atual", "Os processos em execução"],
    answer: 0,
    explanation: "ls lista os itens de um diretório. A opção -l usa o formato longo, exibindo informações como permissões, proprietário, tamanho e data de modificação."
  },
  {
    category: "NAVEGAÇÃO E ARQUIVOS",
    question: "Qual comando cria um diretório chamado <code>trabalhos</code>?",
    options: ["touch trabalhos", "mkdir trabalhos", "rmdir trabalhos", "mv trabalhos"],
    answer: 1,
    explanation: "mkdir vem de ‘make directory’ e cria diretórios. Para criar pastas intermediárias que ainda não existem, pode-se usar mkdir -p caminho/da/pasta."
  },
  {
    category: "NAVEGAÇÃO E ARQUIVOS",
    question: "Qual frase descreve corretamente o comando <code>mv origem destino</code>?",
    options: ["Copia a origem e mantém o original", "Move ou renomeia a origem", "Apaga o destino", "Mostra o conteúdo da origem"],
    answer: 1,
    explanation: "mv move arquivos ou diretórios. Também é usado para renomear: ao indicar um novo nome como destino, o item passa a ter esse nome."
  },
  {
    category: "ARQUIVOS DE TEXTO",
    question: "Qual comando procura uma palavra ou padrão dentro de arquivos de texto?",
    options: ["grep", "sort", "wc", "head"],
    answer: 0,
    explanation: "grep examina linhas de texto em busca de um padrão. Por exemplo, grep 'erro' log.txt mostra as linhas de log.txt que contêm ‘erro’."
  },
  {
    category: "ARQUIVOS DE TEXTO",
    question: "O que <code>head -n 5 arquivo.txt</code> faz?",
    options: ["Mostra as últimas cinco linhas", "Mostra as primeiras cinco linhas", "Conta cinco palavras", "Apaga as cinco primeiras linhas"],
    answer: 1,
    explanation: "head mostra o começo de um arquivo. Com -n 5, limita a saída às cinco primeiras linhas. O comando tail é usado para ver o final."
  },
  {
    category: "PERMISSÕES",
    question: "Em permissões Linux, o que significa a letra <code>x</code> para um arquivo comum?",
    options: ["Pode ser executado", "Pode ser lido", "Pode ser editado", "É um arquivo oculto"],
    answer: 0,
    explanation: "As permissões básicas são r (leitura), w (escrita) e x (execução). Em diretórios, x permite atravessá-los/acessar itens, desde que as demais permissões necessárias também estejam disponíveis."
  },
  {
    category: "PERMISSÕES",
    question: "O que faz <code>chmod 755 script.sh</code>?",
    options: ["Dá leitura, escrita e execução a todos", "Dá rwx ao dono e r-x ao grupo e aos outros", "Muda o dono para o usuário 755", "Apaga as permissões do arquivo"],
    answer: 1,
    explanation: "No modo octal, 7 representa rwx (4+2+1) e 5 representa r-x (4+1). Assim, o dono recebe rwx, e grupo e outros recebem r-x."
  },
  {
    category: "USUÁRIOS E GRUPOS",
    question: "Qual comando exibe o nome do usuário da sessão atual?",
    options: ["hostname", "whoami", "groupadd", "passwd"],
    answer: 1,
    explanation: "whoami imprime o nome do usuário efetivo da sessão. O comando id mostra informações adicionais, como UID, GID e grupos."
  },
  {
    category: "USUÁRIOS E GRUPOS",
    question: "Qual arquivo armazena informações das contas de usuário locais, como nome e diretório pessoal?",
    options: ["/etc/passwd", "/etc/hosts", "/var/log/syslog", "/home/users"],
    answer: 0,
    explanation: "/etc/passwd contém entradas de conta, incluindo nome, UID, GID, diretório pessoal e shell. Senhas protegidas normalmente são armazenadas em /etc/shadow, que tem acesso restrito."
  },
  {
    category: "REDIRECIONAMENTO",
    question: "Qual é a diferença entre <code>&gt;</code> e <code>&gt;&gt;</code> ao redirecionar a saída?",
    options: ["Não há diferença", ">&gt; acrescenta ao fim; &gt;&gt; substitui o arquivo", ">&gt; substitui o arquivo; &gt;&gt; acrescenta ao fim", ">&gt; redireciona erros; &gt;&gt; redireciona entrada"],
    answer: 2,
    explanation: "> redireciona a saída padrão e sobrescreve o destino. >> redireciona a saída padrão acrescentando ao final do arquivo, sem remover o conteúdo anterior."
  },
  {
    category: "REDIRECIONAMENTO",
    question: "Em <code>comando 2&gt; erros.txt</code>, o que representa o número 2?",
    options: ["A entrada padrão", "A saída padrão", "A saída de erro padrão", "O segundo processo"],
    answer: 2,
    explanation: "No shell, 0 é a entrada padrão (stdin), 1 é a saída padrão (stdout) e 2 é a saída de erro padrão (stderr). Por isso 2> envia mensagens de erro para o arquivo indicado."
  },
  {
    category: "PROCESSOS",
    question: "Qual comando lista um retrato dos processos em execução no sistema?",
    options: ["ps", "pwd", "ping", "chmod"],
    answer: 0,
    explanation: "ps mostra informações dos processos. Uma forma comum de ver processos de vários usuários é ps aux. top e htop apresentam uma visão interativa que se atualiza continuamente."
  },
  {
    category: "PROCESSOS",
    question: "O que <code>kill 1234</code> tenta fazer?",
    options: ["Apagar o arquivo número 1234", "Enviar um sinal ao processo de PID 1234", "Desligar o computador", "Encerrar todos os processos do usuário"],
    answer: 1,
    explanation: "kill envia um sinal a um processo identificado pelo PID. Por padrão, envia SIGTERM, que pede ao processo para encerrar; não significa necessariamente encerramento forçado."
  },
  {
    category: "REDE",
    question: "Para que serve principalmente o comando <code>ping</code>?",
    options: ["Testar se um destino de rede responde e medir o tempo de ida e volta", "Baixar arquivos de um site", "Alterar o endereço IP da placa", "Listar usuários conectados"],
    answer: 0,
    explanation: "ping envia solicitações ICMP Echo a um destino e mostra respostas quando elas chegam. Filtros de rede podem bloquear ICMP, então a ausência de resposta não prova sozinha que o serviço está indisponível."
  },
  {
    category: "REDE",
    question: "Qual ferramenta pode fazer uma requisição a uma URL e mostrar a resposta?",
    options: ["curl", "rmdir", "jobs", "chgrp"],
    answer: 0,
    explanation: "curl transfere dados usando URLs e aceita protocolos como HTTP e HTTPS. É bastante usado para consultar APIs e inspecionar respostas de servidores."
  },
  {
    category: "DIAGNÓSTICO E CAPTURA",
    question: "Qual comando mostra endereços IP e interfaces de rede no Linux moderno?",
    options: ["ip addr", "ip route", "wc -l", "who"],
    answer: 0,
    explanation: "ip addr (ou ip address) lista interfaces e endereços configurados. ip route mostra a tabela de rotas, que informa por onde o tráfego pode seguir."
  },
  {
    category: "DIAGNÓSTICO E CAPTURA",
    question: "O que a ferramenta <code>nslookup</code> consulta normalmente?",
    options: ["Servidores DNS para obter informações de nomes e endereços", "Permissões de arquivos", "Processos que usam mais memória", "O histórico de comandos"],
    answer: 0,
    explanation: "nslookup consulta o DNS para obter registros associados a nomes de domínio, como endereços IP. dig é outra ferramenta de consulta DNS com mais detalhes."
  },
  {
    category: "DIAGNÓSTICO E CAPTURA",
    question: "Para que serve o <code>tcpdump</code>?",
    options: ["Capturar e analisar pacotes que passam por uma interface de rede", "Editar regras de firewall automaticamente", "Descobrir senhas salvas no navegador", "Criar usuários de sistema"],
    answer: 0,
    explanation: "tcpdump captura e exibe pacotes de rede conforme filtros definidos. Capturar em algumas interfaces pode exigir permissões elevadas; use a ferramenta apenas em redes e sistemas onde você tem autorização."
  },
  {
    category: "PERMISSÕES",
    question: "O que é o SUID em permissões de arquivos executáveis?",
    options: ["Uma permissão especial que pode fazer o programa executar com o UID efetivo do dono", "Um tipo de endereço IP", "Uma opção que torna o arquivo compactado", "Uma permissão que impede qualquer leitura"],
    answer: 0,
    explanation: "SUID é um bit especial de permissão. Em certos executáveis, faz o processo rodar com o UID efetivo do proprietário do arquivo, em vez do UID normal de quem iniciou o programa. Deve ser usado com cuidado por seu impacto de segurança."
  }
];

const screens = {
  welcome: document.querySelector("#inicio"),
  quiz: document.querySelector("#quiz"),
  result: document.querySelector("#result")
};
const startForm = document.querySelector("#start-form");
const nameInput = document.querySelector("#student-name");
const answerForm = document.querySelector("#answer-form");
const answersContainer = document.querySelector("#answers");
const submitButton = document.querySelector("#submit-answer");
const nextButton = document.querySelector("#next-question");
const feedback = document.querySelector("#feedback");
const questionTitle = document.querySelector("#question-title");
let currentQuestion = 0;
let correctAnswers = 0;
let studentName = "";
let answered = false;

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => element.classList.toggle("hidden", key !== name));
  if (name === "quiz") questionTitle.focus();
  else if (name === "result") document.querySelector("#result-title").focus();
}

function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;
  document.querySelector("#category-pill").textContent = item.category;
  document.querySelector("#question-number").textContent = `${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;
  document.querySelector("#question-count").textContent = `PERGUNTA ${String(currentQuestion + 1).padStart(2, "0")} DE ${questions.length}`;
  document.querySelector("#progress-percent").textContent = `${Math.round(((currentQuestion + 1) / questions.length) * 100)}%`;
  document.querySelector("#progress-fill").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  document.querySelector(".progress-track").setAttribute("aria-valuenow", String(currentQuestion));
  questionTitle.innerHTML = item.question;
  answersContainer.innerHTML = item.options.map((option, index) => `
    <label class="answer-option" data-index="${index}">
      <input type="radio" name="answer" value="${index}">
      <span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span>
      <span class="option-text">${option}</span>
    </label>`).join("");
  feedback.className = "feedback hidden";
  feedback.innerHTML = "";
  submitButton.classList.remove("hidden");
  submitButton.disabled = true;
  nextButton.classList.add("hidden");
  answersContainer.querySelectorAll("input").forEach(input => {
    input.addEventListener("change", () => { if (!answered) submitButton.disabled = false; });
  });
}

function submitAnswer(event) {
  event.preventDefault();
  if (answered) return;
  const selected = answerForm.querySelector("input[name='answer']:checked");
  if (!selected) return;
  answered = true;
  const item = questions[currentQuestion];
  const selectedIndex = Number(selected.value);
  const isCorrect = selectedIndex === item.answer;
  if (isCorrect) correctAnswers++;
  document.querySelector("#live-correct").textContent = String(correctAnswers);
  answersContainer.querySelectorAll(".answer-option").forEach((option, index) => {
    option.classList.add("disabled");
    option.querySelector("input").disabled = true;
    if (index === item.answer) option.classList.add("correct");
    else if (index === selectedIndex) option.classList.add("incorrect");
  });
  feedback.classList.remove("hidden", "error-feedback");
  if (!isCorrect) feedback.classList.add("error-feedback");
  feedback.innerHTML = `<p class="feedback-title">${isCorrect ? "Correto!" : "Ainda não — vamos aprender."}</p><p>${item.explanation}</p>`;
  submitButton.classList.add("hidden");
  nextButton.classList.remove("hidden");
  nextButton.innerHTML = currentQuestion === questions.length - 1 ? "Ver resultado <span aria-hidden=\"true\">→</span>" : "Próxima pergunta <span aria-hidden=\"true\">→</span>";
  nextButton.focus();
}

function showResults() {
  const total = questions.length;
  const wrongAnswers = total - correctAnswers;
  const percentage = Math.round((correctAnswers / total) * 100);
  document.querySelector("#result-greeting").textContent = studentName ? `Mandou bem, ${studentName}! Veja como foi seu resultado.` : "Veja como foi seu resultado.";
  document.querySelector("#score-percent").textContent = `${percentage}%`;
  document.querySelector("#total-questions").textContent = String(total);
  document.querySelector("#result-correct").textContent = String(correctAnswers);
  document.querySelector("#result-wrong").textContent = String(wrongAnswers);
  document.querySelector("#score-ring").style.background = `conic-gradient(var(--green) ${percentage * 3.6}deg, #2a3944 ${percentage * 3.6}deg)`;
  const message = percentage === 100 ? "Perfeito! Você domina muito bem os conceitos deste quiz." : percentage >= 80 ? "Ótimo resultado! Você está com uma base muito boa de Linux." : percentage >= 50 ? "Bom trabalho! Revise as explicações e tente mais uma vez." : "Continue praticando: revisar os comandos e as explicações vai ajudar bastante.";
  document.querySelector("#result-message").textContent = message;
  showScreen("result");
}

startForm.addEventListener("submit", event => {
  event.preventDefault();
  studentName = nameInput.value.trim();
  currentQuestion = 0;
  correctAnswers = 0;
  document.querySelector("#live-correct").textContent = "0";
  renderQuestion();
  showScreen("quiz");
});

answerForm.addEventListener("submit", submitAnswer);
nextButton.addEventListener("click", () => {
  if (currentQuestion === questions.length - 1) showResults();
  else { currentQuestion++; renderQuestion(); questionTitle.focus(); }
});
document.querySelector("#restart-quiz").addEventListener("click", () => {
  nameInput.value = studentName;
  showScreen("welcome");
  document.querySelector("#student-name").focus();
});


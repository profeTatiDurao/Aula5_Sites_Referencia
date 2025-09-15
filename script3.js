const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const box = 20; // Tamanho da grade (20x20 px)

let snake = [{ x: 9 * box, y: 10 * box }]; // Posição inicial da cabeça meio da pagina
let direction = null; // Direção inicial
let food = {};
let score = 0;
let gameOver = false;

// Elementos da UI (assumindo que você tem esses IDs no seu HTML)
const scoreDisplay = document.getElementById("score");
const gameOverDisplay = document.getElementById("game-over");

// Inicializa o jogo
function inicializar() {
    gameOverDisplay.style.display = "none"; // Esconde a mensagem de game over
    scoreDisplay.textContent = "Pontuação: 0";
    snake = [{ x: 9 * box, y: 10 * box }];
    direction = null;
    food = gerarComida();
    gameOver = false;
    desenhar(); // Inicia o primeiro desenho
}

// Gera uma nova posição para a comida, garantindo que não apareça sobre a cobra
function gerarComida() {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
      };
      // Verifica se a comida não está em cima da cobrinha
      let colisaoComSnake = false;
      for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === newFood.x && snake[i].y === newFood.y) {
          colisaoComSnake = true;
          break;
        }
      }
      if (!colisaoComSnake) break;
    }
    return newFood;
  }

// Desenha todos os elementos do jogo
function desenhar() {
    if (gameOver) return;

    // Limpa o canvas
    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenha a comida
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Desenha a cobrinha
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "#00FF00" : "#0f0"; // Cabeça verde, corpo verde claro
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "#013300"; // Borda escura para os segmentos
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Calcula a próxima posição da cabeça
    let head = { ...snake[0] }; // Cria uma cópia da cabeça atual
    switch (direction) {
        case "LEFT": head.x -= box; break;
        case "UP": head.y -= box; break;
        case "RIGHT": head.x += box; break;
        case "DOWN": head.y += box; break;
        default: return; // Se não houver direção, o jogo não avança
    }

    // Verifica se comeu a comida
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = "Pontuação: " + score;
        food = gerarComida(); // Gera nova comida
    } else {
        snake.pop(); // Remove o rabo se não comeu
    }

    // Adiciona a nova cabeça
    snake.unshift(head);

    // Verifica colisão com a própria cobra
    if (colisaoComCorpo(head, snake.slice(1))) { // Verifica contra o resto do corpo
        fimDeJogo();
        return;
    }

    // Verifica colisão com as paredes
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        fimDeJogo();
        return;
    }
}

// Função para verificar colisão com o corpo da cobra
function colisaoComCorpo(head, body) {
    for (let i = 0; i < body.length; i++) {
        if (head.x === body[i].x && head.y === body[i].y) {
            return true;
        }
    }
    return false;
}

// Trata a entrada do teclado
function mudarDirecao(event) {
    const key = event.keyCode;
    // Evita que a cobra se mova na direção oposta imediatamente
    if (key === 37 && direction !== "RIGHT") direction = "LEFT";
    else if (key === 38 && direction !== "DOWN") direction = "UP";
    else if (key === 39 && direction !== "LEFT") direction = "RIGHT";
    else if (key === 40 && direction !== "UP") direction = "DOWN";
    else if (key === 32 && gameOver) reiniciarJogo(); // Tecla espaço para reiniciar
}

// Finaliza o jogo
function fimDeJogo() {
    gameOver = true;
    gameOverDisplay.style.display = "block"; // Mostra a mensagem de game over
}

// Reinicia o jogo
function reiniciarJogo() {
    inicializar(); // Chama a função de inicialização para resetar tudo
}

// Event Listener para as teclas
document.addEventListener("keydown", mudarDirecao);

// Loop principal do jogo (10 frames por segundo - ajuste para mais ou menos velocidade)
setInterval(desenhar, 1000 / 10);

// Inicializa o jogo ao carregar a página
inicializar();
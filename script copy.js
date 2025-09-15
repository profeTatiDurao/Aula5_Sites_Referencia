// Obtém o elemento canvas do HTML pelo seu ID "gameCanvas".
// O canvas é onde o jogo será desenhado.
const canvas = document.getElementById("gameCanvas");

// Obtém o contexto de desenho 2D para o canvas.
// É através deste contexto (ctx) que desenharemos formas, textos, etc.
const ctx = canvas.getContext("2d");

// Define o tamanho de cada "caixa" ou célula na grade do jogo.
// Cada unidade do jogo terá 20 pixels de largura e 20 pixels de altura.
const box = 20;

// Inicializa a variável snake como um array vazio.
// Este array armazenará as coordenadas de cada parte da cobra.
let snake = [];

// Define a posição inicial da cabeça da cobra.
// A cabeça é o primeiro elemento do array 'snake'.
// Ela começa no centro da tela (9 * box, 10 * box).
snake[0] = { x: 9 * box, y: 10 * box };

// Inicializa a variável 'direction' como null.
// Ela armazenará a direção atual do movimento da cobra (UP, DOWN, LEFT, RIGHT).
let direction = null;

// Define a posição inicial da comida.
// A comida aparece em uma posição aleatória dentro da área do jogo.
// Math.random() gera um número entre 0 e 1.
// Multiplicamos por 20 para ter 20 posições possíveis na grade.
// Math.floor() arredonda para baixo, garantindo um número inteiro.
// Multiplicamos por 'box' para que a posição da comida se alinhe com a grade.
let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

// Inicializa o placar do jogo com 0.
let score = 0;

// Define uma flag para indicar se o jogo acabou. Inicialmente, o jogo está em andamento.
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
      console.log("Comida gerada: ")
      console.log(newFood)
    return newFood;
  }
}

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
        //define a cor que será usada para preencher a próxima forma.
        ctx.fillStyle = i === 0 ? "#00FF00" : "rgba(4, 0, 255, 1)"; // Cabeça verde, o corpo da cobra), a cor será a especificada por este código RGBA, que é um azul com opacidade total.
        //desenha um retângulo preenchido (o segmento da cobra).
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "#013300"; // Define a cor da linha que será usada para desenhar a borda. No caso, um verde bem escuro.
        ctx.strokeRect(snake[i].x, snake[i].y, box, box); //Desenha um retângulo com apenas a borda, usando a cor definida no strokeStyle.
    }

    // Calcula a próxima posição da cabeça
    let head = { ...snake[0] }; // Cria uma cópia da cabeça atual
    switch (direction) {
        case "LEFT": head.x -= box;
         console.log(head.x)
        break;
       
        case "UP": head.y -= box;
        console.log(head.y)
        break;

        case "RIGHT": head.x += box;
        console.log(head.x)
        break;

        case "DOWN": head.y += box; 
        console.log(head.y)
        break;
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
    console.log("quando atualiza:"+snake.length)
    console.log(snake)

   /* // Verifica colisão com a própria cobra
    if (colisaoComCorpo(head, snake.slice(1))) { // Verifica contra o resto do corpo
        fimDeJogo();
        return;
    }

    // Verifica colisão com as paredes
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        fimDeJogo();
        return;
    }*/
}
// Função que é chamada quando uma tecla é pressionada.
function mudarDirecao(event) {
  // Obtém o código da tecla que foi pressionada.
  const key = event.keyCode;

  // Verifica se a tecla pressionada é a seta esquerda (keyCode 37)
  // e se a direção atual NÃO é para a direita.
  // Isso impede que a cobra se mova na direção oposta imediatamente
  //Ela nao muda da esqueda para a direita e nem debaixo para cima.
  if (key === 37 && direction !== "RIGHT") {
    direction = "LEFT"; // Muda a direção para a esquerda.
  }

  else if (key === 38 && direction !== "DOWN") {
    direction = "UP"; // Muda a direção para cima.
  }
  
  else if (key === 39 && direction !== "LEFT") {
    direction = "RIGHT"; // Muda a direção para a direita.
  }

  else if (key === 40 && direction !== "UP") {
    direction = "DOWN"; // Muda a direção para baixo.
  }
  // Verifica se a tecla pressionada é a barra de espaço (keyCode 32)
  // E se o jogo acabou (gameOver é true).
  //  else if (key === 32 && gameOver) {
    // Chama a função para reiniciar o jogo.
  //  reiniciarJogo();
//  }
}
// Função para verificar colisão com o corpo da cobra
/*function colisaoComCorpo(head, body) {
    for (let i = 0; i < body.length; i++) {
        if (head.x === body[i].x && head.y === body[i].y) {
            return true;
        }
    }
    return false;
}*/


// Reinicia o jogo
/*function reiniciarJogo() {
    inicializar(); // Chama a função de inicialização para resetar tudo
}
*/
/*// Finaliza o jogo
/*function fimDeJogo() {
    gameOver = true;
    gameOverDisplay.style.display = "block"; // Mostra a mensagem de game over
}*/
// Event Listener para as teclas*/
document.addEventListener("keydown", mudarDirecao);

// Define um intervalo para a execução da função 'desenhar'.
// A função 'desenhar' será chamada a cada 1000/15 milissegundos,
// o que resulta em aproximadamente 15 quadros por segundo (FPS).
// Isso controla a velocidade de atualização do jogo.
setInterval(desenhar, 1000 / 5);


// Inicializa o jogo ao carregar a página
inicializar()
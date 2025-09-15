  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const box = 20; // tamanho da grade (20x20 px)

  let snake = [];
  snake[0] = { x: 9 * box, y: 10 * box }; // posição inicial da cabeça

  let direction = null;

  let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
  };

  let score = 0;
  let gameOver = false;

  document.addEventListener("keydown", mudarDirecao);

  function mudarDirecao(event) {
    const key = event.keyCode;
    if (key === 37 && direction !== "RIGHT") direction = "LEFT";    // seta esquerda
    else if (key === 38 && direction !== "DOWN") direction = "UP";  // seta cima
    else if (key === 39 && direction !== "LEFT") direction = "RIGHT"; // seta direita
    else if (key === 40 && direction !== "UP") direction = "DOWN";  // seta baixo
    else if (key === 32 && gameOver) {  // tecla espaço para reiniciar
      reiniciarJogo();
    }
  }

  function desenhar() {
    if (gameOver) return;

    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenhar a comida
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Desenhar a cobrinha
    for (let i = 0; i < snake.length; i++) {
      ctx.fillStyle = i === 0 ? "#00FF00" : "#0f0";
      ctx.fillRect(snake[i].x, snake[i].y, box, box);
      ctx.strokeStyle = "#013300";
      ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Posição da cabeça
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Atualizar posição da cabeça de acordo com direção
    if (direction === "LEFT") snakeX -= box;
    else if (direction === "UP") snakeY -= box;
    else if (direction === "RIGHT") snakeX += box;
    else if (direction === "DOWN") snakeY += box;
    else return; // Sem direção ainda, não move

    // Verificar se comeu a comida
    if (snakeX === food.x && snakeY === food.y) {
      score++;
      document.getElementById("score").textContent = "Pontuação: " + score;
      // gerar nova comida em posição aleatória que não esteja na cobrinha
      food = gerarComida();
    } else {
      // Remove o rabo para mover a cobrinha
      snake.pop();
    }

    // Adiciona nova cabeça
    const newHead = { x: snakeX, y: snakeY };

    // Checar colisão com a própria cobrinha
    if (colisao(newHead, snake)) {
      fimDeJogo();
      return;
    }

    // Checar colisão com paredes
    if (snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height) {
      fimDeJogo();
      return;
    }

    snake.unshift(newHead);
  }

  function colisao(head, array) {
    for (let i = 0; i < array.length; i++) {
      if (head.x === array[i].x && head.y === array[i].y) return true;
    }
    return false;
  }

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

  function fimDeJogo() {
    gameOver = true;
    document.getElementById("game-over").style.display = "block";
  }

  function reiniciarJogo() {
    snake = [{ x: 9 * box, y: 10 * box }];
    direction = null;
    score = 0;
    document.getElementById("score").textContent = "Pontuação: 0";
    document.getElementById("game-over").style.display = "none";
    food = gerarComida();
    gameOver = false;
  }

  // Loop do jogo (15 frames por segundo)
  setInterval(desenhar, 1000 / 15);

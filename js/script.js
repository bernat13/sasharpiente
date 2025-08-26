const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const box = 21; // Tamaño de cada cuadro
let score = 0;
let speed = 400; // Velocidad en milisegundos

// Cargar imágenes
const cabezaImg = new Image();
cabezaImg.src = './img/cabeza.png';

const cuerpoImg = new Image();
cuerpoImg.src = './img/cuerpo.png';

const manzanaImg = new Image();
manzanaImg.src = './img/manzana.png';

// Serpiente inicial (empezando hacia la derecha)
let snake = [
    { x: 9 * box, y: 10 * box }
];

// Posición inicial de la manzana
let food = {
    x: Math.floor(Math.random() * 19) * box,
    y: Math.floor(Math.random() * 19) * box
};

// Dirección inicial: derecha
let d = "UP";

// Botones táctiles (izquierda y derecha)
document.getElementById('leftBtn').addEventListener('click', () => changeDirection("LEFT"));
document.getElementById('rightBtn').addEventListener('click', () => changeDirection("RIGHT"));

// Control por teclado (flechas izquierda y derecha)
document.addEventListener('keydown', (event) => {
    if (event.keyCode == 37) changeDirection("LEFT");
    else if (event.keyCode == 39) changeDirection("RIGHT");
});

// Función para cambiar la dirección según la dirección actual
function changeDirection(newDirection) {
    if (d == "RIGHT" && newDirection == "RIGHT") d = "DOWN";
    else if (d == "RIGHT" && newDirection == "LEFT") d = "UP";
    else if (d == "LEFT" && newDirection == "LEFT") d = "DOWN";
    else if (d == "LEFT" && newDirection == "RIGHT") d = "UP";
    else if (d == "UP" && newDirection == "LEFT") d = "LEFT";
    else if (d == "UP" && newDirection == "RIGHT") d = "RIGHT";
    else if (d == "DOWN" && newDirection == "LEFT") d = "RIGHT";
    else if (d == "DOWN" && newDirection == "RIGHT") d = "LEFT";
}

// Función para calcular la rotación de un segmento del cuerpo
function getRotation(prevSegment, currentSegment) {
    const dx = currentSegment.x - prevSegment.x;
    const dy = currentSegment.y - prevSegment.y;

    if (dx === box) return Math.PI/2;       // Derecha
    if (dx === -box) return 3 * Math.PI / 2; // Izquierda
    if (dy === box) return Math.PI; // Abajo
    if (dy === -box) return 0; // Arriba
    return 0;
}

function draw() {
    // Limpiar el canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar la serpiente
    for (let i = 0; i < snake.length; i++) {
        ctx.save(); // Guardar el contexto actual

        if (i === 0) {
              // Guardar el contexto actual
             
              // Mover el contexto al centro de la cabeza de la serpiente
              ctx.translate(snake[i].x + box / 2, snake[i].y + box / 2);
  
              // Rotar según la dirección
              if (d === "UP") ctx.rotate(0);
              else if (d === "RIGHT") ctx.rotate(Math.PI / 2);
              else if (d === "DOWN") ctx.rotate(Math.PI);
              else if (d === "LEFT") ctx.rotate(3 * Math.PI / 2);
  
              // Dibujar la cabeza rotada
              ctx.drawImage(cabezaImg, -box / 2, -box / 2, box, box);
  
              // Restaurar el contexto
              ctx.restore();
        } else {
            // Rotación del cuerpo según el segmento anterior
            const rotation = getRotation(snake[i - 1], snake[i]);

            // Mover el contexto al centro del segmento del cuerpo
            ctx.translate(snake[i].x + box / 2, snake[i].y + box / 2);
            ctx.rotate(rotation);
            ctx.drawImage(cuerpoImg, -box / 2, -box / 2, box, box);
        }

        ctx.restore(); // Restaurar el contexto
    }

    // Dibujar la manzana
    ctx.drawImage(manzanaImg, food.x, food.y, box, box);

    // Posición de la cabeza de la serpiente
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Mover la serpiente según la dirección actual
    if (d == "LEFT") snakeX -= box;
    if (d == "UP") snakeY -= box;
    if (d == "RIGHT") snakeX += box;
    if (d == "DOWN") snakeY += box;

    // Comprobar si la serpiente come la manzana
    if (snakeX == food.x && snakeY == food.y) {
        score++;
        document.getElementById('score').innerHTML = score;
        // Generar nueva manzana en posición aleatoria
        food = {
            x: Math.floor(Math.random() * 19) * box,
            y: Math.floor(Math.random() * 19) * box
        };
    } else {
        // Si no come, eliminar el último segmento del cuerpo
        snake.pop();
    }

    // Nueva cabeza
    let newHead = {
        x: snakeX,
        y: snakeY
    };

    // Game over: choque con los bordes o consigo misma
    if (
        snakeX < 0 || snakeY < 0 ||
        snakeX >= canvas.width || snakeY >= canvas.height ||
        collision(newHead, snake)
    ) {
        clearInterval(game);
        alert('Game Over! has menjat: ' + score + ' jurats.');
        return;
    }

    // Añadir la nueva cabeza
    snake.unshift(newHead);
}

// Comprobar colisión con el cuerpo
function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}

// Iniciar el juego
let game = setInterval(draw, speed);

// Función para cambiar la velocidad (opcional)
function setSpeed(newSpeed) {
    speed = newSpeed;
    clearInterval(game);
    game = setInterval(draw, speed);
}

















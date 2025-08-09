// 获取Canvas元素和绘图上下文
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// 游戏变量
let snake = [{x: 200, y: 200}];
let dx = 20; // 水平方向速度
let dy = 0;  // 垂直方向速度
let food = {x: 100, y: 100};
let score = 0;
let gameRunning = false;
let gameInterval;
const gridSize = 20;
const canvasSize = 400;

// 获取DOM元素
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const scoreElement = document.getElementById('score');

// 事件监听
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
resetBtn.addEventListener('click', resetGame);

document.addEventListener('keydown', changeDirection);

// 开始游戏
function startGame() {
    if (!gameRunning) {
        gameRunning = true;
        gameInterval = setInterval(gameLoop, 100);
    }
}

// 暂停游戏
function pauseGame() {
    gameRunning = !gameRunning;
    if (!gameRunning) {
        clearInterval(gameInterval);
    } else {
        gameInterval = setInterval(gameLoop, 100);
    }
}

// 重置游戏
function resetGame() {
    clearInterval(gameInterval);
    snake = [{x: 200, y: 200}];
    dx = 20;
    dy = 0;
    generateFood();
    score = 0;
    scoreElement.textContent = score;
    gameRunning = false;
    draw();
}

// 改变方向
function changeDirection(event) {
    const LEFT_KEY = 37;
    const RIGHT_KEY = 39;
    const UP_KEY = 38;
    const DOWN_KEY = 40;
    const SPACE_KEY = 32;

    const keyPressed = event.keyCode;
    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingRight = dx === gridSize;
    const goingLeft = dx === -gridSize;

    if (keyPressed === LEFT_KEY && !goingRight) {
        dx = -gridSize;
        dy = 0;
    }

    if (keyPressed === UP_KEY && !goingDown) {
        dx = 0;
        dy = -gridSize;
    }

    if (keyPressed === RIGHT_KEY && !goingLeft) {
        dx = gridSize;
        dy = 0;
    }

    if (keyPressed === DOWN_KEY && !goingUp) {
        dx = 0;
        dy = gridSize;
    }

    if (keyPressed === SPACE_KEY) {
        if (gameRunning) {
            pauseGame();
        } else {
            startGame();
        }
    }
}

// 生成食物
function generateFood() {
    // 确保食物不会生成在蛇身上
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize,
            y: Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize
        };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));

    food = newFood;
}

// 绘制蛇
function drawSnake() {
    snake.forEach(segment => {
        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
        ctx.strokeStyle = '#fff';
        ctx.strokeRect(segment.x, segment.y, gridSize, gridSize);
    });
}

// 绘制食物
function drawFood() {
    ctx.fillStyle = '#f44336';
    ctx.fillRect(food.x, food.y, gridSize, gridSize);
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(food.x, food.y, gridSize, gridSize);
}

// 绘制游戏
function draw() {
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSnake();
    drawFood();
}

// 游戏循环
function gameLoop() {
    // 移动蛇头
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};

    // 检查是否撞墙
    if (head.x < 0 || head.x >= canvasSize || head.y < 0 || head.y >= canvasSize) {
        alert('游戏结束! 得分: ' + score);
        resetGame();
        return;
    }

    // 检查是否撞到自己
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        alert('游戏结束! 得分: ' + score);
        resetGame();
        return;
    }

    // 添加新头部
    snake.unshift(head);

    // 检查是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        generateFood();
    } else {
        // 移除尾部
        snake.pop();
    }

    draw();
}

// 初始化游戏
generateFood();
draw();
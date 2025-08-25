// for accessing or adding html in board like fruit and snake Head
let outerBoard = document.querySelector(".outer-board")
let board = document.querySelector(".board")

// for mobile moves

// reset game
let restartGame = document.querySelector(".reset-game")

// for fruits
let fruitX; //Rows
let fruitY; //Columns

// for snake
let snakeX = 8;
let snakeY = 7;

// for snake movements
let velocityX = 0;
let velocityY = 0;

// for snake body increase
let snakeBody = []

// for Game over 
let gameOver = false;

// setinterval
let setIntervalId;

// audio
let gameOverSound = new Audio("./sounds/gameover.mp3");
let eatSound = new Audio("./sounds/eating.mp3");
let moveSound = new Audio("./sounds/click.mp3");
let gameRestart = new Audio("./sounds/gamerestart.mp3");


// mobile key buttons
let keys = document.querySelectorAll(".key");

// random position of fruit
function randomFruitPosition() {
    fruitX = Math.floor(Math.random() * 10) + 1;
    fruitY = Math.floor(Math.random() * 10) + 1;
}

// moving snake with arrows
function moveSnake(e) {

    if (e.key === "ArrowUp" && velocityX != 1) {
        velocityX = -1;  // row decreases
        velocityY = 0;
    }
    else if (e.key === "ArrowDown" && velocityX != -1) {
        velocityX = 1;   // row increases
        velocityY = 0;
    }
    else if (e.key === "ArrowLeft" && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;  // column decreases
    }
    else if (e.key === "ArrowRight" && velocityY != -1) {
        velocityX = 0;
        velocityY = 1;   // column increases
    }

    moveSound.play();
    main()
}
// accessing mobile buttons with foreach loop

keys.forEach((key) => {
    key.addEventListener("click", () => moveSnake({ key: key.dataset.key }))
});


// game over function
function showGameOver() {
    clearInterval(setIntervalId);
    gameOverSound.play();
    document.removeEventListener("keydown", moveSnake)
    outerBoard.classList.add("blur")
    document.querySelector(".game-over").style.display = "block"
    document.querySelector(".reset-game").style.display = "block"
}


// 
function main() {
    // showing game over and pausing game
    if (gameOver) {
        return showGameOver()
    }

    // pushing snake body of div into snakeBody variable
    if (snakeX === fruitX && snakeY === fruitY) {
        snakeBody.push([fruitX, fruitY])
        randomFruitPosition()
        eatSound.play();
    }

    // growing snakes body
    for (let i = snakeBody.length - 1; i > 0; i--) {
        snakeBody[i] = [...snakeBody[i - 1]];
    }

    // setting fruit item into board as div
    let setFruit = `<div class="fruit" style="grid-area: ${fruitX}/${fruitY};"></div>`

    // snake movement by addition
    snakeX += velocityX;
    snakeY += velocityY;

    // snake body at 0 index
    snakeBody[0] = [snakeX, snakeY]

    // growing snakes body + snakes Head part
    for (let i = 0; i < snakeBody.length; i++) {
        if (i === 0) {
            // head
            setFruit += `<div class="snakeHead" style="grid-area: ${snakeBody[i][0]}/${snakeBody[i][1]};"></div>`;
        } else {
            // body
            setFruit += `<div class="snakeBody" style="grid-area: ${snakeBody[i][0]}/${snakeBody[i][1]};"></div>`;
        }
        if (i != 0 && snakeBody[0][0] === snakeBody[i][0] && snakeBody[0][1] === snakeBody[i][1]) {
            showGameOver()
        }
    }

    // checking conditions hit wall of game over
    if (snakeX <= 1 || snakeX > 10 || snakeY <= 1 || snakeY > 10) {
        gameOver = true;
    }

    // setting fruit and headSnake into board 
    board.innerHTML = setFruit;
}



randomFruitPosition();
main()
setIntervalId = setInterval(main, 350); // slower
document.addEventListener("keydown", moveSnake)


// reset game
function resetGame() {
    snakeX = 10;
    snakeY = 9;
    snakeBody = [];
    velocityX = 0;
    velocityY = 0;
    gameOver = false;

    outerBoard.classList.remove("blur")
    document.querySelector(".game-over").style.display = "none"
    document.querySelector(".reset-game").style.display = "none"


    randomFruitPosition();
    main()
    gameRestart.play();
    setIntervalId = setInterval(main, 350)
    document.addEventListener("keydown", moveSnake)
}


restartGame.addEventListener("click", resetGame)



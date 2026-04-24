const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = 200

let dino = {
    x: 50,
    y: 150,
    width: 40,
    height: 40,
    vy: 0,
    gravity: 0.8,
    jump: -12,
    grounded: true
}

let obstacles = []
let frame = 0
let score = 0
let gameOver = false

function drawDino() {
    ctx.fillStyle = "black"
    ctx.fillRect(dino.x, dino.y, dino.width, dino.height)
}

function drawObstacle(obs) {
    ctx.fillStyle = "green"
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height)
}

function update() {
    if (gameOver) {
        ctx.fillStyle = "red"
        ctx.font = "30px Arial"
        ctx.fillText("Game Over", canvas.width / 2 - 80, 100)
        ctx.fillText("Score : " + score, canvas.width / 2 - 80, 140)
        return
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.beginPath()
    ctx.moveTo(0 , 190)
    ctx.lineTo(canvas.width, 190)
    ctx.stroke()
    dino.y += dino.vy
    dino.vy += dino.gravity
    if (dino.y >= 150) {
        dino.y = 150;
        dino.vy = 0;
        dino.grounded = true
    }
    drawDino()

    if (frame % 100 === 0) {
        obstacles.push({
            x: canvas.width,
            y: 150,
            width: 20,
            height: 49
        })
    }



    obstacles.forEach((obs, i) => {

        obs.x -= 5
        drawObstacle(obs)

        if (
            dino.x < obs.x + obs.width &&
            dino.x + dino.width > obs.x &&
            dino.y < obs.y + obs.height &&
            dino.y + dino.height > obs.y
        ) {
            // alert("Game Over!: Score"+ score)
            // document.location.reload()
            gameOver = true
        }
        // if (obs.x < -20) obstacles.splice(i, 1)        
    })
    obstacles = obstacles.filter(obs => obs.x > -20)
    score++
    ctx.fillText("Score: " + score, 10, 20)
    frame++
    requestAnimationFrame(update)
}

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && dino.grounded) {
        dino.vy = dino.jump
        dino.grounded = false
    }
})

document.addEventListener("keydown",(e) => {
    if (e.code === "Enter" && gameOver) {
        location.reload()
    }
})

update()
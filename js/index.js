let interval = undefined;

function increment() {
    let data = document.querySelector(".counter").innerText
    console.log(parseInt(data));


    let counter = parseInt(data) + 1
    document.querySelector(".counter").innerText = counter
}


function start() {
    interval = setInterval(() => {
        increment();
    }, 1000);
}

function logging(str) {
    let text = document.querySelector(".counter").innerText;
    document.querySelector(".logging").innerText += `${str} at ${text}\n`
}

function stop() {
    clearInterval(interval)
    logging("Stop")
}

document.querySelector('.start').addEventListener("click", () => {
    start()
    logging('Start')
})

document.querySelector('.stop').addEventListener("click", () => {
    stop()
})

document.querySelector('.reset').addEventListener("click", () => {
    document.querySelector(".counter").innerText = 0
    logging('Reset')
})

document.querySelector('.clear').addEventListener("click", () => {
    logging('Reset')
    document.querySelector(".logging").innerText = ''
})
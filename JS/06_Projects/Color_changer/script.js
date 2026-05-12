const randomColor = function(){
    const hex ="0123456789ABCDEF"
    let color ='#'
    for (let index = 0; index < 6; index++) {
        color += hex[Math.floor(Math.random()*16)]
    }

    return color
}
let interval
const startChangingColor = function(){
    if (!interval) {
        interval = setInterval(changeColor,1000)
    }

    function changeColor(){
        document.querySelector('body').style.backgroundColor = randomColor();
    }
}
const stopChangingColor = function(){
    clearInterval(interval)
    interval = null
}

document.querySelector('#start').addEventListener('click', startChangingColor)
document.querySelector('#stop').addEventListener('click', stopChangingColor)
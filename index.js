const buttonIncrease = document.querySelector('.increase')
const buttonDecrease = document.querySelector('.decrease')
const buttonReset = document.querySelector('.reset')
let count = 0

buttonIncrease.addEventListener('click', ()=>{
    let countElement = document.querySelector('.count')

    console.log('countclick')
    if (buttonIncrease) {
        count ++
        countElement.textContent = count;
    } else {
        console.log('Ошибка')
    }
})

buttonDecrease.addEventListener('click', ()=>{
    let countElement = document.querySelector('.count')

    console.log('countclick')
    if (buttonDecrease&&count >0) {
        count --
        countElement.textContent = count;
    } else {
        console.log('Ошибка')
    }
})

buttonReset.addEventListener('click', ()=>{
    let countElement = document.querySelector('.count')

    console.log('countclick')
    if (buttonReset) {
        count = 0
        countElement.textContent = count;
    } else {
        console.log('Ошибка')
    }
})
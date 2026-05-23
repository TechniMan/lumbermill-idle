// element handles
let elButtonForest
let elProgressForest
let elSpanLogs

// global variables
let countSaplings = 0
let countLogs = 0
function adjustLogs(adjustment) {
    countLogs += adjustment
    elSpanLogs.innerText = countLogs
}
let countPlanks = 0
let countTea = 0

// init
window.onload = (_) => {
    console.debug('window loaded')

    // get element handles
    elButtonForest = document.getElementById('forest-button')
    elProgressForest = document.getElementById('forest-progress')
    elProgressForest.max = forestProgressMax
    elSpanLogs = document.getElementById('stats-logs')
    elSpanLogs.innerText = '0'

    // add event listeners
    elButtonForest.addEventListener('click', forestButton_onClick)

    // run update every 100ms, 10Hz
    // setInterval(update, 100)
}

// update loop
function update() {
}

// input handlers
let forestProgress = 0
const forestProgressIncrement = 1
const forestProgressMax = 10
function forestButton_onClick() {
    forestProgress += forestProgressIncrement
    if (forestProgress >= forestProgressMax) {
        forestProgress = 0
        adjustLogs(5)
    }
    elProgressForest.value = forestProgress
}

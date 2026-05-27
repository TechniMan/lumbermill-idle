// forest elements
let elButtonForest
let elProgressForest
// sawmill elements
let elButtonSawmill
let elProgressSawmill
// stats bar elements
let elSpanStatsLogs
let elSpanStatsPlanks
let elSpanStatsMoney
let elSpanStatsWorkers
let elSpanStatsBreak

// global variables
let countSaplings = 0
let countLogs = 0
function adjustLogs(adjustment) {
    countLogs += adjustment
    elSpanStatsLogs.innerText = `${String.fromCodePoint(0x1fab5)} ${countLogs}`
}
let countPlanks = 0
function adjustPlanks(adjustment) {
    countPlanks += adjustment
    elSpanStatsPlanks.innerText = `${String.fromCodePoint(0x1fa9a)} ${countPlanks}`
}
let countMoney = 0
function adjustMoney(adjustment) {
    countMoney += adjustment
    elSpanStatsMoney.innerText = `${String.fromCodePoint(0x1fa99)} ${countMoney}`
}
let countTea = 0

// init
window.onload = (_) => {
    console.debug('window loaded')

    // get element handles
    // forest
    elButtonForest = document.getElementById('forest-button')
    elProgressForest = document.getElementById('forest-progress')
    elProgressForest.max = forestProgressMax
    // sawmill
    elButtonSawmill = document.getElementById('sawmill-button')
    elProgressSawmill = document.getElementById('sawmill-progress')
    elProgressSawmill.max = sawmillProgressMax
    // stats bar
    elSpanStatsLogs = document.getElementById('stats-logs')
    elSpanStatsPlanks = document.getElementById('stats-planks')
    elSpanStatsMoney = document.getElementById('stats-money')
    elSpanStatsWorkers = document.getElementById('stats-workers')
    elSpanStatsBreak = document.getElementById('stats-break')

    // add event listeners
    elButtonForest.addEventListener('click', forestButton_onClick)
    elButtonSawmill.addEventListener('click', sawmillButton_onClick)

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
    while (forestProgress >= forestProgressMax) {
        forestProgress -= forestProgressMax
        adjustLogs(5)
        adjustMoney(1)
    }
    elProgressForest.value = forestProgress
}

let sawmillProgress = 0
const sawmillProgressIncrement = 1
const sawmillProgressMax = 10
function sawmillButton_onClick() {
    sawmillProgress += sawmillProgressIncrement
    while (sawmillProgress >= sawmillProgressMax) {
        sawmillProgress -= sawmillProgressMax
        adjustLogs(-1)
        adjustPlanks(2)
        adjustMoney(1)
    }
    elProgressSawmill.value = sawmillProgress
}

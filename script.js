// forest elements
let elButtonForest
let elProgressForest
// sawmill elements
let elButtonSawmill
let elProgressSawmill
// seeding elements
let elButtonSeeding
let elProgressSeeding
// stats bar elements
let elSpanStatsSaplings
let elSpanStatsTrees
let elSpanStatsLogs
let elSpanStatsPlanks
let elSpanStatsMoney
let elSpanStatsWorkers
let elSpanStatsBreak

// global variables
let countTrees = 0
const countTreesStart = 100
function adjustTrees(adjustment) {
    countTrees += adjustment
    elSpanStatsTrees.innerText = `${String.fromCodePoint(0x1f332)} ${countTrees}`
}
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
    // get element handles
    // forest
    elButtonForest = document.getElementById('forest-button')
    elProgressForest = document.getElementById('forest-progress')
    elProgressForest.max = forestProgressMax
    // sawmill
    elButtonSawmill = document.getElementById('sawmill-button')
    elProgressSawmill = document.getElementById('sawmill-progress')
    elProgressSawmill.max = sawmillProgressMax
    // seeding
    elButtonSeeding = document.getElementById('seeding-button')
    elProgressSeeding = document.getElementById('seeding-progress')
    elProgressSeeding.max = saplingGrowthMax
    // stats bar
    elSpanStatsSaplings = document.getElementById('stats-saplings')
    elSpanStatsTrees = document.getElementById('stats-trees')
    adjustTrees(countTreesStart)
    elSpanStatsLogs = document.getElementById('stats-logs')
    elSpanStatsPlanks = document.getElementById('stats-planks')
    elSpanStatsMoney = document.getElementById('stats-money')
    elSpanStatsWorkers = document.getElementById('stats-workers')
    elSpanStatsBreak = document.getElementById('stats-break')

    // add event listeners
    elButtonForest.addEventListener('click', forestButton_onClick)
    elButtonSawmill.addEventListener('click', sawmillButton_onClick)
    elButtonSeeding.addEventListener('click', plantSapling)

    // run update every 100ms, 10Hz
    prevSaplingTime = Date.now()
    setInterval(update, 100)
}

// update loop
function update() {
    updateSaplings()
}

// saplings
let countSaplings = 0
function plantSapling() {
    if (countMoney > 0) {
        countSaplings += 1
        elSpanStatsSaplings.innerText = `${String.fromCodePoint(0x1f331)} ${countSaplings}`
        adjustMoney(-1)
    }
}
function growSapling() {
    if (countSaplings > 0) {
        countSaplings -= 1
        elSpanStatsSaplings.innerText = `${String.fromCodePoint(0x1f331)} ${countSaplings}`
    } else {
        console.error('Attempting to grow sapling but none planted')
    }
}
let saplingGrowthTimer = 0
const saplingGrowthMax = 10000 // 10s * 1000ms = 10,000ms
let prevSaplingTime
function updateSaplings() {
    if (countSaplings > 0) {
        saplingGrowthTimer += Date.now() - prevSaplingTime
        if (saplingGrowthTimer >= saplingGrowthMax) {
            saplingGrowthTimer -= saplingGrowthMax
            growSapling()
            adjustTrees(1)
        }
        elProgressSeeding.value = saplingGrowthTimer
    }
    prevSaplingTime = Date.now()
}

// input handlers
let forestProgress = 0
const forestProgressIncrement = 1
const forestProgressMax = 10
function forestButton_onClick() {
    if (countTrees > 0) {
        forestProgress += forestProgressIncrement
        while (forestProgress >= forestProgressMax) {
            forestProgress -= forestProgressMax
            adjustTrees(-1)
            adjustLogs(5)
            adjustMoney(1)
        }
        elProgressForest.value = forestProgress
    }
}

let sawmillProgress = 0
const sawmillProgressIncrement = 1
const sawmillProgressMax = 10
function sawmillButton_onClick() {
    if (countLogs > 0) {
        sawmillProgress += sawmillProgressIncrement
        while (sawmillProgress >= sawmillProgressMax) {
            sawmillProgress -= sawmillProgressMax
            adjustLogs(-1)
            adjustPlanks(2)
            adjustMoney(1)
        }
        elProgressSawmill.value = sawmillProgress
    }
}

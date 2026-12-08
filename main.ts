input.onPinPressed(TouchPin.P0, function () {
    GoBackToMenu()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    drawList = [[], []]
})
input.onButtonPressed(Button.A, function () {
    if (scene == 0) {
        if (menu > 0) {
            menu = 0
        } else {
            menu += 1
        }
    } else if (scene == 1) {
        if (cursorX > 3) {
            cursorX = 0
        } else {
            cursorX += 1
        }
    } else if (scene == 2) {
        if (savedPicturesIndex > 0 && !(autoMode)) {
            savedPicturesIndex += -1
        }
    }
})
input.onPinPressed(TouchPin.P2, function () {
    GoBackToMenu()
})
function See () {
    basic.clearScreen()
    if (!(savedPictures.length == 0)) {
        for (let index = 0; index <= savedPictures[savedPicturesIndex][0].length - 1; index++) {
            led.plot(savedPictures[savedPicturesIndex][0][index], savedPictures[savedPicturesIndex][1][index])
        }
        if (autoMode) {
            basic.pause(1000)
            if (savedPicturesIndex < savedPictures.length) {
                savedPicturesIndex += 1
            } else {
                savedPicturesIndex = 0
            }
        }
    }
}
input.onButtonPressed(Button.AB, function () {
    if (scene == 1) {
        drawList[0].push(cursorX)
        drawList[1].push(cursorY)
    } else if (scene == 2) {
        autoMode = !(autoMode)
    }
})
input.onButtonPressed(Button.B, function () {
    if (scene == 0) {
        if (menu == 0) {
            scene = 1
        } else if (menu == 1) {
            scene = 2
        }
    } else if (scene == 1) {
        if (cursorY > 3) {
            cursorY = 0
        } else {
            cursorY += 1
        }
    } else if (scene == 2) {
        if (savedPicturesIndex < savedPictures.length && !(autoMode)) {
            savedPicturesIndex += 1
        }
    }
})
input.onPinPressed(TouchPin.P1, function () {
    GoBackToMenu()
})
function Draw () {
    basic.clearScreen()
    led.plot(cursorX, cursorY)
    for (let index = 0; index <= drawList[0].length - 1; index++) {
        led.plot(drawList[0][index], drawList[1][index])
    }
}
function Menu () {
    if (menu == 0) {
        basic.showLeds(`
            # # # . .
            # . . # .
            # . . # .
            # . . # .
            # # # . .
            `)
    } else if (menu == 1) {
        basic.showLeds(`
            . # # # #
            # . . . .
            . # # # .
            . . . . #
            # # # # .
            `)
    }
}
function GoBackToMenu () {
    if (scene == 1) {
        savedPictures.push(drawList)
        drawList = [[], []]
        cursorX = 0
        cursorY = 0
        scene = 0
    } else if (scene == 2) {
        savedPicturesIndex = 0
        scene = 0
    }
}
let autoMode = false
let savedPicturesIndex = 0
let savedPictures: number[][][] = []
let drawList: number[][] = []
let cursorY = 0
let cursorX = 0
let menu = 0
let scene = 0
scene = 0
menu = 0
cursorX = 0
cursorY = 0
drawList = [[5], [5]]
drawList = [[], []]
savedPictures = [[[5], [5]]]
savedPictures = []
savedPicturesIndex = 0
autoMode = false
basic.forever(function () {
    if (scene == 0) {
        Menu()
    } else if (scene == 1) {
        Draw()
    } else if (scene == 2) {
        See()
    }
})

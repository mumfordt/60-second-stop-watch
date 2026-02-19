// A = start
input.onButtonPressed(Button.A, function () {
    running = true
    music.playTone(262, 500)
    music.playTone(349, 500)
    basic.showLeds(`
        . # . . .
        . # # . .
        . # # # .
        . # # . .
        . # . . .
        `)
})
// A+B = reset
input.onButtonPressed(Button.AB, function () {
    running = false
    music.playTone(165, 500)
    music.playTone(131, 500)
    fwdMotors.leftServo.fwdSetAngle(0)
    seconds = 0
    basic.showNumber(0)
})
// B = stop
input.onButtonPressed(Button.B, function () {
    running = false
    music.playTone(349, 500)
    music.playTone(262, 500)
    basic.showLeds(`
        . . . . .
        . # . # .
        . # . # .
        . # . # .
        . . . . .
        `)
    basic.showNumber(seconds)
})
let seconds = 0
let running = false
basic.showNumber(0)
fwdMotors.leftServo.fwdSetAngle(0)
basic.forever(function () {
    if (running) {
        basic.pause(1000)
        seconds += 1
        fwdMotors.leftServo.fwdSetAngle(seconds * 4.5)
        basic.showNumber(seconds)
        // stop at 60 seconds
        if (seconds == 60) {
            running = false
            basic.showIcon(IconNames.No)
            music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.UntilDone)
            basic.showNumber(seconds)
        }
    }
})

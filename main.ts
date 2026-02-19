// A = start
input.onButtonPressed(Button.A, function () {
    running = true
    music.playTone(262, 500)
    music.playTone(349, 500)
})
// A+B = reset
input.onButtonPressed(Button.AB, function () {
    running = false
    seconds = 0
    fwdMotors.leftServo.fwdSetAngle(0)
    basic.showNumber(0)
    music.playTone(165, 500)
    music.playTone(131, 500)
})
// B = stop
input.onButtonPressed(Button.B, function () {
    running = false
    basic.showNumber(seconds)
    music.playTone(349, 500)
    music.playTone(262, 500)
})
let angle = 0
let seconds = 0
let running = false
basic.showNumber(0)
fwdMotors.leftServo.fwdSetAngle(0)
basic.forever(function () {
    if (running) {
        basic.pause(1000)
        seconds += 1
        // 270° sweep over 60 seconds = 4.5° per second
        angle = seconds * 3.2
        fwdMotors.leftServo.fwdSetAngle(angle)
        if (seconds == 60) {
            running = false
            basic.showIcon(IconNames.No)
            music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.UntilDone)
        }
    }
})
basic.forever(function () {
    basic.showNumber(seconds)
})

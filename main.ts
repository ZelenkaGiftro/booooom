let Концовка_5050 = 0
input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . # . .
        . # # . .
        . . # . .
        . . # . .
        . . . . .
        `)
    basic.showLeds(`
        . # # . .
        # . # . .
        . . # . .
        . # . . .
        # # # # #
        `)
    basic.showLeds(`
        . # # # .
        . . . # .
        . # # # .
        . . . # .
        . # # # .
        `)
    basic.showLeds(`
        . . # . .
        . . # . .
        . # # # .
        . # # # .
        . # # # .
        `)
    music.setVolume(30)
    music.play(music.stringPlayable("F F C5 - - - - - ", 165), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        # . # . #
        # . # . #
        . # . # .
        # # # # #
        # . # . #
        `)
})
input.onButtonPressed(Button.B, function () {
    Концовка_5050 = randint(1, 2)
    if (Концовка_5050 == 1) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . # # # .
            . # # # .
            . # # # .
            `)
        basic.showLeds(`
            . . . . .
            . . . . #
            . . . # .
            # . # . .
            . # . . .
            `)
        basic.showLeds(`
            . . # . .
            . . # . .
            . # # # .
            . # # # .
            . # # # .
            `)
    } else {
        basic.showLeds(`
            . . # . .
            . . # . .
            . # # # .
            . # # # .
            . # # # .
            `)
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
            `)
        basic.showLeds(`
            # . # . #
            # . # . #
            . # . # .
            # # # # #
            # . # . #
            `)
    }
})
input.onGesture(Gesture.Shake, function () {
    music.setVolume(30)
    music.play(music.stringPlayable("C C5 A E - - - - ", 199), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        # . . . .
        # . . . .
        # # # # .
        # # # # .
        . # # # .
        `)
    basic.showLeds(`
        . . . . #
        . . . . #
        . # # # #
        . # # # #
        . # # # .
        `)
    basic.showLeds(`
        . . # . .
        . . # . .
        . # # # .
        . # # # .
        . # # # .
        `)
})

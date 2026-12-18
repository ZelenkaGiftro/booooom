input.onGesture(Gesture.Shake, function () {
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
music.play(music.stringPlayable("F F C5 B G F E D ", 165), music.PlaybackMode.UntilDone)

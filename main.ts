namespace SpriteKind {
    export const companion = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    leonite = sprites.create(img`
        . . . . . . f f f f . . . . . . 
        . . . . f f f 2 2 f f f . . . . 
        . . . f f f 2 2 2 2 f f f . . . 
        . . f f f e e e e e e f f f . . 
        . . f f e 2 2 2 2 2 2 e e f . . 
        . . f e 2 f f f f f f 2 e f . . 
        . . f f f f e e e e f f f f . . 
        . f f e e b f 4 4 b f e e f f . 
        . f e e e 1 f d d 1 f e e e f . 
        . . f e e d d d d d d e e f . . 
        . . . f e e 4 4 4 4 e e f . . . 
        . . f e f 2 2 2 2 2 2 f e f . . 
        . . 7 d 7 2 2 2 2 2 2 7 d 7 . . 
        . . f 4 f 4 4 5 5 4 4 f 4 f . . 
        . . . . . f f f f f f . . . . . 
        . . . . . f f . . f f . . . . . 
        `, SpriteKind.Player)
    hanunt = sprites.create(img`
        ........................
        ........................
        ........................
        ........................
        ..........ffff..........
        ........ff1111ff........
        .......fb111111bf.......
        .......f11111111f.......
        ......fd11111111df......
        ......fd11111111df......
        ......fddd1111dddf......
        ......fbdbfddfbdbf......
        ......fcdcf11fcdcf......
        .......fb111111bf.......
        ......fffcdb1bdffff.....
        ....fc111cbfbfc111cf....
        ....f1b1b1ffff1b1b1f....
        ....fbfbffffffbfbfbf....
        .f....f.f.ffffff.f....f.
        ..f...f.f..fff.f.f...f..
        ...f..f.f......f.f..f...
        ....ff...ff..ff...ff....
        ..........f..f..........
        ..........f..f..........
        `, SpriteKind.companion)
    hanunt.follow(leonite)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    leonite_right_punch = sprites.create(img`
        . . . . . . f f f f . . . . . . 
        . . . . f f f 2 2 f f f . . . . 
        . . . f f f 2 2 2 2 f f f . . . 
        . . f f f e e e e e e f f f . . 
        . . f f e 2 2 2 2 2 2 e e f . . 
        . . f e 2 f f f f f f 2 e f . . 
        . . f f f f e e e e f f f f . . 
        . f f e e b f 4 4 b f e e f f . 
        . f e e e 1 f d d 1 f e e e f . 
        . . f e e d d d d d d e e f . . 
        . . . f e e 4 4 4 4 e e f . . . 
        . . e 4 d d f 2 2 2 2 f 4 f . . 
        . . 7 d e 7 e 2 2 2 2 7 4 7 . . 
        . . 4 4 d d f 5 5 4 4 f 4 f . . 
        . . . . . f f f f f f . . . . . 
        . . . . . f f . . f f . . . . . 
        `, SpriteKind.Player)
})
controller.up.onEvent(ControllerButtonEvent.Repeated, function () {
    game.gameOver(false)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    leonite_left_punch = sprites.create(img`
        . . . . . . f f f f . . . . . . 
        . . . . f f f 2 2 f f f . . . . 
        . . . f f f 2 2 2 2 f f f . . . 
        . . f f f e e e e e e f f f . . 
        . . f f e 2 2 2 2 2 2 e e f . . 
        . . f e 2 f f f f f f 2 e f . . 
        . . f f f f e e e e e f f f . . 
        . f f e e b f 4 4 b f e e f f . 
        . f e e e 1 f d d 1 f e e e f . 
        . . f e e d d d d d d e e f . . 
        . . . f e e 4 4 4 4 e e f . . . 
        . . e 4 f 2 2 2 2 2 2 f 4 4 d f 
        . . 7 d 7 2 2 2 2 2 2 f 7 f 7 f 
        . . 4 4 f 4 4 5 5 4 4 f 4 4 d f 
        . . . . . f f f f f f . . . . . 
        . . . . . f f . . f f . . . . . 
        `, SpriteKind.Player)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
	
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    felonine = sprites.create(img`
        . . . . f f f f . . . . . 
        . . f f f f f f f f . . . 
        . f f f f f f c f f f . . 
        f f f f f f c c f f f c . 
        f f f c f f f f f f f c . 
        c c 4 4 4 4 4 4 4 4 c c . 
        f f 4 4 4 4 4 4 4 4 c f . 
        f f 4 b f 4 4 b f 4 f f . 
        . f 4 1 f 4 4 1 f 4 f . . 
        . f e 4 4 f 4 4 4 e f . . 
        . f f f e e e e f f f . . 
        f e f d d d 7 7 b f e f . 
        9 4 9 d d d 7 7 7 9 4 9 . 
        f e f d d d 6 6 6 f e f . 
        . . . f f f f f f . . . . 
        . . . f f . . f f . . . . 
        `, SpriteKind.Player)
})
controller.combos.attachCombo("wsad", function () {
    textSprite = textsprite.create("COMBO!!!!", 4, 2)
})
mp.onLifeZero(function (player2) {
	
})
controller.combos.attachCombo("AA", function () {
	
})
let textSprite: TextSprite = null
let felonine: Sprite = null
let leonite_left_punch: Sprite = null
let leonite_right_punch: Sprite = null
let hanunt: Sprite = null
let leonite: Sprite = null
info.changeLifeBy(-1)
music.play(music.stringPlayable("B A G A G F A C5 ", 120), music.PlaybackMode.LoopingInBackground)
scene.setBackgroundImage(assets.image`player screen`)

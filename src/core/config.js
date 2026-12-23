export const GAME_CONFIG = {
    type: Phaser.AUTO,
    width: 320,
    height: 240,
    parent: "game",

    pixelArt: true,
    roundPixels: true,
    antialias: false,

    backgroundColor: "#182438",

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    physics: {
        default: "arcade",
        arcade: {
            gravity: { x: 0, y: 0 },
            debug: false
        }
    }
};
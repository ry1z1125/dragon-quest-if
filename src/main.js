import { GAME_CONFIG } from "./core/config.js";

import { BootScene } from "./scenes/BootScene.js";
import { TitleScene } from "./scenes/TitleScene.js";
import { FieldScene } from "./scenes/FieldScene.js";

const config = {
    ...GAME_CONFIG,

    scene: [
        BootScene,
        TitleScene,
        FieldScene
    ]
};

const game = new Phaser.Game(config);
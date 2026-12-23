export class BootScene extends Phaser.Scene {

    constructor() {
        super("BootScene");
    }

    preload() {
        // 共通素材の読み込み
    }

    create() {
        this.scene.start("TitleScene");
    }
}
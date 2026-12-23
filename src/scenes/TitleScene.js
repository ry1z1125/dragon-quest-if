export class TitleScene extends Phaser.Scene {

    constructor() {
        super("TitleScene");
    }

    create() {

        this.add.text(160, 55, "DRAGON QUEST IF", {
            fontSize: "22px",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.add.text(160, 85, "忘れられた明日の詩", {
            fontSize: "12px",
            color: "#cccccc"
        }).setOrigin(0.5);

        const button = this.add.rectangle(
            160, 145, 140, 30, 0x344b65
        ).setStrokeStyle(1, 0xffffff);

        this.add.text(160, 145, "NEW GAME", {
            fontSize: "14px",
            color: "#ffffff"
        }).setOrigin(0.5);

        button.setInteractive({
            useHandCursor: true
        });

        button.on("pointerdown", () => {
            this.scene.start("FieldScene");
        });

        this.add.text(160, 220, "Development v0.0.1", {
            fontSize: "9px",
            color: "#8899aa"
        }).setOrigin(0.5);
    }
}
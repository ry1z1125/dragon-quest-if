export class FieldScene extends Phaser.Scene {

    constructor() {
        super("FieldScene");
    }

    create() {

        this.cameras.main.setBackgroundColor("#65944c");

        // 16pxの地形グリッド
        const graphics = this.add.graphics();

        graphics.lineStyle(1, 0x000000, 0.12);

        for (let x = 0; x <= 320; x += 16) {
            graphics.lineBetween(x, 0, x, 240);
        }

        for (let y = 0; y <= 240; y += 16) {
            graphics.lineBetween(0, y, 320, y);
        }

        // 32pxの仮キャラクター
        this.player = this.add.rectangle(
            160, 120, 32, 32, 0xffdd66
        );

        this.add.text(8, 8, "FIELD TEST", {
            fontSize: "12px",
            color: "#ffffff"
        });

        const back = this.add.text(
            8, 218, "BACK TO TITLE", {
                fontSize: "12px",
                color: "#ffffff",
                backgroundColor: "#182438",
                padding: { x: 4, y: 3 }
            }
        ).setInteractive();

        back.on("pointerdown", () => {
            this.scene.start("TitleScene");
        });
    }
}
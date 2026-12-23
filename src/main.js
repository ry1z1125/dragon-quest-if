const config = {
    type: Phaser.AUTO,
    width: 320,
    height: 240,
    parent: "game",
    pixelArt: true,
    roundPixels: true,
    backgroundColor: "#182438",

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: {
        create: function () {
            this.add.text(160, 65, "DRAGON QUEST IF", {
                fontSize: "20px",
                color: "#ffffff"
            }).setOrigin(0.5);

            this.add.text(160, 105, "Phaser Test: OK", {
                fontSize: "14px",
                color: "#80ff80"
            }).setOrigin(0.5);

            const player = this.add.rectangle(
                160, 165, 16, 16, 0xffd700
            );

            this.tweens.add({
                targets: player,
                x: 260,
                duration: 1500,
                yoyo: true,
                repeat: -1
            });
        }
    }
};

new Phaser.Game(config);

import Phaser from 'phaser';
import { GAME_H, GAME_W } from '../resolution';
import { COLORS, addText } from './widgets';

// Full-screen title card shown on launch. The tap that dismisses it also unlocks browser audio.
export function showTitle(scene: Phaser.Scene, onDone: () => void) {
  const c = scene.add.container(0, 0).setDepth(5000);
  c.add(scene.add.rectangle(0, 0, GAME_W, GAME_H, COLORS.bg).setOrigin(0).setInteractive());
  for (let i = 0; i < 12; i++) {
    for (let r = 0; r < 2; r++) {
      c.add(scene.add.rectangle(i * 45, 300 + r * 22, 45, 22, (i + r) % 2 ? 0xffffff : 0x151c33).setOrigin(0));
    }
  }
  const logo = addText(scene, GAME_W / 2, 400, 'IDLE F1', 84).setOrigin(0.5).setStroke('#e10600', 6);
  const tag = addText(scene, GAME_W / 2, 470, 'BUILD YOUR TEAM. BEAT THE GRID.', 16, '#9aa7d0').setOrigin(0.5);
  const prompt = addText(scene, GAME_W / 2, 700, 'TAP TO START', 26, '#ffc933').setOrigin(0.5);
  c.add([logo, tag, prompt]);
  logo.setScale(0.6).setAlpha(0);
  scene.tweens.add({ targets: logo, scale: 1, alpha: 1, duration: 450, ease: 'Back.easeOut' });
  scene.tweens.add({ targets: prompt, alpha: 0.3, duration: 700, yoyo: true, repeat: -1 });

  let closing = false;
  (c.list[0] as Phaser.GameObjects.Rectangle).once('pointerdown', () => {
    if (closing) return;
    closing = true;
    scene.tweens.add({
      targets: c,
      alpha: 0,
      y: -40,
      duration: 300,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        c.destroy();
        onDone();
      },
    });
  });
}

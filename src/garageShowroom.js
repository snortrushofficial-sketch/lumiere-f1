import * as THREE from 'three';

// Bright motorsport F1 launch studio / showroom — shown ONLY when mode === 'garage'.
// Zero draw calls or lights added during racing!
export function createGarageShowroom(scene) {
  const group = new THREE.Group();
  group.name = 'garage_showroom_studio';
  group.visible = false;

  // 1. Bright light-studio cyclorama dome (soft cool-silver/white gradient so jet-black car pops crisply!)
  const wallCanvas = document.createElement('canvas');
  wallCanvas.width = 256;
  wallCanvas.height = 512;
  const wctx = wallCanvas.getContext('2d');
  const grad = wctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#b7c4d6');  // cool soft studio ceiling
  grad.addColorStop(0.32, '#e2e8f0'); // bright mid wall
  grad.addColorStop(0.56, '#f4f7fb'); // brightest studio horizon behind car
  grad.addColorStop(0.75, '#dce4ee'); // smooth cove bounce
  grad.addColorStop(1.0, '#9aa8ba');
  wctx.fillStyle = grad;
  wctx.fillRect(0, 0, 256, 512);
  const wallTex = new THREE.CanvasTexture(wallCanvas);
  wallTex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(26, 28, 18),
    new THREE.MeshBasicMaterial({ map: wallTex, side: THREE.BackSide, fog: false })
  );
  dome.position.set(0, 1.5, 0);
  group.add(dome);

  // 2. Polished studio turntable floor with subtle concentric rings & softbox sheen
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 1024;
  floorCanvas.height = 1024;
  const fctx = floorCanvas.getContext('2d');
  const fGrad = fctx.createRadialGradient(512, 512, 40, 512, 512, 512);
  fGrad.addColorStop(0.0, '#edf1f6');
  fGrad.addColorStop(0.36, '#dce3ec');
  fGrad.addColorStop(0.62, '#c5cfdc');
  fGrad.addColorStop(1.0, '#a4b2c4');
  fctx.fillStyle = fGrad;
  fctx.fillRect(0, 0, 1024, 1024);

  // Crisp subtle studio turntable ring lines (zero clutter, pure motorsport showroom feel)
  fctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
  fctx.lineWidth = 4;
  fctx.beginPath(); fctx.arc(512, 512, 230, 0, Math.PI * 2); fctx.stroke();
  fctx.strokeStyle = 'rgba(230, 43, 45, 0.55)';
  fctx.lineWidth = 5;
  fctx.beginPath(); fctx.arc(512, 512, 238, 0, Math.PI * 2); fctx.stroke();
  fctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
  fctx.lineWidth = 2;
  fctx.beginPath(); fctx.arc(512, 512, 340, 0, Math.PI * 2); fctx.stroke();
  // Soft realistic contact shadow ellipse right under car chassis & tyres
  const shGrad = fctx.createRadialGradient(512, 512, 24, 512, 512, 165);
  shGrad.addColorStop(0.0, 'rgba(8, 12, 18, 0.72)');
  shGrad.addColorStop(0.55, 'rgba(10, 14, 22, 0.34)');
  shGrad.addColorStop(1.0, 'rgba(10, 14, 22, 0.0)');
  fctx.save();
  fctx.translate(512, 512);
  fctx.scale(0.56, 1.24);
  fctx.fillStyle = shGrad;
  fctx.beginPath(); fctx.arc(0, 0, 165, 0, Math.PI * 2); fctx.fill();
  fctx.restore();

  const floorTex = new THREE.CanvasTexture(floorCanvas);
  floorTex.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(22, 48),
    new THREE.MeshBasicMaterial({ map: floorTex })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.025;
  group.add(floor);

  // 3. Overhead studio softbox LED light panels (creates authentic white paint reflection streaks!)
  const softMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, fog: false });
  for (const [x, y, z, w, d] of [
    [0, 5.4, 0, 2.6, 7.6],
    [-3.8, 4.9, 0.4, 1.3, 6.2],
    [3.8, 4.9, 0.4, 1.3, 6.2],
  ]) {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, d), softMat);
    panel.rotation.x = Math.PI / 2;
    panel.position.set(x, y, z);
    group.add(panel);
  }

  // 4. Dedicated soft studio rim/fill lights (enabled only while garage showroom is visible)
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(7, 9, 8);
  const rimLight = new THREE.DirectionalLight(0xe0efff, 1.85);
  rimLight.position.set(-8, 5, -7);
  const fillLight = new THREE.HemisphereLight(0xffffff, 0xcad6e6, 1.65);
  group.add(keyLight, rimLight, fillLight);

  scene.add(group);
  return {
    group,
    showAt(x, y, z, yaw = 0) {
      group.position.set(x, y, z);
      group.rotation.y = yaw;
      group.visible = true;
    },
    hide() {
      group.visible = false;
    },
  };
}

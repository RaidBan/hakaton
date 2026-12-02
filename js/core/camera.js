function createWorldCamera(world, viewport, width, height) {
  let scale = 1;
  let x = 0, y = 0;

  function follow(centerX, centerY, dt) {
    const halfX = Math.max(0, (width * scale - viewport.clientWidth) / 2);
    const halfY = Math.max(0, (height * scale - viewport.clientHeight) / 2);
    const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
    const weight = dt === undefined ? 1 : 1 - Math.exp(-14 * dt);
    const targetX = clamp((width / 2 - centerX) * scale, halfX);
    const targetY = clamp((height / 2 - centerY) * scale, halfY);
    x = clamp(x + (targetX - x) * weight, halfX);
    y = clamp(y + (targetY - y) * weight, halfY);
    world.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`;
  }

  function resize(touch, centerX, centerY) {
    const fit = Math.min(viewport.clientWidth / width, viewport.clientHeight / height);
    const cover = Math.max(viewport.clientWidth / width, viewport.clientHeight / height);
    scale = touch ? Math.max(fit, Math.min(1, cover), .72) : fit;
    follow(centerX, centerY);
  }

  return { follow, resize };
}

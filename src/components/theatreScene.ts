/** Sample the supplied photograph at successively finer resolutions. */
export function revealMosaic(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  photo: HTMLImageElement,
  onFinish: () => void,
) {
  const { naturalWidth: width, naturalHeight: height } = photo;
  canvas.width = width;
  canvas.height = height;
  const samples = [22, 42, 78, 148, 280].map((columns) => {
    const layer = document.createElement("canvas");
    layer.width = Math.min(width, columns);
    layer.height = Math.max(1, Math.round(layer.width * height / width));
    const sampler = layer.getContext("2d");
    if (sampler) {
      sampler.imageSmoothingQuality = "high";
      sampler.drawImage(photo, 0, 0, layer.width, layer.height);
    }
    return layer;
  });

  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(samples[0], 0, 0, width, height);
  canvas.dataset.pixelReveal = "true";
  const start = performance.now();
  let request = 0;

  function step(now: number) {
    const elapsed = Math.max(0, Math.min(1, (now - start) / 1080));
    if (elapsed >= 1) {
      onFinish();
      return;
    }
    const phase = elapsed * samples.length;
    const index = Math.floor(phase);
    const progress = phase - index;
    const coarse = samples[index];
    const detail = samples[index + 1] ?? photo;
    ctx.drawImage(coarse, 0, 0, width, height);

    // A stepped diagonal resolves the same picture, band by band.
    ctx.save();
    ctx.beginPath();
    const bands = 12;
    for (let y = 0; y < bands; y++) {
      const sweep = Math.min(1, Math.max(0, progress * 1.28 - (y / (bands - 1)) * 0.28));
      const edge = Math.round(coarse.width * sweep) * width / coarse.width;
      ctx.rect(0, Math.floor(y * height / bands), edge, Math.ceil(height / bands) + 1);
    }
    ctx.clip();
    ctx.drawImage(detail, 0, 0, width, height);
    ctx.restore();
    request = requestAnimationFrame(step);
  }
  request = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(request);
    delete canvas.dataset.pixelReveal;
  };
}

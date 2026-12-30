// Fit each localized label to the actual SVG font. The paths, positions,
// button targets and accessible names always come from the server.
function layoutAnMap(panel, scrollLeft) {
  if (!panel || !panel.open) return;
  const svg = panel.querySelector('svg');
  if (!svg || svg.dataset.positioned) return;
  const frame = panel.querySelector('.an-map-scroll');
  const locations = Array.from(svg.querySelectorAll('.an-map-node'), node => {
    const circle = node.querySelector('circle');
    const label = node.querySelector('text:last-child');
    return { label, x: +circle.getAttribute('cx'), y: +circle.getAttribute('cy'), node };
  });
  if (!locations.length) return;
  svg.setAttribute('viewBox', '-48 0 1340 650');
  const font = getComputedStyle(locations[0].label);
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return;
  ctx.font = font.fontWeight + ' ' + font.fontSize + ' ' + font.fontFamily;
  const width = value => Math.ceil(ctx.measureText(value).width);
  const boxes = locations.map(({x, y}) => [x - 20, y - 20, x + 20, y + 20]);
  function chunks(text, target) {
    const words = text.split(' ');
    const rows = [];
    let line = '';
    for (const word of words) {
      const proposed = line ? line + ' ' + word : word;
      if (width(proposed) > target && line) { rows.push(line); line = word; }
      else line = proposed;
      while (width(line) > target) {
        const points = Array.from(line);
        let limit = 1;
        while (limit < points.length && width(points.slice(0, limit + 1).join('')) <= target) limit++;
        rows.push(points.slice(0, limit).join(''));
        line = points.slice(limit).join('');
      }
    }
    if (line) rows.push(line);
    return rows;
  }
  for (const {label, x, y} of locations) {
    const value = label.textContent.trim();
    const options = [];
    for (const limit of [151, 110, 82]) {
      const lines = chunks(value, limit);
      const w = Math.max(...lines.map(width)) / 2 + 5;
      const h = lines.length * 18 + 4;
      for (const [px, py, cost] of [
        [x, y + 21, 0], [x, y - 21 - h, 1],
        [x + 25 + w, y - h / 2, 4], [x - 25 - w, y - h / 2, 4],
        [x - w / 2, y + 21, 6], [x + w / 2, y + 21, 6],
        [x - w / 2, y - 21 - h, 7], [x + w / 2, y - 21 - h, 7]
      ]) {
        const mid = Math.max(-45 + w, Math.min(1289 - w, px));
        const box = [mid - w, py, mid + w, py + h];
        if (box[1] < 0 || box[3] > 650) continue;
        let score = cost + lines.length * 2 + Math.abs(mid - px) / 8;
        for (const [a,b,c,d] of boxes) {
          const overlapX = Math.min(c, box[2]) - Math.max(a, box[0]);
          const overlapY = Math.min(d, box[3]) - Math.max(b, box[1]);
          if (overlapX > 0 && overlapY > 0) score += 1000 + overlapX * overlapY;
        }
        options.push({score, box, mid, lines});
      }
    }
    if (!options.length) continue;
    const best = options.sort((a,b) => a.score - b.score)[0];
    boxes.push(best.box);
    label.setAttribute('aria-label', value);
    label.replaceChildren(...best.lines.map((line, i) => {
      const part = document.createElementNS(svg.namespaceURI, 'tspan');
      part.setAttribute('x', best.mid);
      part.setAttribute('y', best.box[1] + i * 18 + 16);
      part.textContent = line;
      return part;
    }));
  }
  svg.dataset.positioned = '1';
  const here = locations.find(({node}) => node.classList.contains('current'));
  if (scrollLeft != null) frame.scrollLeft = scrollLeft;
  else if (here) frame.scrollLeft = ((here.x + 48) / 1340) * frame.scrollWidth - frame.clientWidth / 2;
}
document.addEventListener('toggle', e => {
  if (e.target.id === 'an-full-map') layoutAnMap(e.target);
}, true);

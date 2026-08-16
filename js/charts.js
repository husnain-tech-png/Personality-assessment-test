export function renderBarChart(canvasId, scores, dimensionsData) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const width = rect.width || 340;
  canvas.width = width * dpr;
  canvas.height = 320 * dpr;
  ctx.scale(dpr, dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `320px`;

  const keys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'stability'];
  const barHeight = 32;
  const gap = 18;
  const startY = 24;
  const labelWidth = Math.min(130, Math.floor(width * 0.35));
  const maxBarWidth = Math.max(60, width - labelWidth - 55);
  const isDark = document.documentElement.dataset.theme === 'dark';
  const textColor = isDark ? '#E8EAF0' : '#1A1D2E';
  const gridColor = isDark ? '#2A2E42' : '#E2E5F0';

  let progress = 0;
  let animId;
  
  function draw() {
    ctx.clearRect(0, 0, width, 320);
    
    // Grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    [0.25, 0.5, 0.75, 1].forEach(ratio => {
      const x = labelWidth + 10 + (maxBarWidth * ratio);
      ctx.moveTo(x, 15);
      ctx.lineTo(x, startY + (barHeight + gap) * keys.length);
    });
    ctx.stroke();

    keys.forEach((key, i) => {
      const y = startY + (barHeight + gap) * i;
      const dim = dimensionsData[key];
      const score = scores[key] || 0;
      
      // Label
      ctx.fillStyle = textColor;
      ctx.font = '500 13px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(dim.shortName || dim.name, labelWidth, y + barHeight / 2);
      
      // Bar
      const currentWidth = (score / 100) * maxBarWidth * progress;
      ctx.fillStyle = dim.color || '#2563EB';
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(labelWidth + 10, y, Math.max(currentWidth, 3), barHeight, 4);
      } else {
        ctx.rect(labelWidth + 10, y, Math.max(currentWidth, 3), barHeight);
      }
      ctx.fill();
      
      // Score Text
      ctx.font = '700 13px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(Math.round(score * progress), labelWidth + 10 + currentWidth + 8, y + barHeight / 2);
    });
    
    if (progress < 1) {
      progress += 0.05;
      if (progress > 1) progress = 1;
      animId = requestAnimationFrame(draw);
    }
  }
  
  draw();
}

export function renderRadarChart(containerId, scores, dimensionsData) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  
  const isDark = document.documentElement.dataset.theme === 'dark';
  const textColor = isDark ? '#E8EAF0' : '#1A1D2E';
  const gridColor = isDark ? '#2A2E42' : '#E2E5F0';
  
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 400 400');
  svg.style.width = '100%';
  svg.style.height = '100%';
  svg.style.maxHeight = '320px';
  
  const cx = 200, cy = 200, radius = 125;
  const keys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'stability'];
  
  // Concentric Grid Polygons
  [0.25, 0.5, 0.75, 1].forEach(ratio => {
    let d = '';
    keys.forEach((_, i) => {
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      const x = cx + Math.cos(angle) * radius * ratio;
      const y = cy + Math.sin(angle) * radius * ratio;
      d += i === 0 ? `M ${x} ${y} ` : `L ${x} ${y} `;
    });
    d += 'Z';
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', gridColor);
    path.setAttribute('stroke-width', '1');
    svg.appendChild(path);
  });
  
  // Axes & Labels
  keys.forEach((key, i) => {
    const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', cx);
    line.setAttribute('y1', cy);
    line.setAttribute('x2', x);
    line.setAttribute('y2', y);
    line.setAttribute('stroke', gridColor);
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);
    
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    const labelX = cx + Math.cos(angle) * (radius + 24);
    const labelY = cy + Math.sin(angle) * (radius + 24);
    text.setAttribute('x', labelX);
    text.setAttribute('y', labelY);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'central');
    text.setAttribute('fill', textColor);
    text.style.fontFamily = 'Inter, sans-serif';
    text.style.fontSize = '12px';
    text.style.fontWeight = '500';
    text.textContent = dimensionsData[key].shortName || dimensionsData[key].name;
    svg.appendChild(text);
  });
  
  const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  polygon.setAttribute('fill', isDark ? 'rgba(96, 165, 250, 0.25)' : 'rgba(37, 99, 235, 0.18)');
  polygon.setAttribute('stroke', '#2563EB');
  polygon.setAttribute('stroke-width', '2.5');
  svg.appendChild(polygon);
  
  container.appendChild(svg);
  
  let progress = 0;
  function drawPoly() {
    let points = '';
    keys.forEach((key, i) => {
      const score = scores[key] || 0;
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      const r = Math.max(radius * (score / 100) * progress, 5);
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      points += `${x},${y} `;
    });
    polygon.setAttribute('points', points.trim());
    
    if (progress < 1) {
      progress += 0.05;
      if (progress > 1) progress = 1;
      requestAnimationFrame(drawPoly);
    } else {
      keys.forEach((key, i) => {
        const score = scores[key] || 0;
        const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        const r = Math.max(radius * (score / 100), 5);
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', y);
        dot.setAttribute('r', '5');
        dot.setAttribute('fill', dimensionsData[key].color || '#2563EB');
        dot.setAttribute('stroke', isDark ? '#1A1D2E' : '#FFFFFF');
        dot.setAttribute('stroke-width', '2');
        svg.appendChild(dot);
      });
    }
  }
  drawPoly();
}

export function renderScoreCards(containerId, scores, dimensionsData) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  
  const keys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'stability'];
  
  keys.forEach(key => {
    const score = scores[key] !== undefined ? scores[key] : 0;
    const dim = dimensionsData[key];
    
    const card = document.createElement('div');
    card.className = 'card score-card';
    card.dataset.dimension = key;
    
    card.innerHTML = `
      <div class="circular-progress" style="--progress: 0; --color: ${dim.color || '#7C3AED'}">
        <span class="score-value">0</span>
      </div>
      <h3 class="score-label">${dim.name}</h3>
      <p class="score-sublabel">Score: ${score}/100</p>
    `;
    
    container.appendChild(card);
    
    const progressEl = card.querySelector('.circular-progress');
    const valueEl = card.querySelector('.score-value');
    
    if (score === 0) {
      progressEl.style.setProperty('--progress', 0);
      valueEl.textContent = 0;
      return;
    }

    let currentScore = 0;
    function animate() {
      if (currentScore < score) {
        currentScore += Math.ceil((score - currentScore) * 0.12) || 1;
        if (currentScore > score) currentScore = score;
        progressEl.style.setProperty('--progress', currentScore);
        valueEl.textContent = currentScore;
        requestAnimationFrame(animate);
      }
    }
    requestAnimationFrame(animate);
  });
}

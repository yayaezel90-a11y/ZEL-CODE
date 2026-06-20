const bootSteps = [
  'Loading Neural Core',
  'Loading Memory Engine',
  'Loading Knowledge Graph',
  'Loading Workspace',
  'Loading Agent System',
  'Loading Interface',
  'System Ready',
];

const prompts = [
  'Create SaaS',
  'Build AI Startup',
  'Generate Business Plan',
  'Research Market',
  'Create Mobile App',
  'Design Product Roadmap',
  'Generate Website',
  'Build AI Agent',
];

const features = [
  ['AI Chat', 'Streaming responses, rich cards, citations, generated content actions, voice, and model selection.'],
  ['Workspace', 'Projects, tasks, files, documents, calendars, goals, reports, and team activity in one surface.'],
  ['Knowledge', 'Structured knowledge items, relations, graph visualization, semantic search, and source tracking.'],
  ['Memory', 'User, workspace, project, and agent memory with timelines, pins, categories, and retrieval.'],
  ['Deep Research', 'Planning, source discovery, information gathering, cross verification, confidence, and reports.'],
  ['Automation', 'Node-based workflows with triggers, conditions, actions, file processing, and notifications.'],
  ['Billing', 'Plans, usage analytics, invoices, local payment methods, coupons, referral, and subscription history.'],
  ['Admin', 'Users, revenue, AI usage, model analytics, system health, incidents, audit logs, and threat detection.'],
];

const agents = [
  ['CEO', 'Strategy Agent', 'Business • Market • Revenue'],
  ['CTO', 'Architecture Agent', 'Scale • Infrastructure • Security'],
  ['DEV', 'Developer Agent', 'Code • Refactor • Debug'],
  ['SEC', 'Security Agent', 'Risk • Best Practice • Review'],
  ['MKT', 'Marketing Agent', 'Brand • Campaign • Content'],
  ['PRD', 'Product Agent', 'Roadmap • UX • Research'],
];

const prices = [
  ['FREE', '$0', 'Basic chat, limited storage, limited agents, and personal workspace.'],
  ['PRO', '$19', 'More usage, storage, AI requests, projects, and creator workflows.'],
  ['PROMAX', '$49', 'Advanced agents, memory, analytics, research, and priority processing.'],
  ['ENTERPRISE', 'Custom', 'Unlimited workspaces, advanced security, audit logs, SSO, and custom models.'],
];

function appendBootSteps() {
  const list = document.querySelector('#bootSteps');
  bootSteps.forEach((step, index) => {
    const item = document.createElement('li');
    item.textContent = step;
    item.style.animationDelay = `${index * 230}ms`;
    list.appendChild(item);
  });
  setTimeout(() => document.body.classList.add('booted'), 2600);
}

function fillCards(containerSelector, items, render) {
  const container = document.querySelector(containerSelector);
  container.innerHTML = items.map(render).join('');
}

function drawNetwork(canvas, intensity = 1) {
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let pointer = { x: 0, y: 0, active: false };
  let points = [];

  function reset() {
    width = canvas.width = Math.max(canvas.offsetWidth, 1) * devicePixelRatio;
    height = canvas.height = Math.max(canvas.offsetHeight, 1) * devicePixelRatio;
    points = Array.from({ length: Math.floor(52 * intensity) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    const allPoints = pointer.active ? [...points, pointer] : points;

    points.forEach((point) => {
      point.x += point.vx;
      point.y += point.vy;
      if (point.x < 0 || point.x > width) point.vx *= -1;
      if (point.y < 0 || point.y > height) point.vy *= -1;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 2.2 * devicePixelRatio, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(104, 225, 255, .72)';
      ctx.fill();
    });

    for (let i = 0; i < allPoints.length; i += 1) {
      for (let j = i + 1; j < allPoints.length; j += 1) {
        const a = allPoints[i];
        const b = allPoints[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        const maxDistance = 170 * devicePixelRatio;
        if (distance < maxDistance) {
          ctx.strokeStyle = `rgba(36, 117, 255, ${0.22 * (1 - distance / maxDistance)})`;
          ctx.lineWidth = devicePixelRatio;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(frame);
  }

  canvas.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer = {
      x: (event.clientX - rect.left) * devicePixelRatio,
      y: (event.clientY - rect.top) * devicePixelRatio,
      active: true,
    };
  });
  canvas.addEventListener('pointerleave', () => {
    pointer.active = false;
  });
  window.addEventListener('resize', reset);
  reset();
  frame();
}

function initPalette() {
  const palette = document.querySelector('#palette');
  document.querySelectorAll('[data-open-command]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!palette.open) palette.showModal();
    });
  });
  document.querySelector('[data-close-command]').addEventListener('click', () => palette.close());
  window.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!palette.open) palette.showModal();
    }
    if (event.key === 'Escape' && palette.open) palette.close();
  });
}

function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.section, .reveal').forEach((element) => observer.observe(element));
}

appendBootSteps();
fillCards('#promptGrid', prompts, (prompt) => `<button>${prompt}</button>`);
fillCards('#featureGrid', features, ([title, description], index) => `
  <article class="feature-card glass">
    <span>${String(index + 1).padStart(2, '0')}</span>
    <h3>${title}</h3>
    <p>${description}</p>
  </article>
`);
fillCards('#agentGrid', agents, ([code, name, scope]) => `
  <article class="agent-card glass">
    <span>${code}</span>
    <b>${name}</b>
    <small>${scope}</small>
    <em>Thinking</em>
  </article>
`);
fillCards('#priceGrid', prices, ([plan, price, detail], index) => `
  <article class="price-card glass ${index === 1 ? 'featured' : ''}">
    <h3>${plan}</h3>
    <strong>${price}</strong>
    <p>${detail}</p>
    <button class="button ${index === 1 ? 'button-primary' : 'button-secondary'}">Choose ${plan}</button>
  </article>
`);
drawNetwork(document.querySelector('#bootCanvas'), 1.3);
drawNetwork(document.querySelector('#heroCanvas'), 1.15);
initPalette();
initRevealObserver();

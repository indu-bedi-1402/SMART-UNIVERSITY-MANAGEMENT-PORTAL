// ============================================================
// University Analytics Chatbot — Main Application
// ============================================================

(() => {
  // DOM elements
  const messagesContainer = document.getElementById('messagesContainer');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const welcomeMessage = document.getElementById('welcomeMessage');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');

  // Chart counter for unique IDs
  let chartCounter = 0;

  // ── Initialize ────────────────────────────────────────────
  function init() {
    // Populate sidebar stats
    document.getElementById('sidebarStudentCount').textContent = UniversityDB.students.length;
    document.getElementById('sidebarCourseCount').textContent = UniversityDB.courses.length;

    // Event listeners
    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSend();
    });

    // Suggestion chips
    document.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const query = chip.getAttribute('data-query');
        chatInput.value = query;
        handleSend();
        closeSidebar();
      });
    });

    // Mobile sidebar toggle
    mobileMenuBtn.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    // Focus input
    chatInput.focus();
  }

  // ── Mobile sidebar ────────────────────────────────────────
  function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
  }

  function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
  }

  // ── Handle User Send ──────────────────────────────────────
  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Remove welcome message
    if (welcomeMessage) welcomeMessage.remove();

    // Add user message
    addMessage(text, 'user');
    chatInput.value = '';
    chatInput.focus();

    // Show typing indicator
    showTyping();

    // Simulate thinking delay, then respond
    const delay = 600 + Math.random() * 800;
    setTimeout(() => {
      removeTyping();
      const result = QueryEngine.processQuery(text);
      addBotMessage(result);
    }, delay);
  }

  // ── Add Message ───────────────────────────────────────────
  function addMessage(text, sender) {
    const msgEl = document.createElement('div');
    msgEl.className = `message ${sender}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? '👤' : '🤖';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = formatMarkdown(text);

    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = getTimeString();

    const wrapper = document.createElement('div');
    wrapper.appendChild(content);
    wrapper.appendChild(time);

    msgEl.appendChild(avatar);
    msgEl.appendChild(wrapper);

    messagesContainer.appendChild(msgEl);
    scrollToBottom();
  }

  // ── Add Bot Message with optional chart ───────────────────
  function addBotMessage(result) {
    const msgEl = document.createElement('div');
    msgEl.className = 'message bot';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = formatMarkdown(result.text);

    // Add chart if present
    if (result.chart) {
      const chartWrapper = document.createElement('div');
      chartWrapper.className = 'chart-wrapper';
      const canvas = document.createElement('canvas');
      const chartId = `chart-${++chartCounter}`;
      canvas.id = chartId;
      chartWrapper.appendChild(canvas);
      content.appendChild(chartWrapper);

      // Render chart after DOM insert
      setTimeout(() => renderChart(chartId, result.chart), 50);
    }

    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = getTimeString();

    const wrapper = document.createElement('div');
    wrapper.appendChild(content);
    wrapper.appendChild(time);

    msgEl.appendChild(avatar);
    msgEl.appendChild(wrapper);

    messagesContainer.appendChild(msgEl);
    scrollToBottom();
  }

  // ── Typing Indicator ──────────────────────────────────────
  function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typingIndicator';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';

    const dots = document.createElement('div');
    dots.className = 'typing-dots';
    dots.innerHTML = '<span></span><span></span><span></span>';

    typing.appendChild(avatar);
    typing.appendChild(dots);
    messagesContainer.appendChild(typing);
    scrollToBottom();
  }

  function removeTyping() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
  }

  // ── Render Chart.js Chart ─────────────────────────────────
  function renderChart(canvasId, config) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const chartConfig = {
      type: config.type,
      data: {
        labels: config.labels,
        datasets: [{
          data: config.data,
          backgroundColor: config.colors || ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#e879f9'],
          borderColor: config.type === 'bar' ? config.colors : 'transparent',
          borderWidth: config.type === 'bar' ? 0 : 2,
          borderRadius: config.type === 'bar' ? 8 : 0,
          hoverOffset: config.type !== 'bar' ? 8 : 0,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          title: {
            display: true,
            text: config.title,
            color: '#e2e8f0',
            font: { size: 14, family: 'Inter', weight: '600' },
            padding: { bottom: 16 }
          },
          legend: {
            display: config.type !== 'bar',
            position: 'bottom',
            labels: {
              color: '#94a3b8',
              font: { family: 'Inter', size: 12 },
              padding: 16,
              usePointStyle: true,
              pointStyleWidth: 10
            }
          },
          tooltip: {
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            titleColor: '#e2e8f0',
            bodyColor: '#94a3b8',
            borderColor: 'rgba(99, 102, 241, 0.3)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            titleFont: { family: 'Inter', weight: '600' },
            bodyFont: { family: 'Inter' }
          }
        },
        scales: config.type === 'bar' ? {
          x: {
            ticks: { color: '#94a3b8', font: { family: 'Inter', size: 11 } },
            grid: { display: false }
          },
          y: {
            ticks: { color: '#94a3b8', font: { family: 'Inter', size: 11 } },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          }
        } : undefined
      }
    };

    new Chart(ctx, chartConfig);
  }

  // ── Helpers ───────────────────────────────────────────────
  function formatMarkdown(text) {
    // Convert **bold** to <strong>
    let html = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // Convert \n to <br>
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  function getTimeString() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  function scrollToBottom() {
    requestAnimationFrame(() => {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    });
  }

  // ── Run ───────────────────────────────────────────────────
  init();
})();

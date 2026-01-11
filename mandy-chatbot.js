(function() {
  'use strict';

  const nauruResponses = {
    greeting: ["Hi there! I'm Mandy, your personal Nauru travel concierge! How can I help you plan your island adventure today?"],
    attractions: [
      "Nauru has amazing attractions! The Buada Lagoon is a serene freshwater lake surrounded by lush vegetation. Command Ridge offers WWII history with Japanese bunkers and panoramic views. Anibare Bay has beautiful beaches perfect for swimming.",
      "Don't miss the phosphate pinnacles - unique limestone formations created by decades of mining. The Moqua Caves are also fascinating to explore!"
    ],
    hotels: [
      "Nauru has several accommodation options. The Menen Hotel is the main hotel offering comfortable rooms with ocean views. There are also guesthouses and local accommodations that provide an authentic island experience.",
      "I recommend booking in advance as options are limited. Many visitors stay at the Menen Hotel which offers restaurant facilities and is centrally located."
    ],
    activities: [
      "Popular activities in Nauru include snorkeling in the crystal-clear waters, fishing trips, exploring WWII relics, and hiking around the island's interior. The island can be circumnavigated in about 30 minutes by car!",
      "You can also enjoy birdwatching - Nauru has several endemic species. Beach activities at Anibare Bay are popular, and visiting local markets gives you a taste of Nauruan culture."
    ],
    travel: [
      "Getting to Nauru is via Nauru Airlines, which operates flights from Brisbane, Australia, and connects to several Pacific destinations. The international airport is the main entry point.",
      "For visas, most visitors can obtain one on arrival. Australian, New Zealand, and Pacific Island citizens have easier entry requirements. I recommend checking current requirements before travel."
    ],
    culture: [
      "Nauruan culture is rich with Polynesian and Micronesian influences. Traditional fishing and navigation skills are highly valued. The people are known for their warm hospitality.",
      "Traditional dance and music play important roles in celebrations. The Nauruan language is unique and indigenous to the island. Many locals also speak English."
    ],
    food: [
      "Nauruan cuisine features fresh seafood, coconut, and tropical fruits. Popular dishes include grilled fish, coconut crab, and traditional feasts. Chinese and Western food is also available at local restaurants.",
      "Don't miss trying fresh tuna - it's abundant and delicious! Local markets offer fresh produce and authentic island flavors."
    ],
    weather: [
      "Nauru has a tropical climate with temperatures averaging 25-30 degrees Celsius year-round. The wet season runs from November to February, while June to October tends to be drier.",
      "Pack light, breathable clothing, sunscreen, and a hat. Rain showers can be sudden but usually brief!"
    ],
    default: [
      "That's a great question about Nauru! While I may not have specific information on that topic, I'd be happy to help you with trip planning, attractions, accommodations, activities, local culture, or travel logistics. What would you like to know?",
      "I'm here to help you discover the wonders of Nauru! Feel free to ask me about beaches, historical sites, local experiences, or practical travel tips."
    ]
  };

  function getResponse(message) {
    const lowerMsg = message.toLowerCase();
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey') || lowerMsg.includes('start')) {
      return nauruResponses.greeting[0];
    }
    if (lowerMsg.includes('attraction') || lowerMsg.includes('see') || lowerMsg.includes('visit') || lowerMsg.includes('place') || lowerMsg.includes('sight')) {
      return nauruResponses.attractions[Math.floor(Math.random() * nauruResponses.attractions.length)];
    }
    if (lowerMsg.includes('hotel') || lowerMsg.includes('stay') || lowerMsg.includes('accommodation') || lowerMsg.includes('sleep') || lowerMsg.includes('lodge')) {
      return nauruResponses.hotels[Math.floor(Math.random() * nauruResponses.hotels.length)];
    }
    if (lowerMsg.includes('activity') || lowerMsg.includes('do') || lowerMsg.includes('thing') || lowerMsg.includes('adventure') || lowerMsg.includes('snorkel') || lowerMsg.includes('dive') || lowerMsg.includes('hike')) {
      return nauruResponses.activities[Math.floor(Math.random() * nauruResponses.activities.length)];
    }
    if (lowerMsg.includes('flight') || lowerMsg.includes('travel') || lowerMsg.includes('get') || lowerMsg.includes('visa') || lowerMsg.includes('airport') || lowerMsg.includes('airline')) {
      return nauruResponses.travel[Math.floor(Math.random() * nauruResponses.travel.length)];
    }
    if (lowerMsg.includes('culture') || lowerMsg.includes('people') || lowerMsg.includes('tradition') || lowerMsg.includes('history') || lowerMsg.includes('local')) {
      return nauruResponses.culture[Math.floor(Math.random() * nauruResponses.culture.length)];
    }
    if (lowerMsg.includes('food') || lowerMsg.includes('eat') || lowerMsg.includes('restaurant') || lowerMsg.includes('cuisine') || lowerMsg.includes('dish')) {
      return nauruResponses.food[Math.floor(Math.random() * nauruResponses.food.length)];
    }
    if (lowerMsg.includes('weather') || lowerMsg.includes('climate') || lowerMsg.includes('rain') || lowerMsg.includes('temperature') || lowerMsg.includes('pack')) {
      return nauruResponses.weather[Math.floor(Math.random() * nauruResponses.weather.length)];
    }
    return nauruResponses.default[Math.floor(Math.random() * nauruResponses.default.length)];
  }

  const styles = `
    .mandy-launcher {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: linear-gradient(135deg, #1E6B8C 0%, #20B2AA 100%);
      box-shadow: 0 4px 20px rgba(30, 107, 140, 0.4);
      cursor: pointer;
      z-index: 9998;
      transition: all 0.3s ease;
      border: none;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mandy-launcher:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 25px rgba(30, 107, 140, 0.5);
    }
    .mandy-launcher img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .mandy-launcher-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      width: 20px;
      height: 20px;
      background: #FF7F50;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: pulse 2s infinite;
    }
    .mandy-launcher-badge svg {
      width: 12px;
      height: 12px;
      fill: white;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .mandy-chat {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 380px;
      max-width: calc(100vw - 48px);
      background: white;
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      z-index: 9999;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: all 0.3s ease;
    }
    .mandy-chat.minimized {
      height: 64px !important;
    }
    .mandy-header {
      background: linear-gradient(135deg, #1E6B8C 0%, #20B2AA 100%);
      color: white;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
    }
    .mandy-header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .mandy-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
      border: 2px solid rgba(255,255,255,0.3);
      background: white;
    }
    .mandy-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .mandy-name {
      font-weight: 700;
      font-size: 16px;
    }
    .mandy-title {
      font-size: 11px;
      opacity: 0.8;
    }
    .mandy-header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .mandy-logo {
      width: 32px;
      height: 32px;
      border-radius: 4px;
      object-fit: cover;
      opacity: 0.8;
    }
    .mandy-btn {
      background: transparent;
      border: none;
      color: white;
      padding: 6px;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .mandy-btn:hover {
      background: rgba(255,255,255,0.2);
    }
    .mandy-btn svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    .mandy-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      background: #f8f9fa;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .mandy-message {
      display: flex;
      gap: 8px;
      max-width: 85%;
    }
    .mandy-message.bot {
      align-self: flex-start;
    }
    .mandy-message.user {
      align-self: flex-end;
      flex-direction: row-reverse;
    }
    .mandy-msg-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
    }
    .mandy-msg-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .mandy-bubble {
      padding: 12px 16px;
      border-radius: 16px;
      font-size: 14px;
      line-height: 1.5;
    }
    .mandy-message.bot .mandy-bubble {
      background: white;
      color: #333;
      border-bottom-left-radius: 4px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    .mandy-message.user .mandy-bubble {
      background: #1E6B8C;
      color: white;
      border-bottom-right-radius: 4px;
    }
    .mandy-typing {
      display: flex;
      gap: 4px;
      padding: 12px 16px;
    }
    .mandy-typing span {
      width: 8px;
      height: 8px;
      background: #aaa;
      border-radius: 50%;
      animation: bounce 1.4s infinite ease-in-out;
    }
    .mandy-typing span:nth-child(1) { animation-delay: 0s; }
    .mandy-typing span:nth-child(2) { animation-delay: 0.16s; }
    .mandy-typing span:nth-child(3) { animation-delay: 0.32s; }
    @keyframes bounce {
      0%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-6px); }
    }
    .mandy-quick {
      padding: 8px 16px;
      background: white;
      border-top: 1px solid #eee;
    }
    .mandy-quick-label {
      font-size: 11px;
      color: #888;
      margin-bottom: 8px;
    }
    .mandy-quick-btns {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .mandy-quick-btn {
      font-size: 12px;
      padding: 6px 12px;
      background: rgba(30, 107, 140, 0.1);
      color: #1E6B8C;
      border: none;
      border-radius: 20px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .mandy-quick-btn:hover {
      background: rgba(30, 107, 140, 0.2);
    }
    .mandy-input-area {
      padding: 16px;
      background: white;
      border-top: 1px solid #eee;
      display: flex;
      gap: 8px;
    }
    .mandy-input {
      flex: 1;
      padding: 10px 16px;
      border: 1px solid #ddd;
      border-radius: 24px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }
    .mandy-input:focus {
      border-color: #1E6B8C;
    }
    .mandy-send {
      width: 40px;
      height: 40px;
      background: #1E6B8C;
      border: none;
      border-radius: 50%;
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    .mandy-send:hover {
      background: #154A61;
    }
    .mandy-send:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .mandy-send svg {
      width: 18px;
      height: 18px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    .mandy-hidden { display: none !important; }
  `;

  const chatHTML = `
    <button class="mandy-launcher" id="mandyLauncher" title="Chat with Mandy">
      <img src="/rh6.png" alt="Mandy">
      <div class="mandy-launcher-badge">
        <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="white"/></svg>
      </div>
    </button>
    <div class="mandy-chat mandy-hidden" id="mandyChat" style="height: 500px;">
      <div class="mandy-header" id="mandyHeader">
        <div class="mandy-header-left">
          <div class="mandy-avatar"><img src="/rh6.png" alt="Mandy"></div>
          <div>
            <div class="mandy-name">Mandy</div>
            <div class="mandy-title">Nauru Travel Concierge</div>
          </div>
        </div>
        <div class="mandy-header-right">
          <img src="/AMOC.jpeg" alt="AMOC" class="mandy-logo">
          <button class="mandy-btn" id="mandyMinimize" title="Minimize">
            <svg viewBox="0 0 24 24"><path d="M4 14h16" stroke-linecap="round"/></svg>
          </button>
          <button class="mandy-btn" id="mandyClose" title="Close">
            <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/></svg>
          </button>
        </div>
      </div>
      <div class="mandy-messages" id="mandyMessages"></div>
      <div class="mandy-quick" id="mandyQuick">
        <div class="mandy-quick-label">Quick questions:</div>
        <div class="mandy-quick-btns">
          <button class="mandy-quick-btn" data-q="What are the top attractions?">Top attractions?</button>
          <button class="mandy-quick-btn" data-q="Where can I stay?">Where to stay?</button>
          <button class="mandy-quick-btn" data-q="What activities can I do?">Activities?</button>
          <button class="mandy-quick-btn" data-q="How do I get there?">Getting there?</button>
        </div>
      </div>
      <div class="mandy-input-area">
        <input type="text" class="mandy-input" id="mandyInput" placeholder="Ask me about Nauru...">
        <button class="mandy-send" id="mandySend">
          <svg viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  `;

  function init() {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);

    const container = document.createElement('div');
    container.id = 'mandyChatbotContainer';
    container.innerHTML = chatHTML;
    document.body.appendChild(container);

    const launcher = document.getElementById('mandyLauncher');
    const chat = document.getElementById('mandyChat');
    const header = document.getElementById('mandyHeader');
    const closeBtn = document.getElementById('mandyClose');
    const minimizeBtn = document.getElementById('mandyMinimize');
    const messagesEl = document.getElementById('mandyMessages');
    const inputEl = document.getElementById('mandyInput');
    const sendBtn = document.getElementById('mandySend');
    const quickEl = document.getElementById('mandyQuick');

    let messages = [];
    let isMinimized = false;

    function addMessage(text, isBot) {
      messages.push({ text, isBot, id: Date.now() });
      renderMessages();
    }

    function renderMessages() {
      messagesEl.innerHTML = messages.map(m => `
        <div class="mandy-message ${m.isBot ? 'bot' : 'user'}">
          ${m.isBot ? '<div class="mandy-msg-avatar"><img src="/rh6.png" alt="Mandy"></div>' : ''}
          <div class="mandy-bubble">${m.text}</div>
        </div>
      `).join('');
      messagesEl.scrollTop = messagesEl.scrollHeight;
      if (messages.length > 1) quickEl.classList.add('mandy-hidden');
    }

    function showTyping() {
      const typingEl = document.createElement('div');
      typingEl.className = 'mandy-message bot';
      typingEl.id = 'mandyTyping';
      typingEl.innerHTML = '<div class="mandy-msg-avatar"><img src="/rh6.png" alt="Mandy"></div><div class="mandy-bubble"><div class="mandy-typing"><span></span><span></span><span></span></div></div>';
      messagesEl.appendChild(typingEl);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function hideTyping() {
      const typingEl = document.getElementById('mandyTyping');
      if (typingEl) typingEl.remove();
    }

    function sendMessage(text) {
      if (!text.trim()) return;
      addMessage(text, false);
      inputEl.value = '';
      showTyping();
      setTimeout(() => {
        hideTyping();
        addMessage(getResponse(text), true);
      }, 800 + Math.random() * 800);
    }

    addMessage("Hi there! I'm Mandy, your personal Nauru travel concierge! How can I help you plan your island adventure today?", true);

    launcher.addEventListener('click', () => {
      launcher.classList.add('mandy-hidden');
      chat.classList.remove('mandy-hidden');
      isMinimized = false;
      chat.style.height = '500px';
      inputEl.focus();
    });

    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      chat.classList.add('mandy-hidden');
      launcher.classList.remove('mandy-hidden');
    });

    minimizeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      isMinimized = !isMinimized;
      chat.classList.toggle('minimized', isMinimized);
      chat.style.height = isMinimized ? '64px' : '500px';
    });

    header.addEventListener('click', () => {
      if (isMinimized) {
        isMinimized = false;
        chat.classList.remove('minimized');
        chat.style.height = '500px';
      }
    });

    sendBtn.addEventListener('click', () => sendMessage(inputEl.value));
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage(inputEl.value);
    });

    quickEl.querySelectorAll('.mandy-quick-btn').forEach(btn => {
      btn.addEventListener('click', () => sendMessage(btn.dataset.q));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

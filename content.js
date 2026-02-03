// --- ESTADO GLOBAL ---
let extensionEnabled = false;
let currentPopup = null;

// --- LISTENERS ---

chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "toggle") {
    extensionEnabled = request.status;
    if (!extensionEnabled) removePopup();
  }
});

document.addEventListener('mouseup', () => {
  if (!extensionEnabled) return;

  setTimeout(() => {
    const selection = window.getSelection();
    const selectedText = selection.toString().trim();

    // Filtro: exibe se tiver texto e não for muito longo
    if (selectedText.length > 0 && selectedText.length < 50) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();

      const posX = rect.left + window.scrollX;
      const posY = rect.top + window.scrollY - 60;

      // 1. Cria o popup visual
      createPopup(posX, posY, selectedText);

      // 2. Busca o IPA em segundo plano (se for palavra única)
      if (!selectedText.includes(' ')) {
        buscarFonetica(selectedText);
      }
    } else {
      removePopup();
    }
  }, 10);
});

// --- (INTERFACE VISUAL) ---

function createPopup(x, y, text) {
  removePopup();

  const container = document.createElement('div');
  container.id = 'pronuncia-host';

  const shadow = container.attachShadow({ mode: 'open' });

  const wrapper = document.createElement('div');
  wrapper.className = 'card';

  wrapper.innerHTML = `
    <div class="content">
      <span id="ipa-display" class="ipa"></span>
      <button id="btn-play" class="btn">🔊</button>
    </div>
    <style>
      .card {
        background: #1e1e1e;
        color: #fff;
        border-radius: 8px;
        padding: 5px 10px;
        font-family: 'Segoe UI', sans-serif;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        border: 1px solid #333;
        animation: popIn 0.2s ease-out;
      }
      .ipa {
        color: #aaa;
        font-style: italic;
        font-family: 'Times New Roman', serif;
        font-size: 18px;
        min-width: 10px;
      }
      .btn {
        background: #007bff; /* AZUL PADRÃO */
        color: white;
        border: none;
        border-radius: 50%; /* Botão Redondo */
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 16px;
        transition: background 0.2s, transform 0.2s;
        padding-bottom: 2px; /* Ajuste fino para centralizar o emoji */
      }
      .btn:hover {
        background: #0056b3; /* Azul mais escuro no hover */
        transform: scale(1.1);
      }
      @keyframes popIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    </style>
  `;

  const btn = wrapper.querySelector('#btn-play');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    falarTexto(text, btn);
  });

  shadow.appendChild(wrapper);

  container.style.position = 'absolute';
  container.style.left = `${x}px`;
  container.style.top = `${y}px`;
  container.style.zIndex = '9999999';

  document.body.appendChild(container);
  currentPopup = container;
}

function removePopup() {
  if (currentPopup) {
    currentPopup.remove();
    currentPopup = null;
  }
}

// --- (API & IPA) ---

async function buscarFonetica(palavra) {
  const termoLimpo = palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${termoLimpo}`);
    const data = await response.json();
    let ipaText = '';

    if (data[0]) {
      if (data[0].phonetic) ipaText = data[0].phonetic;
      else if (data[0].phonetics && data[0].phonetics.length > 0) {
        const found = data[0].phonetics.find(p => p.text);
        if (found) ipaText = found.text;
      }
    }

    if (currentPopup && ipaText) {
      const shadow = currentPopup.shadowRoot;
      const ipaElement = shadow.querySelector('#ipa-display');
      if (ipaElement) {
        ipaElement.textContent = ipaText;
        ipaElement.style.marginRight = "5px";
      }
    }
  } catch (error) {
    console.log("IPA não encontrado.");
  }
}

// --- LÓGICA DE FALA ---

function falarTexto(texto) {
  if (!('speechSynthesis' in window)) return;

  const utterance = new SpeechSynthesisUtterance(texto);

  const parecePortugues = /[ãõáéíóúçêôà]/i.test(texto);
  utterance.lang = parecePortugues ? 'pt-BR' : 'en-US';
  utterance.rate = 0.6;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
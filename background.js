let isEnabled = false;

chrome.action.onClicked.addListener(async (tab) => {
  // 1. Inverte o estado (Liga/Desliga)
  isEnabled = !isEnabled;

  // 2. Atualiza o visual do ícone (Badge)
  const text = isEnabled ? "ON" : "OFF";
  const color = isEnabled ? "#00FF00" : "#FF0000";

  await chrome.action.setBadgeText({ text: text });
  await chrome.action.setBadgeBackgroundColor({ color: color });

  // 3. Envia a mensagem para a aba ativa (content.js)
  if (tab.id) {
    chrome.tabs.sendMessage(tab.id, { action: "toggle", status: isEnabled });
  }
});
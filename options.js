// options.js

const DEFAULT_SHORTCUT = "Alt+Shift+Y";

document.addEventListener("DOMContentLoaded", () => {
  const shortcutInput = document.getElementById("shortcut");
  const enabledCheckbox = document.getElementById("enabled");
  const saveButton = document.getElementById("save");
  const statusDiv = document.getElementById("status");

  // Carrega configurações salvas
  chrome.storage.sync.get({
    shortcut: DEFAULT_SHORTCUT,
    enabled: true
  }, (data) => {
    shortcutInput.value = data.shortcut;
    enabledCheckbox.checked = data.enabled;
  });

  saveButton.addEventListener("click", () => {
    const shortcut = shortcutInput.value.trim() || DEFAULT_SHORTCUT;
    const enabled = enabledCheckbox.checked;

    chrome.storage.sync.set({ shortcut, enabled }, () => {
      statusDiv.textContent = "Options saved!";
      setTimeout(() => { statusDiv.textContent = ""; }, 2200);
    });
  });
});

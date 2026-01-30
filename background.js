chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "copy-as-md-link") return;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: copyAsMarkdownLinkWithFeedback
  });
});

function copyAsMarkdownLinkWithFeedback() {
  function showThumbsUp() {
    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.top = "50%";
    container.style.left = "50%";
    container.style.transform = "translate(-50%, -50%) scale(0.8)";
    container.style.zIndex = "999999";
    container.style.opacity = "0";
    container.style.transition = "all 0.3s ease";
    container.style.pointerEvents = "none";

    container.innerHTML = `
      <svg width="96" height="96" viewBox="0 0 24 24" fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path
          d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32
          c0-.41-.17-.79-.44-1.06L13 1 6.59 7.41
          C6.22 7.78 6 8.3 6 8.83V19
          c0 1.1.9 2 2 2h9
          c.83 0 1.54-.5 1.84-1.22l3.02-7.05
          c.09-.23.14-.47.14-.73v-2z"
          fill="#22c55e"/>
      </svg>
    `;

    document.body.appendChild(container);

    requestAnimationFrame(() => {
      container.style.opacity = "1";
      container.style.transform = "translate(-50%, -50%) scale(1)";
    });

    setTimeout(() => {
      container.style.opacity = "0";
      container.style.transform = "translate(-50%, -50%) scale(0.6)";
      setTimeout(() => container.remove(), 300);
    }, 1000);
  }

  const selection = window.getSelection()?.toString().trim();
  const text = selection || document.title;

  if (!text) return;

  const url = window.location.href;
  const markdown = `[${text}](${url})`;

  navigator.clipboard.writeText(markdown);
  showThumbsUp();
}

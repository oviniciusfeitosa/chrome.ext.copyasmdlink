chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "copy-as-md-link") return;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: copyAsMarkdownLink
  });
});

function copyAsMarkdownLink() {
  const selection = window.getSelection()?.toString().trim();
  if (!selection) return;

  const url = window.location.href;
  const markdown = `[${selection}](${url})`;

  navigator.clipboard.writeText(markdown);
}
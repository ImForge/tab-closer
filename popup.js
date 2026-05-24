// Grab references to all our HTML elements
const closeAllBtn = document.getElementById('closeAll');
const closeNBtn = document.getElementById('closeN');
const tabCountInput = document.getElementById('tabCount');
const status = document.getElementById('status');

// Helper function to show a status message
function showStatus(message) {
  status.textContent = message;
}

// ─── BUTTON 1: Close all tabs except the current one ───────────────────────
closeAllBtn.addEventListener('click', () => {

  // Query all tabs in the current window
  chrome.tabs.query({ currentWindow: true }, (tabs) => {

    // Find the currently active tab so we don't close it
    const currentTab = tabs.find(tab => tab.active);

    // Filter out the current tab, keep all others
    const tabsToClose = tabs.filter(tab => tab.id !== currentTab.id);

    // Extract just the IDs (chrome.tabs.remove needs an array of IDs)
    const ids = tabsToClose.map(tab => tab.id);

    // Close them all at once
    chrome.tabs.remove(ids, () => {
      showStatus(`Closed ${ids.length} tabs!`);
    });
  });
});


// ─── BUTTON 2: Close first N tabs ──────────────────────────────────────────
closeNBtn.addEventListener('click', () => {

  // Read the number from the input box and convert to integer
  const n = parseInt(tabCountInput.value);

  // Basic validation
  if (isNaN(n) || n < 1) {
    showStatus('Please enter a valid number.');
    return;
  }

  // Query all tabs in the current window
  chrome.tabs.query({ currentWindow: true }, (tabs) => {

    // Slice the first N tabs from the list
    const firstN = tabs.slice(0, n);

    // Extract IDs
    const ids = firstN.map(tab => tab.id);

    // Close them
    chrome.tabs.remove(ids, () => {
      showStatus(`Closed first ${ids.length} tabs!`);
    });
  });
});
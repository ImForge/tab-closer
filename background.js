// background.js
// This service worker runs in the background.
// Currently handles extension lifecycle — can be expanded later.

chrome.runtime.onInstalled.addListener(() => {
  console.log('Tab Closer extension installed!');
});
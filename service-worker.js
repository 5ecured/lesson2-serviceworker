console.log("service worker loaded");

chrome.action.onClicked.addListener((tab) => {
    // Inject our script into the current page
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content.js"]
    });
});
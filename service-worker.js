console.log("[service worker loaded");

chrome.action.onClicked.addListener((tab) => {
    console.log("onClicked fired, tab:", tab.url)
})
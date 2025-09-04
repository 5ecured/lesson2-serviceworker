// Ask the service worker for a color
chrome.runtime.sendMessage({ type: "GET_COLOR" }, (response) => {
    console.log("Content received:", response);

    document.body.style.backgroundColor = response.color;
});

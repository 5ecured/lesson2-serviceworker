const butt = document.getElementById("butt")

butt.addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const button = document.createElement("button")
            button.textContent = "Click me"
            button.style.backgroundColor = "lightgreen"
            button.style.color = "blue"

            const firstP = document.querySelector("p")
            if (firstP) {
                firstP.insertAdjacentElement("afterend", button)
            }
        }
    })
})

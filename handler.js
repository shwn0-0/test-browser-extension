browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log("Received message:", message);
    if (message.type === "alert") {
        alert(message.content);
    } else if (message.type === "log") {
        console.log(message.content);
    }
});

console.log("Handler script loaded");
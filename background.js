browser.tabs.onUpdated.addListener(async (tabId, changeInfo) => {
    if (changeInfo.url?.includes("x.com")) {
        browser.tabs.remove(tabId);
        return;
    } 

    if (changeInfo.url?.includes("www.youtube.com/shorts")) {
        browser.tabs.update(tabId, {
            url: "https://www.youtube.com/"
        })
        return;
    }
}, { urls: ["*://x.com/*", "*://www.youtube.com/shorts/*"] });

console.log("Background script loaded");
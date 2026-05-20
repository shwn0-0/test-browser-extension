const schedule = {
    start: 8 * 60,
    end: 18 * 60,
    rules: [
        {
            pattern: new URLPattern({ hostname: "x.com" }),
            action: "close",
        },
        {
            pattern: new URLPattern({ hostname: "www.youtube.com", pathname: "/shorts/*" }),
            action: "redirect",
            to: "https://www.youtube.com"
        }
    ],

    isActive() {
        const now = new Date();
        const time = now.getHours() * 60 + now.getMinutes();
        return time > this.start && time < this.end;
    }
}

browser.tabs.onUpdated.addListener(async (tabId, changeInfo) => {
    if (!schedule.isActive())
        return console.log("Inactive Schedule");

    const activeRule = schedule.rules.find((rule) => rule.pattern.test(changeInfo.url));

    if (!activeRule) return;

    if (activeRule.action === "close") {
        browser.tabs.remove(tabId);
    }
    else if (activeRule.action === "redirect") {
        browser.tabs.update(tabId, {
            url: activeRule.to
        })
    }
}, { properties: ["url"] } );

console.log("Background script loaded");
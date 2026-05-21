class Block {
    constructor(blockData) {
        this.start = blockData.start;
        this.end = blockData.end;
        this.rules = blockData.rules.toSorted((rule) => rule.priority).map((rule) => ({
            ...rule,
            pattern: new URLPattern(rule.pattern)
        }));

    }

    isActive() {
        const now = new Date();
        const time = now.getHours() * 60 + now.getMinutes();
        return time > this.start && time < this.end;
    }

    tryGetMatchingRule(url) {
        return block.rules.find((rule) => rule.pattern.test(url));
    }
}

const blockData = {
    start: 8 * 60,
    end: 18 * 60,
    rules: [
        {
            priority: 0,
            action: "close",
            pattern: {
                hostname: "x.com"
            }
        },
        {
            priority: 1,
            action: "redirect",
            to: "https://www.youtube.com/",
            pattern: {
                hostname: "www.youtube.com",
                pathname: "/shorts/*"
            }
        }
    ]
}

const block = new Block(blockData);

browser.tabs.onUpdated.addListener(async (tabId, changeInfo) => {
    if (!block.isActive()) {
        return console.log("Inactive Schedule");
    }

    const activeRule = block.tryGetMatchingRule(changeInfo.url);

    if (!activeRule) {
        return console.log("No Rules Matched.");
    };

    if (activeRule.action === "close") {
        browser.tabs.remove(tabId);
    } else if (activeRule.action === "redirect") {
        browser.tabs.update(tabId, {
            url: activeRule.to
        })
    }
}, { properties: ["url"] });

console.log("Background script loaded");
const alertButton = document.getElementById('alert-btn');
const logButton = document.getElementById('log-btn');
const contentInput = document.getElementById('content');

alertButton.addEventListener('click', () => handleBtnClick("alert"));
logButton.addEventListener('click', () => handleBtnClick("log"));

const handleBtnClick = async (type) => {
    const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true }).catch(console.error);
    const content = contentInput.value;

    if (!content) {
        console.error(`Nothing to ${type}.`);
        return;
    }

    if (!activeTab) {
        console.error("No active tab found.");
        return;
    }

    await browser.tabs.sendMessage(activeTab.id, {
        type,
        content
    }).catch(console.error);

    contentInput.value = '';
};
async function enforceSingleTab(preferTabId = null) {
  try {
    const tabs = await browser.tabs.query({});
    if (tabs.length <= 1) return;

    let keepTabId = null;

    // 1. If a preferred tab was passed (e.g. newly created tab), keep that.
    if (preferTabId !== null && tabs.some(t => t.id === preferTabId)) {
      keepTabId = preferTabId;
    } else {
      // 2. Otherwise keep the active tab if possible.
      const active = tabs.find(t => t.active);
      if (active) {
        keepTabId = active.id;
      } else {
        // 3. Fallback: keep the first tab.
        keepTabId = tabs[0].id;
      }
    }

    const toClose = tabs
      .filter(t => t.id !== keepTabId)
      .map(t => t.id);

    if (toClose.length > 0) {
      await browser.tabs.remove(toClose);
    }
  } catch (e) {
    console.error("enforceSingleTab failed", e);
  }
}

// On startup / install: clean up any extra tabs.
browser.runtime.onStartup.addListener(() => {
  enforceSingleTab().catch(console.error);
});

browser.runtime.onInstalled.addListener(() => {
  enforceSingleTab().catch(console.error);
});

// When a new tab is created: keep this new tab, close everything else.
browser.tabs.onCreated.addListener(tab => {
  enforceSingleTab(tab.id).catch(console.error);
});

// Optional safety net: if URLs change in weird ways, re-enforce.
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url) {
    enforceSingleTab(tabId).catch(console.error);
  }
});

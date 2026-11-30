function retrieved(results) {
    browser.contextMenus.removeAll()
    browser.contextMenus.create({
        id: "__root",
        title: "Search for “%s”",
        contexts: ["selection"]
    });
    for (let searchEngine of results) {
        browser.contextMenus.create({
            id: searchEngine.name,
            parentId: "__root",
            // A single & marks an access key and is not displayed.
            title: searchEngine.name.replace(/&/g, "&&"),
            contexts: ["selection"],
            ...(searchEngine.favIconUrl && { icons: { "16": searchEngine.favIconUrl } })
        });
    }
    browser.contextMenus.refresh();
}

async function search(query, engine, modifiers) {
    const options = { query: query, engine: engine };
    if (modifiers.includes("Shift")) {
        options.disposition = "NEW_WINDOW";
    } else if (modifiers.includes("Ctrl") || modifiers.includes("Command")) {
        // search() has no background disposition, so supply an inactive tab.
        options.tabId = (await browser.tabs.create({ active: false })).id;
    }
    browser.search.search(options);
}

browser.contextMenus.onClicked.addListener(function (info, tab) {
    search(info.selectionText, info.menuItemId, info.modifiers);
})

browser.contextMenus.onShown.addListener(function (info) {
    if (info.contexts.includes("selection")) {
        browser.search.get().then(retrieved);
    }
})

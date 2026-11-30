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

function search(query, engine) {
    browser.search.search({
        query: query,
        engine: engine
    });
}

browser.contextMenus.onClicked.addListener(function (info, tab) {
    search(info.selectionText, info.menuItemId);
})

browser.contextMenus.onShown.addListener(function (info) {
    if (info.contexts.includes("selection")) {
        browser.search.get().then(retrieved);
    }
})

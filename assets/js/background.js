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
            title: searchEngine.name,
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

browser.contextMenus.onShown.addListener(function () {
    browser.search.get().then(retrieved);
})

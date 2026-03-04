export const getBookmarks = () => {
    return new Promise((resolve) => {
        chrome.bookmarks.getTree((nodes) => {
            const allMarks = [];
            flattenMarks(nodes, allMarks);
            resolve(allMarks);
        });
    });
};

const flattenMarks = (nodes, targetArray) => {
    nodes.forEach(node => {
        if (node.url) targetArray.push(node);
        if (node.children) flattenMarks(node.children, targetArray);
    });
};

export const deleteBookmark = (id) => {
    return new Promise((resolve) => {
        chrome.bookmarks.remove(id, () => resolve());
    });
};
import { getBookmarks, deleteBookmark } from './bookmarks.js';
import { renderList } from './ui.js';
import { exportToJSON, importFromJSON } from './storage.js';

document.addEventListener('DOMContentLoaded', async () => {
    const $list = document.getElementById("bookmarks-list");
    const $searchInput = document.getElementById("search-input");
    const $sortBtn = document.getElementById("sort-btn");
    const $sortDateBtn = document.getElementById("sort-date-btn");
    const $exportBtn = document.getElementById("exportBtn");
    const $importBtn = document.getElementById("importBtn");
    const $importFile = document.getElementById("importFile");

    let allMarks = [];
    let currentSort = null;

    const refreshData = async () => {
        allMarks = await getBookmarks();
        applyFilters();
    };

    const applyFilters = () => {
        let filtered = allMarks.filter(m => 
            (m.title || m.url).toLowerCase().includes($searchInput.value.toLowerCase())
        );
        if (currentSort === 'alpha') filtered.sort((a, b) => a.title.localeCompare(b.title));
        if (currentSort === 'date') filtered.sort((a, b) => b.dateAdded - a.dateAdded);
        
        renderList($list, filtered, {
            onOpen: (e, url) => {
                e.preventDefault();
                chrome.tabs.create({ url, active: false });
            },
            onDelete: async (e, node) => {
                e.stopPropagation();
                if (confirm(`Delete "${node.title}"?`)) {
                    await deleteBookmark(node.id);
                    refreshData();
                }
            }
        });
    };

    // Eventos
    $searchInput.oninput = applyFilters;
    $sortBtn.onclick = () => {
        currentSort = currentSort === 'alpha' ? null : 'alpha';
        $sortBtn.classList.toggle('active', currentSort === 'alpha');
        $sortDateBtn.classList.remove('active');
        applyFilters();
    };
    $sortDateBtn.onclick = () => {
        currentSort = currentSort === 'date' ? null : 'date';
        $sortDateBtn.classList.toggle('active', currentSort === 'date');
        $sortBtn.classList.remove('active');
        applyFilters();
    };
    $exportBtn.onclick = () => exportToJSON(allMarks);
    $importBtn.onclick = () => $importFile.click();
    $importFile.onchange = async (e) => {
        await importFromJSON(e.target.files[0]);
        $importFile.value = "";
        refreshData();
    };

    refreshData();
});
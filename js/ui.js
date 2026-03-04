export const renderList = ($list, marks, callbacks) => {
    $list.innerHTML = "";
    marks.forEach(node => {
        const li = document.createElement("li");
        const div = document.createElement("div");
        const a = document.createElement("a");
        a.href = "#";

        
        const img = document.createElement("img");
        img.className = "favicon";
        try {
            new URL(node.url);
            img.src = `chrome-extension://${chrome.runtime.id}/_favicon/?pageUrl=${encodeURIComponent(node.url)}&size=32`;
        } catch { img.src = "./world.webp"; }
        img.onerror = () => { img.src = "./world.webp"; };

       
        const infoDiv = document.createElement("div");
        infoDiv.className = "info-contenedor";
        const span = document.createElement("span");
        span.textContent = node.title || node.url;
        const smallFecha = document.createElement("span");
        smallFecha.className = "Bookmark-date";
        smallFecha.textContent = ` ${new Date(node.dateAdded).toLocaleDateString()}`;

        infoDiv.appendChild(span);
        infoDiv.appendChild(smallFecha);
        a.appendChild(img);
        a.appendChild(infoDiv);

        
        const btnX = document.createElement("button");
        btnX.textContent = 'x';
        btnX.className = 'btn-delete';
        
        
        a.onclick = (e) => callbacks.onOpen(e, node.url);
        btnX.onclick = (e) => callbacks.onDelete(e, node);

        div.appendChild(a);
        div.appendChild(btnX);
        li.appendChild(div);
        $list.appendChild(li);
    });
};
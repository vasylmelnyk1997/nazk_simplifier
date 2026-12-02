function removeDomElement(element) {
    if (element) {
        element.remove();
    }
}

function hideDomElement(element) {
    if (element) {
        element.style.display = "none";
    }
}

function findXPathElements(xpath, context = document) {
    const result = document.evaluate(xpath, context, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
    const elements = [];
    for (let i = 0; i < result.snapshotLength; i++) {
        elements.push(result.snapshotItem(i));
    }
    return elements;
}

function toProperCase(text) {
    return text.toLowerCase().replace(/(^|\s)\S/g, (match) => match.toUpperCase());
}

function toJSON(text) {
    const rawJson = "{\""
        + text.split("\n").map(e => e.split(":").map(s => s.trim()).join("\": \"")).join("\", \"")
        + "\"}";
    return JSON.parse(rawJson);
}

/**
 * Збирає пари "назва: значення" з комірки/блоку декларації.
 * Підтримує розмітку нового дизайну:
 *   <div class="info-item"><span class="info-title">Країна:</span><span class="info-value">Україна</span></div>
 *   <div class="col-12"><span class="color-1">Країна:</span> Україна</div>
 * та, як запасний варіант, текстові рядки "Назва: значення".
 */
function extractKeyValues(element) {
    const data = {};
    if (!element) return data;

    const normalizeKey = (text) => text.replace(/\s+/g, " ").trim().replace(/:$/, "").trim();
    const put = (key, value) => {
        key = normalizeKey(key);
        value = (value || "").replace(/\s+/g, " ").trim();
        // "[Конфіденційна інформація]", "[Не застосовується]", "[Не відомо]" -- не значення
        if (/^\[.*\]$/.test(value)) return;
        if (key && value && !(key in data)) data[key] = value;
    };

    element.querySelectorAll(".info-item").forEach(item => {
        const title = item.querySelector(".info-title");
        if (title) put(title.textContent, item.querySelector(".info-value")?.textContent);
    });

    element.querySelectorAll(".color-1").forEach(label => {
        const parent = label.parentElement;
        if (!parent || label.closest(".info-item")) return;
        const clone = parent.cloneNode(true);
        clone.querySelector(".color-1")?.remove();
        put(label.textContent, clone.textContent);
    });

    if (Object.keys(data).length === 0) {
        (element.innerText || element.textContent || "").split("\n").forEach(line => {
            const idx = line.indexOf(":");
            if (idx > 0) put(line.slice(0, idx), line.slice(idx + 1));
        });
    }
    return data;
}

function cloneRowWithEmptyValues(table) {
    const newRow = table.rows[table.rows.length - 1].cloneNode(true);
    for (let i = 0; i < newRow.cells.length; i++) {
        newRow.cells[i].innerText = "";
    }
    return newRow;
}

import "@logseq/libs";

async function main() {
    logseq.provideStyle({
        key: "kef-charspacing",
        style: `
    .latex-inline {
//      margin-left: 0.4ch;
      margin-right: 0.4ch;
    }
    `
    });
    logseq.useSettingsSchema([
        {
            key: "enableSlashSpacing",
            type: "boolean",
            default: false,
            description: "开启后 '/' 两边中文会有空格。例如，'人/天' 展示为 '人 / 天'。"
        }, 
    ]);
    const hanzi = "\u2E80-\u2FFF\u31C0-\u31EF\u3300-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\uFE30-\uFE4F";
    const jap = "\u3040-\u30FF";
    const cj = `[${hanzi}${jap}]`;
    const punc = {
        base: `[@&=_\\$%\\^\\*-\\+${logseq.settings?.enableSlashSpacing ? "/" : ""}]`,
        open: "[\\(\\[\\{'\"`]",
        close: "[,\\.\\?!:\\)\\]\\}'\"`]"
    };
    const latinOnly = "[A-Za-z0-9\u00C0-\u00FF\u0100-\u017F\u0180-\u024F\u1E00-\u1EFF\u0391-\u03a9\u03b1-\u03c9]";
    const latin = `${latinOnly}|${punc.base}`;
    const patterns = [
        new RegExp(`(${cj})(${latin}|${punc.open})`, "ig"),
        new RegExp(`(${latin}|${punc.close})(${cj})`, "ig"), 
    ];
    const latinHanziPattern = new RegExp(`${latin}|${cj}`, "i");
    const highlightTags = new Set([
        "mark",
        "a"
    ]);
    const rootSelector = "div.block-content.inline, div.query-table, .block-parents span, .kef-tocgen-into, .kef-tocgen-page > div > .page, .kef-kb-card-content";
    const excludedSelector = [
        "textarea", "input", "select", "button",
        "[contenteditable]:not([contenteditable='false'])",
        "[role='textbox']", "[role='presentation']", "[role='button']",
        "pre", ".cp__fenced-code-block", ".ui-fenced-code-editor",
    ].join(", ");
    const renderedText = new WeakMap();
    const body = parent.document.body;

    function renderSpacing(el) {
        if (!body.contains(el) || el.closest(excludedSelector)) return;
        const textNodes = Array.from(getTextNodes(el));
        const original = textNodes.map((node) => {
            const previous = renderedText.get(node);
            return previous?.display === node.data ? previous.original : node.data;
        });
        // Compute spacing from the host text, including when Logseq reuses DOM nodes.
        const display = original.slice();
        for(let i = 0, inheritedSpace = false; i < textNodes.length; i++){
            const textNode = textNodes[i];
            const parent = textNode.parentElement;
            const nodeName = parent.nodeName.toLowerCase();
            // Inline code has a special handling.
            if (nodeName === "code") {
                const prevText = display[i - 1];
                if (prevText?.length > 0) {
                    const prevChar = prevText[prevText.length - 1];
                    if (latinHanziPattern.test(prevChar) && textNode.parentElement.nextSibling?.nodeName?.toLowerCase() !== "br" && inSameBlock(textNode.parentElement, textNodes[i - 1], el)) {
                        display[i - 1] = `${prevText} `;
                    }
                }
                const nextText = display[i + 1];
                if (nextText?.length > 0) {
                    const nextChar = nextText[0];
                    if (latinHanziPattern.test(nextChar) && textNode.parentElement.nextSibling?.nodeName?.toLowerCase() !== "br" && inSameBlock(textNode.parentElement, textNodes[i + 1], el)) {
                        display[i + 1] = ` ${nextText}`;
                    }
                }
                // No space should be inherited after processing inline code.
                inheritedSpace = false;
                continue;
            }
            // Marker is ignored.
            // Property `:` is ignored.
            if (nodeName === "a" && parent.classList.contains("marker-switch") || parent.classList.contains("mr-1")) {
                continue;
            }
            // Join text with the first character of the next text node for
            // pattern matching.
            let text = `${inheritedSpace ? " " : ""}${display[i]}${display[i + 1]?.[0] ?? " "}`;
            // Reset value.
            inheritedSpace = false;
            for (const pattern of patterns){
                text = text.replace(pattern, "$1 $2");
            }
            let throwAway = false;
            if (text[text.length - 2] === " ") {
                [inheritedSpace, throwAway] = shouldInheritOrThrowAway(textNode, textNodes[i + 1], el);
            }
            text = text.substring(0, text.length - (inheritedSpace || throwAway ? 2 : 1));
            display[i] = text;
        }
        for (const [i, node] of textNodes.entries()) {
            if (display[i] === original[i]) {
                renderedText.delete(node);
            } else {
                renderedText.set(node, { original: original[i], display: display[i] });
            }
            if (node.data !== display[i]) node.data = display[i];
        }
    }
    function* getTextNodes(node) {
        for (const subnode of node.childNodes){
            switch(subnode.nodeType){
                case 3:
                    // Exclude non-visible text nodes.
                    if (subnode.parentElement.offsetParent != null) {
                        yield subnode;
                    }
                    break;
                case 1:
                    if (subnode.matches(excludedSelector) || subnode.matches("div.block-content.inline")) continue;
                    yield* getTextNodes(subnode);
                    break;
            }
        }
    }
    function shouldInheritOrThrowAway(node, nextNode, host) {
        let parent = node.parentElement;
        while(parent != null && parent !== host){
            if (highlightTags.has(parent.nodeName.toLowerCase())) {
                // It ends the line.
                if (parent.nextSibling?.nodeName?.toLowerCase() === "br" || !inSameBlock(parent, nextNode, host)) {
                    return [
                        false,
                        true
                    ];
                }
                return [
                    true,
                    false
                ];
            }
            parent = parent.parentElement;
        }
        return [
            false,
            false
        ];
    }
    function inSameBlock(a, b, host) {
        const aBlock = findBlock(a, host);
        const bBlock = findBlock(b, host);
        return aBlock === bBlock;
    }
    function findBlock(node, host) {
        if (!node) return undefined;
        let parent = node.parentElement;
        while(parent != null && !(parent.tagName.toLowerCase() === "div" && parent.style.display !== "inline") && parent !== host){
            parent = parent.parentElement;
        }
        return parent;
    }
    function collectRoots(element, roots) {
        if (!element || element.closest(excludedSelector)) return;
        const enclosing = element.closest(rootSelector);
        if (enclosing) roots.add(enclosing);
        for (const child of element.querySelectorAll(rootSelector)) roots.add(child);
    }

    function renderRoots(roots) {
        for (const root of roots) {
            // DB wraps the rendered title separately from block controls.
            const header = root.querySelector(":scope > .block-content-inner > .block-head-wrap");
            renderSpacing(header?.querySelector(".block-title-wrap") ?? header ?? root);
        }
    }

    const observer = new MutationObserver((mutations) => {
        const roots = new Set();
        for (const { type, target, addedNodes } of mutations) {
            if (type === "characterData" && renderedText.get(target)?.display === target.data) continue;
            if (type === "attributes" && !target.classList.contains("cloze-revealed")) continue;
            const element = target.nodeType === 1 ? target : target.parentElement;
            if (!element || element.closest(excludedSelector)) continue;
            const root = element.closest(rootSelector);
            if (root) roots.add(root);
            else if (type === "attributes") roots.add(element);
            for (const node of addedNodes) {
                if (node.nodeType === 1) collectRoots(node, roots);
            }
        }
        renderRoots(roots);
    });
    renderRoots(new Set(body.querySelectorAll(rootSelector)));
    observer.observe(body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: [
            "class"
        ],
        characterData: true
    });
    logseq.beforeunload(async ()=>{
        observer.disconnect();
        const document = body.ownerDocument;
        const nodes = document.createTreeWalker(body, document.defaultView.NodeFilter.SHOW_TEXT);
        while (nodes.nextNode()) {
            const node = nodes.currentNode;
            const text = renderedText.get(node);
            if (text?.display === node.data) node.data = text.original;
        }
    });
    console.log("#charspacing loaded");
}
logseq.ready(main).catch(console.error);

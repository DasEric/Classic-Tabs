// Classic Tabs: loads the stylesheet before setup, the same way the SDK's Vite build does it.
await new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('./classic-tabs.css', import.meta.url).href;
    link.onload = () => resolve();
    link.onerror = () => {
        link.remove();
        reject(new Error('Unable to load extension stylesheet: classic-tabs.css'));
    };
    document.head.append(link);
});

// The panel's SubNavigation root, recognised by one of its own class names.
const NAV_SELECTOR = 'div[class*="[&[data-collapsed]>button]:flex"]';

let lastActive = null;
let scheduled = false;

/** Scrolls the bar sideways (never the page) so a newly active tab is visible. */
const revealActiveTab = () => {
    scheduled = false;

    for (const nav of document.querySelectorAll(NAV_SELECTOR)) {
        const tab = nav.querySelector(':scope > div > [data-status="active"]');

        if (!tab || tab === lastActive || nav.scrollWidth <= nav.clientWidth) {
            continue;
        }

        lastActive = tab;

        const navRect = nav.getBoundingClientRect();
        const tabRect = tab.getBoundingClientRect();

        if (tabRect.left < navRect.left) {
            nav.scrollLeft -= navRect.left - tabRect.left + 16;
        } else if (tabRect.right > navRect.right) {
            nav.scrollLeft += tabRect.right - navRect.right + 16;
        }
    }
};

new MutationObserver(() => {
    if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(revealActiveTab);
    }
}).observe(document.body, { childList: true, subtree: true, attributeFilter: ['data-status'] });

// definePterodactylExtension is an identity helper, so a plain definition is equivalent.
export default {
    setup() {},
};

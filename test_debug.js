const fs = require('fs');
const path = require('path');

// Mock HTML parsing to find all elements with IDs
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const idRegex = /id="([^"]+)"/g;
const ids = new Set();
let match;
while ((match = idRegex.exec(html)) !== null) {
    ids.add(match[1]);
}

console.log("Found IDs in HTML:", Array.from(ids));

// Mock browser environment
const mockElement = (id) => ({
    id,
    classList: {
        add: (cls) => console.log(`[${id}].classList.add(${cls})`),
        remove: (cls) => console.log(`[${id}].classList.remove(${cls})`),
        toggle: (cls) => console.log(`[${id}].classList.toggle(${cls})`),
        contains: (cls) => false,
    },
    style: {},
    appendChild: (child) => {},
    scrollIntoView: (options) => console.log(`[${id}].scrollIntoView(${JSON.stringify(options)})`),
    addEventListener: (event, cb) => {
        console.log(`[${id}].addEventListener(${event})`);
        if (id === 'analyze-btn' && event === 'click') {
            global.triggerAnalyze = cb;
        }
        if (id === 'demo-select' && event === 'change') {
            global.triggerDemoChange = cb;
        }
    },
    dispatchEvent: (event) => console.log(`[${id}].dispatchEvent(${event.type})`),
    querySelector: (selector) => {
        console.log(`[${id}].querySelector(${selector})`);
        return mockElement(id + '_child');
    },
    querySelectorAll: (selector) => {
        console.log(`[${id}].querySelectorAll(${selector})`);
        return [mockElement(id + '_child')];
    },
    value: "Some dummy value",
    options: [{ text: "Preset Option" }],
    selectedIndex: 0,
});

global.window = {
    scrollTo: () => {},
    print: () => {},
};
global.localStorage = {
    getItem: (key) => 'AIzaSyFakeKey',
    setItem: (key, val) => {},
    removeItem: (key) => {},
};
global.fetch = (url, options) => {
    console.log(`fetch(${url})`);
    return Promise.reject(new Error("Network Error simulating API failure"));
};
global.document = {
    addEventListener: (event, cb) => {
        if (event === 'DOMContentLoaded') {
            global.triggerDOMContentLoaded = cb;
        }
    },
    getElementById: (id) => {
        if (!ids.has(id)) {
            console.error(`WARNING: app.js requested missing element ID: "${id}"`);
        }
        return mockElement(id);
    },
    querySelectorAll: (selector) => {
        console.log(`document.querySelectorAll(${selector})`);
        if (selector === '.tab-link') {
            return [mockElement('tab-link-1'), mockElement('tab-link-2')];
        }
        if (selector === '.tab-content') {
            return [mockElement('tab-content-1')];
        }
        if (selector === '.sub-tab-link') {
            return [mockElement('subtab-link-1')];
        }
        if (selector === '.subtab-content') {
            return [mockElement('subtab-content-1')];
        }
        return [];
    },
    createElement: (tag) => mockElement('created_' + tag),
    head: mockElement('head'),
    body: mockElement('body'),
};
global.navigator = {
    clipboard: {
        writeText: (text) => Promise.resolve(),
    }
};
global.performance = {
    now: () => Date.now(),
};
global.requestAnimationFrame = (cb) => setTimeout(cb, 16);
global.Event = function(type) { this.type = type; };

// Run app.js
console.log("Loading app.js...");
try {
    require('./app.js');
    console.log("Loaded app.js successfully. Triggering DOMContentLoaded...");
    global.triggerDOMContentLoaded();
    
    console.log("Triggering analyze click...");
    global.triggerAnalyze().then(() => {
        console.log("Analyze click completed.");
    }).catch(err => {
        console.error("Analyze click failed with error:", err);
    });
} catch (err) {
    console.error("Error executing app.js:", err);
}

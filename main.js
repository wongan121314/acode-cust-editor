"use strict";

/* ===============================
   STORAGE KEYS
================================ */
const STORE = {
  USER: "plugin_user_code",
  CUSTOM: "plugin_custom_code",
  LANG: "plugin_current_language"
};

/* ===============================
   GLOBAL STATE
================================ */
let USER_CODE = localStorage.getItem(STORE.USER) || "";
let CUSTOM_CODE = localStorage.getItem(STORE.CUSTOM) || `{
  "javascript": {
    "print": "console.log",
    "out": "alert",
    "aEL": "addEventListener",
    "getId": "document.getElementById",
    "func": "function"
  }
}`;
let CURRENT_LANGUAGE = localStorage.getItem(STORE.LANG) || "javascript";
let CURRENT_VIEW = "editor";

let panelOpen = false;
let panelDiv = null;

/* ===============================
   SIDE BUTTON
================================ */
const sideButton = acode.require("sideButton")({
  text: "Sidebar",
  icon: "menu",
  onclick: togglePanel
});
sideButton.show();

/* ===============================
   PANEL TOGGLE
================================ */
function togglePanel() {
  panelOpen ? hidePanel() : showPanel();
}

/* ===============================
   PANEL UI
================================ */
function showPanel() {
  if (panelDiv) panelDiv.remove();

  panelDiv = document.createElement("div");
  Object.assign(panelDiv.style, {
    position: "fixed",
    top: "60px",
    right: "10px",
    width: "240px",
    background: "#1e1e1e",
    color: "#fff",
    border: "1px solid #555",
    borderRadius: "12px",
    padding: "10px",
    zIndex: "9999",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)"
  });

  panelDiv.innerHTML = `
    <button class="btn" id="btn-editor">Editor</button>
    <button class="btn" id="btn-code">Code</button>
    <button class="btn" id="btn-custom">Custom</button>
    <button class="btn" id="btn-language">Language</button>

    <select id="lang-select" style="display:none;width:80%;padding:6px;"></select>

    <button id="close-panel" style="background:#ff3b30;width:80%;border:none;border-radius:6px;padding:6px;">Close</button>
  `;

  document.body.appendChild(panelDiv);
  panelOpen = true;

  styleButtons();
  bindPanelActions();
  populateLanguages();
}

/* ===============================
   STYLES
================================ */
function styleButtons() {
  panelDiv.querySelectorAll(".btn").forEach(btn => {
    Object.assign(btn.style, {
      width: "80%",
      padding: "10px",
      background: "#3b82f6",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer"
    });
  });
}

/* ===============================
   PANEL ACTIONS
================================ */
function bindPanelActions() {
  btn("btn-editor").onclick = openEditorView;
  btn("btn-code").onclick = openCodeView;
  btn("btn-custom").onclick = openCustomView;
  btn("btn-language").onclick = toggleLanguageMenu;
  btn("close-panel").onclick = hidePanel;

  btn("lang-select").onchange = e => {
    CURRENT_LANGUAGE = e.target.value;
    localStorage.setItem(STORE.LANG, CURRENT_LANGUAGE);
    acode.toast.show("Language: " + CURRENT_LANGUAGE);
  };
}

function btn(id) {
  return document.getElementById(id);
}

/* ===============================
   LANGUAGE HANDLING (DYNAMIC)
================================ */
function populateLanguages() {
  const select = btn("lang-select");
  select.innerHTML = "";

  let obj;
  try { obj = JSON.parse(CUSTOM_CODE); }
  catch { return; }

  Object.keys(obj).forEach(lang => {
    const opt = document.createElement("option");
    opt.value = lang;
    opt.textContent = lang;
    select.appendChild(opt);
  });

  if (!obj[CURRENT_LANGUAGE]) {
    CURRENT_LANGUAGE = Object.keys(obj)[0] || "";
  }

  select.value = CURRENT_LANGUAGE;
}

/* ===============================
   CUT / PASTE
================================ */
function cutEditorText() {
  const ed = editorManager.editor;
  if (!ed) return "";
  const t = ed.getValue();
  ed.setValue("");
  return t;
}

function pasteEditorText(text, readOnly) {
  const ed = editorManager.editor;
  if (!ed) return;
  ed.setReadOnly(!!readOnly);
  ed.setValue(text || "", -1);
}

/* ===============================
   SAVE CURRENT VIEW
================================ */
function saveCurrentView() {
  const text = cutEditorText();

  if (CURRENT_VIEW === "editor") {
    USER_CODE = text;
    localStorage.setItem(STORE.USER, USER_CODE);
  }

  if (CURRENT_VIEW === "custom") {
    CUSTOM_CODE = text;
    localStorage.setItem(STORE.CUSTOM, CUSTOM_CODE);
    populateLanguages();
    updateMacroAutocomplete();
  }
}

/* ===============================
   MACRO RUNNER
================================ */
function runMacros(code, json, lang) {
  let macros = {};
  try { macros = JSON.parse(json)[lang] || {}; }
  catch { return code; }

  let out = code;
  for (let k in macros) {
    out = out.replace(new RegExp("\\b" + k + "\\b", "g"), macros[k]);
  }
  return out;
}

/* ===============================
   VIEW SWITCHERS
================================ */
function openEditorView() {
  saveCurrentView();
  pasteEditorText(USER_CODE, false);
  CURRENT_VIEW = "editor";
}

function openCodeView() {
  saveCurrentView();
  const out = runMacros(USER_CODE, CUSTOM_CODE, CURRENT_LANGUAGE);
  pasteEditorText(out, true); // 🔒 read-only
  CURRENT_VIEW = "code";
}

function openCustomView() {
  saveCurrentView();
  pasteEditorText(CUSTOM_CODE, false);
  CURRENT_VIEW = "custom";
}

/* ===============================
   LANGUAGE MENU
================================ */
function toggleLanguageMenu() {
  const sel = btn("lang-select");
  sel.style.display = sel.style.display === "none" ? "block" : "none";
}

/* ===============================
   HIDE PANEL
================================ */
function hidePanel() {
  if (panelDiv) panelDiv.remove();
  panelOpen = false;
}

/* ===============================
   MACRO AUTOCOMPLETE
================================ */
function updateMacroAutocomplete() {
  const langTools = ace.require("ace/ext/language_tools");

  langTools.setCompleters([]);

  langTools.addCompleter({
    getCompletions(editor, session, pos, prefix, cb) {
      let list = [];
      try {
        const macros = JSON.parse(CUSTOM_CODE)[CURRENT_LANGUAGE] || {};
        for (let k in macros) {
          list.push({ caption: k, value: k, meta: "macro" });
        }
      } catch {}
      cb(null, list);
    }
  });
}

/* ===============================
   INIT
================================ */
(function init() {
  const ed = editorManager.editor;
  if (ed && !USER_CODE) USER_CODE = ed.getValue();
  updateMacroAutocomplete();
})();
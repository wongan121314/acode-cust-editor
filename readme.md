# 💠 Acode Macro Language Plugin


> A powerful macro-based language extension plugin for Acode Editor. 
Write short macro keywords and instantly expand them into full code for any language you define.

###  ✨ What this plugin does

> This plugin adds a sidebar panel to Acode that lets you:
- Write short macro code (example: print, func)
- Expand it into real language code (JavaScript, Python, Java, etc.)
- Switch languages dynamically
- Customize macros easily
- Get autocomplete + highlighting
- Keep everything saved automatically

### 📱 Requirements

>  Acode Editor v1.6.0 (212) or newer
Android device
⚠️ Older versions of Acode may not support sidebar panels or autocomplete correctly


## 🧭 Plugin Panel Overview

The plugin panel contains 4 buttons, stacked vertically:
Editor
Code
Custom
Language
Each button switches how the main Acode editor behaves.

##  📝 Editor Mode (Write Code)

> This is where you write your macro-based code
Example:
Copy code
```js
func sum(a, b) {
  print(a + b)
}
```
Macros like func and print are expanded later.


## ▶ Code Mode (Generated Code)

Click Code
Your macro code is converted into real language code
The editor becomes read-only
Example (JavaScript):
Copy code
```Js
function sum(a, b) {
  console.log(a + b)
}
```

✋ You cannot edit this view — it’s intentionally protected.

## ⚙ Custom Mode (Define Macros)

Click Custom
You’ll see the contents of custom.js
This file defines languages and macros
Example custom.js
Copy code

```Json
{
  "javascript": {
    "print": "console.log",
    "func": "function"
  },
  "python": {
    "print": "print",
    "func": "def"
  }
}
```
Important rules
Top-level keys = languages
Inner keys = macros
Inner values = real code
You can add any language you want.

## 🌍 Language Button (Dynamic)

Click Language
A dropdown appears
Languages shown are ONLY those defined in custom.js
Example:
javascript
python
java
No hardcoded languages.
If it’s in custom.js, it appears.

### ✨ Macro Autocomplete

Start typing a macro name
Acode shows suggestions automatically
Suggestions depend on:
Current language
Macros defined in custom.js
Example:
Copy code

```
pri → print
fun → func
```
### 🎨 Macro Highlighting

> Macro keywords are highlighted in the editor
Highlighting updates automatically when:
- Language changes
- Macros change
- This makes macros easy to spot while coding.

### 💾 Auto Save (Persistence)

Everything is saved automatically using local storage:
Editor code
Custom macros
Selected language
Close Acode → reopen → everything is restored.
No manual save required ✅

### 🧠 How the plugin works (simple explanation)

Only one editor exists (Acode editor)
Switching buttons:
Cuts text
Stores it internally
Pastes new content
This keeps performance fast and memory low

### 🛠 Tips for Beginners

Always edit macros in Custom
Use Editor for writing
Use Code only to view generated output
Don’t edit Code view — changes won’t be saved
Add new languages by adding a new top-level key

### 🔮 Planned Features

Boilerplate templates (Tab-based)
Macro tooltips
Import / export macro packs
Live macro preview
Language-specific formatting

# 👤 Author

> <a href="mailto:wongan121314@gmail.com">Wongan Osman</a>
Built with ❤️ for Acode users who want faster coding on mobile.
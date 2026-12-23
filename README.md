# Notion Selection Toolbar

A Notion-style floating toolbar for [Obsidian](https://obsidian.md). Select some text and a toolbar pops up above it. From there you can change the block type, color the text or highlight it, and apply inline formatting without typing any Markdown.

If you like it, [![BuyMeACoffee](https://raw.githubusercontent.com/pachadotdev/buymeacoffee-badges/main/bmc-yellow.svg)](https://buymeacoffee.com/jiwooroh)

![Demo](images/demo.gif)

## How to use

1. Open a note in **editing mode** (Live Preview or Source mode). The toolbar doesn't appear in Reading view.
2. **Select text** with the mouse or keyboard. The toolbar appears just above the selection, or below it if there's no room above.
3. Click a button to apply it. The selection stays in place, so you can stack several actions, for example a color, then bold, then italic.
4. Press **Esc** or click elsewhere to close the toolbar or any open menu.

### Toolbar layout

```
┌──────────────────────────────┐
│ ¶ Text ›                     │  Turn into (block type)
│ A   B   I   U   ⌫            │  Color · Bold · Italic · Underline · Clear formatting
│ 🔗  S̶   <>  Σ   ⋯            │  Link · Strikethrough · Inline code · Inline equation · More
│ 💬 Comment   ✨              │  Comment · Custom button
└──────────────────────────────┘
```

<img src="images/toolbar.png" alt="Toolbar" width="480">

### Turn into (block type)

The top button shows the current line's block type (e.g. `Heading 2`). Click it to convert the selected line or lines:

<img src="images/turn-into.png" alt="Turn into menu" width="420">

| Menu item | Result |
| --- | --- |
| Text | Removes the heading, list, quote or callout marker |
| Heading 1–4 | `#` … `####` |
| Bulleted / Numbered / To-do list | `- `, `1. `, `- [ ] ` (renumbered automatically when you select several lines) |
| Quote | `> ` |
| Callout | Opens a submenu of Obsidian callout types (Note, Info, Tip, Warning, Danger, Bug, …) → `> [!type]` |
| Code | Wraps the lines in a ```` ``` ```` code block |
| Block equation | Wraps the lines in a `$$` math block |
| Toggle list / Toggle heading 1–4 | A collapsible `<details>` block. The selected text becomes the summary, and you type the hidden content on the next line |
| 2 columns | A two-column layout. The selected content goes in the left column |
| **Page** | Moves the selection into a new note in the same folder and leaves a `[[wikilink]]` in its place. The first line of the selection becomes the note's title |
| **Page in** | Same as Page, but first asks which folder to create the note in |

### Colors

Click **A** to open the color panel:

<img src="images/colors.png" alt="Color panel" width="440">

- **Text color**: 9 Notion colors (gray, brown, orange, yellow, green, blue, purple, pink, red)
- **Background color**: the same 9 colors as highlights
- **Default**: removes the color from the selection
- **Recently used**: your last 5 colors

<img src="images/colors-result.png" alt="Colored and highlighted text in a note" width="600">

Press **Cmd/Ctrl + Shift + H** to apply your most recently used color to the selection without opening the toolbar.

On Obsidian 1.14 and later, highlights use Obsidian's own colored-highlight syntax: the toolbar writes `==🟠text==` for red, orange, green, blue and purple, and `==text==` for yellow (Obsidian's default highlight color). These native highlights, including ones you type yourself, are drawn in this plugin's colors, so they follow the color scheme and your customizations. Gray, brown and pink have no Obsidian equivalent and use the plugin's `<mark>` tag, as does any highlight on text that already has a text color (so the text color is kept). On older Obsidian versions all highlights use the plugin's `<mark>` tag.

**Cmd/Ctrl + H** (Obsidian's Toggle highlight) gives `==text==`, in the plugin's yellow. On text that already has a text color, it wraps the plugin's yellow highlight around it instead, and removes it when pressed again.

Colors follow your theme: applied colors switch automatically between light and dark mode.

In the Notion scheme, bold colored text uses a slightly deeper bold variant of its color. Bold, italic, strikethrough and code applied to colored or highlighted text are written inside the color tag as HTML (e.g. `<span class="nst-fg-red"><strong>text</strong></span>`) so they render in Live Preview as well as Reading view. Obsidian's own **Cmd/Ctrl + B** and **Cmd/Ctrl + I** do the same when the selection is colored or highlighted text.

There are five color schemes, chosen under **Settings → Color scheme**. Switching recolors colors already in your notes; the notes themselves don't change.

<img src="images/color-schemes.png" alt="Notion, Apple, Flexoki, Catppuccin and Highlighter color schemes in light and dark mode">

**Notion** (default):

| Color | Text (light) | Bold text (light) | Background (light) | Text (dark) | Bold text (dark) | Background (dark) |
| --- | --- | --- | --- | --- | --- | --- |
| Gray | `#888784` | `#787774` | `#F1F1EF` | `#8F8F8F` | `#9B9B9B` | `#2F2F2F` |
| Brown | `#976D57` | `#976D57` | `#F3EEEE` | `#B28773` | `#B28773` | `#46332A` |
| Orange | `#D1873F` | `#CC782F` | `#F8ECDF` | `#AD774D` | `#BD8052` | `#573C27` |
| Yellow | `#C29343` | `#C29343` | `#FAF3DE` | `#C29A56` | `#C29A56` | `#53442C` |
| Green | `#679176` | `#548164` | `#EEF3EC` | `#5C8C6B` | `#659C75` | `#2A3C31` |
| Blue | `#487CA5` | `#487CA5` | `#E9F3F7` | `#6786C4` | `#6786C4` | `#1E394C` |
| Purple | `#8A67AB` | `#8A67AB` | `#EDE5F5` | `#956ACD` | `#956ACD` | `#3A2E47` |
| Pink | `#B75D8F` | `#B35488` | `#F8F1F5` | `#B85A8C` | `#C25F94` | `#492E3B` |
| Red | `#C4554D` | `#C4554D` | `#FAECEC` | `#CF5D57` | `#CF5D57` | `#4D302B` |

**Apple** (highlights are a pale tint of the text color, solid in light mode and translucent in dark mode; bold text uses the same color):

| Color | Text (light) | Background (light) | Text (dark) | Background (dark) |
| --- | --- | --- | --- | --- |
| Gray | `#A0A0A0` | `#F0F0F0` | `#B3B3B3` | `#B3B3B326` |
| Brown | `#795749` | `#E7E0DE` | `#94796D` | `#94796D26` |
| Orange | `#EA7701` | `#FEE8D4` | `#EE9234` | `#EE923426` |
| Yellow | `#F6C94E` | `#FDF4DC` | `#F8D471` | `#F8D47126` |
| Green | `#0BB74E` | `#D4F0DB` | `#3CC571` | `#3CC57126` |
| Blue | `#007AFF` | `#D9EBFF` | `#3395FF` | `#3395FF26` |
| Purple | `#7952F1` | `#E7E1FA` | `#9475F4` | `#9475F426` |
| Pink | `#EC1F66` | `#FBD9E4` | `#F04C85` | `#F04C8526` |
| Red | `#E93245` | `#FCDADC` | `#ED5B6A` | `#ED5B6A26` |

**Flexoki** (Steph Ango's Flexoki palette (MIT): muted, ink-on-paper colors. Brown is added to match):

| Color | Text (light) | Background (light) | Text (dark) | Background (dark) |
| --- | --- | --- | --- | --- |
| Gray | `#6F6E69` | `#6F6E6926` | `#878580` | `#87858026` |
| Brown | `#8B6A4F` | `#8B6A4F26` | `#A88B6E` | `#A88B6E26` |
| Orange | `#BC5215` | `#BC521526` | `#DA702C` | `#DA702C26` |
| Yellow | `#AD8301` | `#AD830133` | `#D0A215` | `#D0A21526` |
| Green | `#66800B` | `#66800B26` | `#879A39` | `#879A3926` |
| Blue | `#205EA6` | `#205EA626` | `#4385BE` | `#4385BE26` |
| Purple | `#5E409D` | `#5E409D26` | `#8B7EC8` | `#8B7EC826` |
| Pink | `#A02F6F` | `#A02F6F26` | `#CE5D97` | `#CE5D9726` |
| Red | `#AF3029` | `#AF302926` | `#D14D41` | `#D14D4126` |

**Catppuccin** (Catppuccin's Latte (light) and Mocha (dark) palettes (MIT): soft pastels. Brown uses Rosewater/Flamingo):

| Color | Text (light) | Background (light) | Text (dark) | Background (dark) |
| --- | --- | --- | --- | --- |
| Gray | `#7C7F93` | `#7C7F9326` | `#9399B2` | `#9399B226` |
| Brown | `#DC8A78` | `#DC8A7826` | `#F2CDCD` | `#F2CDCD26` |
| Orange | `#FE640B` | `#FE640B26` | `#FAB387` | `#FAB38726` |
| Yellow | `#DF8E1D` | `#DF8E1D33` | `#F9E2AF` | `#F9E2AF26` |
| Green | `#40A02B` | `#40A02B26` | `#A6E3A1` | `#A6E3A126` |
| Blue | `#1E66F5` | `#1E66F526` | `#89B4FA` | `#89B4FA26` |
| Purple | `#8839EF` | `#8839EF26` | `#CBA6F7` | `#CBA6F726` |
| Pink | `#EA76CB` | `#EA76CB26` | `#F5C2E7` | `#F5C2E726` |
| Red | `#D20F39` | `#D20F3926` | `#F38BA8` | `#F38BA826` |

**Highlighter** (Highlighter-pen colors: bright, opaque backgrounds with darker text in light mode, deep backgrounds with bright text in dark mode):

| Color | Text (light) | Background (light) | Text (dark) | Background (dark) |
| --- | --- | --- | --- | --- |
| Gray | `#5F6368` | `#E3E3E3` | `#BDBDBD` | `#4A4A4A` |
| Brown | `#795548` | `#E9D6BE` | `#D7B899` | `#5A4636` |
| Orange | `#C25E00` | `#FFD59E` | `#FFB36B` | `#6B4214` |
| Yellow | `#8D7300` | `#FFF59D` | `#FFF176` | `#5E5413` |
| Green | `#2E7D32` | `#C6F6D5` | `#9CF0B8` | `#1F5A36` |
| Blue | `#0D63B5` | `#B3E5FC` | `#8FD3FF` | `#1C4E6E` |
| Purple | `#7B1FA2` | `#E6C3F0` | `#DDA8F0` | `#4E2A60` |
| Pink | `#C2185B` | `#FFC1DA` | `#FF9EC4` | `#6A2645` |
| Red | `#C62828` | `#FFC4C0` | `#FF9E97` | `#6B2A27` |

Each color can be customized in settings (see below) by its text color; its highlight is generated to match, and customized colors override the scheme's.

> **Note:** Text colors (and highlights Obsidian has no syntax for) are saved as HTML (`<span class="nst-fg-red">`, `<mark class="nst-hl-pink">`) and get their look from this plugin's CSS. If you disable the plugin, the text stays but those colors stop showing; `==🟠text==` highlights keep working with Obsidian's own colors.

### Inline formatting

| Button | Markdown |
| --- | --- |
| Bold / Italic | `**text**` / `*text*` |
| Underline | `<u>text</u>` |
| Strikethrough | `~~text~~` |
| Inline code | `` `text` `` |
| Inline equation | `$text$` |
| Link | Type or paste a URL and press **Enter** → `[text](url)` |
| Clear formatting | Removes bold, italic, underline, strikethrough, highlights, colors, code and block markers from the selection |

Every button toggles: click it again on the same selection to remove the formatting. Formatting a colored selection works too, because the markers are placed inside the color tag so Live Preview renders them correctly.

### Other buttons

- **More (⋯)**: opens Obsidian's command palette.
- **Comment**: adds a comment to the selection.
  - If the [Notion-style Comments](https://github.com/jiwooroh/obsidian-document-comments) plugin is enabled, it opens that plugin's **Add comment**.
  - Otherwise it makes a native Obsidian comment, `%%text%%`, using Obsidian's built-in **Toggle comment** (the same as `Cmd/Ctrl + /`). Click again to remove it.
  - You can choose which one to always use under **Settings → Notion Selection Toolbar → Comment style**.

  <img src="images/comment.png" alt="Comments added with the Notion-style Comments plugin" width="480">

- **Custom button (✨)**: runs any command you assign to it in settings (see below).

## Settings

Go to **Settings → Notion Selection Toolbar**:

<img src="images/settings.png" alt="Settings" width="600">

- **Color scheme**: **Notion**, **Apple**, **Flexoki**, **Catppuccin** or **Highlighter** palette for text and highlight colors (see [Colors](#colors)).
- **Light / Dark theme colors**: change each color's text color, separately for light and dark mode. The matching highlight (background) is generated from it automatically, and a preview shows the text on its highlight. Use the ↺ button to go back to the scheme's color. Colors already in your notes update immediately.
- **Comment style**: what the Comment button does. **Automatic** (default) uses Notion-style Comments when it's enabled and native `%%` comments otherwise. You can also pick one of the two to always use.
- **Custom toolbar button**
  - **Command**: pick any command from the command palette for the button to run.
  - **Icon**: any [Lucide](https://lucide.dev/icons) icon name, e.g. `sparkles`, `star`, `zap`, `bookmark`.

## Commands & hotkeys

| Command | Default hotkey |
| --- | --- |
| Apply most recently used color | `Cmd/Ctrl + Shift + H` |
| Toggle strikethrough | – |
| Toggle underline | – |

You can bind or change hotkeys under **Settings → Hotkeys**.

## Installation (manual)

1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/jiwooroh/notion-selection-toolbar/releases/latest).
2. Put them in `<your vault>/.obsidian/plugins/notion-selection-toolbar/` (create the folder if it doesn't exist).
3. Restart Obsidian, then enable **Notion Selection Toolbar** under **Settings → Community plugins**.

## Development

```bash
npm install
npm run dev
```

## License

MIT

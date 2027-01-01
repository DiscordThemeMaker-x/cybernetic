/**
 * @name CyberneticSettings
 * @author CYBERNETIC
 * @version 2.8.0
 * @description A settings panel for the CYBERNETIC theme: a button next to the inbox icon opens it. Seven colour schemes (one hue slider colours the whole palette), fonts, corners, contrast and focus, Lite mode and a switch for every effect (and four optional atmosphere effects: a nebula behind the chat, stardust behind the server icons, a runner on the window edge, a CRT roll; four that move only when something happens: the newest message arrives with a shake and a scan, a shock ring on press, classified hidden spoilers, a holo sheen and corner marks on pictures; and three HUD details: a radar in the call panel, a status ring on avatars, and a light with a fine grid that follows the mouse pointer), applied at once and remembered. Profiles you can export as text, a scheme per server, a schedule. Diagnostics: a table of states, theme check, frame test and live monitor, styles and fonts on the page, environment, connection, self-test, log and a report to send; also show element, screen tour, automatic saving, update of the theme from an address you give. A new panel (categories on the left, a search box, a page of what you changed) with the old one kept as „Класически вид“. Since 2.1.0 the plugin updates itself together with the theme (one button, no restart).
 */

/* CYBERNETIC settings core.
   Adds a button to Discord's title bar, next to the inbox icon, that opens a settings panel for the CYBERNETIC theme.
   The panel writes the theme's own CSS variables (--cyb-scheme, --lite-mode, --fx-*, ...) into one <style> element, so every
   change shows on the real Discord at once, and keeps the choices through the host (Vencord settings / BetterDiscord data).
   Plain JavaScript, no dependencies, nothing leaves the window: no storage of its own, and the network requests are the update check of
   group R (since 1.9.0, below) and, since 2.1.0, the fetch of a newer core of the plugin (below). The tools of 1.4 read the
   structure and style sheets of the page, but only when you press their button, only to show it to you here, and a text
   leaves the window only when you copy it yourself. No message text, name or picture is ever read into those texts.
   The panel keeps only what you changed in it. Everything else is left to the theme file and to Quick CSS, and the panel shows
   the value that is really on screen, so a line you wrote in Quick CSS is never contradicted by the panel.
   Since 1.4.0 the panel also has four tools: a check of the theme (versions, parts that find no element, frames per second
   with the effects on and off), "Show element" (which rule paints the border, shadow or outline of what you click, and a
   text skeleton of the screen with no messages, names or pictures), a tour of the screens, and automatic saving (pause when
   idle, Lite on a low battery or low frame rate, a hotkey for Lite).
   Since 1.5.0 it also keeps your profiles (a profile is a snapshot of the settings: Игра, Стрийм, Спокойно and Нощ come
   as examples, you save your own), turns them into one text you can copy to another computer and back, remembers a colour
   scheme per server (the server is read from the address of the Discord window: /channels/<server>/<channel>; the name you
   see in the list is taken from the channel list's header and you can edit it) and applies a profile by the clock. A rule
   of a server or of the schedule is a layer above your own choices: it is never written into your choices, it ends when you
   leave the server or the time is over, and the panel shows the controls it holds as locked.
   Since 1.5.1 the theme check also knows a theme that Vencord loads from an Online Themes link (so a fix reaches you with Ctrl+R,
   without copying the file): it says so, warns when the same theme is on twice (as a file and as a link) and when the link
   points to a page of GitHub instead of the raw file. The check of versions looks at the first two numbers only (1.5.x with 1.5.y),
   so a fix of the theme alone does not ask you to update the plugin.
   Since 1.6.0 group F also holds the four atmosphere effects of the theme (a nebula behind the chat, stardust behind the server icons,
   a runner that circles the window edge, a CRT roll), each with its own switch and all off by default, a strength slider for the four
   and the time between two rolls. There is a preset for them, and Lite mode, high contrast and (for the runner and the roll) a
   still page grey the controls out.
   Since 1.7.0 group D also holds four effects of the theme that move only when something happens, so they cost nothing at rest and
   are on by default: the newest message "arrives" (a shake, a scan and a light line on the left), a shock ring grows from a pressed
   server, channel or button, a hidden spoiler gets a classified look (tape stripes, and a stamp on a hidden picture) and pictures and
   embeds get corner marks and a sheen on hover. Lite mode and a still page grey out the first two.
   Since 1.8.0 the theme has three HUD details and the panel a switch for each: a radar behind the text of the call panel while you
   are in a voice channel and a ring of twelve segments on every avatar that has a status (group E, both on by default), and a soft light
   with a fine grid around the mouse pointer (group F, off by default). The first two are the theme's alone. The third is the one thing a
   style sheet cannot do, because it does not know where the mouse is: the plugin adds one fixed layer, #cybernetic-cursor, that it moves with
   a transform, only while the switch is on and the theme says the layer may show (not in Lite mode, not with the lines still, not in high
   contrast). It listens to the pointer only then, reads nothing from the page, takes no click and sends nothing anywhere.
   Since 1.9.0 the panel can update the theme (group R, "Обновяване"). You give it the address of the theme file (on GitHub: the "Raw"
   address) and press "Провери": it asks which version is there and, when that is newer than the theme on the page, "Обнови" puts it in place.
   The one network request of the plugin is this: a plain GET to that address, without cookies and without anything about you, only when you
   press the button or, once an address has been checked, by a timer that you can switch off ("Проверявай при стартиране"). In Vencord the
   file is loaded as a style sheet (what Online Themes does) and its version is read from the loaded sheet, with no fetch: Discord limits
   where the page may connect. It is switched on over the old theme, without a restart, and "Свържи линка" puts the address into Online
   Themes so that it stays. In BetterDiscord the host fetches the text and writes it over the theme file in the themes folder; the old file
   stays as .bak. The plugin updates itself too (since 2.1.0): the same button and the same timer also fetch the newer core of the plugin from the repository of
   CYBERNETIC (plugin/core.css there: the code as the text of a style sheet, the one kind of file Discord lets the page load from here), check it (size,
   SHA-256 sum, version) and start it in place of the old one with no build and no restart, through the runner at the end of this file. A core that does
   not start is dropped for the one in this file, which also runs when nothing newer is kept. This file has to be replaced by hand again only when a
   new core needs a newer runner (the panel says so).
   Since 2.0.0 the panel has a new look: a window with the categories on the left (Начало, Цветове, Линии, Шрифт и форма, Достъпност, Ефекти,
   Атмосфера, Производителност, Профили и правила, Инструменти, Обновяване), a search box above that filters every setting by its name and
   its words, and a first page with the two most used switches, the ready combinations, the profiles and the list of what you have changed. It
   holds exactly the same controls as before (the groups A-R became cards in the categories), made by the same code and kept in the same
   state, so both panels write the same values. The old panel stays as "Класически вид": a button in each panel switches and the choice is
   remembered (the saved key ~ui). If the new panel cannot be built, or throws while it is used, the classic one takes its place at once.
   Since 2.2.0 the category "Инструменти" is "Диагностика": a table of states (plugin, theme, parts of the theme, update, frames, motion, styles, environment,
   connection, settings, self-test, log) with a button that checks everything at once; the tools of 1.4 (theme check, frame test, show element, screen tour);
   a live monitor of the frames, of the long tasks and of the animations (only while its card is on screen and the panel is open, ten minutes at most);
   a view of the style sheets and fonts on the page (the names of other sheets and of the theme variables they change, never their rules or text);
   the environment (versions of Discord, of the mod and of Chromium, what this Discord supports, graphics and refresh rate); tests of the three addresses
   that the update uses (a plain GET, only when you press their button); the settings that are saved (counts, not values); a self-test of the code of the
   plugin; and a log of the plugin's own events. The log lives in memory only (300 events, nothing is written to disk) and holds what the plugin did, never
   a message, a name or a picture; the plugin listens for errors of the page, but keeps only those whose file or stack says CYBERNETIC. The report is made
   when you press the button and leaves the window only when you copy it or save it as a file yourself; paths and addresses of the computer are cut out of
   it and web addresses are shortened to the host and the name of the file.
   Since 2.3.0 there are extras: stream mode (Ctrl+Shift+H) blurs names, pictures and messages on this screen only; a small clock, frame and memory display next to
   the button; a command window (Ctrl+Shift+Space); a short "what is new" window after an update; the decorations pause while Discord is not in front; the
   size of the chat text; short sounds made by the browser itself (off by default); neon snow in December; a warning when parts of the theme are no
   longer found. None of it sends or reads anything beyond the page.
   host = { load(): object | null, save(overrides: object): void,
            themeInfo?(): Promise<{ file, name, version, enabled, links? } | null>,   the theme file the host knows about, and the Online Themes links that look like it
            themeCss?(): Promise<string | null>,                              its text, for hosts whose imported sheet cannot be read
            toolbox?, floatAfter?, (the rest are test hooks) now?(): Date (the clock of the schedule), fpsPhaseMs?, fpsWarmMs?, idleUnitMs?, idleCheckMs?, sampleMs?, sampleEveryMs?, firstSampleMs?,
            fetchText?(url): Promise<string>          the text of a file at an address (BetterDiscord); without it the link route is used (Vencord)
            writeTheme?(text): Promise<{ ok, file, backup, why }>, restoreTheme?(): Promise<{ ok, why }>     write the theme file in the themes folder; take the older file back
            addThemeLink?(url, fileToSwitchOff?): Promise<{ added, disabled }>, saveThemeFile?(fileName, text): Promise<{ ok, why }>     (Vencord)
            pluginFile?: this plugin's file name in the package (plugin/<file>); updAllowLocal?, updAnyHost?, updWaitMs?, updSettleMs?, updPollMs?, updPollMaxMs?, updFirstMs?, updEveryMs?, updGapMs? (test hooks) } */
function createCyberneticSettings(host) {
  "use strict";
  host = host || {};
  var VERSION = "2.8.0";
  var PANEL_ID = "cybernetic-settings-panel";
  var STYLE_ID = "cybernetic-settings-overrides";
  var UI_STYLE_ID = "cybernetic-settings-ui";
  var TOAST_ID = "cybernetic-settings-toast";
  var BTN_ATTR = "data-cyb-settings-button";
  var FLOAT_ATTR = "data-cyb-floating";
  var SAVE_DELAY = 250;
  var RECHECK_MS = 1000;
  var FLOAT_AFTER = typeof host.floatAfter === "number" ? host.floatAfter : 8000;   /* ms without a place in the title bar before the button floats */
  var HELLO_KEY = "~hello";                                                         /* saved next to the choices: the welcome message was shown */
  var PROFILES_KEY = "~profiles", SERVERS_KEY = "~servers", SCHED_KEY = "~sched";    /* saved next to the choices: the profiles, the rule of each server, the schedule */
  var MAX_PROFILES = 24, MAX_SERVERS = 64, MAX_RULES = 12, NAME_MAX = 28;
  var EXPORT_PREFIX = "CYB1";                                                       /* an exported text: CYB1.<settings, base64url>.<check sum> */
  var HUD_ID = "cybernetic-settings-hud";
  var CUR_ID = "cybernetic-cursor";                                                  /* the layer of the light and grid around the pointer (1.8.0) */
  var CUR_SIZE = 440, CUR_CELL = 96;                                                 /* what the theme says (--cyb-cur-size, --cyb-cur-cell), if it says nothing */
  var UPD_KEY = "~upd";                                                              /* saved next to the choices: the address of the theme file and what the checks found (1.9.0) */
  var UI_KEY = "~ui";                                                                /* saved next to the choices: which panel the person uses, "new" or "classic" (2.0.0) */
  var UPD_PROBE_ID = "cybernetic-settings-update-probe", UPD_LIVE_ID = "cybernetic-settings-update-live";
  var UPD_URL_MAX = 400;
  var UPD_WAIT = typeof host.updWaitMs === "number" ? host.updWaitMs : 15000;          /* how long a check or the loading of the file may take */
  var UPD_SETTLE = typeof host.updSettleMs === "number" ? host.updSettleMs : 12000;    /* after a file was written: how long to wait until the host has loaded it */
  var UPD_POLL = typeof host.updPollMs === "number" ? host.updPollMs : 60;             /* how often the page is asked which version it shows */
  var UPD_POLL_MAX = typeof host.updPollMaxMs === "number" ? host.updPollMaxMs : 2500; /* how long a style sheet that was just switched on may take to show */
  var UPD_FIRST = typeof host.updFirstMs === "number" ? host.updFirstMs : 15000;       /* the first check after the start (only for an address that was checked, and only while it is on) */
  var UPD_EVERY = typeof host.updEveryMs === "number" ? host.updEveryMs : 21600000;    /* then every 6 hours */
  var UPD_GAP = typeof host.updGapMs === "number" ? host.updGapMs : 1200000;           /* a start within 20 minutes of the last check does not check again */
  var PICKBOX_ID = "cybernetic-settings-pickbox";
  var PICKHUD_ID = "cybernetic-settings-pickhud";
  var PICK_SECONDS = typeof host.pickSeconds === "number" ? host.pickSeconds : 5;    /* "pick after N s": for menus that close when clicked */
  var PICK_TICK = typeof host.pickTickMs === "number" ? host.pickTickMs : 1000;
  var FPS_PHASE_MS = typeof host.fpsPhaseMs === "number" ? host.fpsPhaseMs : 3500;   /* three phases of 3.5 s = about 10 s */
  var FPS_WARM_MS = typeof host.fpsWarmMs === "number" ? host.fpsWarmMs : 500;       /* the first half second after a switch is not counted */
  var TOUR_SLIM = typeof host.tourSlimMs === "number" ? host.tourSlimMs : 8000;       /* after F8 the tour bar shrinks to a small pill for this long, so it is not in the screenshot */
  var IDLE_UNIT = typeof host.idleUnitMs === "number" ? host.idleUnitMs : 60000;     /* one "minute" of the idle setting */
  var IDLE_CHECK = typeof host.idleCheckMs === "number" ? host.idleCheckMs : 5000;
  var SAMPLE_MS = typeof host.sampleMs === "number" ? host.sampleMs : 3000;          /* the low-frame-rate check looks at 3 seconds */
  var SAMPLE_EVERY = typeof host.sampleEveryMs === "number" ? host.sampleEveryMs : 90000;
  var SAMPLE_FIRST = typeof host.firstSampleMs === "number" ? host.firstSampleMs : 60000;
  var SAMPLE_CONFIRM = typeof host.sampleConfirmMs === "number" ? host.sampleConfirmMs : 10000;
  var doc = document;
  var win = window;

  /* ---------------------------------------------------------------------------------------------------------------
     What the panel controls. The ids are the theme's variable names without the two dashes, the defaults are the
     theme's own (section 2 of CYBERNETIC.theme.css). Only what you touched is ever written (a value you set back to the
     default stays written: that is a choice, and it also wins over a line in Quick CSS).
     --------------------------------------------------------------------------------------------------------------- */
  var SCHEMES = [
    { n: 1, name: "Cyan / Blue", sub: "сегашната", pal: { void: "#07090D", panel: "#0D1117", raised: "#131A24", cyan: "#00F0FF", blue: "#1E6BFF", magenta: "#FF2BD6", online: "#B6FF3C" } },
    { n: 2, name: "Magenta Synthwave", sub: "виолетово-черно, розово", pal: { void: "#08040F", panel: "#0E0818", raised: "#170E27", cyan: "#FF5CCB", blue: "#8F4BFF", magenta: "#22E4FF", online: "#5CFFB0" } },
    { n: 3, name: "Matrix Green", sub: "фосфорно зелено", pal: { void: "#020B05", panel: "#04120A", raised: "#07190F", cyan: "#19FF6E", blue: "#0FA85A", magenta: "#C8FF3D", online: "#4DFF9A" } },
    { n: 4, name: "Amber Terminal", sub: "кехлибарен терминал", pal: { void: "#090502", panel: "#100A04", raised: "#1A1007", cyan: "#FFB000", blue: "#E07B00", magenta: "#FFE8B0", online: "#9BE564" } },
    /* 5 is computed by the theme from one number (--cyb-hue): its strip reads the theme's own --s5-* colours, so it follows the slider; the colours here are the ones for hue 200 and only show when the theme is off */
    { n: 5, name: "Твой нюанс", sub: "един плъзгач за цялата палитра", live: true, pal: { void: "#040B0B", panel: "#081415", raised: "#0C1E1F", cyan: "#4CCDD3", blue: "#428AD0", magenta: "#F4A0C8", online: "#B6FF3C" } },
    { n: 6, name: "Ice White", sub: "спокойна, леденобяла", pal: { void: "#090C11", panel: "#0F141B", raised: "#171E27", cyan: "#E6F2FC", blue: "#7EA8CC", magenta: "#8BE3FF", online: "#8DF2C6" } },
    { n: 7, name: "Blue / Orange", sub: "за далтонизъм", pal: { void: "#070A10", panel: "#0D121A", raised: "#151B26", cyan: "#51AEFA", blue: "#2F7DE8", magenta: "#FC982A", online: "#7AF3C4" } }
  ];
  var STRIP = ["void", "panel", "raised", "cyan", "blue", "magenta"];

  /* The class macros of the theme file, as [name, scope, exact]: scope 1 = the app shell, 2 = an open text channel, 0 = only some
     screens; exact = the theme matches the class name exactly (another class name ends the same). plugin/build.py rewrites
     this line from the theme build (data/hooks.json), so the plugin always checks the names its own theme version uses. */
  var HOOKS = /*HOOKS*/[["attachmentContainer",0,0],["autocomplete",0,0],["autocompleteRow",0,0],["autocompleteRowHeading",0,0],["avatarSpeakingOutline",0,0],["avatarStack",0,0],["bar",0,1],["barFill",0,0],["blobContainer",0,0],["blockquoteDivider",0,0],["button",0,0],["buttons",0,0],["channelTextArea",2,0],["chatContent",2,0],["checkbox",0,0],["codeInline",0,0],["colorBrand",0,0],["colorCustom",0,0],["colorDanger",0,0],["colorGreen",0,0],["colorInfo",0,0],["colorPrimary",0,0],["colorRed",0,0],["colorStreamerMode",0,0],["colorWarning",0,0],["connection",0,0],["contentRegion",0,0],["contentWrapper",0,0],["critical-primary",0,0],["critical-secondary",0,0],["divider",0,0],["drawerSizingWrapper",0,0],["edited",0,0],["embedAuthor",0,0],["embedFooter",0,0],["embedFull",0,0],["embedImage",0,0],["embedThumbnail",0,0],["embedTitle",0,0],["ephemeral",0,0],["expressive",0,0],["filenameLinkWrapper",0,0],["folderGroupBackground",0,0],["forumPost",0,0],["grabber",0,0],["groupStart",0,0],["guilds",1,0],["header",0,1],["headerContent",0,0],["hidden",0,0],["icon-only",0,0],["iconBadge",0,0],["iconWrapper",0,0],["imageWrapper",0,0],["inputDefault",0,0],["isUnread",0,0],["item",0,0],["jumpToPresentBar",0,0],["listItem",0,1],["lookFilled",0,0],["lookLink",0,0],["lookOutlined",0,0],["markup",0,0],["members",0,0],["membersGroup",0,0],["membersWrap",0,0],["mentioned",0,0],["message",0,0],["messageListItem",0,0],["modeMuted",0,0],["modeSelected",0,0],["nameTag",0,0],["navButton",0,0],["navButtonActive",0,0],["newMessagesBar",0,0],["notice",0,0],["numberBadge",0,0],["overlay-primary",0,0],["overlay-secondary",0,0],["panels",1,0],["popout",0,0],["popover",0,0],["postTitleText",0,0],["primary",0,1],["privateChannels",0,0],["reaction",0,0],["reactionCount",0,0],["reactionMe",0,0],["repliedMessage",0,0],["replying",0,0],["result",0,0],["rounded",0,0],["rtcConnectionQualityAverage",0,0],["rtcConnectionQualityBad",0,0],["rtcConnectionStatusConnecting",0,0],["rtcConnectionStatusError",0,0],["rtcConnectionStatusLabel",0,0],["scrollableContainer",2,0],["scrollbarDefault",0,0],["scrollbarGhost",0,0],["scrollbarGhostHairline",0,0],["searchBar",0,0],["secondary",0,1],["selectedSource",0,0],["side",0,1],["sidebar",1,0],["sidebarList",0,0],["sidebarListRounded",0,0],["sidebarRegion",0,0],["source",0,0],["sourceName",0,0],["sourcePreviewContainer",0,0],["sourceTypeButtons",0,0],["speaking",0,0],["spoilerContent",0,0],["spoilerWarning",0,0],["standardSidebarView",0,0],["systemMessage",0,0],["threadMessageAccessory",0,0],["threadName",0,0],["tile",0,0],["titleBar",1,0],["titleWrapper",2,1],["toolbar",2,0],["tooltipBrand",0,0],["tooltipGreen",0,0],["tooltipGrey",0,0],["tooltipPointer",0,0],["tooltipPointerBg",0,0],["tooltipPrimary",0,0],["tooltipRed",0,0],["tree",0,1],["unfocused",0,0],["unreadPill",0,0],["upperContainer",2,0],["username",0,0],["winButton",0,0],["winButtonClose",0,0],["winButtonMinMax",0,0],["winButtons",0,0],["wordmark",0,0],["wordmarkWindows",0,0]]/*END-HOOKS*/;
  var HOOKS_THEME = /*HOOKS-VERSION*/"2.8.0"/*END-HOOKS-VERSION*/;
  var HOOK_LABELS = { titleBar: "заглавна лента", guilds: "списък със сървъри", sidebar: "колона с канали", panels: "панел на потребителя",
    chatContent: "чат", upperContainer: "заглавие на канала", titleWrapper: "име на канала", toolbar: "бутони в заглавието", channelTextArea: "поле за съобщения", scrollableContainer: "кутия на полето" };

  function sw(id, title, hint, def) { return { kind: "switch", id: id, title: title, hint: hint || "", def: def === undefined ? 1 : def }; }
  /* unit goes into the CSS value (6s), shown is only what the panel prints after the number when that is not the same (200°: the hue is a plain number in CSS) */
  function rg(id, title, hint, min, max, step, def, unit, digits, shown) { return { kind: "range", id: id, title: title, hint: hint || "", min: min, max: max, step: step, def: def, unit: unit || "", digits: digits, shown: shown }; }
  function col(id, title, role, hint) { return { kind: "colour", id: id, title: title, hint: hint || "", role: role }; }
  /* a choice of a few values, shown as a row of buttons. options: [{ v, label, css?, fam? }]: v is what is kept, css what goes into the page when it is not v itself,
     fam the first font family of the option (how a font on the page is told from the others). fonts: "ui" | "msg" marks the two font choices. */
  function ch(id, title, hint, def, options, fonts) { return { kind: "choice", id: id, title: title, hint: hint || "", def: def, options: options, fonts: fonts || "" }; }
  function pl(item) { item.plugin = true; return item; }          /* kept by the plugin and saved, never written into the page as a CSS variable */

  /* The font stacks the panel offers. The first of them is exactly the one in the theme file, the second chooses one font
     for everything (Exo 2 draws Latin and Cyrillic), Inter is the most readable for long messages. They are all loaded by the theme's own font import. */
  var FONT_TAIL = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  var UI_FONTS = [
    { v: "rajdhani", label: "Rajdhani + Exo 2", fam: "rajdhani", css: '"Rajdhani", "Exo 2", ' + FONT_TAIL },
    { v: "exo2", label: "Exo 2 за всичко", fam: "exo 2", css: '"Exo 2", ' + FONT_TAIL },
    { v: "inter", label: "Inter", fam: "inter", css: "Inter, " + FONT_TAIL },
    { v: "system", label: "Системен", fam: "system-ui", css: FONT_TAIL },
    { v: "mono", label: "Терминален", fam: "jetbrains mono", css: '"JetBrains Mono", ui-monospace, Consolas, monospace' }
  ];
  var MSG_FONTS = [
    { v: "same", label: "Като интерфейса", css: "var(--cyb-font-ui)" },
    { v: "exo2", label: "Exo 2", fam: "exo 2", css: '"Exo 2", ' + FONT_TAIL },
    { v: "inter", label: "Inter", fam: "inter", css: "Inter, " + FONT_TAIL },
    { v: "system", label: "Системен", fam: "system-ui", css: FONT_TAIL }
  ];
  function famOf(raw) { return String(raw || "").split(",")[0].replace(/["'\s]+/g, " ").trim().toLowerCase(); }

  var GROUPS = [
    { key: "AB", title: "Цели стилове", open: true, tool: "styles", items: [] },
    { key: "A", title: "Цветова схема", open: true, items: [
      { kind: "scheme", id: "cyb-scheme", def: 1 },
      /* moving the slider is asking for scheme 5, so it also selects it */
      Object.assign(rg("cyb-hue", "Нюанс", "Един нюанс оцветява цялата палитра: 20 червено, 60 оранжево, 90 жълто, 135 зелено, 200 циан, 265 синьо, 300 виолетово, 340 розово. Преместиш ли го, схемата става 5.", 0, 360, 1, 200, "", 0, "°"), { selects: 5, cls: "cyb-ui-hue" })
    ] },
    { key: "B", title: "Режим", open: true, items: [
      sw("lite-mode", "Lite режим", "За слаби компютри и стрийминг: нищо не се движи, няма растер, сиянието е по-слабо. Видът остава.", 0),
      sw("line-motion", "Движение на линиите", "Изключено: линиите остават неподвижни, но светят."),
      pl(ch("anim-fps", "Кадри на анимациите", "„Гладко“: ъглите, дъждът, снегът и облаците се прерисуват по-рядко, без видима разлика; бързите линии са на кадрите на екрана. „Балансирано“: над 100 Hz и бързите линии са на 60–80 кадъра. „Пестеливо“: всичко около 30. „Според екрана“: без ограничения.", 1,
        [{ v: 0, label: "Според екрана" }, { v: 1, label: "Гладко" }, { v: 2, label: "Балансирано" }, { v: 3, label: "Пестеливо" }]))
    ] },
    { key: "AP", title: "Автопилот", tool: "pilot", open: true, items: [
      pl(sw("autopilot", "Автопилот", "Разглежда компютъра и сам държи изключени тежките неща, ако силите не стигат; следи и кадрите. Нищо не включва сам и не трие твоите избори.", 0)),
      pl(ch("autopilot-level", "Ниво на Автопилота", "„Сам“ избира според компютъра и слиза надолу, ако кадрите паднат. Другите са твърди нива.", 0,
        [{ v: 0, label: "Сам" }, { v: 1, label: "Максимум" }, { v: 2, label: "Балансиран" }, { v: 3, label: "Пестелив" }, { v: 4, label: "Минимален" }]))
    ] },
    { key: "C", title: "Линии", open: true, items: [
      sw("fx-orbit", "Орбита", "Кометата около полето за съобщения и твоя панел."),
      sw("fx-brackets", "Скоби", "Пулсиращите ъглови скоби на чата и списъка с канали."),
      sw("fx-scan", "Линия", "Сканиращата линия под заглавието на канала."),
      sw("fx-stream", "Поток", "Светещата капка по ръба на списъка със сървъри."),
      sw("fx-trace", "Следа", "Отсечката по дъното на избрания канал."),
      sw("fx-burst", "Блясък при посочване", "Бърз блясък по бутон или иконка на сървър.")
    ] },
    { key: "D", title: "Реагиращи ефекти", note: "От „Съобщението пристига“ надолу ефектите се движат само в миг на събитие и в покой не струват нищо, затова са включени. Lite режим и изключеното движение махат „пристига“, ударната вълна и прехода между канали и спират блясъка по снимките; ивиците на спойлърите и скобите на снимките остават. ID картата изчезва при Lite, а без движение остава без сканиране.", items: [
      sw("fx-focus", "Фокус при писане", "Кометата светва и сменя цвета си, докато пишеш."),
      sw("fx-alerts", "NEW и споменавания", "Блясък по линията NEW; споменаванията „дишат“."),
      sw("fx-appear", "Включване на менюта", "Кратко CRT примигване при менюта и подсказки."),
      sw("fx-target", "Прицел при посочване", "Ъглови маркери на съобщението, приплъзване на канала."),
      sw("fx-arrive", "Съобщението „пристига“", "Най-новото съобщение трепва, през него минава скан и отляво светва линия."),
      sw("fx-shock", "Ударна вълна", "Пръстен се разширява от сървър, канал или бутон, когато го натиснеш."),
      sw("fx-redact", "Засекретени спойлъри", "Скритият спойлър е с диагонални ивици, скритата снимка носи печат „ЗАСЕКРЕТЕНО“."),
      sw("fx-holo", "Холо-блясък на снимки", "Ъглови скоби на снимките и embed-ите; при посочване през тях минава светла ивица."),
      pl(sw("fx-switch", "Преход при смяна на канал", "Кратък скан минава по чата, а името на канала трепва.")),
      pl(sw("fx-idcard", "Профилът като ID карта", "Отворен профил получава ъглови скоби, етикет „ДОСИЕ“ и скан по аватара."))
    ] },
    { key: "E", title: "Ефекти при активност", note: "Радарът и статус-пръстенът са нови в 1.8.0 и са включени. Радарът го има само докато си в гласов канал; без движение остава неподвижна картина. Пръстенът е неподвижен, затова Lite не го маха.", items: [
      sw("fx-voice", "Глас", "Пръстен около говорещия и „signal bars“ в обаждане."),
      sw("fx-banner", "Банери", "Предупредителни ленти и мигаща лампа по банерите."),
      sw("fx-radar", "Радар в панела", "Докато си в гласов канал, зад текста на гласовия панел се върти радар. Цветът му следва връзката (зелено, жълто, червено)."),
      sw("fx-ring", "Статус-пръстен", "Пръстен от сегменти по ръба на всеки аватар със статус. Цветът е статусът; „неактивен“ е три четвърти от пръстена, „не безпокой“ е почти затворен."),
      sw("fx-boot", "Стартово зареждане", "Панелите се включват един по един при прерисуване (смяна на сървър или ЛС).", 0)
    ] },
    { key: "BG", title: "Фон зад чата", open: true, tool: "wall", items: [
      pl(sw("wall-on", "Моя снимка зад чата", "Показва избраната снимка или GIF зад съобщенията.", 0)),
      pl(rg("wall-dim", "Притъмняване", "Колко да избледнее снимката, за да се чете текстът.", 0, 90, 5, 65, "%", 0)),
      pl(rg("wall-blur", "Размазване", "0 е без размазване.", 0, 24, 1, 0, "px", 0))
    ] },
    { key: "F", title: "Слоеве и атмосфера", note: "Четирите ефекта от „Мъглявина“ надолу и светлината около курсора са изключени по подразбиране. Lite режим и висок контраст ги махат.", items: [
      sw("fx-scanlines", "Скенлайнове", "Тънкият неподвижен растер върху целия прозорец."),
      rg("scanline-opacity", "Сила на растера", "0,04 е по подразбиране.", 0, 0.12, 0.01, 0.04, "", 2),
      rg("grid-opacity", "Решетка", "Тънка квадратна мрежа върху целия прозорец. 0 е без решетка.", 0, 0.15, 0.01, 0, "", 2),
      rg("vignette", "Виньетка", "Ъглите на прозореца стават по-тъмни. 0 е без виньетка.", 0, 0.8, 0.05, 0, "", 2),
      sw("fx-nebula", "Мъглявина зад чата", "Меки цветни облаци зад съобщенията, които бавно се въртят.", 0),
      sw("fx-dust", "Звезден прах", "Фини светещи точки зад иконите на сървърите, които бавно се издигат.", 0),
      sw("fx-runner", "Бегач по рамката", "Светеща черта обикаля ръба на целия прозорец. Няма го, когато движението е изключено.", 0),
      sw("fx-roll", "CRT ролка", "Тънка светла ивица слиза по прозореца през равни паузи. Няма я, когато движението е изключено.", 0),
      rg("atmos-strength", "Сила на атмосферата", "Колко личат четирите ефекта. 1 е по подразбиране; над 1 дребният сив текст по-трудно се чете върху най-светлия облак.", 0, 1.5, 0.1, 1, "", 1),
      rg("roll-every", "Ролка на всеки", "Времето от една ролка до следващата.", 3, 30, 1, 9, "s", 0),
      pl(sw("rain", "Matrix дъжд зад чата", "Падащи символи зад съобщенията, в цвета на схемата. Няма ги при Lite, висок контраст и спряно движение.", 0)),
      pl(rg("rain-op", "Сила на дъжда", "", 5, 60, 5, 20, "%", 0)),
      pl(sw("ncur", "Неонов курсор", "Собствена светеща стрелка в цвета на схемата.", 0)),
      pl(sw("ncur-trail", "Следа на курсора", "Светеща опашка, докато мърдаш мишката. Само с неоновия курсор.")),
      sw("fx-cursor", "Светлина и решетка около курсора", "Мека светлина и фина решетка около мишката; решетката е закрепена за прозореца и мишката я „разкрива“. Лежи върху текста, затова е изключена по подразбиране. Няма я при Lite, без движение и при висок контраст.", 0)
    ] },
    { key: "G", title: "Вид", items: [
      rg("line-speed", "Скорост", "Време за една обиколка на кометата. По-голямо значи по-бавно.", 2, 20, 0.5, 6, "s", 1),
      rg("line-width", "Дебелина на линиите", "", 1, 3, 0.5, 1, "px", 1),
      rg("line-glow", "Сияние", "0 е без сияние.", 0, 1, 0.05, 0.6, "", 2)
    ] },
    { key: "H", title: "Цветове на линиите", items: [
      col("line-color-a", "Глава на кометата", "cyan", "Също скобите и сканиращата линия."),
      col("line-color-b", "Опашка на кометата", "blue"),
      col("line-color-focus-a", "Глава при писане", "magenta"),
      col("line-color-focus-b", "Опашка при писане", "blue"),
      col("line-color-voice", "Пръстен на говорещия", "online")
    ] },
    { key: "I", title: "Шрифтове", items: [
      ch("cyb-font-ui", "Шрифт на интерфейса", "Rajdhani няма кирилица: българският текст се рисува с Exo 2 и в един ред се смесват два шрифта. „Exo 2 за всичко“ го оправя.", "rajdhani", UI_FONTS, "ui"),
      ch("cyb-font-msg", "Шрифт на съобщенията", "Само текстът на съобщенията и полето за писане. Inter се чете най-леко.", "same", MSG_FONTS, "msg")
    ] },
    { key: "J", title: "Форма", items: [
      ch("cyb-corners", "Ъгли", "Скосени бутони и тесни радиуси (както е), заоблени или съвсем прави ъгли.", 1, [{ v: 1, label: "Скосени" }, { v: 2, label: "Заоблени" }, { v: 3, label: "Прави" }]),
      pl(rg("chat-size", "Размер на текста в чата", "Само съобщенията и полето за писане. 100% е както е в Discord.", 80, 160, 5, 100, "%", 0)),
      ch("cyb-dense", "Плътност на чата", "По-малко място между групите съобщения. Самите съобщения не се пипат.", 0, [{ v: 0, label: "Както е" }, { v: 1, label: "Плътен" }, { v: 2, label: "Много плътен" }])
    ] },
    { key: "K", title: "Достъпност", note: "За далтонизъм има схема 7 (синьо и оранжево) в група A.", items: [
      sw("cyb-contrast", "Висок контраст", "Почти бял текст, по-ярък втори текст и по-силни линии. Растерът, решетката и виньетката се махат.", 0),
      sw("cyb-focus", "По-силен контур при фокус", "Контур от 3 px с тъмна междина около всичко, до което стигаш с Tab. Включва се и с висок контраст.", 0)
    ] },
    { key: "L", title: "Профили", tool: "profiles", items: [] },
    { key: "M", title: "Сървъри и график", tool: "rules", items: [] },
    { key: "N", title: "Проверка на темата", tool: "health", items: [] },
    { key: "O", title: "Покажи елемент", tool: "pick", items: [] },
    { key: "P", title: "Обиколка на екраните", tool: "tour", items: [] },
    { key: "Q", title: "Автоматично пестене", tool: "auto", items: [
      pl(sw("auto-idle", "Спри украсата при липса на движение", "Линиите спират, когато не пипаш мишката и клавиатурата, и се връщат при първото движение.")),
      pl(rg("auto-idle-min", "Спри след", "Минути без движение.", 1, 30, 1, 5, " мин", 0)),
      pl(sw("auto-bg", "Спри украсата на заден план", "Докато Discord не е прозорецът отпред (например играеш), анимациите стоят; тръгват щом се върнеш.")),
      pl(sw("auto-battery", "Lite при ниска батерия", "Само на лаптоп, който не зарежда. Връща се сам, щом се зареди.")),
      pl(rg("auto-battery-pct", "Праг на батерията", "Под колко процента се включва Lite.", 10, 50, 5, 20, "%", 0)),
      pl(sw("auto-fps", "Lite при паднали кадри", "На всеки ~90 с гледа 3 секунди; при два лоши замера подред включва Lite.")),
      pl(rg("auto-fps-min", "Праг на кадрите", "Под колко кадъра в секунда се смята за лошо. Мерното (Проверка на темата) показва какво е нормално за твоя компютър.", 12, 40, 1, 24, " к/с", 0)),
      pl(sw("hotkey-lite", "Клавиш Ctrl+Shift+L за Lite", "Включва и изключва Lite отвсякъде в Discord.")),
      pl(sw("econ-orbit", "Икономична орбита", "Кометата около полето за съобщения се прерисува около 30 пъти в секунда вместо на всеки кадър.", 0))
    ] },
    { key: "R", title: "Обновяване", tool: "update", items: [] },
    { key: "AA", title: "Стрийм, дисплей и звуци", items: [
      pl(sw("priv", "Режим за стрийм", "Замъглява имена, аватари и съобщения. Клавиш Ctrl+Shift+H.", 0)),
      pl(sw("priv-names", "Замъгли имената", "Имена на хора и сървъри.")),
      pl(sw("priv-avatars", "Замъгли аватарите", "Аватари и икони на сървъри.")),
      pl(sw("priv-msgs", "Замъгли съобщенията", "Текст, снимки, отговори и това, което пишеш.")),
      pl(sw("priv-hover", "Показвай при посочване", "Посоченото с мишката се изчиства. На стрийм го дръж изключено.", 0)),
      pl(sw("hotkey-priv", "Клавиш Ctrl+Shift+H", "Включва и изключва режима за стрийм отвсякъде.")),
      pl(sw("hud", "Мини дисплей в лентата", "До бутона за настройки горе.")),
      pl(sw("hud-clock", "Дисплей: часовник", "")),
      pl(sw("hud-fps", "Дисплей: кадри в секунда", "Брои една секунда на всеки пет.")),
      pl(sw("hud-mem", "Дисплей: памет", "Паметта на скриптовете на Discord.")),
      pl(sw("palette", "Команден прозорец", "Ctrl+Shift+Space: пиши и включвай настройки.")),
      pl(sw("snd", "Звуци на интерфейса", "Тихи сигнали при натискане на бутони и канали.", 0)),
      pl(rg("snd-vol", "Сила на звуците", "", 10, 100, 5, 40, "%", 0)),
      pl(ch("snow", "Неонов сняг", "Няма го при Lite, висок контраст и намалено движение.", 1, [{ v: 0, label: "Никога" }, { v: 1, label: "През декември" }, { v: 2, label: "Винаги" }])),
      pl(sw("whatsnew", "„Какво ново“ след обновяване", "Кратък прозорец веднъж за всяка нова версия.")),
      pl(sw("warn-theme", "Предупреждавай при счупена тема", "Ако Discord смени имена и темата спре да намира част от себе си."))
    ] },
    { key: "S", title: "Състояние", tool: "dstatus", note: "Една таблица с всичко важно: ✓ е наред, ! иска внимание, ✕ е счупено, – няма данни. „Виж“ те води до картата с подробностите.", items: [] },
    { key: "T", title: "Производителност и анимации", tool: "dperf", items: [] },
    { key: "U", title: "Теми и стилове", tool: "dstyles", note: "Какво друго е заредено в Discord освен CYBERNETIC: други теми и скриптове със стилове и чужди промени на променливите на темата. Така се намира нещо, което се бие с нея.", items: [] },
    { key: "V", title: "Среда и съвместимост", tool: "denv", note: "Версиите на Discord, на мода и на Chromium, какво от нужното на темата поддържа този Discord, графиката и честотата на екрана.", items: [] },
    { key: "W", title: "Връзка и адреси", tool: "dnet", note: "Проверява дали отговарят адресите, които ползва обновяването: файлът на темата, ядрото на плъгина в GitHub и шрифтовете от Google. Нещо се тегли само когато натиснеш бутон.", items: [] },
    { key: "X", title: "Настройки и съхранение", tool: "dstore", note: "Какво е запазено на диска за този плъгин и дали съвпада с това, което плъгинът държи в паметта. Показва се само броят, не самите стойности.", items: [] },
    { key: "Y", title: "Самопроверка на плъгина", tool: "dself", note: "Плъгинът проверява сам себе си: контролните суми, разчитането на версии и адреси, запазването и вноса на настройки, текстът на стиловете, които пише, и дали темата знае всяка променлива на панела. Нищо не променя.", items: [] },
    { key: "Z", title: "Дневник и доклад", tool: "dlog", items: [] }
  ];

  var ITEMS = [], BY_ID = {};
  GROUPS.forEach(function (g) { g.items.forEach(function (it) { ITEMS.push(it); BY_ID[it.id] = it; }); });
  var DEFAULTS = {};
  ITEMS.forEach(function (it) { DEFAULTS[it.id] = it.kind === "colour" ? null : it.def; });

  /* presets touch only the effects (modes + switches), never the scheme, the look or the colours */
  var EFFECT_KEYS = ["lite-mode", "line-motion", "fx-orbit", "fx-brackets", "fx-scan", "fx-stream", "fx-trace", "fx-burst", "fx-focus", "fx-alerts", "fx-appear", "fx-target", "fx-arrive", "fx-shock", "fx-redact", "fx-holo", "fx-voice", "fx-banner", "fx-radar", "fx-ring", "fx-boot", "fx-scanlines", "fx-nebula", "fx-dust", "fx-runner", "fx-roll", "fx-cursor", "fx-switch", "fx-idcard"];
  var PRESETS = [
    { id: "full", name: "Пълен", set: {} },
    { id: "calm", name: "Спокоен", set: { "line-motion": 0 } },
    { id: "lite", name: "Lite", set: { "lite-mode": 1 } },
    { id: "core", name: "Само линиите", set: { "fx-burst": 0, "fx-focus": 0, "fx-alerts": 0, "fx-appear": 0, "fx-target": 0, "fx-arrive": 0, "fx-shock": 0, "fx-redact": 0, "fx-holo": 0, "fx-voice": 0, "fx-banner": 0, "fx-radar": 0, "fx-ring": 0, "fx-switch": 0, "fx-idcard": 0 } },
    { id: "none", name: "Всичко изключено", set: { "fx-orbit": 0, "fx-brackets": 0, "fx-scan": 0, "fx-stream": 0, "fx-trace": 0, "fx-burst": 0, "fx-focus": 0, "fx-alerts": 0, "fx-appear": 0, "fx-target": 0, "fx-arrive": 0, "fx-shock": 0, "fx-redact": 0, "fx-holo": 0, "fx-voice": 0, "fx-banner": 0, "fx-radar": 0, "fx-ring": 0, "fx-boot": 0, "fx-scanlines": 0, "fx-nebula": 0, "fx-dust": 0, "fx-runner": 0, "fx-roll": 0, "fx-cursor": 0, "fx-switch": 0, "fx-idcard": 0 } },
    { id: "atmos", name: "Атмосфера", set: { "fx-nebula": 1, "fx-dust": 1, "fx-runner": 1, "fx-roll": 1 } }
  ];

  /* ---------------------------------------------------------------------------------------------------------------
     State
     --------------------------------------------------------------------------------------------------------------- */
  var state = {};              /* only what the panel itself has set: id -> value (a colour set to null means "automatic") */
  var started = false;
  var isOpen = false;
  var dirty = false;
  var synced = false;
  var rootStyle = null;
  var via = "";                /* how the button was placed: vencord | inbox | bar | probe | floating */
  var floating = false;
  var floatTold = false;
  var helloSeen = false;
  var startedAt = 0;
  var toastEl = null;
  var toastTimer = 0;
  var panel = null;
  var btn = null;
  var styleEl = null;
  var uiStyleEl = null;
  var timer = 0;
  var saveTimer = 0;
  var ui = null;
  /* automatic saving (group Q): what it has switched on right now. Nothing here is saved: a restart starts clean. */
  var auto = { idle: false, battery: false, fps: false, bg: false };
  var seenVer = "", seenParts = [], alerted = [], hadPlugin = false;      /* see the extras */
  var autoWhy = { battery: "", fps: "" };
  var suppressed = { battery: false, fps: false };   /* the person took an automatic Lite back: not again until the next start */
  var testForce = null;                              /* during the frame test: { lite: 0|1, econ: 0|1 } */
  var liteBase = 0;                                  /* the person's own Lite choice, remembered while a forced value is on the page */
  var lastActive = 0, idleTimer = 0, battery = null, sampleTimer = 0, fpsBad = 0, lastSample = null, testRun = null, hotkeyToastAt = 0;
  var pick = null;                                   /* "Show element" in progress */
  var themeTextCache = null;                         /* the theme file's text, fetched from the host while picking */
  var health = null;                                 /* the last theme check */
  var tour = { running: false, step: 0, shots: {}, baseline: null };
  var cur = null;              /* the layer around the pointer while it is on the page: { root, grid, size, cell, x, y, raf, shown } (1.8.0) */
  var curStyle = null, curStyleEl = null;   /* computed style of the body: the layer is a child of it, so this is what the theme's rules for it see (a high-contrast class may sit on the body as well as on the root) */
  /* profiles, the rule of each server and the schedule (groups L and M) */
  var profiles = [];           /* [{ id, n: name, s: { id: value }, l: 1 | 0 }]: l = 1 keeps the whole look too (scheme, colours, fonts, shape, contrast), 0 only the effects and the look sliders */
  var profilesTouched = false; /* the list was saved or changed: only then it is written, so a person who never touches it gets the examples of every new version */
  var servers = {};            /* { serverId: { n: name, s: scheme 1-7, h?: hue } } */
  var sched = [];              /* [{ id, f: "22:00", t: "07:00", p: profile id, on: 1 | 0 }] */
  var ovl = {}, ovlWhy = {};   /* the layer of the schedule and of the server above the person's choices: id -> value, id -> "sched" | "server". Never saved. */
  var ovlSched = null, ovlServer = null, curGuild = "";
  var lastUndo = null;         /* one step back after "apply a profile" or "import": { state, profiles, touched, servers, sched } */
  var resetUndo = null;        /* what "Отмени" gives back after a reset: { state, mine, down, after } */
  var delStack = [];           /* the deleted profiles, the latest last: { p, i } */
  /* the update of the theme (group R, 1.9.0) */
  var upd = { u: "", c: 0, v: "", p: "", a: 1, x: 1, t: "", s: "", q: "", m: 1 };   /* saved (~upd): address of the theme file, last check (ms), version and plugin version seen there, check at start, update by itself, version a message was shown for, version the person went back from, plugin version a message was shown for, m = the state is of 2.1.0 or later */
  var updTouched = false;      /* an address was saved or changed: only then is it written */
  var updRes = null;           /* the latest result of this run (never saved): { kind, version, news, plugin, why, text, at } */
  var updRun = "";             /* "check" | "apply" while one is under way */
  var updToken = 0;            /* the answer of a check that was left behind is ignored */
  var updLive = null;          /* the file switched on over the page: { el, url, ver, off: [the older sheets that were switched off] } */
  var updInfo = null;          /* what the host says about the theme file and its Online Themes links (asked locally) */
  var updTimers = { first: 0, every: 0 };
  var updBak = false;          /* BetterDiscord: the host has the older file to go back to (kept as .bak) */
  /* the two panels (2.0.0) */
  var uiPref = "new";          /* saved (~ui) once the person has chosen: "new" | "classic" */
  var uiTouched = false;       /* a choice was made: only then is it written */
  var uiView = "";             /* the panel that is built right now: "new" | "classic" */
  var uiFail = "";             /* why the new panel was given up for the classic one in this run ("" = it was not) */
  var uiCat = "home";          /* the category the new panel shows */
  var uiQuery = "";            /* the text in its search box */

  function valid(it, v) {
    if (it.kind === "scheme") return v === 1 || v === 2 || v === 3 || v === 4 || v === 5 || v === 6 || v === 7;
    if (it.kind === "switch") return v === 0 || v === 1;
    if (it.kind === "range") return typeof v === "number" && isFinite(v) && v >= it.min && v <= it.max;
    if (it.kind === "colour") return v === null || (typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v));
    if (it.kind === "choice") return !!optionOf(it, v);
    return false;
  }
  function optionOf(it, v) {
    var i;
    for (i = 0; i < it.options.length; i++) if (it.options[i].v === v) return it.options[i];
    return null;
  }

  /* ---- what is saved and what is imported goes through the same cleaning: a wrong or foreign value is dropped, never trusted ---- */
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function cleanName(s) { return String(s === undefined || s === null ? "" : s).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, NAME_MAX); }
  function cleanId(s) { s = String(s === undefined || s === null ? "" : s); return /^[A-Za-z0-9_-]{1,24}$/.test(s) ? s : ""; }
  function cleanTime(t) { var m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(t || "")); return m ? m[0] : ""; }
  function cleanState(src) {
    var o = {};
    if (src && typeof src === "object") ITEMS.forEach(function (it) { var v = src[it.id]; if (v !== undefined && valid(it, v)) o[it.id] = v; });
    return o;
  }
  function cleanProfiles(arr) {
    var out = [], seen = {};
    if (!Array.isArray(arr)) return out;
    arr.forEach(function (p) {
      var id, n, l, s, keys;
      if (!p || typeof p !== "object" || out.length >= MAX_PROFILES) return;
      id = cleanId(p.id); n = cleanName(p.n);
      if (!id || !n || seen[id]) return;
      seen[id] = 1;
      l = p.l ? 1 : 0; s = cleanState(p.s); keys = profileKeys({ l: l });
      Object.keys(s).forEach(function (k) { if (keys.indexOf(k) === -1) delete s[k]; });      /* a profile without the look cannot carry a colour */
      out.push({ id: id, n: n, s: s, l: l });
    });
    return out;
  }
  function cleanSched(arr) {
    var out = [], seen = {};
    if (!Array.isArray(arr)) return out;
    arr.forEach(function (r) {
      var id, f, t, p;
      if (!r || typeof r !== "object" || out.length >= MAX_RULES) return;
      id = cleanId(r.id); f = cleanTime(r.f); t = cleanTime(r.t); p = cleanId(r.p);
      if (!id || !f || !t || !p || seen[id]) return;
      seen[id] = 1;
      out.push({ id: id, f: f, t: t, p: p, on: r.on === 0 ? 0 : 1 });
    });
    return out;
  }
  function cleanServers(obj) {
    var out = {}, n = 0;
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    Object.keys(obj).forEach(function (gid) {
      var r = obj[gid], o;
      if (n >= MAX_SERVERS || !/^\d{5,25}$/.test(gid) || !r || typeof r !== "object" || !valid(BY_ID["cyb-scheme"], r.s)) return;
      o = { n: cleanName(r.n) || "Сървър …" + gid.slice(-4), s: r.s };
      if (r.s === 5 && typeof r.h === "number" && isFinite(r.h) && r.h >= 0 && r.h <= 360) o.h = Math.round(r.h);
      out[gid] = o; n++;
    });
    return out;
  }

  /* The examples that come with the panel. A profile is a snapshot of what the panel has set: l = 0 touches only the effects and the
     look sliders (so Игра and Стрийм keep your colours), l = 1 also the scheme, colours, fonts, shape and contrast. */
  var SEEDS = [
    { id: "game", n: "Игра", l: 0, s: { "econ-orbit": 1, "fx-burst": 0, "fx-appear": 0, "line-glow": 0.4 } },
    { id: "stream", n: "Стрийм", l: 0, s: { "lite-mode": 1 } },
    { id: "calm", n: "Спокойно", l: 1, s: { "cyb-scheme": 6, "line-motion": 0, "fx-scanlines": 0, "line-glow": 0.3 } },
    { id: "night", n: "Нощ", l: 1, s: { "cyb-scheme": 4, "line-motion": 0, "fx-scanlines": 0, "line-glow": 0.35 } }
  ];
  /* what l = 0 leaves alone */
  var LOOK_KEYS = ["cyb-scheme", "cyb-hue", "line-color-a", "line-color-b", "line-color-focus-a", "line-color-focus-b", "line-color-voice", "cyb-font-ui", "cyb-font-msg", "cyb-corners", "cyb-dense", "cyb-contrast", "cyb-focus", "wall-on", "wall-dim", "wall-blur"];
  /* a profile changes these only when it holds a value of its own: the picture stays yours when a profile says nothing */
  var KEEP_KEYS = ["wall-on", "wall-dim", "wall-blur"];

  /* the names of parts of the theme as they are saved */
  function cleanNames(a) { return Array.isArray(a) ? a.filter(function (x) { return typeof x === "string" && /^[A-Za-z-]{1,40}$/.test(x); }).slice(0, 40) : []; }
  function loadSaved() {
    var saved = null;
    try { saved = host.load ? host.load() : null; } catch (e) { saved = null; }
    if (typeof saved === "string") { try { saved = JSON.parse(saved); } catch (e2) { saved = null; } }
    state = {};
    helloSeen = false;
    profiles = copy(SEEDS); profilesTouched = false; servers = {}; sched = [];
    upd = cleanUpd(null); updTouched = false;
    uiPref = "new"; uiTouched = false;
    seenVer = ""; seenParts = []; alerted = []; hadPlugin = false;
    PILOT.mine = {}; PILOT.base = 0; PILOT.down = 0; PILOT.why = []; PILOT.hw = null; PILOT.set = {}; PILOT.level = 0;
    pin = null; backRes = null;
    if (saved && typeof saved === "object") {
      pilotLoad(saved);
      pin = cleanPin(saved[PIN_KEY]);
      hadPlugin = !!saved[HELLO_KEY];
      seenVer = typeof saved[SEEN_KEY] === "string" ? saved[SEEN_KEY].slice(0, 12) : "";
      seenParts = cleanNames(saved[PARTS_KEY]); alerted = cleanNames(saved[ALERTED_KEY]);
      helloSeen = !!saved[HELLO_KEY];
      state = cleanState(saved);
      if (Array.isArray(saved[PROFILES_KEY])) { profiles = cleanProfiles(saved[PROFILES_KEY]); profilesTouched = true; }
      servers = cleanServers(saved[SERVERS_KEY]);
      sched = cleanSched(saved[SCHED_KEY]);
      upd = cleanUpd(saved[UPD_KEY]); updTouched = !!saved[UPD_KEY];
      if (saved[UI_KEY] === "classic" || saved[UI_KEY] === "new") { uiPref = saved[UI_KEY]; uiTouched = true; }
    }
  }

  /* The value an item has on screen right now when the panel has not set it. It is read from the page, so the panel stays
     truthful when the settings block in the theme file, the system's reduce-motion setting or a line in Quick CSS sets it. */
  function effective(it) {
    var raw = "";
    if (it.plugin) return it.def;
    try {
      if (!rootStyle) rootStyle = win.getComputedStyle(doc.documentElement);
      raw = String(rootStyle.getPropertyValue("--" + it.id)).trim();
    } catch (e) { raw = ""; }
    if (it.kind === "colour") return /^#[0-9a-f]{6}$/i.test(raw) ? raw.toUpperCase() : null;
    if (it.kind === "choice" && it.fonts) return fontOnPage(it, raw);
    var n = it.kind === "range" ? parseFloat(raw) : parseInt(raw, 10);
    return valid(it, n) ? n : it.def;
  }
  /* which of the offered fonts is on the page: told by the first family of the stack (a stack from Quick CSS that is none of them is "~custom", which the panel shows as such) */
  function fontOnPage(it, raw) {
    var fam = famOf(raw), uiFam = "", i, o;
    if (!fam) return it.def;
    if (it.fonts === "msg") {
      try { uiFam = famOf(rootStyle.getPropertyValue("--cyb-font-ui")); } catch (e) { uiFam = ""; }
      if (fam === uiFam) return "same";
    }
    for (i = 0; i < it.options.length; i++) { o = it.options[i]; if (o.fam && o.fam === fam) return o.v; }
    return "~custom";
  }
  /* a Lite the plugin forces (automatic saving, the frame test) must not look like the person's own choice in the panel */
  function forcing() { return !!(auto.battery || auto.fps || testForce); }
  function beforeForce() { if (!forcing()) liteBase = pilotVal("lite-mode") !== undefined ? ownValue("lite-mode") : effective(BY_ID["lite-mode"]); }
  function liteNow() { return val("lite-mode") === 1 || auto.battery || auto.fps; }
  /* what is on screen: the layer of a server or of the schedule first, then the person's own choice, then whatever the page says */
  function val(id) {
    if (ovl[id] !== undefined) return ovl[id];
    var p = pilotVal(id);
    if (p !== undefined) return p;
    if (state[id] !== undefined) return state[id];
    if (id === "lite-mode" && forcing()) return liteBase;
    return effective(BY_ID[id]);
  }

  function overrides() {
    var o = {};
    ITEMS.forEach(function (it) { if (state[it.id] !== undefined) o[it.id] = state[it.id]; });
    return o;
  }

  function cssValue(it, v) {
    var o;
    if (it.kind === "range") return String(+Number(v).toFixed(2)) + (it.unit || "");
    if (it.kind === "colour") return v === null ? "var(--cyb-" + it.role + ")" : String(v).toUpperCase();
    if (it.kind === "choice") { o = optionOf(it, v); return o && o.css !== undefined ? o.css : String(v); }
    return String(v);
  }

  /* :root:root beats the theme's own :root rule and a user's Quick CSS / Custom CSS :root rule, whatever the load order.
     Only what the panel has set is written, so everything else stays exactly as the theme file and Quick CSS say. */
  function cssText() {
    var parts = [], user, layer;
    pilotSync();
    ITEMS.forEach(function (it) {
      if (it.plugin || state[it.id] === undefined) return;
      parts.push("--" + it.id + ":" + cssValue(it, state[it.id]));
    });
    user = parts.length ? ":root:root{" + parts.join(";") + "}" : "";
    layer = autoCss();
    return layer ? (user ? user + "\n" + layer : layer) : user;
  }

  /* What the plugin itself puts on the page, one notch above the person's choices (:root:root:root): a forced Lite, the
     economical orbit (the theme's message box orbit reads --cyb-econ-ease), and the pause of every animation when idle. */
  function econEase() { return "steps(" + Math.max(12, Math.min(900, Math.round(30 * val("line-speed")))) + ", end)"; }
  function autoCss() {
    var d = [];
    /* what the Autopilot holds goes first: a server's rule, the schedule and a forced Lite win over it */
    ITEMS.forEach(function (it) { var p; if (it.plugin || ovl[it.id] !== undefined) return; p = pilotVal(it.id); if (p !== undefined) d.push("--" + it.id + ":" + cssValue(it, p)); });
    /* the layer of a server or of the schedule goes first: a forced Lite below wins over it */
    ITEMS.forEach(function (it) { if (!it.plugin && ovl[it.id] !== undefined) d.push("--" + it.id + ":" + cssValue(it, ovl[it.id])); });
    if (testForce) {
      d.push("--lite-mode:" + (testForce.lite ? 1 : 0));
      d.push("--cyb-econ-ease:" + (testForce.econ ? econEase() : "linear"));
    } else {
      if (auto.battery || auto.fps) d.push("--lite-mode:1");
      if (val("econ-orbit")) d.push("--cyb-econ-ease:" + econEase());
      if (auto.idle || auto.bg) d.push("--cyb-play:paused");
    }
    return d.length ? ":root:root:root{" + d.join(";") + "}" : "";
  }
  function applyAuto() {
    if (styleEl) styleEl.textContent = cssText();
    syncCursor();
    wpSync();
    updateUi();
  }

  function scheme() { return SCHEMES[val("cyb-scheme") - 1] || SCHEMES[0]; }
  function themeOn() {
    try { return win.getComputedStyle(doc.documentElement).getPropertyValue("--cyb-cyan").trim() !== ""; } catch (e) { return true; }
  }

  function flushSave() {
    clearTimeout(saveTimer);
    saveTimer = 0;
    if (!dirty) return;
    dirty = false;
    var out = overrides();
    if (helloSeen) out[HELLO_KEY] = 1;
    if (profilesTouched) out[PROFILES_KEY] = copy(profiles);
    if (Object.keys(servers).length) out[SERVERS_KEY] = copy(servers);
    if (sched.length) out[SCHED_KEY] = copy(sched);
    if (updTouched) out[UPD_KEY] = copy(upd);
    if (uiTouched) out[UI_KEY] = uiPref;
    if (seenVer) out[SEEN_KEY] = seenVer;
    if (seenParts.length) out[PARTS_KEY] = seenParts.slice();
    if (alerted.length) out[ALERTED_KEY] = alerted.slice();
    if (state["autopilot"] === 1) { out[PM_KEY] = Object.keys(PILOT.mine); if (PILOT.base) out[PILOT_KEY] = { b: PILOT.base }; }
    if (pin) out[PIN_KEY] = copy(pin);
    try { if (host.save) host.save(out); } catch (e) { /* the settings still work for this session */ }
  }
  function scheduleSave() {
    dirty = true;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, SAVE_DELAY);
  }

  function apply(persist) {
    if (styleEl) styleEl.textContent = cssText();
    if (persist) scheduleSave();
    if (started) afterChange();
    updateUi();
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Profiles (group L), the rule of each server and the schedule (group M)
     --------------------------------------------------------------------------------------------------------------- */
  function profileById(id) {
    var i;
    for (i = 0; i < profiles.length; i++) if (profiles[i].id === id) return profiles[i];
    return null;
  }
  function ruleById(id) {
    var i;
    for (i = 0; i < sched.length; i++) if (sched[i].id === id) return sched[i];
    return null;
  }
  function newId(prefix) {
    var id;
    do { id = prefix + Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 5); } while (profileById(id) || ruleById(id));
    return id;
  }
  /* the settings a profile owns: everything for l = 1, everything but the look for l = 0 (so applying it leaves your colours alone) */
  function profileKeys(p) {
    return ITEMS.filter(function (it) { return p.l || LOOK_KEYS.indexOf(it.id) === -1; }).map(function (it) { return it.id; });
  }
  function snapshot(look) {
    var s = {};
    profileKeys({ l: look ? 1 : 0 }).forEach(function (k) { if (state[k] !== undefined) s[k] = state[k]; });
    return s;
  }
  function profileActive(p) {
    return profileKeys(p).every(function (k) {
      if (p.s[k] === undefined && KEEP_KEYS.indexOf(k) !== -1) return true;
      return (state[k] !== undefined ? state[k] : DEFAULTS[k]) === (p.s[k] !== undefined ? p.s[k] : DEFAULTS[k]);
    });
  }
  function profileInfo(p) {
    var n = Object.keys(p.s).length;
    return (p.l ? "с цвят, шрифт и форма" : "само ефекти и вид") + " · " + (n ? n + (n === 1 ? " настройка" : " настройки") : "всичко по подразбиране");
  }

  function pilotLoad(saved) {
    var b = saved[PILOT_KEY] ? +saved[PILOT_KEY].b : 0;
    cleanNames(saved[PM_KEY]).forEach(function (id) { if (BY_ID[id]) PILOT.mine[id] = 1; });
    if (b === 1 || b === 2 || b === 3 || b === 4) PILOT.base = b;
  }

  function rememberUndo() { lastUndo = { state: copy(state), profiles: copy(profiles), touched: profilesTouched, servers: copy(servers), sched: copy(sched) }; }
  function undo() {
    if (!lastUndo) return;
    state = lastUndo.state; profiles = lastUndo.profiles; profilesTouched = lastUndo.touched; servers = lastUndo.servers; sched = lastUndo.sched;
    lastUndo = null;
    changedLists();
    apply(true);
  }
  /* the lists (profiles, servers, schedule) changed: save, redraw what shows them, and let the layers follow */
  function changedLists() {
    scheduleSave();
    refreshLayers(true);
    if (styleEl) styleEl.textContent = cssText();
    renderProfiles();
    renderRules();
    updateUi();
  }

  function applyProfile(p) {
    rememberUndo();
    profileKeys(p).forEach(function (k) { if (p.s[k] !== undefined) { state[k] = p.s[k]; pilotMine(k); } else if (KEEP_KEYS.indexOf(k) === -1) delete state[k]; });
    apply(true);
    toast("CYBERNETIC: профил „" + p.n + "“ е приложен.", [{ label: "Върни", run: undo }], 8000);
  }
  /* a profile with the same name (any case) is replaced, so saving twice does not pile up copies */
  function saveProfile(name, look) {
    var n = cleanName(name), key = n.toLowerCase(), p = null, i;
    if (!n) return null;
    for (i = 0; i < profiles.length; i++) if (profiles[i].n.toLowerCase() === key) { p = profiles[i]; break; }
    if (!p) {
      if (profiles.length >= MAX_PROFILES) return null;
      p = { id: newId("p"), n: n, s: {}, l: 0 };
      profiles.push(p);
    }
    p.l = look ? 1 : 0;
    p.s = snapshot(p.l);
    profilesTouched = true;
    changedLists();
    return p;
  }
  function overwriteProfile(p) { p.s = snapshot(p.l); profilesTouched = true; changedLists(); }
  function deleteProfile(id) {
    var i, p = null;
    for (i = 0; i < profiles.length; i++) if (profiles[i].id === id) { p = profiles[i]; break; }
    if (!p) return;
    profiles.splice(i, 1);
    delStack.push({ p: p, i: i });
    if (delStack.length > MAX_PROFILES) delStack.shift();
    if (lastUndo) lastUndo.profiles = lastUndo.profiles.filter(function (x) { return x.id !== id; });   /* "Върни" of something else must not bring it back */
    profilesTouched = true;
    changedLists();
    toast("CYBERNETIC: профил „" + p.n + "“ е изтрит.", [{ label: "Отмени", run: function () { undoDelete(p.id); } }], 20000);
  }
  /* back to where it was in the list */
  function undoDelete(id) {
    var k, d;
    for (k = delStack.length - 1; k >= 0; k--) if (delStack[k].p.id === id) break;
    if (k < 0 || !started) return;
    d = delStack[k];
    if (profiles.length >= MAX_PROFILES) { toast("CYBERNETIC: няма място, профилите вече са " + MAX_PROFILES + ".", null, 5000); return; }
    delStack.splice(k, 1);
    if (profileById(id)) { renderProfiles(); return; }
    profiles.splice(Math.min(d.i, profiles.length), 0, d.p);
    if (lastUndo && !lastUndo.profiles.some(function (x) { return x.id === id; })) lastUndo.profiles.splice(Math.min(d.i, lastUndo.profiles.length), 0, copy(d.p));
    profilesTouched = true;
    changedLists();
    toast("CYBERNETIC: профил „" + d.p.n + "“ е върнат.", null, 4000);
  }
  function restoreSeeds() {
    SEEDS.forEach(function (s) { if (!profileById(s.id) && profiles.length < MAX_PROFILES) profiles.push(copy(s)); });
    profilesTouched = true;
    changedLists();
  }

  /* ---- the server: Discord's address is /channels/<server id>/<channel id> (and /channels/@me/... for private messages) ---- */
  function guildId() {
    var m = null;
    try { m = /^\/channels\/(\d{5,25})(?:\/|$)/.exec(win.location.pathname || ""); } catch (e) { m = null; }
    return m ? m[1] : "";
  }
  /* the name for a new rule: the header of the channel list when it can be found, else the end of the number. It is only a label and can be edited. */
  function guildLabel(id) {
    var e, t = "";
    try {
      e = doc.querySelector('[class*="sidebar_"] [class*="headerContent_"]');
      t = e ? cleanName(e.textContent) : "";
    } catch (x) { t = ""; }
    return t || "Сървър …" + String(id).slice(-4);
  }
  function addServerRule() {
    var g = guildId(), base = state["cyb-scheme"] !== undefined ? state["cyb-scheme"] : 1;
    if (!g || servers[g] || Object.keys(servers).length >= MAX_SERVERS) return false;
    servers[g] = { n: guildLabel(g), s: base === 2 ? 3 : 2 };      /* a scheme other than yours, so the rule shows at once; change it in the list */
    changedLists();
    return true;
  }
  function setServerScheme(g, s) {
    if (!servers[g] || !valid(BY_ID["cyb-scheme"], s)) return;
    servers[g].s = s;
    if (s === 5) servers[g].h = typeof servers[g].h === "number" ? servers[g].h : (typeof state["cyb-hue"] === "number" ? state["cyb-hue"] : 200); else delete servers[g].h;
    changedLists();
  }
  function removeServerRule(g) { delete servers[g]; changedLists(); }

  /* ---- the schedule: a window of the day (it may cross midnight) in which a profile is a layer above your settings ---- */
  function nowDate() { return typeof host.now === "function" ? host.now() : new Date(); }       /* host.now: a test hook, so the clock can be set */
  function minutes(t) { return parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(3, 5), 10); }
  function inWindow(f, t, now) {
    var a = minutes(f), b = minutes(t);
    if (a === b) return true;
    return a < b ? (now >= a && now < b) : (now >= a || now < b);
  }
  function scheduleNow(d) {
    var now = d.getHours() * 60 + d.getMinutes(), i, r, p;
    for (i = 0; i < sched.length; i++) {
      r = sched[i];
      p = r.on ? profileById(r.p) : null;
      if (p && inWindow(r.f, r.t, now)) return { rule: r, profile: p };
    }
    return null;
  }
  function addSchedRule() {
    var p = profiles[0];
    if (!p || sched.length >= MAX_RULES) return false;
    sched.push({ id: newId("r"), f: "22:00", t: "07:00", p: p.id, on: 1 });
    changedLists();
    return true;
  }
  function removeSchedRule(id) { sched = sched.filter(function (r) { return r.id !== id; }); changedLists(); }

  /* ---- the layers: what the schedule and the server put above your choices (never into them) ---- */
  function computeLayers(g) {
    var o = {}, why = {}, sc = scheduleNow(nowDate()), sv = g && servers[g] ? servers[g] : null;
    /* the schedule owns only what its profile sets (the lock note says "каквото сменя"): the rest stays yours, so a profile that
       does not mention the orbit does not turn it back on at night. (Applying a profile by hand is exact: it also clears what it does not set.) */
    if (sc) profileKeys(sc.profile).forEach(function (k) { if (sc.profile.s[k] !== undefined) { o[k] = sc.profile.s[k]; why[k] = "sched"; } });
    if (sv) {
      o["cyb-scheme"] = sv.s; why["cyb-scheme"] = "server";
      if (sv.s === 5 && typeof sv.h === "number") { o["cyb-hue"] = sv.h; why["cyb-hue"] = "server"; }
    }
    return { o: o, why: why, sched: sc, server: sv };
  }
  /* runs once a second (with the button check) and after every change of a list; quiet = do not run the rules that depend on a setting (at the start) */
  function refreshLayers(quiet) {
    var g = guildId(), r = computeLayers(g), before = JSON.stringify([ovl, ovlWhy]), guildChanged = g !== curGuild;
    curGuild = g;
    ovlSched = r.sched; ovlServer = r.server;
    ovl = r.o; ovlWhy = r.why;
    if (JSON.stringify([ovl, ovlWhy]) !== before) {
      if (styleEl) styleEl.textContent = cssText();
      if (started && !quiet) afterChange();
      updateUi();
    } else if (guildChanged || ui) {
      renderRuleStatus();
    }
  }

  /* ---- export and import as one line of text ---- */
  function hash32(str) {
    var h = 2166136261, i;
    for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return ("00000000" + h.toString(16)).slice(-8);
  }
  function toB64(s) {
    var bytes = new win.TextEncoder().encode(s), bin = "", i;
    for (i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return win.btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function fromB64(b) {
    var bin, bytes, i;
    b = b.replace(/-/g, "+").replace(/_/g, "/");
    while (b.length % 4) b += "=";
    bin = win.atob(b);
    bytes = new Uint8Array(bin.length);
    for (i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new win.TextDecoder().decode(bytes);
  }
  function exportText() {
    var b = toB64(JSON.stringify({ v: 1, app: "CYBERNETIC", ver: VERSION, set: state, profiles: profiles, servers: servers, sched: sched }));
    return EXPORT_PREFIX + "." + b + "." + hash32(b);
  }
  /* whitespace is ignored (a chat breaks long lines), and so is anything around the text (quotes, a code block) */
  function parseImport(text) {
    var m = new RegExp(EXPORT_PREFIX + "\\.([A-Za-z0-9_-]+)\\.([0-9a-f]{8})").exec(String(text || "").replace(/\s+/g, "")), obj;
    if (!m) return { error: "Това не прилича на текст от CYBERNETIC: той започва с " + EXPORT_PREFIX + "." };
    if (hash32(m[1]) !== m[2]) return { error: "Текстът е повреден или не е цял (контролната сума не съвпада). Копирай го пак от начало докрай." };
    try { obj = JSON.parse(fromB64(m[1])); } catch (e) { return { error: "Текстът не може да се прочете." }; }
    if (!obj || typeof obj !== "object" || obj.app !== "CYBERNETIC" || obj.v !== 1) return { error: "Текстът е от друга версия на плъгина или не е на CYBERNETIC." };
    return { ok: true, ver: String(obj.ver || "").slice(0, 12), set: cleanState(obj.set), profiles: cleanProfiles(obj.profiles), servers: cleanServers(obj.servers), sched: cleanSched(obj.sched) };
  }
  function importText(text) {
    var r = parseImport(text);
    if (!r.ok) return r;
    rememberUndo();
    state = r.set; profiles = r.profiles; profilesTouched = true; servers = r.servers; sched = r.sched;
    PILOT.mine = {}; PILOT.down = 0;
    changedLists();
    apply(true);
    toast("CYBERNETIC: внесох " + Object.keys(r.set).length + " настройки, " + r.profiles.length + " профила, " + Object.keys(r.servers).length + " правила за сървъри и " + r.sched.length + " за график.", [{ label: "Върни", run: undo }], 15000);
    return r;
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Look of the button and the panel. Everything is scoped by an id or an attribute and uses no underscores in class
     names, so no rule of the theme (they match [class*="name_"]) can touch it. Every colour reads the theme's palette and
     falls back to the default scheme, so the panel also works when the theme is off.
     --------------------------------------------------------------------------------------------------------------- */
  function css() {
    var P = "#" + PANEL_ID, B = "[" + BTN_ATTR + "]", out = [];
    var MONO = 'var(--cyb-font-mono,"JetBrains Mono",ui-monospace,Consolas,monospace)';
    function r(sel, body) { out.push(sel + "{" + body + "}"); }

    /* the button in the title bar (it sits inside Discord's drag region, so it must opt out of dragging to get clicks) */
    r(B, "-webkit-app-region:no-drag;position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;box-sizing:border-box;width:var(--cyb-btn-w,28px);height:var(--cyb-btn-h,28px);margin:var(--cyb-btn-m,0);padding:0;border:0;border-radius:var(--cyb-btn-r,4px);background:transparent;color:var(--cyb-btn-c,#9AA8B8);cursor:pointer;outline:0");
    r(B + " svg", "display:block;width:var(--cyb-btn-i,20px);height:var(--cyb-btn-i,20px);pointer-events:none");
    r(B + ":hover," + B + '[aria-expanded="true"]', "color:var(--cyb-cyan,#00F0FF);background:color-mix(in srgb,var(--cyb-cyan,#00F0FF) 12%,transparent)");
    r(B + ":focus-visible", "outline:2px solid var(--cyb-cyan,#00F0FF);outline-offset:1px");
    /* last resort when the title bar's icon group cannot be found: the button floats at the top right, left of the window buttons */
    r(B + "[" + FLOAT_ATTR + "]", "position:fixed;top:2px;right:244px;z-index:2147482000;background:var(--cyb-void,#07090D);border:1px solid color-mix(in srgb,var(--cyb-cyan,#00F0FF) 38%,transparent)");
    r(":where(#" + CUR_ID + ")", "position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;pointer-events:none");   /* zero specificity: the theme's own rules (section 5d) win, this only keeps the layer harmless without them */

    /* the panel */
    var VARS = [
      "--c-void:var(--cyb-void,#07090D)", "--c-panel:var(--cyb-panel,#0D1117)", "--c-raised:var(--cyb-raised,#131A24)",
      "--c-cyan:var(--cyb-cyan,#00F0FF)", "--c-warn:var(--cyb-warning,#FFB020)", "--c-text:var(--cyb-text,#D6E4F0)", "--c-muted:var(--cyb-muted,#6B7F95)",
      "--c-strong:color-mix(in srgb,var(--c-text) 72%,#fff)", "--c-dim:color-mix(in srgb,var(--c-muted) 78%,var(--c-text))",
      "--c-line:color-mix(in srgb,var(--c-cyan) 16%,transparent)", "--c-line2:color-mix(in srgb,var(--c-cyan) 38%,transparent)"
    ];
    var HUDS = "#" + HUD_ID + ",#" + PICKHUD_ID;
    function H(suffix) { return HUDS.split(",").map(function (h2) { return h2 + suffix; }).join(","); }           /* a rule for something inside both bars */
    r(P, VARS.concat([
      "-webkit-app-region:no-drag", "color-scheme:dark", "position:fixed", "z-index:2147482000", "top:44px", "right:12px", "width:min(420px,calc(100vw - 24px))", "max-height:calc(100vh - 56px)",
      "display:flex", "flex-direction:column", "margin:0", "padding:0", "overflow:hidden", "box-sizing:border-box",
      "background:var(--c-panel)", "color:var(--c-text)", "border:1px solid var(--c-line2)", "border-top-color:var(--c-cyan)", "border-radius:4px",
      "box-shadow:0 14px 40px rgba(0,0,0,.65),0 0 26px -10px color-mix(in srgb,var(--c-cyan) 55%,transparent)",
      'font-family:var(--cyb-font-ui,Rajdhani,"Exo 2",system-ui,sans-serif)', "font-size:14px", "line-height:1.4", "font-weight:500", "letter-spacing:.01em", "text-transform:none", "text-align:left"
    ]).join(";"));
    r(P + " *," + P + " *::before," + P + " *::after", "box-sizing:border-box");
    r(P + "::before," + P + "::after", 'content:"";position:absolute;z-index:2;width:12px;height:12px;pointer-events:none;border:1px solid var(--c-cyan);opacity:.85');
    r(P + "::before", "left:0;top:0;border-right:0;border-bottom:0");
    r(P + "::after", "right:0;bottom:0;border-left:0;border-top:0");
    r(P + ":focus", "outline:0");
    r(P + " button," + P + " input," + P + " select," + P + " textarea," + P + " summary", "font-family:inherit");
    r(P + " button:focus-visible," + P + " input:focus-visible," + P + " select:focus-visible," + P + " textarea:focus-visible," + P + " summary:focus-visible", "outline:2px solid var(--c-cyan);outline-offset:2px");

    r(P + " .cyb-ui-head", "display:flex;align-items:center;gap:10px;flex:none;padding:10px 12px 10px 14px;border-bottom:1px solid var(--c-line)");
    r(P + " .cyb-ui-mark", "position:relative;flex:none;width:14px;height:14px;border:1px solid var(--c-cyan);border-radius:2px;box-shadow:0 0 10px -3px var(--c-cyan)");
    r(P + " .cyb-ui-title", "flex:1;min-width:0;font-weight:700;font-size:15px;letter-spacing:.2em;text-transform:uppercase;color:var(--c-strong)");
    r(P + " .cyb-ui-ver", "font:500 11px/1 " + MONO + ";color:var(--c-dim);border:1px solid var(--c-line2);padding:2px 6px;border-radius:2px");
    r(P + " .cyb-ui-x", "width:26px;height:26px;padding:0;border:0;border-radius:3px;background:transparent;color:var(--c-dim);cursor:pointer;font-size:13px;line-height:1");
    r(P + " .cyb-ui-x:hover", "color:var(--c-cyan);background:color-mix(in srgb,var(--c-cyan) 12%,transparent)");
    r(P + " .cyb-ui-body", "flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;display:grid;gap:10px;align-content:start;padding:12px 14px 14px");

    r(P + " .cyb-ui-note", "padding:8px 10px;border:1px solid var(--c-line2);border-radius:3px;font-size:13px;line-height:1.35;background:color-mix(in srgb,var(--c-cyan) 9%,var(--c-panel))");
    r(P + " .cyb-ui-warn", "border-color:var(--c-warn);background:color-mix(in srgb,var(--c-warn) 12%,var(--c-panel))");
    r(P + " .cyb-ui-presets", "display:flex;flex-wrap:wrap;align-items:center;gap:6px");
    r(P + " .cyb-ui-cap", "margin-right:2px;font-weight:700;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--c-dim)");
    r(P + " .cyb-ui-chip," + P + " .cyb-ui-auto," + HUDS.split(",").map(function (h2) { return h2 + " .cyb-ui-chip"; }).join(","), "padding:4px 9px;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-raised);color:var(--c-strong);font-weight:700;font-size:11.5px;line-height:1.3;letter-spacing:.1em;text-transform:uppercase;cursor:pointer");
    r(P + " .cyb-ui-chip:hover," + P + " .cyb-ui-auto:hover," + HUDS.split(",").map(function (h2) { return h2 + " .cyb-ui-chip:hover"; }).join(","), "border-color:var(--c-cyan);color:var(--c-cyan)");
    r(P + ' .cyb-ui-chip[aria-pressed="true"]', "border-color:var(--c-cyan);background:color-mix(in srgb,var(--c-cyan) 16%,var(--c-raised));color:var(--c-cyan)");

    r(P + " .cyb-ui-group", "border:1px solid var(--c-line);border-radius:3px;background:color-mix(in srgb,var(--c-raised) 50%,transparent)");
    r(P + " .cyb-ui-group>summary", "display:flex;align-items:center;gap:8px;padding:8px 12px;list-style:none;cursor:pointer;user-select:none;font-weight:700;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--c-strong)");
    r(P + " .cyb-ui-group>summary::-webkit-details-marker", "display:none");
    r(P + " .cyb-ui-group>summary b", "font:700 12px/1 " + MONO + ";letter-spacing:0;color:var(--c-cyan)");
    r(P + " .cyb-ui-group>summary::after", 'content:"+";margin-left:auto;font:700 14px/1 ' + MONO + ";color:var(--c-dim)");
    r(P + " .cyb-ui-group[open]>summary::after", 'content:"\\2212"');
    r(P + " .cyb-ui-rows", "padding:0 12px 4px");

    r(P + " .cyb-ui-row", "display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:12px;row-gap:6px;padding:9px 0;border-top:1px solid var(--c-line)");
    r(P + " .cyb-ui-row:first-child", "border-top:0");
    r(P + " .cyb-ui-main", "display:grid;gap:1px;min-width:0;cursor:pointer");
    r(P + " .cyb-ui-t", "font-weight:700;color:var(--c-strong)");
    r(P + " .cyb-ui-h", "font-size:12.5px;line-height:1.35;color:var(--c-dim)");
    r(P + " .cyb-ui-inert .cyb-ui-main", "opacity:.5");

    r(P + " .cyb-ui-sw", "position:relative;flex:none;width:44px;height:22px;padding:0;border:1px solid var(--c-line2);border-radius:11px;background:var(--c-void);cursor:pointer;box-shadow:none");
    r(P + " .cyb-ui-knob", "position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:50%;background:var(--c-dim);transition:transform .14s ease-out,background .14s");
    r(P + ' .cyb-ui-sw[aria-checked="true"]', "border-color:var(--c-cyan);background:color-mix(in srgb,var(--c-cyan) 22%,var(--c-void));box-shadow:0 0 12px -4px var(--c-cyan)");
    r(P + ' .cyb-ui-sw[aria-checked="true"] .cyb-ui-knob', "transform:translateX(22px);background:var(--c-cyan)");

    r(P + " .cyb-ui-out", "min-width:4ch;text-align:right;font:500 13px/1 " + MONO + ";color:var(--c-cyan)");
    r(P + " .cyb-ui-rng", "grid-column:1 / -1;-webkit-appearance:none;appearance:none;width:100%;height:20px;margin:0;padding:0;background:transparent;cursor:pointer");
    r(P + " .cyb-ui-rng::-webkit-slider-runnable-track", "height:3px;background:var(--c-line2);border-radius:2px");
    r(P + " .cyb-ui-rng::-webkit-slider-thumb", "-webkit-appearance:none;appearance:none;width:14px;height:14px;margin-top:-5.5px;background:var(--c-cyan);border:2px solid var(--c-void);border-radius:2px;box-shadow:0 0 8px var(--c-cyan)");

    r(P + " .cyb-ui-col", "display:flex;align-items:center;gap:8px");
    r(P + " .cyb-ui-tag", "min-width:6ch;text-align:right;font:500 11px/1 " + MONO + ";color:var(--c-dim)");
    r(P + " .cyb-ui-pick", "width:38px;height:24px;padding:0;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-void);cursor:pointer");
    r(P + " .cyb-ui-pick::-webkit-color-swatch-wrapper", "padding:2px");
    r(P + " .cyb-ui-pick::-webkit-color-swatch", "border:0;border-radius:2px");

    r(P + " .cyb-ui-schemes", "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-width:0;margin:8px 0 6px;padding:0;border:0");
    r(P + " .cyb-ui-schemes legend", "position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%)");
    r(P + " .cyb-ui-scheme", "position:relative;display:grid;gap:6px;min-width:0;padding:8px 10px 9px;border:1px solid var(--c-line);border-radius:4px;background:var(--c-raised);cursor:pointer");
    r(P + " .cyb-ui-scheme:hover", "border-color:var(--c-line2)");
    r(P + " .cyb-ui-scheme input", "position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer");
    r(P + " .cyb-ui-scheme:has(input:checked)", "border-color:var(--c-cyan);box-shadow:0 0 0 1px var(--c-cyan),0 0 16px -6px var(--c-cyan)");
    r(P + " .cyb-ui-scheme:has(input:focus-visible)", "outline:2px solid var(--c-cyan);outline-offset:2px");
    r(P + " .cyb-ui-sn", "font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--c-strong)");
    r(P + " .cyb-ui-ss", "font-size:12px;color:var(--c-dim)");
    r(P + " .cyb-ui-strip", "display:flex;height:18px;overflow:hidden;border:1px solid var(--c-line);border-radius:2px");
    r(P + " .cyb-ui-strip i", "flex:1");
    r(P + " .cyb-ui-strip i.w", "flex:2");
    r(P + " .cyb-ui-foot", "display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px");
    r(P + " .cyb-ui-small", "font-size:12.5px;color:var(--c-dim)");
    r(P + " .cyb-ui-diag", "border-top:1px solid var(--c-line);padding-top:8px");
    r(P + " .cyb-ui-diag>summary", "cursor:pointer;list-style:none;font-size:12.5px;color:var(--c-dim);user-select:none");
    r(P + " .cyb-ui-diag>summary::-webkit-details-marker", "display:none");
    r(P + " .cyb-ui-diag[open]>summary", "margin-bottom:8px");
    r(P + " .cyb-ui-ta", "display:block;width:100%;min-height:120px;resize:vertical;margin:8px 0;padding:8px;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-void);color:var(--c-text);white-space:pre;overflow:auto;font:500 11px/1.4 " + MONO);

    /* the short message (welcome, or "could not find the place") */
    r("#" + TOAST_ID, '-webkit-app-region:no-drag;position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:2147482100;box-sizing:border-box;max-width:min(560px,calc(100vw - 32px));margin:0;padding:10px 14px;' +
      'background:var(--cyb-panel,#0D1117);color:var(--cyb-text,#D6E4F0);border:1px solid color-mix(in srgb,var(--cyb-cyan,#00F0FF) 55%,transparent);border-top-color:var(--cyb-cyan,#00F0FF);border-radius:4px;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.6),0 0 22px -10px var(--cyb-cyan,#00F0FF);font:500 14px/1.4 var(--cyb-font-ui,Rajdhani,"Exo 2",system-ui,sans-serif);letter-spacing:.01em;text-transform:none;text-align:left;cursor:pointer');


    /* the four tool groups */
    r(P + " .cyb-ui-rows>.cyb-ui-small," + P + " .cyb-ui-rows>.cyb-ui-kv", "margin:8px 0 4px");
    r(P + " .cyb-ui-kv", "font-weight:700;color:var(--c-strong)");
    r(P + " .cyb-ui-btns", "display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0");
    r(P + " .cyb-ui-chip:disabled", "opacity:.5;cursor:default");
    r(P + " .cyb-ui-chip[hidden]", "display:none");
    r(P + " .cyb-ui-hr", "border:0;border-top:1px solid var(--c-line);margin:12px 0 6px");
    r(P + " .cyb-ui-list", "display:grid;gap:4px;margin:6px 0;padding:0;list-style:none");
    r(P + " .cyb-ui-list li", "padding:6px 8px;border:1px solid var(--c-line);border-radius:3px;font-size:13px;line-height:1.35");
    r(P + " .cyb-ui-list .cyb-ui-ok", "border-color:color-mix(in srgb,var(--cyb-online,#B6FF3C) 55%,transparent)");
    r(P + " .cyb-ui-list .cyb-ui-bad", "border-color:var(--c-warn);background:color-mix(in srgb,var(--c-warn) 12%,var(--c-panel))");
    r(P + " .cyb-ui-tbl", "width:100%;margin:6px 0;border-collapse:collapse;font:500 12px/1.3 " + MONO);
    r(P + " .cyb-ui-tbl th," + P + " .cyb-ui-tbl td", "padding:4px 6px;text-align:right;border-top:1px solid var(--c-line)");
    r(P + " .cyb-ui-tbl th:first-child", "text-align:left;font-family:inherit;font-weight:700;color:var(--c-strong)");
    r(P + " .cyb-ui-tbl thead th", "border-top:0;color:var(--c-dim);font-weight:500;font-family:inherit");
    r(P + " .cyb-ui-steps", "display:grid;gap:3px;margin:6px 0;padding:0;list-style:none");
    r(P + " .cyb-ui-steps li", "display:grid;grid-template-columns:2ch minmax(0,1fr) auto auto;align-items:center;gap:8px;padding:3px 6px;border:1px solid transparent;border-radius:3px;font-size:13px");
    r(P + " .cyb-ui-steps li.cur", "border-color:var(--c-cyan)");
    r(P + " .cyb-ui-steps .st", "font:500 11px/1 " + MONO + ";color:var(--c-dim)");
    r(P + " .cyb-ui-steps .st.ok", "color:var(--cyb-online,#B6FF3C)");
    r(P + " [hidden]," + P + " .cyb-ui-ta[hidden]", "display:none!important");

    /* 1.5: a choice (a row of buttons), the hue slider, rows held by a server or the schedule, the profiles and the rules */
    r(P + " .cyb-ui-seg", "grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:6px;min-width:0;margin:2px 0 0;padding:0;border:0");
    r(P + " .cyb-ui-seg legend", "position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%)");
    r(P + " .cyb-ui-opt", "position:relative;padding:5px 10px;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-raised);color:var(--c-strong);font-weight:700;font-size:12px;line-height:1.3;letter-spacing:.06em;cursor:pointer;user-select:none");
    r(P + " .cyb-ui-opt:hover", "border-color:var(--c-cyan);color:var(--c-cyan)");
    r(P + " .cyb-ui-opt input", "position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer");
    r(P + " .cyb-ui-opt:has(input:checked)", "border-color:var(--c-cyan);background:color-mix(in srgb,var(--c-cyan) 16%,var(--c-raised));color:var(--c-cyan)");
    r(P + " .cyb-ui-opt:has(input:focus-visible)", "outline:2px solid var(--c-cyan);outline-offset:2px");
    r(P + " .cyb-ui-opt:has(input:disabled)", "opacity:.5;cursor:default");
    r(P + " .cyb-ui-hue::-webkit-slider-runnable-track", "height:6px;border-radius:3px;background:linear-gradient(to right,hsl(0 85% 62%),hsl(60 85% 58%),hsl(120 70% 52%),hsl(180 85% 52%),hsl(240 85% 66%),hsl(300 80% 64%),hsl(360 85% 62%))");
    r(P + " .cyb-ui-hue::-webkit-slider-thumb", "margin-top:-4px");
    r(P + " .cyb-ui-locked .cyb-ui-main," + P + " .cyb-ui-locked .cyb-ui-rng," + P + " .cyb-ui-locked .cyb-ui-sw", "opacity:.55");
    r(P + " .cyb-ui-lock", "font-size:12px;line-height:1.35;color:var(--c-warn)");
    r(P + " .cyb-ui-lock.cyb-ui-bypilot", "color:var(--c-cyan)");
    r(P + " .cyb-ui-pilot", "display:flex;flex-direction:column;gap:3px;margin:6px 0 8px");
    r(P + " .cyb-ui-plist," + P + " .cyb-ui-rlist", "display:grid;gap:4px;margin:6px 0;padding:0;list-style:none");
    r(P + " .cyb-ui-prow," + P + " .cyb-ui-rrow", "display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:6px 8px;border:1px solid var(--c-line);border-radius:3px;font-size:13px;line-height:1.35");
    r(P + " .cyb-ui-rrow.here", "border-color:var(--c-cyan)");
    r(P + " .cyb-ui-pname", "flex:1 1 9em;min-width:0;display:grid;gap:1px");
    r(P + " .cyb-ui-pname b", "color:var(--c-strong)");
    r(P + " .cyb-ui-pname span", "font-size:12px;color:var(--c-dim)");
    r(P + " .cyb-ui-in", "min-width:0;padding:4px 6px;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-void);color:var(--c-text);font-size:13px;line-height:1.3");
    r(P + " .cyb-ui-grow", "flex:1 1 8em");
    r(P + " .cyb-ui-in[type=time]", "width:6.2em");
    r(P + " .cyb-ui-rrow .cyb-ui-rng", "flex:1 1 100%;width:100%");
    r(P + " .cyb-ui-chk", "display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--c-dim);cursor:pointer");
    r(P + " .cyb-ui-chk input", "margin:0;accent-color:var(--c-cyan)");
    r(P + " .cyb-ui-status", "margin:4px 0;font-size:12.5px;line-height:1.35;color:var(--c-dim)");
    r(P + " .cyb-ui-status.bad", "color:var(--c-warn)");
    r(P + " .cyb-ui-status.ok", "color:var(--cyb-online,#B6FF3C)");
    r(P + " .cyb-ui-here", "font:700 11px/1 " + MONO + ";color:var(--c-cyan)");
    /* 2.8.0: the picture behind the chat */
    r(P + " .cyb-ui-wall", "display:grid;gap:6px;margin:6px 0 4px");
    r(P + " .cyb-ui-wallrow", "display:flex;align-items:center;gap:10px;min-width:0");
    r(P + " .cyb-ui-wallrow .cyb-ui-small", "min-width:0;overflow-wrap:anywhere");
    r(P + " .cyb-ui-wallpic", "flex:none;width:128px;height:72px;object-fit:cover;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-void)");
    r(P + " .cyb-ui-wall .cyb-ui-btns", "margin:0");
    r(P + " .cyb-ui-sw.cyb-ui-sw-sm", "width:36px;height:18px;border-radius:9px");
    r(P + " .cyb-ui-sw-sm .cyb-ui-knob", "left:2px;top:2px;width:12px;height:12px");
    r(P + ' .cyb-ui-sw-sm[aria-checked="true"] .cyb-ui-knob', "transform:translateX(18px)");

    /* the bars of "Show element" and of the tour: fixed near the top, under the title bar, and never in the way of a click elsewhere */
    r(HUDS, VARS.concat([
      "-webkit-app-region:no-drag", "position:fixed", "top:44px", "left:50%", "transform:translateX(-50%)", "z-index:2147482100", "box-sizing:border-box", "width:min(560px,calc(100vw - 32px))",
      "margin:0", "padding:10px 14px", "display:grid", "gap:6px", "background:var(--c-panel)", "color:var(--c-text)", "border:1px solid var(--c-line2)", "border-top-color:var(--c-cyan)", "border-radius:4px",
      "box-shadow:0 10px 30px rgba(0,0,0,.6),0 0 22px -10px var(--c-cyan)",
      'font-family:var(--cyb-font-ui,Rajdhani,"Exo 2",system-ui,sans-serif)', "font-size:14px", "line-height:1.4", "font-weight:500", "letter-spacing:.01em", "text-transform:none", "text-align:left"
    ]).join(";"));
    r(H(" *"), "box-sizing:border-box");
    r(HUDS, "pointer-events:none");
    r(H(" .cyb-ui-chip"), "pointer-events:auto");
    r("#" + HUD_ID + ".cyb-ui-slim", "pointer-events:auto;cursor:pointer;top:4px;width:auto;max-width:min(560px,calc(100vw - 32px));padding:3px 12px;border-radius:12px;display:block;box-shadow:0 2px 10px rgba(0,0,0,.5)");
    r("#" + HUD_ID + ".cyb-ui-slim .cyb-ui-hudt,#" + HUD_ID + ".cyb-ui-slim .cyb-ui-hudh,#" + HUD_ID + ".cyb-ui-slim .cyb-ui-btns", "display:none");
    r("#" + HUD_ID + ".cyb-ui-slim .cyb-ui-hudm", "font-size:12px;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis");
    r(H(" .cyb-ui-hudt"), "font-weight:700;color:var(--c-strong)");
    r(H(" .cyb-ui-hudh"), "font-size:13px;color:var(--c-dim)");
    r(H(" .cyb-ui-hudm"), "font-size:13px;color:var(--cyb-online,#B6FF3C)");
    r(H(" .cyb-ui-btns"), "display:flex;flex-wrap:wrap;gap:6px");
    r("#" + PICKBOX_ID, "position:fixed;z-index:2147482050;pointer-events:none;box-sizing:border-box;border:2px solid var(--cyb-cyan,#00F0FF);background:color-mix(in srgb,var(--cyb-cyan,#00F0FF) 12%,transparent);box-shadow:0 0 0 1px rgba(0,0,0,.6)");
    r("#" + PICKBOX_ID + "[hidden]", "display:none");
    r("#" + TOAST_ID + " .cyb-ui-toastbar", "display:flex;gap:8px;margin-top:8px");
    r("#" + TOAST_ID + " .cyb-ui-toastbtn", "padding:4px 10px;border:1px solid color-mix(in srgb,var(--cyb-cyan,#00F0FF) 55%,transparent);border-radius:3px;background:var(--cyb-raised,#131A24);color:var(--cyb-cyan,#00F0FF);font-family:inherit;font-weight:700;font-size:12px;line-height:1.3;letter-spacing:.1em;text-transform:uppercase;cursor:pointer");

    /* group R (1.9.0): a dot on the title-bar button while a newer theme is known, and the two notes about an update. No animation. */
    r(B + "[data-cyb-update]::after", 'content:"";position:absolute;top:2px;right:2px;width:7px;height:7px;border-radius:50%;pointer-events:none;background:var(--cyb-online,#B6FF3C);box-shadow:0 0 0 2px var(--cyb-void,#07090D)');
    r(P + " .cyb-ui-upd", "display:flex;flex-wrap:wrap;align-items:center;gap:8px;border-color:var(--cyb-online,#B6FF3C);background:color-mix(in srgb,var(--cyb-online,#B6FF3C) 9%,var(--c-panel))");
    r(P + " .cyb-ui-upd>span", "flex:1 1 12em;min-width:0");

    /* 2.7.0: going back to an older version, and the question before every step back (it lies over everything, outside the panel) */
    var ASK = "#" + CONFIRM_ID;
    r(ASK, VARS.concat(["-webkit-app-region:no-drag", "color-scheme:dark", "position:fixed", "inset:0", "z-index:2147482600", "display:flex", "align-items:center",
      "justify-content:center", "box-sizing:border-box", "padding:16px", "background:rgba(3,5,8,.68)", 'font-family:var(--cyb-font-ui,Rajdhani,"Exo 2",system-ui,sans-serif)',
      "font-size:14px", "line-height:1.4", "font-weight:500", "letter-spacing:.01em", "text-transform:none", "text-align:left", "color:var(--c-text)"]).join(";"));
    r(ASK + " *", "box-sizing:border-box");
    r(ASK + " .cyb-ui-confirmbox", "width:min(440px,100%);max-height:100%;overflow:auto;padding:16px 18px;background:var(--c-panel);border:1px solid var(--c-line2);border-top-color:var(--c-warn);border-radius:4px;box-shadow:0 18px 50px rgba(0,0,0,.7)");
    r(ASK + " .cyb-ui-confirmh", "margin:0 0 8px;font-size:16px;font-weight:700;color:var(--c-strong)");
    r(ASK + " .cyb-ui-confirmt", "margin:0 0 6px");
    r(ASK + " .cyb-ui-btns", "display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:14px 0 0");
    r(ASK + " .cyb-ui-chip", "padding:6px 12px;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-raised);color:var(--c-strong);font-family:inherit;font-weight:700;font-size:12px;line-height:1.3;letter-spacing:.1em;text-transform:uppercase;cursor:pointer");
    r(ASK + " .cyb-ui-chip:hover", "border-color:var(--c-cyan);color:var(--c-cyan)");
    r(ASK + " .cyb-ui-chip:focus-visible", "outline:2px solid var(--c-cyan);outline-offset:2px");
    r(ASK + " .cyb-ui-chip.cyb-ui-confirmyes", "border-color:var(--c-warn);color:var(--c-warn)");
    r(ASK + " .cyb-ui-chip.cyb-ui-confirmyes:hover", "background:color-mix(in srgb,var(--c-warn) 14%,var(--c-raised))");

    try { cssDiag(out, P, MONO); } catch (e0) { /* the diagnostics go without their look */ }
    try { cssNew(out, P); } catch (e) { /* the classic panel does not need it */ }
    out.push("@media (prefers-reduced-motion:reduce){" + P + " .cyb-ui-knob{transition:none}}");
    r(P + "[hidden]," + P + " [hidden]", "display:none!important");   /* the panel's own display:flex must not defeat its hidden attribute */
    return out.join("\n");
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The panel
     --------------------------------------------------------------------------------------------------------------- */
  function el(tag, cls, text) {
    var e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function fmt(it, v) {
    var s = Number(v).toFixed(it.digits === undefined ? 2 : it.digits);
    if (s.indexOf(".") !== -1) s = s.replace(/\.0+$/, "");
    return s + (it.shown !== undefined ? it.shown : (it.unit || ""));
  }

  function applyPreset(p) {
    EFFECT_KEYS.forEach(function (k) { state[k] = p.set[k] !== undefined ? p.set[k] : DEFAULTS[k]; pilotMine(k); });
    apply(true);
  }
  function presetActive(p) {
    return EFFECT_KEYS.every(function (k) { return val(k) === (p.set[k] !== undefined ? p.set[k] : DEFAULTS[k]); });
  }
  /* forget every choice made in the panel: the theme goes back to what its file and Quick CSS say */
  function resetAll() {
    var before = { state: copy(state), mine: copy(PILOT.mine), down: PILOT.down };
    state = {};
    PILOT.mine = {}; PILOT.down = 0;
    resetUndo = null;
    if (Object.keys(before.state).length) { before.after = JSON.stringify(state); resetUndo = before; }
    apply(true);
    if (resetUndo && started) toast("CYBERNETIC: върнати са началните настройки.", [{ label: "Отмени", run: undoReset }], 20000);
  }
  /* the panel offers it only while nothing has been changed since */
  function canUndoReset() { return !!resetUndo && JSON.stringify(state) === resetUndo.after; }
  function undoReset() {
    var b = resetUndo;
    if (!b || !started) return;
    resetUndo = null;
    state = b.state; PILOT.mine = b.mine; PILOT.down = b.down;
    apply(true);
    toast("CYBERNETIC: настройките ти са върнати.", null, 4000);
  }

  function inertMap() {
    var off = {};
    var lite = liteNow(), still = lite || val("line-motion") === 0, hc = val("cyb-contrast") === 1;
    var atm = ["fx-nebula", "fx-dust", "fx-runner", "fx-roll", "atmos-strength", "roll-every"];
    if (lite) ["fx-idcard", "line-motion", "fx-scanlines", "scanline-opacity", "grid-opacity", "vignette"].concat(atm).forEach(function (k) { off[k] = 1; });
    if (hc) ["fx-switch", "fx-idcard", "wall-on", "wall-dim", "wall-blur", "fx-scanlines", "scanline-opacity", "grid-opacity", "vignette"].concat(atm).forEach(function (k) { off[k] = 1; });
    if (still) ["line-speed", "fx-burst", "fx-appear", "fx-boot", "fx-arrive", "fx-shock", "fx-switch", "fx-runner", "fx-roll", "roll-every"].forEach(function (k) { off[k] = 1; });
    if (lite || hc || still) off["fx-cursor"] = 1;
    if (val("cyb-scheme") !== 5) off["cyb-hue"] = 1;
    if (val("wall-on") !== 1) off["wall-dim"] = off["wall-blur"] = 1;
    return off;
  }
  /* held by a server's rule or by the schedule (the hue also when the scheme is held: it is only for scheme 5) */
  function lockedBy(id) { return ovlWhy[id] || (id === "cyb-hue" && ovlWhy["cyb-scheme"] ? ovlWhy["cyb-scheme"] : ""); }
  function lockText(id) {
    var w = lockedBy(id);
    if (w === "server") return "Заключено: на този сървър схемата е от правилото му (" + placeOf("M") + "). Другаде е твоята.";
    if (w === "sched" && ovlSched) return "Заключено до " + ovlSched.rule.t + ": график, профил „" + ovlSched.profile.n + "“ (" + placeOf("M") + "). После се връща твоето.";
    return "";
  }

  /* the line under a setting: why it is locked, or that the Autopilot holds it */
  function lockNote(node, id) {
    var lock = lockText(id), by = lock ? "" : pilotNote(id);
    setText(node, lock || by);
    node.classList.toggle("cyb-ui-bypilot", !!by);
  }

  /* a choice: a few values side by side as buttons (radio buttons underneath, so the arrow keys and a screen reader work). The fonts also
     get a seat for "none of these" that shows when the page's font is none of the offered ones, for instance one set in Quick CSS. */
  function buildChoice(it) {
    var row = el("div", "cyb-ui-row cyb-ui-choice"), main = el("div", "cyb-ui-main"), t = el("span", "cyb-ui-t", it.title), fs = el("fieldset", "cyb-ui-seg"), radios = {}, custom = null;
    t.id = "cyb-t-" + it.id;
    main.appendChild(t);
    if (it.hint) main.appendChild(el("span", "cyb-ui-h", it.hint));
    ui.locks[it.id] = el("span", "cyb-ui-lock");
    main.appendChild(ui.locks[it.id]);
    row.appendChild(main);
    fs.setAttribute("aria-labelledby", t.id);
    function seat(o, hidden) {
      var lab = el("label", "cyb-ui-opt"), inp = el("input");
      inp.type = "radio"; inp.name = "cyb-ui-o-" + it.id; inp.value = String(o.v); inp.id = "cyb-o-" + it.id + "-" + String(o.v).replace(/[^A-Za-z0-9_-]/g, "");
      if (hidden) { lab.hidden = true; inp.disabled = true; }
      else inp.addEventListener("change", function () { if (inp.checked) { state[it.id] = o.v; pilotMine(it.id); apply(true); } });
      lab.appendChild(inp); lab.appendChild(doc.createTextNode(o.label));
      fs.appendChild(lab);
      radios[String(o.v)] = inp;
      return lab;
    }
    it.options.forEach(function (o) { seat(o, false); });
    if (it.fonts) custom = seat({ v: "~custom", label: "Друг (от Quick CSS)" }, true);
    row.appendChild(fs);
    ui.rows[it.id] = row;
    ui.choices[it.id] = { radios: radios, custom: custom };
    return row;
  }

  function buildItem(it) {
    var id = "cyb-c-" + it.id;
    if (it.kind === "choice") return buildChoice(it);
    if (it.kind === "scheme") {
      var fs = el("fieldset", "cyb-ui-schemes"), wrap = el("div", "cyb-ui-schemewrap");
      ui.locks[it.id] = el("div", "cyb-ui-lock");
      wrap.appendChild(ui.locks[it.id]);
      wrap.appendChild(fs);
      fs.appendChild(el("legend", "", "Цветова схема"));
      SCHEMES.forEach(function (s) {
        var lab = el("label", "cyb-ui-scheme");
        var inp = el("input"); inp.type = "radio"; inp.name = "cyb-ui-scheme"; inp.value = String(s.n); inp.id = "cyb-c-scheme-" + s.n;
        inp.addEventListener("change", function () { if (inp.checked) { state["cyb-scheme"] = s.n; apply(true); } });
        var strip = el("span", "cyb-ui-strip"); strip.setAttribute("aria-hidden", "true");
        STRIP.forEach(function (role) {
          var i = el("i", role === "cyan" ? "w" : "");
          i.style.background = s.live ? "var(--s5-" + role + "," + s.pal[role] + ")" : s.pal[role];      /* scheme 5 shows the theme's own colours, so the strip follows the hue slider */
          strip.appendChild(i);
        });
        lab.appendChild(inp); lab.appendChild(strip);
        lab.appendChild(el("span", "cyb-ui-sn", s.n + " · " + s.name));
        lab.appendChild(el("span", "cyb-ui-ss", s.sub));
        fs.appendChild(lab);
        ui.schemes[s.n] = inp;
      });
      return wrap;
    }
    var row = el("div", "cyb-ui-row" + (it.kind === "range" ? " cyb-ui-range" : ""));
    ui.rows[it.id] = row;
    var main = el("label", "cyb-ui-main"); main.setAttribute("for", id);
    var t = el("span", "cyb-ui-t", it.title); t.id = "cyb-t-" + it.id; main.appendChild(t);
    if (it.hint) main.appendChild(el("span", "cyb-ui-h", it.hint));
    ui.locks[it.id] = el("span", "cyb-ui-lock");
    main.appendChild(ui.locks[it.id]);
    row.appendChild(main);
    if (it.kind === "switch") {
      var b = el("button", "cyb-ui-sw"); b.type = "button"; b.id = id; b.setAttribute("role", "switch"); b.setAttribute("aria-labelledby", t.id);
      b.appendChild(el("span", "cyb-ui-knob"));
      b.addEventListener("click", function () { state[it.id] = val(it.id) ? 0 : 1; pilotMine(it.id); apply(true); });
      row.appendChild(b); ui.switches[it.id] = b;
    } else if (it.kind === "range") {
      var o = el("output", "cyb-ui-out"); o.setAttribute("for", id);
      var r = el("input", "cyb-ui-rng" + (it.cls ? " " + it.cls : "")); r.type = "range"; r.id = id; r.min = String(it.min); r.max = String(it.max); r.step = String(it.step); r.setAttribute("aria-labelledby", t.id);
      r.addEventListener("input", function () {
        state[it.id] = parseFloat(r.value);
        pilotMine(it.id);
        if (it.selects) state["cyb-scheme"] = it.selects;          /* moving the hue slider is asking for scheme 5 */
        apply(true);
      });
      row.appendChild(o); row.appendChild(r); ui.ranges[it.id] = { input: r, out: o };
    } else if (it.kind === "colour") {
      var box = el("div", "cyb-ui-col");
      var tag = el("span", "cyb-ui-tag", "авто");
      var ci = el("input", "cyb-ui-pick"); ci.type = "color"; ci.id = id; ci.setAttribute("aria-labelledby", t.id);
      ci.addEventListener("input", function () { state[it.id] = ci.value.toUpperCase(); apply(true); });
      var ab = el("button", "cyb-ui-auto", "Авто"); ab.type = "button"; ab.setAttribute("aria-label", "Върни автоматичния цвят: " + it.title);
      ab.addEventListener("click", function () { state[it.id] = null; apply(true); });
      box.appendChild(tag); box.appendChild(ci); box.appendChild(ab); row.appendChild(box);
      ui.colours[it.id] = { input: ci, tag: tag, btn: ab };
    }
    return row;
  }

  function buildPanelClassic() {
    uiView = "classic";
    ui = newUi();
    panel = el("div", "cyb-ui-panel");
    panel.id = PANEL_ID;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "CYBERNETIC настройки");
    panel.tabIndex = -1;
    panel.hidden = true;

    var head = el("div", "cyb-ui-head");
    var mark = el("span", "cyb-ui-mark"); mark.setAttribute("aria-hidden", "true");
    var x = el("button", "cyb-ui-x", "✕"); x.type = "button"; x.setAttribute("aria-label", "Затвори настройките");
    x.addEventListener("click", function () { close(true); });
    head.appendChild(mark); head.appendChild(el("span", "cyb-ui-title", "CYBERNETIC")); head.appendChild(el("span", "cyb-ui-ver", "v" + VERSION));
    ui.viewBtn = chip("Нов вид", function () { setView("new"); });
    ui.viewBtn.className += " cyb-ui-viewbtn"; ui.viewBtn.title = "Новият панел: категории и търсене";
    head.appendChild(ui.viewBtn); head.appendChild(x);
    panel.appendChild(head);

    var body = el("div", "cyb-ui-body");
    ui.failNote = el("div", "cyb-ui-note cyb-ui-warn", "");
    ui.failNote.setAttribute("role", "status");
    ui.failNote.hidden = true;
    body.appendChild(ui.failNote);
    ui.warn = el("div", "cyb-ui-note cyb-ui-warn", "Темата CYBERNETIC не е включена, затова промените няма да се виждат. Включи я в раздела Themes на настройките.");
    ui.warn.setAttribute("role", "status");
    body.appendChild(ui.warn);
    ui.verWarn = el("div", "cyb-ui-note cyb-ui-warn", "");
    ui.verWarn.setAttribute("role", "status");
    ui.verWarn.hidden = true;
    body.appendChild(ui.verWarn);
    ui.updNote = el("div", "cyb-ui-note cyb-ui-upd", "");
    ui.updNote.setAttribute("role", "status");
    ui.updNote.appendChild(el("span", "", ""));
    ui.updNote.appendChild(chip("Обнови", function () { updAll(!!updNewer(true)); }));
    ui.updNote.hidden = true;
    cybPinBanner(body);
    body.appendChild(ui.updNote);

    var pres = el("div", "cyb-ui-presets"); pres.setAttribute("role", "group"); pres.setAttribute("aria-label", "Готови комбинации");
    pres.appendChild(el("span", "cyb-ui-cap", "Комбинации"));
    PRESETS.forEach(function (p) {
      var b = el("button", "cyb-ui-chip", p.name); b.type = "button"; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { applyPreset(p); });
      pres.appendChild(b); ui.presets[p.id] = b;
    });
    body.appendChild(pres);

    /* the profiles: one button each (the list is drawn again whenever it changes) */
    ui.profRow = el("div", "cyb-ui-presets"); ui.profRow.setAttribute("role", "group"); ui.profRow.setAttribute("aria-label", "Профили");
    body.appendChild(ui.profRow);

    ui.lite = el("div", "cyb-ui-note", "Lite е включен: нищо не се движи, растерът и атмосферата са махнати. Бледите настройки са запазени, но сега не действат.");
    body.appendChild(ui.lite);

    GROUPS.forEach(function (g) {
      var d = el("details", "cyb-ui-group"), s = el("summary"), rows = el("div", "cyb-ui-rows");
      if (g.open) d.open = true;
      s.appendChild(el("b", "", g.key)); s.appendChild(doc.createTextNode(g.title)); d.appendChild(s);
      if (g.note) rows.appendChild(el("div", "cyb-ui-small", g.note));
      g.items.forEach(function (it) { rows.appendChild(buildItem(it)); });
      d.appendChild(rows); body.appendChild(d);
      ui.groups[g.key] = d;
      d.addEventListener("toggle", function () { if (d.open) fireShown(g.key); });
      if (g.tool === "health") { buildHealthTool(rows); onShown("N", function () { if (!health) runHealth(); }); }
      else if (g.tool === "pick") buildPickTool(rows);
      else if (g.tool === "tour") buildTourTool(rows);
      else if (g.tool === "auto") buildAutoTool(rows);
      else if (g.tool === "profiles") buildProfilesTool(rows);
      else if (g.tool === "rules") buildRulesTool(rows);
      else if (g.tool === "update") buildUpdateTool(rows);
      else if (g.tool === "styles") buildStylesGroup(rows);
      else if (g.tool === "pilot") buildPilotTool(rows);
      else if (g.tool === "wall") buildWallTool(rows);
      else buildDiagTool(g.tool, rows);
    });
    renderProfiles();
    renderRules();
    onShown("L", function () { if (ui && ui.prof) ui.prof.exp.value = exportText(); });      /* the text for another computer is made when you open its group */

    var foot = el("div", "cyb-ui-foot");
    var rs = el("button", "cyb-ui-chip", "Върни началните настройки"); rs.type = "button";
    rs.addEventListener("click", resetAll);
    foot.appendChild(rs);
    ui.resetUndo = chip("Отмени", undoReset); ui.resetUndo.title = "Връща настройките отпреди нулирането"; ui.resetUndo.hidden = true;
    foot.appendChild(ui.resetUndo);
    foot.appendChild(el("span", "cyb-ui-small", "Промените се прилагат веднага и се запомнят."));
    body.appendChild(foot);

    /* a text that shows where the button sits and what the title bar looks like, to send when the icon is not where it should be */
    var dg = el("details", "cyb-ui-diag");
    dg.appendChild(el("summary", "", "Иконата в заглавната лента (диагностика)"));
    dg.appendChild(el("div", "cyb-ui-small", "Ако иконата не е на мястото си, натисни „Копирай“ и прати текста."));
    var ta = el("textarea", "cyb-ui-ta"); ta.readOnly = true; ta.rows = 8; ta.spellcheck = false; ta.setAttribute("aria-label", "Диагностичен текст");
    var cp = el("button", "cyb-ui-chip", "Копирай"); cp.type = "button";
    dg.addEventListener("toggle", function () { if (dg.open) ta.value = report(); });
    cp.addEventListener("click", function () {
      ta.value = report();
      copyText(ta.value).then(function (ok) {
        cp.textContent = ok ? "Копирано ✓" : "Маркирай и копирай ръчно";
        if (!ok) { ta.focus(); ta.select(); }
        setTimeout(function () { cp.textContent = "Копирай"; }, 2500);
      });
    });
    dg.appendChild(ta); dg.appendChild(cp);
    body.appendChild(dg);
    ui.diag = { box: dg, area: ta, copy: cp };

    panel.appendChild(body);
    doc.body.appendChild(panel);
  }

  function updateUi() {
    if (!panel || !ui) return;
    var s = scheme(), inert = inertMap(), vs;
    ITEMS.forEach(function (it) {
      var v = val(it.id), row = ui.rows[it.id], lk = !!lockedBy(it.id), c2;
      if (it.kind === "switch") {
        ui.switches[it.id].setAttribute("aria-checked", v ? "true" : "false");
        ui.switches[it.id].disabled = lk;
      } else if (it.kind === "range") {
        var rr = ui.ranges[it.id];
        rr.input.value = String(v); rr.out.textContent = fmt(it, v); rr.input.disabled = lk;
      } else if (it.kind === "colour") {
        var cc = ui.colours[it.id];
        cc.input.value = String(v || (s.live ? roleColour(it.role) : "") || s.pal[it.role]).toLowerCase();       /* scheme 5 has no fixed colours: ask the page */
        cc.tag.textContent = v ? "закован" : "авто";
        cc.btn.hidden = !v;
        cc.input.disabled = lk; cc.btn.disabled = lk;
      } else if (it.kind === "choice") {
        c2 = ui.choices[it.id];
        Object.keys(c2.radios).forEach(function (k) {
          c2.radios[k].checked = k === String(v);
          if (k !== "~custom") c2.radios[k].disabled = lk;
        });
        if (c2.custom) c2.custom.hidden = v !== "~custom";
      }
      if (row) { row.classList.toggle("cyb-ui-inert", !!inert[it.id]); row.classList.toggle("cyb-ui-locked", lk); }
      if (ui.locks[it.id]) lockNote(ui.locks[it.id], it.id);
    });
    SCHEMES.forEach(function (sc) { ui.schemes[sc.n].checked = sc.n === val("cyb-scheme"); ui.schemes[sc.n].disabled = !!ovlWhy["cyb-scheme"]; });
    ui.lite.hidden = !liteNow();
    ui.lite.textContent = (auto.battery || auto.fps) && val("lite-mode") !== 1
      ? "Lite е включен автоматично: " + autoLiteWhy() + ". Бледите настройки не действат, докато трае."
      : "Lite е включен: нищо не се движи, растерът и атмосферата са махнати. Бледите настройки са запазени, но сега не действат.";
    ui.warn.hidden = themeOn();
    vs = versionStatus();
    ui.verWarn.hidden = !(vs.kind === "old" || vs.kind === "mismatch");
    if (!ui.verWarn.hidden) {
      ui.verWarn.textContent = vs.kind === "old" ? "Темата е по-стара от плъгина (" + VERSION + "): няма маркер за версия. Замени файла на темата с най-новия."
                                                  : "Плъгинът е " + VERSION + ", а темата е " + vs.themeVer + ". " + (plugOffer() ? "„Обнови“ в „Обновяване“ ще смени и плъгина сам." : "Обнови и двата файла от един пакет. Подробности: Проверка на темата.");
    }
    renderAuto();
    renderPilot();
    renderUpdate();
    renderWall();
    if (ui.resetUndo) ui.resetUndo.hidden = !canUndoReset();
    PRESETS.forEach(function (p) { ui.presets[p.id].setAttribute("aria-pressed", presetActive(p) ? "true" : "false"); });
    renderProfileState();
    renderRuleStatus();
    if (ui.failNote) { ui.failNote.hidden = !uiFail; setText(ui.failNote, uiFail ? "Новият панел не се зареди („" + uiFail + "“), затова виждаш класическия. Бутонът „Нов вид“ горе го пробва пак." : ""); }
    if (uiView === "new") { try { updateViewNew(inert); } catch (e) { newFailed(e); } }
  }

  /* the colour a role has on the page right now, as #RRGGBB (scheme 5 is computed, so its colours are not in a table) */
  function toHex(s) {
    var m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/.exec(s), c;
    if (m) c = [+m[1], +m[2], +m[3]];
    else {
      m = /^color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)/.exec(s);
      if (!m) return "";
      c = [m[1] * 255, m[2] * 255, m[3] * 255];
    }
    return "#" + c.map(function (x) { var h = Math.max(0, Math.min(255, Math.round(x))).toString(16); return (h.length < 2 ? "0" : "") + h; }).join("").toUpperCase();
  }
  function roleColour(role) {
    var e = doc.createElement("i"), out = "";
    try { e.style.color = "var(--cyb-" + role + ")"; doc.body.appendChild(e); out = toHex(win.getComputedStyle(e).color); } catch (x) { out = ""; }
    if (e.parentNode) e.remove();
    return out;
  }

  function position() {
    if (!panel) return;
    var top = 44;
    if (btn && btn.isConnected) {
      var rect = btn.getBoundingClientRect();
      if (rect.height > 0) top = Math.round(rect.bottom + 8);
    }
    var avail = Math.max(260, win.innerHeight - top - 12);
    panel.style.top = top + "px";
    panel.style.maxHeight = avail + "px";
    panel.style.height = uiView === "new" ? Math.min(640, avail) + "px" : "";
  }

  function open() {
    if (!started) return;
    win.clearTimeout(panelSweep); panelSweep = 0;
    if (!panel) buildPanel();
    if (!panel.isConnected) doc.body.appendChild(panel);
    panel.hidden = false;
    isOpen = true;
    if (btn) btn.setAttribute("aria-expanded", "true");
    updateUi();
    position();
    if (groupShown("N")) runHealth();
    try { diagOnOpen(); } catch (eD) { /* the diagnostics must not stop the panel from opening */ }
    try { panel.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function close(refocus) {
    if (!panel || !isOpen) return;
    panel.hidden = true;
    isOpen = false;
    try { diagOnClose(); } catch (eD) { /* the diagnostics must not stop the panel from closing */ }
    closeConfirm();
    panelLater();
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      if (refocus) { try { btn.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }
  }
  function toggle() { if (isOpen) close(false); else open(); }

  /* ---------------------------------------------------------------------------------------------------------------
     The button next to the inbox icon
     --------------------------------------------------------------------------------------------------------------- */
  /* three slider lines with square knobs, built with the DOM API (no innerHTML, so nothing can object to it) */
  function svgEl(tag, attrs) {
    var e = doc.createElementNS("http://www.w3.org/2000/svg", tag), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function makeIcon() {
    var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" });
    s.appendChild(svgEl("path", { d: "M3 7h8M16 7h5M3 12h3M11 12h10M3 17h10M18 17h3", fill: "none", stroke: "currentColor", "stroke-width": "2" }));
    [[11, 5], [6, 10], [13, 15]].forEach(function (p) { s.appendChild(svgEl("rect", { x: p[0], y: p[1], width: 5, height: 4, fill: "currentColor" })); });
    return s;
  }

  /* ---- finding the title bar's icon group (inbox, help, Vencord Toolbox, ...) -----------------------------------------
     Four ways, tried in this order every second, so a Discord update that renames one of them does not lose the button:
       vencord  the Vencord Toolbox button (class vc-toolbox-btn, set by Vencord itself) and the icons next to it
       inbox    the Inbox button, by its label (English interface)
       bar      the window buttons (minimize, maximize, close) and the "trailing" part of the bar they belong to
       probe    whatever icon-like buttons sit along the top edge on the right */
  function cls(e) { return (e && e.getAttribute && e.getAttribute("class")) || ""; }

  /* a button-like thing of icon size that is not one of the window buttons */
  function isIcon(k) {
    var r;
    if (!k || k === btn || k.nodeType !== 1 || !k.querySelector) return false;
    if (cls(k).indexOf("winButton") !== -1 || k.querySelector('[class*="winButton"]')) return false;
    if (k.getAttribute("role") !== "button" && !k.querySelector("svg")) return false;
    r = k.getBoundingClientRect();
    return r.width >= 12 && r.width <= 64 && r.height >= 12 && r.height <= 48;
  }
  function iconCount(parent) {
    var n = 0, i;
    for (i = 0; i < parent.children.length; i++) if (isIcon(parent.children[i])) n++;
    return n;
  }
  /* the nearest ancestor of an icon that also holds other icons */
  function clusterFrom(node) {
    var p = node.parentElement, i;
    for (i = 0; p && p !== doc.body && i < 3; i++, p = p.parentElement) if (iconCount(p) >= 2) return p;
    return node.parentElement;
  }

  /* from the window buttons: the "trailing" part of the bar, whether the buttons sit inside it or next to it */
  function findTrailing() {
    var wb = doc.querySelector('[class*="winButtons"]'), node = wb ? wb.parentElement : null, t;
    while (node && node !== doc.body) {
      if (cls(node).indexOf("trailing_") !== -1) return node;
      t = node.querySelector(':scope > [class*="trailing_"]');
      if (t) return t;
      node = node.parentElement;
    }
    return null;
  }

  /* hit-test the top right corner: icon-like buttons that share a parent are the icon group. The window buttons touch the
     right edge of the window (the icon group never does), which tells the two apart when no class name is known. */
  function probe() {
    var W = win.innerWidth, x, e, i, n, best = null, bestN = 0, parents = [], sets = [], right;
    for (x = W - 20; x > W - 440; x -= 12) {
      e = doc.elementFromPoint(x, 14);
      for (i = 0; e && e !== doc.body && i < 5 && !isIcon(e); i++) e = e.parentElement;
      if (!e || e === doc.body || !isIcon(e) || !e.parentElement) continue;
      n = parents.indexOf(e.parentElement);
      if (n === -1) { parents.push(e.parentElement); sets.push(new Set([e])); } else sets[n].add(e);
    }
    for (i = 0; i < parents.length; i++) {
      right = 0;
      sets[i].forEach(function (k) { right = Math.max(right, k.getBoundingClientRect().right); });
      if (right <= W - 8 && sets[i].size > bestN) { bestN = sets[i].size; best = parents[i]; }
    }
    return bestN >= 2 ? best : null;
  }

  function locateCluster() {
    var a, el;
    a = doc.querySelector(".vc-toolbox-btn");
    if (a && a.isConnected) { el = clusterFrom(a); if (el) return { el: el, via: "vencord" }; }
    a = doc.querySelector('[role="button"][aria-label="Inbox"]');
    if (a && a.isConnected) { el = clusterFrom(a); if (el) return { el: el, via: "inbox" }; }
    el = findTrailing();
    if (el) return { el: el, via: "bar" };
    el = probe();
    if (el) return { el: el, via: "probe" };
    return null;
  }

  function makeButton() {
    var b = el("div");
    b.setAttribute(BTN_ATTR, "");
    b.setAttribute("role", "button");
    b.setAttribute("aria-label", "CYBERNETIC настройки");
    b.setAttribute("aria-haspopup", "dialog");
    b.setAttribute("aria-expanded", isOpen ? "true" : "false");
    b.setAttribute("title", "CYBERNETIC настройки");
    b.tabIndex = 0;
    b.appendChild(makeIcon());
    if (updAny()) { b.setAttribute("data-cyb-update", ""); b.setAttribute("title", "CYBERNETIC настройки · има нова версия на " + (updNewer() ? "темата" : "плъгина")); }
    b.addEventListener("click", function (e) { e.preventDefault(); toggle(); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    return b;
  }

  /* take size, spacing and colour from a neighbouring icon so the button looks like it belongs there */
  function syncMetrics(trailing) {
    var kids = trailing.children, sample = null, svg = null, i;
    for (i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k === btn || !k.querySelector) continue;
      var s = k.querySelector("svg");
      if (!s) continue;
      var rc = k.getBoundingClientRect();
      if (rc.width >= 12 && rc.width <= 48 && rc.height >= 12 && rc.height <= 48) { sample = k; svg = s; break; }
    }
    if (!sample) return false;
    var rect = sample.getBoundingClientRect(), srect = svg.getBoundingClientRect();
    var cs = win.getComputedStyle(sample), shape = svg.querySelector("path,circle,rect") || svg;
    var fill = win.getComputedStyle(shape).fill, colour = (fill && fill !== "none") ? fill : win.getComputedStyle(svg).color;
    var st = btn.style;
    st.setProperty("--cyb-btn-w", Math.round(rect.width) + "px");
    st.setProperty("--cyb-btn-h", Math.round(rect.height) + "px");
    if (srect.width >= 8) st.setProperty("--cyb-btn-i", Math.round(srect.width) + "px");
    st.setProperty("--cyb-btn-m", cs.margin);
    st.setProperty("--cyb-btn-r", cs.borderRadius);
    if (colour) st.setProperty("--cyb-btn-c", colour);
    return true;
  }

  /* ---- a short message in the corner of the window ---------------------------------------------------------------- */
  function hideToast() {
    clearTimeout(toastTimer); toastTimer = 0;
    if (toastEl) { toastEl.remove(); toastEl = null; }
  }
  /* what goes into the log: the names of profiles are the person's own and stay out of it */
  function logLine(text) {
    if (!/^CYBERNETIC: профил „/.test(text)) return text;
    return / е изтрит\.$/.test(text) ? "Изтрит е профил" : / е върнат\.$/.test(text) ? "Върнат е изтрит профил" : "Приложен е профил";
  }
  function toast(text, actions, ms) {
    try { dlog("info", "съобщение", logLine(String(text))); } catch (eL) { /* the log must not stop a message */ }
    try {
      hideToast();
      toastEl = el("div", "", text);
      toastEl.id = TOAST_ID;
      toastEl.setAttribute("role", "status");
      toastEl.addEventListener("click", hideToast);
      if (actions && actions.length) {
        var bar = el("div", "cyb-ui-toastbar");
        actions.forEach(function (a) {
          var b = el("button", "cyb-ui-toastbtn", a.label);
          b.type = "button";
          b.addEventListener("click", function (e) { e.stopPropagation(); hideToast(); try { a.run(); } catch (x) { /* the action is best effort */ } });
          bar.appendChild(b);
        });
        toastEl.appendChild(bar);
      }
      doc.body.appendChild(toastEl);
      toastTimer = setTimeout(hideToast, ms || (actions && actions.length ? 20000 : 10000));
    } catch (e) { /* no message, no harm */ }
  }

  /* the welcome message, once ever (it also proves to the person that the plugin is loaded); and, once per run, the note
     that the button had to float because the icon group could not be found */
  function announce() {
    var msg = "", tb = host.toolbox ? " Има ги и в менюто Vencord Toolbox → CYBERNETIC настройки." : "";
    if (!helloSeen) {
      helloSeen = true; scheduleSave();
      msg = floating ? "CYBERNETIC: плъгинът е зареден. Не намерих мястото до inbox, затова бутонът е горе вдясно." + tb
                     : "CYBERNETIC: плъгинът е зареден. Настройките са в иконата горе, до inbox." + tb;
      if (floating) floatTold = true;
    } else if (floating && !floatTold) {
      floatTold = true;
      msg = "CYBERNETIC: не намерих мястото до inbox, затова бутонът е горе вдясно.";
    }
    if (msg) toast(msg);
  }

  /* ---- where the button sits ------------------------------------------------------------------------------------------ */
  function place(loc) {
    var ref = null, i, k;
    if (!btn) btn = makeButton();
    btn.removeAttribute(FLOAT_ATTR);
    floating = false;
    for (i = 0; i < loc.el.children.length; i++) {
      k = loc.el.children[i];
      if (isIcon(k)) { ref = k; break; }
    }
    loc.el.insertBefore(btn, ref || loc.el.firstElementChild);
    via = loc.via;
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    synced = syncMetrics(loc.el);
    if (isOpen) position();
    try { win.console.info("[CYBERNETIC] button placed via " + via); } catch (e) { /* ignore */ }
    announce();
  }

  function floatButton() {
    if (!btn) btn = makeButton();
    btn.setAttribute(FLOAT_ATTR, "");
    doc.body.appendChild(btn);
    floating = true;
    via = "floating";
    synced = true;
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (isOpen) position();
    try { win.console.info("[CYBERNETIC] the title bar's icon group was not found: the button floats"); } catch (e) { /* ignore */ }
    announce();
  }

  /* runs once a second: puts the button back whenever Discord has rebuilt the title bar, moves it if a better place
     appears, copies the look of the neighbouring icons as soon as they exist (they can render a moment after the window
     buttons), and floats the button as a last resort */
  function ensure() {
    var loc;
    if (!started) return;
    try { diagWatch(); } catch (eW) { /* a diagnostic must never stop this loop */ }
    try { xtraTick(); } catch (eX) { dlog("error", "екстри", String((eX && eX.message) || eX), "xtick"); }
    refreshLayers();                                                      /* the server you are in and the clock: the rules above your settings */
    syncCursor();                                                         /* Quick CSS and the system settings change the page without a word to us */
    if (updLive) updKeep();                                               /* Vencord builds its theme element again after a change in its settings: the older copy is switched off again */
    updBadge();
    if (panel && !panel.isConnected) doc.body.appendChild(panel);
    loc = locateCluster();
    if (loc) {
      if (!btn || !btn.isConnected || floating || btn.parentElement !== loc.el) place(loc);
      else if (!synced) synced = syncMetrics(loc.el);
      return;
    }
    if (btn && btn.isConnected) return;                                   /* the bar is mid-render or in a shape we do not know: stay where we are */
    if (!via && Date.now() - startedAt >= FLOAT_AFTER) floatButton();     /* never found a place since the start: float (a bar that was there before will come back) */
  }

  /* ---- a text that shows what the title bar looks like (for when the icon is not where it should be) ---------------- */
  function describe(e) {
    var s = e.tagName.toLowerCase(), c = cls(e).trim().split(/\s+/).filter(Boolean).slice(0, 3).join("."), r = e.getBoundingClientRect(), a;
    if (c) s += "." + c;
    if (e.getAttribute("role")) s += "[role=" + e.getAttribute("role") + "]";
    a = e.getAttribute("aria-label");
    if (a) s += '[aria="' + a.slice(0, 28) + '"]';
    return s + " " + Math.round(r.width) + "x" + Math.round(r.height);
  }

  function report() {
    var W = win.innerWidth, lines = [], x, e, i, stack, has = function (sel) { return doc.querySelector(sel) ? "yes" : "no"; };
    lines.push("CYBERNETIC " + VERSION + " | theme " + (themeOn() ? "on" : "off") + " | button " + (btn && btn.isConnected ? "placed via " + via : "missing") + " | window " + W + "x" + win.innerHeight);
    lines.push("update: " + (upd.u ? shortLink(upd.u) : "no address") + " | seen " + (upd.v || "-") + " | check at start " + (upd.a ? "on" : "off") + ", by itself " + (upd.x ? "on" : "off") + " | " + (updLive ? "a file is switched on over the page" : "no file over the page"));
    lines.push("plugin core: " + (function () { var i = plugInfo(); return i ? i.version + " from " + (i.src === "kept" ? "GitHub (the file has " + i.embedded + ")" : "the file") + ", new code " + (i.canSwap ? "allowed" : "not allowed") + (i.bad.length ? ", did not start before: " + i.bad.join(", ") : "") + (plugRes ? ", last: " + plugRes.kind + (plugRes.why ? " (" + plugRes.why + ")" : "") : "") : "no runner (the core was started by hand)"; })());
    lines.push("panel: " + (uiView || "-") + " (chosen: " + uiPref + (uiTouched ? "" : ", by default") + ")" + (uiFail ? " | the new one failed: " + uiFail : ""));
    lines.push("found: toolbox=" + has(".vc-toolbox-btn") + " inbox=" + has('[role="button"][aria-label="Inbox"]') + " winButtons=" + has('[class*="winButtons"]') + " trailing=" + has('[class*="trailing_"]'));
    if (btn && btn.isConnected && btn.parentElement) lines.push("button parent: " + describe(btn.parentElement) + " (" + btn.parentElement.children.length + " children)");
    lines.push("what is at the top edge (y=14), going left from the right edge; each line is the element and then its parents:");
    for (x = W - 20; x > W - 380; x -= 40) {
      e = doc.elementFromPoint(x, 14);
      stack = [];
      for (i = 0; e && i < 5; i++, e = e.parentElement) stack.push(describe(e));
      lines.push("-" + (W - x) + "px: " + stack.join("  <  "));
    }
    return lines.join("\n");
  }

  function legacyCopy(t) {
    var ta = el("textarea"), ok = false;
    ta.value = t;
    ta.style.cssText = "position:fixed;left:-9999px;top:0";
    doc.body.appendChild(ta);
    ta.select();
    try { ok = doc.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function copyText(t) {
    try {
      if (win.navigator.clipboard && win.navigator.clipboard.writeText) {
        return win.navigator.clipboard.writeText(t).then(function () { return true; }, function () { return legacyCopy(t); });
      }
    } catch (e) { /* fall through */ }
    return Promise.resolve(legacyCopy(t));
  }

  function onKeydown(e) {
    if (e.key === "Escape" && isOpen && panel && panel.contains(doc.activeElement)) {
      e.preventDefault();
      e.stopPropagation();
      if (uiView === "new" && uiQuery) { try { setQuery(""); if (ui.search) ui.search.focus(); } catch (x) { newFailed(x); } return; }       /* the first Esc empties the search, the next one closes the panel */
      close(true);
      return;
    }
    if (uiView === "new" && isOpen && panel && ui && ui.search && panel.contains(doc.activeElement)) {          /* "/" or Ctrl+F: to the search box */
      var ae = doc.activeElement, typing = ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || ae.isContentEditable;
      if ((e.key === "/" && !typing && !e.ctrlKey && !e.altKey && !e.metaKey) || (e.code === "KeyF" && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey)) {
        e.preventDefault();
        e.stopPropagation();
        ui.search.focus();
        ui.search.select();
        return;
      }
    }
    if (tour.running && e.key === "F8" && !e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey) {     /* the tour: save the screen as it is, click nothing */
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) tourCapture();
      return;
    }
    if (e.code === "Space" && e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && val("palette")) {
      e.preventDefault(); e.stopPropagation();
      if (!e.repeat) togglePalette();
      return;
    }
    if (e.code === "KeyH" && e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && val("hotkey-priv")) {
      e.preventDefault(); e.stopPropagation();
      if (!e.repeat) togglePriv();
      return;
    }
    if (e.code === "KeyL" && e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && val("hotkey-lite")) {     /* by key position, so it works in any keyboard layout */
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) toggleLite();
    }
  }
  function onResize() { if (isOpen) position(); }

  /* ---------------------------------------------------------------------------------------------------------------
     Measuring frames
     --------------------------------------------------------------------------------------------------------------- */
  var cancelMeasure = null;

  function num(a, b) { return a - b; }
  function mean(a) { var s = 0, i; for (i = 0; i < a.length; i++) s += a[i]; return a.length ? s / a.length : 0; }
  function fmt1(x) { return isFinite(x) ? (Math.round(x * 10) / 10).toFixed(1) : "?"; }

  function summarise(deltas, busy, aborted) {
    var n = deltas.length, sorted, tail, k;
    if (n < 5) return { n: n, fps: 0, low: 0, busy: 0, aborted: true };
    sorted = deltas.slice().sort(num);
    k = Math.max(1, Math.round(n * 0.05));
    tail = sorted.slice(n - k);
    return { n: n, fps: 1000 / mean(deltas), low: 1000 / mean(tail), busy: mean(busy), aborted: !!aborted };
  }

  /* Counts frames for `ms` milliseconds with requestAnimationFrame; the first `warm` ms are not counted (the page needs a
     moment to restyle after a switch). It also times how long the main thread works on a frame: a message posted from the
     frame callback arrives only after the style, layout and paint of that frame are done, so the gap is a good measure of
     the page's own cost (it leaves out the graphics card). Resolves with { n, fps, low, busy, aborted }: fps is the average,
     low the average of the slowest 5% of the frames, busy the average main-thread time per frame in ms. aborted = the window
     lost focus or went to the background, where frames say nothing about the page. */
  function measureFrames(ms, warm) {
    warm = warm || 0;
    return new Promise(function (resolve) {
      var t0 = 0, last = 0, deltas = [], busy = [], pend = 0, done = false, ch = null, self;
      try {
        ch = new win.MessageChannel();
        ch.port1.onmessage = function () { if (pend) { busy.push(win.performance.now() - pend); pend = 0; } };
      } catch (e) { ch = null; }
      function finish(aborted) {
        if (done) return;
        done = true;
        if (cancelMeasure === self) cancelMeasure = null;
        if (ch) { ch.port1.onmessage = null; try { ch.port1.close(); ch.port2.close(); } catch (e2) { /* closed already */ } }
        resolve(summarise(deltas, busy, aborted));
      }
      self = function () { finish(true); };
      if (cancelMeasure) cancelMeasure();
      cancelMeasure = self;
      function frame(ts) {
        var now, el0;
        if (done) return;
        now = win.performance.now();
        if (!doc.hasFocus() || doc.visibilityState !== "visible") { finish(true); return; }
        if (!t0) t0 = now;
        el0 = now - t0;
        if (el0 >= warm) {
          if (last) deltas.push(ts - last);
          if (ch) { pend = now; ch.port2.postMessage(0); }
        }
        last = ts;
        if (el0 >= ms) { finish(false); return; }
        win.requestAnimationFrame(frame);
      }
      win.requestAnimationFrame(frame);
    });
  }

  /* ---- the frame test: effects as set, the economical orbit, Lite -------------------------------------------------------- */
  var PHASES = [
    { key: "on", name: "С ефекти", force: { lite: 0, econ: 0 } },
    { key: "econ", name: "Икономична орбита", force: { lite: 0, econ: 1 } },
    { key: "lite", name: "Lite", force: { lite: 1, econ: 0 } }
  ];
  var fpsResult = null;

  function runFpsTest() {
    var i = 0, results = {}, run;
    if (testRun) return;
    run = testRun = { cancelled: false, phase: "", at: 0, n: 0 };
    beforeForce();
    function finishTest(reason) {
      testForce = null;
      testRun = null;
      fpsResult = { reason: reason, results: results, env: envInfo(), overrides: overrides(), at: Date.now() };
      dlog(reason === "done" ? "info" : "warn", "кадри", "Измерването на кадрите: " + (reason === "done" ? "готово" : reason) + (results.on && results.on.fps ? ", " + fmt1(results.on.fps) + " к/с" : ""));
      if (started) applyAuto();
      renderFps();
    }
    function next() {
      var ph;
      if (!started) return;
      if (run.cancelled) { finishTest("cancel"); return; }
      if (i >= PHASES.length) { finishTest("done"); return; }
      ph = PHASES[i++];
      run.phase = ph.key; run.at = Date.now(); run.n = i;
      testForce = ph.force;
      applyAuto();
      renderFps();
      measureFrames(FPS_PHASE_MS, FPS_WARM_MS).then(function (r) {
        if (!started) return;
        if (r.aborted) { finishTest(run.cancelled ? "cancel" : "focus"); return; }
        results[ph.key] = r;
        next();
      });
    }
    next();
  }
  function cancelFpsTest() { if (testRun) { testRun.cancelled = true; if (cancelMeasure) cancelMeasure(); } }

  function envInfo() {
    var n = win.navigator, rm = false, b = "няма данни";
    try { rm = win.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { rm = false; }
    if (battery) b = Math.round(battery.level * 100) + "% " + (battery.charging ? "зарежда" : "не зарежда");
    return "прозорец " + win.innerWidth + "x" + win.innerHeight + ", мащаб " + (win.devicePixelRatio || 1) + ", ядра " + (n.hardwareConcurrency || "?") +
           ", батерия " + b + ", намалено движение в системата: " + (rm ? "да" : "не") + ", схема " + val("cyb-scheme") + ", Lite " + (liteNow() ? "да" : "не");
  }

  function verdict(r) {
    var a = r.on, e = r.econ, l = r.lite, out = [], d;
    if (!a || !l) return "";
    if (a.fps >= 55 && a.low >= 40) out.push("Кадрите са наред и с пълните ефекти.");
    else if (a.fps >= 0.92 * l.fps) out.push("Кадрите са под нормата, но и с Lite са същите: причината не са ефектите на темата.");
    else out.push("Ефектите свалят кадрите с около " + Math.round((1 - a.fps / l.fps) * 100) + "%: Lite е по-плавен.");
    d = a.busy - l.busy;
    if (isFinite(d)) out.push("Ефектите отнемат ≈" + fmt1(Math.max(0, d)) + " мс работа на кадър (при 60 к/с кадърът е 16.7 мс).");
    if (e && isFinite(e.busy) && a.busy - e.busy > 0.3) out.push("Икономичната орбита връща ≈" + fmt1(a.busy - e.busy) + " мс на кадър.");
    return out.join(" ");
  }

  function fpsText(res) {
    var lines = ["CYBERNETIC " + VERSION + " · измерване на кадрите", res.env];
    PHASES.forEach(function (ph) {
      var r = res.results[ph.key], name = ph.name + ":";
      while (name.length < 20) name += " ";
      lines.push(name + (r ? fmt1(r.fps) + " к/с, най-слабите 5%: " + fmt1(r.low) + " к/с, главна нишка ≈" + fmt1(r.busy) + " мс на кадър (" + r.n + " кадъра)" : "няма измерване"));
    });
    if (res.reason === "focus") lines.push("Прекъснато: прозорецът загуби фокус.");
    if (res.reason === "cancel") lines.push("Прекъснато от потребителя.");
    lines.push(verdict(res.results));
    lines.push("избрани в панела: " + JSON.stringify(res.overrides));
    return lines.join("\n");
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Automatic saving (group Q)
     --------------------------------------------------------------------------------------------------------------- */
  /* idle: the page counts the last mouse, key, wheel or touch event; after the set time every animation of the theme pauses
     (the theme's animations all read --cyb-play) and starts again with the first movement */
  function touch() {
    lastActive = Date.now();
    if (auto.idle) { auto.idle = false; applyAuto(); }
  }
  function idleTick() {
    if (!started) return;
    if (testForce || !val("auto-idle")) {
      if (auto.idle) { auto.idle = false; applyAuto(); }
      return;
    }
    if (!auto.idle && Date.now() - lastActive >= val("auto-idle-min") * IDLE_UNIT) { auto.idle = true; applyAuto(); }
  }

  /* an automatic Lite (battery, frame rate): switched on and off here, announced once */
  function setAuto(kind, on, why) {
    if (!!auto[kind] === !!on) return;
    if (on) beforeForce();
    auto[kind] = !!on;
    autoWhy[kind] = on ? why : "";
    dlog("info", "авто", "Lite заради " + (kind === "battery" ? "батерията" : "ниските кадри") + (on ? " е включен (" + why + ")" : " е изключен"));
    applyAuto();
    if (kind === "battery") {
      toast(on ? "CYBERNETIC: батерията е на " + why + ", включих Lite. Ще се изключи, щом заредиш." : "CYBERNETIC: батерията е заредена, ефектите са пак включени.");
    } else if (kind === "fps" && on) {
      toast("CYBERNETIC: кадрите паднаха (" + why + "), включих Lite.", [{ label: "Върни ефектите", run: undoFps }], 20000);
    }
  }
  /* the person does not want this: effects back, and the frame rule off until they switch it on again in the panel */
  function undoFps() {
    suppressed.fps = true;
    state["auto-fps"] = 0;
    setAuto("fps", false);
    apply(true);
  }

  function checkBattery() {
    var low, lvl, want;
    if (!started || !battery) return;
    lvl = battery.level;
    low = val("auto-battery-pct") / 100;
    if (!val("auto-battery") || battery.charging || suppressed.battery) want = false;
    else if (auto.battery) want = lvl < low + 0.1;           /* stays on until 10 points above the threshold, so it does not flicker */
    else want = lvl <= low + 0.0001;
    setAuto("battery", want, Math.round(lvl * 100) + "%");
    if (want && auto.battery && autoWhy.battery !== Math.round(lvl * 100) + "%") { autoWhy.battery = Math.round(lvl * 100) + "%"; updateUi(); }      /* the panel shows the level now, not the one at the switch */
  }
  function initBattery() {
    try {
      if (!win.navigator.getBattery) return;
      win.navigator.getBattery().then(function (b) {
        if (!started) return;
        battery = b;
        b.addEventListener("levelchange", checkBattery);
        b.addEventListener("chargingchange", checkBattery);
        checkBattery();
      }, function () { /* no battery information on this machine */ });
    } catch (e) { /* ignore */ }
  }
  function dropBattery() {
    if (!battery) return;
    try { battery.removeEventListener("levelchange", checkBattery); battery.removeEventListener("chargingchange", checkBattery); } catch (e) { /* ignore */ }
    battery = null;
  }

  /* frame rate: three seconds of frames every ~90 s while the window is in use; two bad samples in a row switch Lite on */
  function canSample() {
    return started && val("auto-fps") && !suppressed.fps && !testRun && !liteNow() && !auto.idle && !pick && doc.hasFocus() && doc.visibilityState === "visible";
  }
  function scheduleSample(ms) { win.clearTimeout(sampleTimer); sampleTimer = win.setTimeout(takeSample, ms); }
  function takeSample() {
    if (!started) return;
    if (!canSample()) { scheduleSample(SAMPLE_EVERY); return; }
    measureFrames(SAMPLE_MS, 0).then(function (r) {
      var next = SAMPLE_EVERY;
      if (!started) return;
      if (!r.aborted) {
        lastSample = r;
        lastSample.at = Date.now();
        if (r.fps < val("auto-fps-min")) {
          fpsBad++;
          if (fpsBad >= 2) { fpsBad = 0; setAuto("fps", true, "≈" + Math.round(r.fps) + " к/с"); }
          else next = SAMPLE_CONFIRM;
        } else fpsBad = 0;
      }
      scheduleSample(next);
    });
  }

  /* after any change in the panel: rules that depend on a setting follow it at once */
  function afterChange() {
    if (!val("auto-fps") && auto.fps) setAuto("fps", false);
    if (val("auto-fps") && suppressed.fps && state["auto-fps"] !== 0) suppressed.fps = false;
    checkBattery();
    idleTick();
    syncCursor();
    xtraSync();
    cadLife();
    pilotLife();
  }

  function toggleLite() {
    var on;
    if (auto.battery || auto.fps) {                           /* the person overrides an automatic Lite */
      suppressed.battery = suppressed.battery || auto.battery;
      suppressed.fps = suppressed.fps || auto.fps;
      auto.battery = false; auto.fps = false; autoWhy.battery = ""; autoWhy.fps = "";
      applyAuto();
      toast("CYBERNETIC: автоматичният Lite е изключен до следващото стартиране.", null, 4000);
      return;
    }
    on = val("lite-mode") ? 0 : 1;
    state["lite-mode"] = on;
    pilotMine("lite-mode");
    apply(true);
    toast("CYBERNETIC: Lite " + (on ? "е включен" : "е изключен") + " (Ctrl+Shift+L)", null, 3000);
  }

  function autoStatus() {
    var s = [];
    if (auto.idle) s.push("украсата е спряна (няма движение)");
    if (auto.bg) s.push("украсата е спряна (Discord е на заден план)");
    if (auto.battery) s.push("Lite заради батерията (" + autoWhy.battery + ")");
    if (auto.fps) s.push("Lite заради кадрите (" + autoWhy.fps + ")");
    return s;
  }

  var ACTIVITY = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart"];
  function startAuto() {
    lastActive = Date.now();
    ACTIVITY.forEach(function (ev) { win.addEventListener(ev, touch, { capture: true, passive: true }); });
    idleTimer = win.setInterval(idleTick, IDLE_CHECK);
    initBattery();
    scheduleSample(SAMPLE_FIRST);
  }
  function stopAuto() {
    ACTIVITY.forEach(function (ev) { win.removeEventListener(ev, touch, true); });
    win.clearInterval(idleTimer); idleTimer = 0;
    win.clearTimeout(sampleTimer); sampleTimer = 0;
    dropBattery();
    cancelFpsTest();
    if (cancelMeasure) cancelMeasure();
    auto.idle = false; auto.battery = false; auto.fps = false; autoWhy.battery = ""; autoWhy.fps = "";
    suppressed.battery = false; suppressed.fps = false;
    testForce = null; testRun = null; fpsBad = 0;
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Theme check (group N): versions, and which parts of the theme find no element on this screen
     --------------------------------------------------------------------------------------------------------------- */
  function themeVersion() {
    var raw = "";
    try { raw = String(win.getComputedStyle(doc.documentElement).getPropertyValue("--cyb-version")).trim(); } catch (e) { raw = ""; }
    return raw.replace(/^["']|["']$/g, "");
  }
  function minor(v) { var m = /^(\d+)\.(\d+)/.exec(String(v || "")); return m ? m[1] + "." + m[2] : ""; }

  /* "off" = no theme on the page, "old" = a theme from before the version marker, "mismatch", "ok" */
  function versionStatus() {
    var tv = themeVersion();
    if (!themeOn()) return { kind: "off", themeVer: tv };
    if (!tv) return { kind: "old", themeVer: tv };
    return { kind: minor(tv) === minor(VERSION) ? "ok" : "mismatch", themeVer: tv };
  }

  function hookSel(h) { return h[2] ? ':is([class^="' + h[0] + '_"],[class*=" ' + h[0] + '_"])' : '[class*="' + h[0] + '_"]'; }
  function hookLabel(h) { return HOOK_LABELS[h[0]] || h[0]; }

  function dice(a, b) {
    var m = {}, i, g, n = 0;
    a = a.toLowerCase(); b = b.toLowerCase();
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return 0;
    for (i = 0; i < a.length - 1; i++) { g = a.substr(i, 2); m[g] = (m[g] || 0) + 1; }
    for (i = 0; i < b.length - 1; i++) { g = b.substr(i, 2); if (m[g] > 0) { m[g]--; n++; } }
    return 2 * n / (a.length + b.length - 2);
  }
  /* the readable part of every class name on the page (Discord writes name_hash): the pool a renamed class is looked for in */
  function semanticNames() {
    var seen = {}, all = doc.querySelectorAll("[class]"), i, j, parts, m;
    for (i = 0; i < all.length; i++) {
      parts = cls(all[i]).split(/\s+/);
      for (j = 0; j < parts.length; j++) {
        m = /^([A-Za-z][A-Za-z0-9-]*?)_{1,2}[A-Za-z0-9-]{4,8}$/.exec(parts[j]);
        if (m) seen[m[1]] = 1;
      }
    }
    return Object.keys(seen);
  }
  function samePrefix(a, b) {
    var i = 0;
    a = a.toLowerCase(); b = b.toLowerCase();
    while (i < a.length && i < b.length && a.charAt(i) === b.charAt(i)) i++;
    return i;
  }
  function similar(name, names) {
    var scored = [];
    names.forEach(function (n) {
      var s;
      if (n === name) return;
      s = dice(name, n);
      if (s >= 0.6) scored.push([s + 0.5 * samePrefix(name, n) / Math.max(name.length, n.length), n]);      /* a renamed class usually keeps its beginning */
    });
    scored.sort(function (a, b) { return b[0] - a[0]; });
    return scored.slice(0, 3).map(function (x) { return x[1]; });
  }

  function scanHooks() {
    var res = { shell: [], chat: [], ctx: [], total: HOOKS.length, present: 0, missing: [], chatOpen: false, hints: {} }, names;
    function lost(x) { return !x.found; }
    HOOKS.forEach(function (h) {
      var found = false, rec;
      try { found = !!doc.querySelector(hookSel(h)); } catch (e) { found = false; }
      rec = { name: h[0], label: hookLabel(h), found: found };
      (h[1] === 1 ? res.shell : h[1] === 2 ? res.chat : res.ctx).push(rec);
      if (found) res.present++;
    });
    res.chatOpen = res.chat.filter(function (x) { return x.found; }).length >= 2;
    res.missing = res.shell.filter(lost).concat(res.chatOpen ? res.chat.filter(lost) : []);
    if (res.missing.length) {
      names = semanticNames();
      res.missing.forEach(function (m) { var c = similar(m.name, names); if (c.length) res.hints[m.name] = c; });
    }
    return res;
  }

  /* Online Themes (Vencord): the links that look like this theme, as the host reports them in info.links. An address in a report is
     cut to the host and the file name: the account and the repository are nobody's business but the owner's. */
  /* the links of Online Themes that look like this theme; Vencord lets a line start with @light or @dark (the mode it applies in), which is not part of the address */
  function themeLinks(info) {
    return info && Array.isArray(info.links) ? info.links.map(function (u) { return String(u).replace(/^\s*@(?:light|dark)\s+/i, "").trim(); }) : [];
  }
  function shortLink(u) {
    var m = /^https?:\/\/([^\/?#]+)/i.exec(String(u || "")), last;
    if (!m) return clip(String(u || ""), 40);
    last = String(u).replace(/[?#].*$/, "").split("/").pop();
    return m[1] + (last && last !== m[1] ? "/…/" + last : "");
  }
  /* a link to a page of GitHub (…/blob/…) is not the file: the page would be loaded as a style sheet and nothing would happen */
  function pageLink(u) { return /^https?:\/\/(?:www\.)?(?:gist\.)?github\.com\//i.test(String(u || "")); }

  /* the verdict lines of a check: [{ ok|bad|note: 1, text }] */
  function healthLines(h) {
    var out = [], v = h.ver, info = h.info, k = h.hooks, miss = k.missing, links = themeLinks(info), file = info && info.file;
    if (v.kind === "off") {
      out.push({ bad: 1, text: "Темата CYBERNETIC не е заредена на страницата." + (file
        ? (info.enabled ? " Файлът " + file + " е включен: презареди Discord (Ctrl+R), а ако пак я няма, в него има грешка."
                        : " Файлът " + file + " е в папката, но не е включен: включи го в Themes.")
        : links.length ? " В Online Themes има линк към нея (" + shortLink(links[0]) + "): провери, че е адресът на самия файл (в GitHub: бутон „Raw“) и че има връзка с интернет, после Ctrl+R."
        : " Включи я в раздела Themes на настройките.") });
    } else if (v.kind === "old") {
      out.push({ bad: 1, text: "Темата е по-стара от плъгина: няма маркер за версия. Плъгинът е " + VERSION + ". Замени файла на темата с най-новия." });
    } else if (v.kind === "mismatch") {
      out.push({ bad: 1, text: "Плъгинът е " + VERSION + ", а заредената тема е " + v.themeVer + ". " + (plugOffer() ? "„Обнови“ в „Обновяване“ ще смени и плъгина сам." : "Обнови и двата файла от един пакет.") });
    } else {
      out.push({ ok: 1, text: "Плъгинът " + VERSION + " и темата " + v.themeVer + " съвпадат." });
    }
    if (v.kind !== "off" && updNewer()) out.push({ note: 1, text: "На адреса за обновяване има по-нова версия на темата: " + updNewer() + ". " + (uiView === "new" ? "Виж „Обновяване“." : "Група R „Обновяване“.") });
    if (plugOffer()) out.push({ note: 1, text: "На адреса за обновяване има по-нов плъгин: " + plugOffer() + ". „Обнови“ го сменя сам, без рестарт." });
    if (info && file && info.version && v.themeVer && v.kind !== "off" && info.version !== v.themeVer) {
      out.push({ bad: 1, text: "Файлът на диска е " + info.version + ", а в страницата е заредена " + v.themeVer + ". Презареди Discord (Ctrl+R)." });
    }
    if (links.length) {
      links.forEach(function (u) {
        if (pageLink(u)) out.push({ bad: 1, text: "Линкът (" + shortLink(u) + ") е към страница в GitHub, не към самия файл. Отвори файла в GitHub, натисни „Raw“ и копирай този адрес (започва с raw.githubusercontent.com)." });
      });
      if (file && info.enabled) out.push({ bad: 1, text: "Темата е включена два пъти: като файл (" + file + ") и като линк. Остави само единия, иначе файлът застава над линка и поправките от линка не се виждат." });
      else if (v.kind !== "off" && !links.some(pageLink)) out.push({ ok: 1, text: "Темата се зарежда от линк: поправките идват при следващото стартиране или с Ctrl+R (обикновено до 5 минути след като са качени)." });
    }
    if (v.kind !== "off" && v.themeVer && minor(HOOKS_THEME) !== minor(v.themeVer)) {
      out.push({ note: 1, text: "Списъкът с части на плъгина е за тема " + HOOKS_THEME + ": проверката на частите може да е неточна." });
    }
    if (v.kind !== "off") {
      if (!miss.length && k.chatOpen) out.push({ ok: 1, text: "Основните части на темата намират елементите си (" + (k.shell.length + k.chat.length) + " от " + (k.shell.length + k.chat.length) + ")." });
      else if (!miss.length) out.push({ note: 1, text: "Приложението е на мястото си (" + k.shell.length + " от " + k.shell.length + "), но не е отворен текстов канал: отвори такъв и провери пак." });
      miss.forEach(function (m) {
        var hint = k.hints[m.name];
        out.push({ bad: 1, text: "Не намирам „" + m.label + "“ (" + m.name + "_*)." + (hint ? " Може би Discord го е преименувал на: " + hint.join(", ") + "." : (k.chatOpen && k.chat.indexOf(m) !== -1 ? " Ако си в канал само за четене, е нормално." : "")) });
      });
      out.push({ note: 1, text: "На този екран има " + k.present + " от " + k.total + " части на темата. Останалите се показват само на други екрани (менюта, гласов канал, настройки): не е грешка." });
    }
    return out;
  }

  function healthFull(h) {
    var lines = ["CYBERNETIC " + VERSION + " · проверка на темата", "заредена тема: " + (h.ver.themeVer || "няма маркер") + " (" + h.ver.kind + ")" +
      (h.info && h.info.file ? " · файл: " + h.info.file + " " + (h.info.version || "?") + (h.info.enabled ? " (включен)" : " (не е включен)") : "") +
      (themeLinks(h.info).length ? " · линк: " + themeLinks(h.info).map(shortLink).join(", ") : ""),
      "списък на частите: за тема " + HOOKS_THEME + " · страница " + win.innerWidth + "x" + win.innerHeight, ""];
    healthLines(h).forEach(function (l) { lines.push((l.bad ? "! " : l.ok ? "+ " : "- ") + l.text); });
    lines.push("");
    ["shell", "chat", "ctx"].forEach(function (g) {
      var title = g === "shell" ? "приложение" : g === "chat" ? "текстов канал" : "други екрани";
      var found = h.hooks[g].filter(function (x) { return x.found; }).map(function (x) { return x.name; });
      var lost = h.hooks[g].filter(function (x) { return !x.found; }).map(function (x) { return x.name; });
      lines.push(title + " – на екрана (" + found.length + "): " + (found.join(", ") || "-"));
      lines.push(title + " – липсват (" + lost.length + "): " + (lost.join(", ") || "-"));
    });
    return lines.join("\n");
  }

  function runHealth() {
    var h = { ver: versionStatus(), hooks: scanHooks(), info: null };
    health = h;
    renderHealth();
    if (host.themeInfo) {
      try {
        Promise.resolve(host.themeInfo()).then(function (info) {
          if (!started || health !== h) return;
          h.info = info || null;
          renderHealth();
        }, function () { /* the host does not know the file: the check still stands */ });
      } catch (e) { /* ignore */ }
    }
    return h;
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Show element (group O): which rule paints the border, shadow or outline of what is clicked
     The page's style sheets are read through the browser (document.styleSheets); a sheet that is an @import from another
     origin (Vencord loads the theme that way) cannot be read, so the host may hand over the theme file's text instead.
     Specificity and order are worked out here, which is why the answer says "approximately".
     --------------------------------------------------------------------------------------------------------------- */
  var FAMILIES = [
    ["рамка", "border", /^border(-(top|right|bottom|left))?(-(color|width|style))?$/],
    ["контур", "outline", /^outline(-(color|width|style|offset))?$/],
    ["сянка", "shadow", /^(-webkit-)?box-shadow$/],
    ["фон", "background", /^background(-color|-image)?$/],
    ["филтър", "filter", /^(-webkit-)?(backdrop-)?filter$/]
  ];
  var FAMQUICK = /(^|[;\s])(border|outline|box-shadow|-webkit-box-shadow|background|filter|-webkit-filter|backdrop-filter)/i;

  function clip(s, n) { s = String(s).replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

  /* split at a separator that is not inside brackets, parentheses or quotes */
  function splitTop(s, sep) {
    var out = [], depth = 0, q = "", cur = "", i, ch;
    for (i = 0; i < s.length; i++) {
      ch = s.charAt(i);
      if (q) { cur += ch; if (ch === "\\") cur += s.charAt(++i); else if (ch === q) q = ""; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === "(" || ch === "[") depth++;
      else if (ch === ")" || ch === "]") depth--;
      if (ch === sep && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
    }
    out.push(cur);
    return out;
  }
  function skipIdent(s, i) {
    var ch;
    while (i < s.length) {
      ch = s.charAt(i);
      if (ch === "\\") { i += 2; continue; }
      if (/[\w-]/.test(ch) || ch.charCodeAt(0) > 127) { i++; continue; }
      break;
    }
    return i;
  }
  function skipClose(s, i, open, close) {          /* i is at the opening character: the index of its partner */
    var depth = 0, q = "", ch;
    for (; i < s.length; i++) {
      ch = s.charAt(i);
      if (q) { if (ch === "\\") i++; else if (ch === q) q = ""; continue; }
      if (ch === '"' || ch === "'") { q = ch; continue; }
      if (ch === open) depth++;
      else if (ch === close) { depth--; if (depth === 0) return i; }
    }
    return s.length - 1;
  }
  function cmpSpec(a, b) { return (a[0] - b[0]) || (a[1] - b[1]) || (a[2] - b[2]); }
  /* [ids, classes + attributes + pseudo-classes, types + pseudo-elements]; :where() counts nothing, :is/:not/:has the strongest argument */
  function specificity(sel) {
    var a = 0, b = 0, c = 0, i = 0, ch, j, k, name, dbl, inner, best, sp;
    while (i < sel.length) {
      ch = sel.charAt(i);
      if (ch === "#") { a++; i = skipIdent(sel, i + 1); }
      else if (ch === ".") { b++; i = skipIdent(sel, i + 1); }
      else if (ch === "[") { b++; i = skipClose(sel, i, "[", "]") + 1; }
      else if (ch === ":") {
        dbl = sel.charAt(i + 1) === ":";
        j = skipIdent(sel, i + (dbl ? 2 : 1));
        name = sel.slice(i + (dbl ? 2 : 1), j).toLowerCase();
        inner = null;
        if (sel.charAt(j) === "(") { k = skipClose(sel, j, "(", ")"); inner = sel.slice(j + 1, k); j = k + 1; }
        if (dbl || name === "before" || name === "after" || name === "first-line" || name === "first-letter") c++;
        else if (name === "where") { /* counts nothing */ }
        else if (name === "is" || name === "not" || name === "has" || name === "matches") {
          best = [0, 0, 0];
          splitTop(inner || "", ",").forEach(function (part) { sp = specificity(part); if (cmpSpec(sp, best) > 0) best = sp; });
          a += best[0]; b += best[1]; c += best[2];
        } else b++;
        i = j;
      }
      else if (ch === "*") i++;
      else if (/[A-Za-z]/.test(ch)) { c++; i = skipIdent(sel, i); }
      else i++;
    }
    return [a, b, c];
  }

  /* "a > b::before" -> { base: "a > b", pseudo: "before" }; any other pseudo-element is not painted by these families: null */
  function pseudoSplit(sel) {
    var m = /(::?)(before|after)\s*$/i.exec(sel), base;
    if (m) {
      base = sel.slice(0, m.index).trim();
      if (!base || /[>+~]$/.test(base)) base += "*";
      return { base: base, pseudo: m[2].toLowerCase() };
    }
    if (/::[\w-]+/.test(sel.replace(/\([^)]*\)/g, "")) || /:(first-line|first-letter)\s*$/i.test(sel)) return null;
    return { base: sel, pseudo: "" };
  }

  /* the declarations of a style block that belong to one of the families: [{ fam, name, value }] */
  function famDecls(style) {
    var txt = "", out = [];
    try { txt = style.cssText; } catch (e) { return null; }
    if (!txt || !FAMQUICK.test(txt)) return null;
    splitTop(txt, ";").forEach(function (p) {
      var k = p.indexOf(":"), name, value;
      if (k < 1) return;
      name = p.slice(0, k).trim().toLowerCase();
      value = p.slice(k + 1).trim();
      FAMILIES.forEach(function (f) { if (f[2].test(name)) out.push({ fam: f[1], name: name, value: value }); });
    });
    return out.length ? out : null;
  }

  function srcLabel(s) {
    var n = s.ownerNode, id = (n && n.id) || "", href = s.href || "", tail = "", u;
    if (href) {
      tail = href.split("#")[0].split("?")[0].split("/").pop() || href;
      try { u = new win.URL(href); if (u.host && u.host !== win.location.host) tail = u.host + "/" + tail; } catch (e) { /* keep the file name */ }
    }
    if (id === STYLE_ID) return "плъгин CYBERNETIC (избори от панела)";
    if (id === UI_STYLE_ID) return "плъгин CYBERNETIC (панелът)";
    if (id === "vencord-custom-css") return "Vencord Quick CSS";
    if (tail && /cybernetic/i.test(tail)) return "тема " + tail;
    if (href) return "стилов лист " + tail;
    if (id) return "style#" + id;
    return "style без име";
  }

  /* every style rule that is in force now, in cascade order: [{ rule, order, src }] */
  function collectRules(themeText) {
    var items = [], unreadable = [], count = 0, maxLink = -1, themeSrc = "", usedText = false, i, sheets = doc.styleSheets;
    function walk(list, src, link) {
      var i2, r;
      for (i2 = 0; i2 < list.length; i2++) {
        r = list[i2];
        if (r.selectorText !== undefined && r.style) { items.push({ rule: r, order: count++, src: src }); if (link) maxLink = count - 1; continue; }
        if (r.styleSheet) { walkSheet(r.styleSheet, link); continue; }                 /* @import */
        if (!r.cssRules || r.name !== undefined) continue;                              /* @keyframes and the like */
        if (r.media) { try { if (!win.matchMedia(r.media.mediaText).matches) continue; } catch (e) { continue; } }
        else if (r.conditionText !== undefined && r.constructor && /Supports/.test(r.constructor.name)) { try { if (!win.CSS.supports(r.conditionText)) continue; } catch (e2) { continue; } }
        else if (r.constructor && /Container/.test(r.constructor.name)) continue;
        walk(r.cssRules, src, link);
      }
    }
    function walkSheet(s, link) {
      var rules, src = srcLabel(s);
      try { if (s.disabled) return; rules = s.cssRules; } catch (e) { if (unreadable.indexOf(src) === -1) unreadable.push(src); return; }
      walk(rules, src, link);
    }
    for (i = 0; i < sheets.length; i++) walkSheet(sheets[i], !!(sheets[i].ownerNode && sheets[i].ownerNode.tagName === "LINK"));
    items.some(function (x) {
      try { if (x.rule.style.getPropertyValue("--cyb-version")) { themeSrc = x.src; return true; } } catch (e) { /* ignore */ }
      return false;
    });
    if (!themeSrc && themeText) {                    /* the theme's own sheet could not be read: its file text stands in for it */
      try {
        var sh = new win.CSSStyleSheet(), before = items.length, k;
        sh.replaceSync(String(themeText).replace(/@import[^;]*;/g, ""));
        walk(sh.cssRules, "тема CYBERNETIC (от файла)", false);
        for (k = before; k < items.length; k++) items[k].order = maxLink + 0.5 + (k - before) / 1e6;
        items.sort(function (a, b) { return a.order - b.order; });
        usedText = true;
        themeSrc = "тема CYBERNETIC (от файла)";
      } catch (e3) { /* the text cannot be parsed: the report says so */ }
    }
    items.forEach(function (x) { if (x.src === themeSrc && themeSrc.indexOf("(от файла)") === -1) x.src = "тема CYBERNETIC"; });
    return { items: items, unreadable: unreadable, usedText: usedText, themeFound: !!themeSrc, sheets: sheets.length };
  }

  function addHit(list, item, fd, spec, sel) {
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].it === item) { if (cmpSpec(spec, list[i].spec) > 0) { list[i].spec = spec; list[i].sel = sel; } return; }
    }
    list.push({ it: item, fd: fd, spec: spec, sel: sel });
  }

  /* hits[i]["" | "before" | "after"] = the rules that set one of the families on nodes[i] (or on its pseudo-element) */
  function analyse(nodes, items) {
    var hits = nodes.map(function () { return { "": [], before: [], after: [] }; });
    items.forEach(function (it) {
      var fd = famDecls(it.rule.style), sels, k, sp, ni, spec;
      if (!fd) return;
      sels = splitTop(it.rule.selectorText, ",");
      for (k = 0; k < sels.length; k++) {
        sp = pseudoSplit(sels[k].trim());
        if (!sp) continue;
        spec = null;
        for (ni = 0; ni < nodes.length; ni++) {
          try { if (!nodes[ni].matches(sp.base)) continue; } catch (e) { break; }         /* a selector this browser cannot parse */
          if (!spec) spec = specificity(sels[k]);
          addHit(hits[ni][sp.pseudo], it, fd, spec, sels[k].trim());
        }
      }
    });
    nodes.forEach(function (n, ni) {
      var fd = famDecls(n.style);
      if (fd) addHit(hits[ni][""], { rule: { style: n.style }, order: Infinity, src: "вграден стил (style=)" }, fd, [1, 0, 0], "style=\"…\"");
    });
    return hits;
  }

  /* the hits that set a family, weakest first: the last one wins (important first, then specificity, then order) */
  function rank(list, fam) {
    var c = [];
    list.forEach(function (h) {
      var d = h.fd.filter(function (x) { return x.fam === fam; });
      if (d.length) c.push({ h: h, d: d, imp: d.some(function (x) { return /!\s*important\s*$/i.test(x.value); }) ? 1 : 0 });
    });
    c.sort(function (a, b) { return (a.imp - b.imp) || cmpSpec(a.h.spec, b.h.spec) || (a.h.it.order === b.h.it.order ? 0 : a.h.it.order < b.h.it.order ? -1 : 1); });
    return c;
  }
  function hitText(x) {
    return clip(x.h.sel, 110) + " { " + clip(x.d.map(function (d) { return d.name + ": " + scrub(d.value); }).join("; "), 150) + " }  [" + x.h.it.src + ", специфичност " + x.h.spec.join(",") + "]";
  }

  /* Nothing that points at a person's content goes into a report: addresses (url(), http…) are cut, and the text of a generated
     content (a placeholder, an attr() value) is replaced by its length. What stays is the kind of value, which is what matters. */
  function scrub(s) {
    return String(s).replace(/url\(\s*(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^)]*)\s*\)/gi, "url(…)").replace(/https?:\/\/[^\s)"']+/gi, "…");
  }
  function contentText(c) {
    var m;
    c = String(c || "");
    if (c === '""' || c === "''") return '""';
    if (/^(-webkit-)?(url|image-set|(repeating-)?(linear|radial|conic)-gradient)\(/i.test(c)) return "⟨картинка⟩";
    m = /^"((?:[^"\\]|\\.)*)"$/.exec(c);
    if (m) return '"⟨' + m[1].replace(/\\./g, "x").length + ' зн.⟩"';
    return clip(scrub(c), 24);
  }

  function alpha(c) {
    var m;
    c = String(c || "").trim();
    if (!c || c === "transparent") return 0;
    m = /\/\s*([\d.]+)(%?)\s*\)\s*$/.exec(c);                    /* color(srgb r g b / a), rgb(r g b / a) */
    if (m) return parseFloat(m[1]) / (m[2] ? 100 : 1);
    m = /^rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*([\d.]+)\s*\)$/.exec(c);
    return m ? parseFloat(m[1]) : 1;
  }
  /* what a computed style really paints, by family: { border, outline, shadow, background, filter } (only those that show) */
  function paintOf(cs) {
    var o = {}, sides = ["top", "right", "bottom", "left"], parts = [], i, w, st, c, tails, bg;
    for (i = 0; i < 4; i++) {
      w = parseFloat(cs.getPropertyValue("border-" + sides[i] + "-width"));
      st = cs.getPropertyValue("border-" + sides[i] + "-style");
      c = cs.getPropertyValue("border-" + sides[i] + "-color");
      if (w > 0 && st !== "none" && st !== "hidden" && alpha(c) > 0) parts.push([sides[i], w + "px " + st + " " + c]);
    }
    if (parts.length) {
      tails = parts.map(function (p) { return p[1]; });
      o.border = parts.length === 4 && tails.every(function (t) { return t === tails[0]; }) ? "4 страни " + tails[0] : parts.map(function (p) { return p[0] + " " + p[1]; }).join("; ");
    }
    w = parseFloat(cs.outlineWidth);
    if (w > 0 && cs.outlineStyle !== "none" && alpha(cs.outlineColor) > 0) o.outline = w + "px " + cs.outlineStyle + " " + cs.outlineColor + (cs.outlineOffset && cs.outlineOffset !== "0px" ? ", отстъп " + cs.outlineOffset : "");
    if (cs.boxShadow && cs.boxShadow !== "none") o.shadow = clip(cs.boxShadow, 140);
    bg = alpha(cs.backgroundColor) > 0 ? cs.backgroundColor : "";
    if (cs.backgroundImage && cs.backgroundImage !== "none") bg = (bg ? bg + " + " : "") + clip(scrub(cs.backgroundImage), 90);
    if (bg) o.background = bg;
    if ((cs.filter && cs.filter !== "none") || (cs.backdropFilter && cs.backdropFilter !== "none")) o.filter = clip(scrub((cs.filter !== "none" ? cs.filter : "") + " " + (cs.backdropFilter && cs.backdropFilter !== "none" ? "backdrop " + cs.backdropFilter : "")), 100);
    return o;
  }
  function anyPaint(o) { return !!(o.border || o.outline || o.shadow || o.background || o.filter); }

  function semClass(c) { var m = /^([A-Za-z][A-Za-z0-9-]*?)_{1,2}[A-Za-z0-9-]{4,8}$/.exec(c); return m ? m[1] + "_*" : c; }
  function nodeName(n) {
    var s = n.tagName.toLowerCase(), cl = cls(n).trim().split(/\s+/).filter(Boolean).slice(0, 4).map(semClass), r = n.getBoundingClientRect(), role = n.getAttribute("role");
    if (cl.length) s += "." + cl.join(".");
    if (role) s += "[role=" + role + "]";
    return s + "  " + Math.round(r.width) + "x" + Math.round(r.height) + " @" + Math.round(r.left) + "," + Math.round(r.top);
  }

  function paintLines(paint, hitList, indent, lines) {
    var any = false;
    FAMILIES.forEach(function (f) {
      var r;
      if (!paint[f[1]]) return;
      any = true;
      lines.push(indent + f[0] + ": " + paint[f[1]]);
      r = rank(hitList, f[1]);
      if (!r.length) { lines.push(indent + "  ← няма правило в листовете, които мога да прочета (стил на браузъра или нечетим лист)"); return; }
      lines.push(indent + "  ← " + hitText(r[r.length - 1]));
      if (r.length > 1) lines.push(indent + "  (преодолени: " + (r.length - 1) + ")" + r.slice(Math.max(0, r.length - 3), r.length - 1).reverse().map(function (x) { return "  " + clip(hitText(x), 120); }).join(""));
    });
    return any;
  }

  /* The report for one element: the element and up to five ancestors, plus siblings that overlap the point and paint something.
     For each: what it paints (border, outline, shadow, background, filter), on itself and on ::before / ::after, and the rule that wins. */
  function inspectText(target, px, py, rules) {
    var chain = [], overl = [], nodes, hits, lines = [], n, i, p, ci, kids, k, cs, own, any, pc, pcs, hdr;
    for (n = target, i = 0; n && n !== doc.documentElement && n !== doc.body && i < 6; n = n.parentElement, i++) chain.push(n);
    for (ci = 1; ci < Math.min(chain.length, 4) && overl.length < 6; ci++) {
      p = chain[ci];
      kids = p.children;
      for (k = 0; k < kids.length && overl.length < 6; k++) {
        if (chain.indexOf(kids[k]) !== -1 || ours(kids[k])) continue;
        try {
          var rc = kids[k].getBoundingClientRect();
          if (px < rc.left || px > rc.right || py < rc.top || py > rc.bottom || rc.width === 0) continue;
          if (anyPaint(paintOf(win.getComputedStyle(kids[k]))) || ["before", "after"].some(function (ps) { var c2 = win.getComputedStyle(kids[k], "::" + ps); return c2.content !== "none" && c2.content !== "normal" && anyPaint(paintOf(c2)); })) overl.push(kids[k]);
        } catch (e) { /* skip it */ }
      }
    }
    nodes = chain.concat(overl);
    hits = analyse(nodes, rules.items);
    hdr = "CYBERNETIC " + VERSION + " · елемент · " + win.innerWidth + "x" + win.innerHeight + " · точка " + Math.round(px) + "," + Math.round(py);
    lines.push(hdr);
    lines.push("[0] е кликнатото, [1]… са родителите му, [~] са съседи, които лежат под точката и рисуват нещо.");
    lines.push("прочетени " + rules.items.length + " правила от " + rules.sheets + " листа" + (rules.usedText ? "; темата е прочетена от файла (редът спрямо останалите е приблизителен)" : "") +
               (rules.unreadable.length ? "; нечетими: " + rules.unreadable.slice(0, 4).join(", ") : "") + (rules.themeFound ? "" : "; правилата на темата не се виждат"));
    lines.push("");
    nodes.forEach(function (nd, ni) {
      try {
        cs = win.getComputedStyle(nd);
        own = paintOf(cs);
        lines.push("[" + (ni < chain.length ? ni : "~") + "] " + nodeName(nd));
        any = paintLines(own, hits[ni][""], "    ", lines);
        ["before", "after"].forEach(function (ps) {
          pcs = win.getComputedStyle(nd, "::" + ps);
          if (pcs.content === "none" || pcs.content === "normal") return;
          pc = paintOf(pcs);
          lines.push("    ::" + ps + "  content " + contentText(pcs.content) + "  " + pcs.width + " x " + pcs.height + "  " + pcs.position);
          if (paintLines(pc, hits[ni][ps], "      ", lines)) any = true; else lines.push("      (не рисува нищо)");
        });
        if (!any) lines.push("    (не рисува рамка, контур, сянка, фон)");
      } catch (e) { lines.push("    (не мога да го прочета)"); }
    });
    lines.push("");
    lines.push("Подредбата на правилата е приблизителна (специфичност и ред).");
    return lines.join("\n");
  }

  function ours(t) {
    return !!(t && t.closest && t.closest("#" + PANEL_ID + ",#" + TOAST_ID + ",#" + HUD_ID + ",#" + PICKHUD_ID + ",#" + PICKBOX_ID + ",#" + CUR_ID + ",[" + BTN_ATTR + "]"));
  }

  function prefetchThemeText() {
    if (themeTextCache !== null || !host.themeCss) return;
    themeTextCache = "";
    try {
      Promise.resolve(host.themeCss()).then(function (t) { themeTextCache = typeof t === "string" ? t : ""; }, function () { themeTextCache = ""; });
    } catch (e) { themeTextCache = ""; }
  }

  var BLOCKED = ["click", "mousedown", "mouseup", "pointerdown", "pointerup", "auxclick", "dblclick", "contextmenu", "touchstart", "touchend"];
  var pickResult = null;

  function highlight(t) {
    var r;
    if (!pick) return;
    if (!t || t === doc.documentElement || t === doc.body || ours(t)) { pick.box.hidden = true; return; }
    r = t.getBoundingClientRect();
    pick.box.hidden = false;
    pick.box.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px";
  }

  function stopPick(silent) {
    var p = pick;
    if (!p) return;
    pick = null;
    win.removeEventListener("mousemove", p.onMove, true);
    win.removeEventListener("keydown", p.onKey, true);
    BLOCKED.forEach(function (t) { win.removeEventListener(t, p.onBlock, true); });
    win.clearInterval(p.timer);
    p.box.remove();
    p.hud.remove();
    if (!silent) renderPick();
  }

  function finishPick(t, x, y) {
    var text;
    stopPick(true);
    if (!t) text = "Не получих елемент: мръдни мишката върху него, преди да мине времето.";
    else {
      try { text = inspectText(t, x, y, collectRules(themeTextCache)); } catch (e) { text = "Не успях да прочета елемента: " + (e && e.message ? e.message : e); }
    }
    pickResult = { text: text, at: Date.now() };
    if (started) { open(); revealGroup("O"); renderPick(); try { ui.pick.area.scrollIntoView({ block: "nearest" }); } catch (e2) { /* ignore */ } }
  }

  /* mode "click": the next click picks (every click, key press that closes things and drag is held back from Discord until then);
     mode "timer": nothing is held back, and after a few seconds the element under the mouse is taken: for menus and hover states */
  function startPick(mode) {
    var box, hud, label, cancel, secs = PICK_SECONDS;
    if (pick) stopPick(true);
    prefetchThemeText();
    if (isOpen) close(false);
    box = el("div"); box.id = PICKBOX_ID; box.hidden = true;
    hud = el("div"); hud.id = PICKHUD_ID; hud.setAttribute("role", "status");
    label = el("span", "cyb-ui-hudt", "");
    cancel = el("button", "cyb-ui-chip", "Откажи"); cancel.type = "button";
    hud.appendChild(label); hud.appendChild(cancel);
    doc.body.appendChild(box); doc.body.appendChild(hud);
    pick = { mode: mode, box: box, hud: hud, label: label, last: null, timer: 0 };
    cancel.addEventListener("click", function () { stopPick(true); open(); renderPick(); });
    pick.onMove = function (e) { pick.last = { x: e.clientX, y: e.clientY }; if (pick.mode === "click") highlight(e.target); };
    pick.onKey = function (e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); stopPick(true); open(); renderPick(); } };
    pick.onBlock = function (e) {
      if (ours(e.target)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.type === "click") finishPick(e.target, e.clientX, e.clientY);
    };
    win.addEventListener("mousemove", pick.onMove, true);
    win.addEventListener("keydown", pick.onKey, true);
    if (mode === "click") {
      label.textContent = "Кликни върху елемента. Esc — отказ.";
      BLOCKED.forEach(function (t) { win.addEventListener(t, pick.onBlock, true); });
    } else {
      label.textContent = "След " + secs + " с взимам елемента под мишката. Отвори менюто или посочи елемента.";
      pick.timer = win.setInterval(function () {
        var q, t2;
        secs--;
        if (secs > 0) { label.textContent = "След " + secs + " с взимам елемента под мишката. Отвори менюто или посочи елемента."; return; }
        q = pick && pick.last;
        t2 = q ? doc.elementFromPoint(q.x, q.y) : null;
        if (t2 && ours(t2)) t2 = null;
        finishPick(t2, q ? q.x : 0, q ? q.y : 0);
      }, PICK_TICK);
    }
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Skeleton of a screen: the structure and nothing else
     Kept: the tag, the readable part of every class name (the part before Discord's hash), role, type, a few aria states, and
     the NAMES of data attributes. Left out: all text, every other attribute value (links, pictures, ids, labels, names), every
     number of five digits or more. Pictures, icons and fields are single leaf lines. Repeated siblings are counted, not listed.
     --------------------------------------------------------------------------------------------------------------- */
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, LINK: 1, META: 1, NOSCRIPT: 1, TEMPLATE: 1, TITLE: 1, HEAD: 1 };
  var LEAF_TAGS = { SVG: 1, IMG: 1, CANVAS: 1, VIDEO: 1, AUDIO: 1, IFRAME: 1, INPUT: 1, TEXTAREA: 1, SELECT: 1, PICTURE: 1, OBJECT: 1, EMBED: 1 };
  var ARIA_KEEP = ["aria-hidden", "aria-expanded", "aria-selected", "aria-checked", "aria-current", "aria-disabled", "aria-pressed", "aria-haspopup", "aria-orientation", "aria-modal", "aria-live"];

  function blank(s) { return String(s).replace(/\d{5,}/g, "#"); }
  function hash53(str, seed) {
    var h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed, i, ch;
    for (i = 0; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }

  function skHead(n) {
    var s = n.tagName.toLowerCase(), c = cls(n).trim().split(/\s+/).filter(Boolean).slice(0, 6).map(function (x) { return blank(semClass(x)); }), at = [], i, a, v, nm;
    if (c.length) s += "." + c.join(".");
    if (n.getAttribute("role")) at.push("role=" + blank(n.getAttribute("role")).slice(0, 24));
    if (n.getAttribute("type") && /^(input|button|textarea)$/i.test(n.tagName)) at.push("type=" + blank(n.getAttribute("type")).slice(0, 16));
    if (n.getAttribute("contenteditable") !== null) at.push("contenteditable=" + (n.getAttribute("contenteditable") === "false" ? "false" : "true"));
    ARIA_KEEP.forEach(function (k) { v = n.getAttribute(k); if (v !== null && /^[a-z]{1,12}$/.test(v)) at.push(k + "=" + v); });
    for (i = 0; i < n.attributes.length && at.length < 14; i++) {
      a = n.attributes[i]; nm = a.name;
      if (nm.indexOf("data-") !== 0) continue;
      if (nm === "data-list-item-id" || nm === "data-list-id") at.push(nm + "=" + blank(String(a.value).split("___")[0]).slice(0, 30) + "___");
      else at.push(nm);
    }
    return at.length ? s + " [" + at.join(" ") + "]" : s;
  }

  function skTree(n, depth, ctx) {
    var tag = n.tagName.toUpperCase(), node, h, kid, child, hid = false;
    if (SKIP_TAGS[tag] || ours(n)) return null;
    if (ctx.count >= ctx.max) { ctx.cut = true; return null; }
    if (n.hidden) hid = true;
    else { try { hid = win.getComputedStyle(n).display === "none"; } catch (e) { hid = false; } }
    if (hid) { ctx.hidden++; return null; }
    ctx.count++;
    node = { head: skHead(n), kids: [], size: 1 };
    h = hash53(node.head, 1);
    if (!LEAF_TAGS[tag] && depth < ctx.depth) {
      for (child = n.firstElementChild; child; child = child.nextElementSibling) {
        kid = skTree(child, depth + 1, ctx);
        if (kid) { node.kids.push(kid); node.size += kid.size; h = hash53(h + ":" + kid.hash, 7); }
      }
    }
    node.hash = h;
    return node;
  }
  function skHashes(node, set) {
    if (node.size >= 4) set[node.hash] = 1;
    node.kids.forEach(function (k) { skHashes(k, set); });
    return set;
  }
  function skPrint(node, depth, ctx, out) {
    var i, j, k, run, pad = "", d;
    for (d = 0; d < depth; d++) pad += "  ";
    for (i = 0; i < node.kids.length; i = j) {
      k = node.kids[i];
      for (j = i + 1; j < node.kids.length && node.kids[j].hash === k.hash; j++) { /* count the run */ }
      run = j - i;
      if (out.length >= ctx.maxLines) { ctx.cut = true; return; }
      if (ctx.baseline && k.size >= 4 && ctx.baseline[k.hash]) {
        out.push(pad + k.head + (run > 1 ? "  ×" + run : "") + "  ⟨като в основния екран: " + k.size + " възела⟩");
        continue;
      }
      out.push(pad + k.head + (run > 1 ? "  ×" + run : ""));
      skPrint(k, depth + 1, ctx, out);
    }
  }
  /* { text, lines, nodes, hidden, cut, tree } */
  function skeleton(opts) {
    var o = opts || {}, root = o.root || doc.body, ctx = { count: 0, max: o.maxNodes || 30000, depth: 90, hidden: 0, cut: false, maxLines: o.maxLines || 3000, baseline: o.baseline || null }, tree, out = [];
    tree = skTree(root, 0, ctx);
    if (!tree) return { text: "", lines: 0, nodes: 0, hidden: ctx.hidden, cut: false, tree: null };
    out.push(tree.head);
    skPrint(tree, 1, ctx, out);
    if (ctx.cut) out.push("… (изрязано: твърде голям екран)");
    return { text: out.join("\n"), lines: out.length, nodes: ctx.count, hidden: ctx.hidden, cut: ctx.cut, tree: tree };
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Tour of the screens (group P)
     The person opens each screen, presses F8 (it saves the skeleton and the theme parts the screen shows, without clicking
     anything, so menus and pop-outs stay open), takes a screenshot as usual, and at the end copies everything in one text.
     --------------------------------------------------------------------------------------------------------------- */
  var TOUR = [
    { id: "main", title: "Основен чат", how: "Отвори сървър и текстов канал със съобщения. Това е основата: останалите екрани се сравняват с нея." },
    { id: "appearance", title: "Настройки → Външен вид", how: "Зъбното колело долу вляво, после Външен вид." },
    { id: "roles", title: "Сървър → Роли", how: "Името на сървъра горе вляво → Настройки на сървъра → Роли." },
    { id: "emoji", title: "Сървър → Емоджита", how: "Настройки на сървъра → Емоджи." },
    { id: "picker", title: "Избирач на емоджи и GIF", how: "В полето за съобщения отвори GIF или емоджи и остави избирача отворен." },
    { id: "profile", title: "Профил", how: "Кликни върху потребител (в списъка с членове или до съобщение), докато се отвори профилът." },
    { id: "voice", title: "Гласов канал със споделяне на екран", how: "Влез в гласов канал и сподели екрана (може за малко)." },
    { id: "thread", title: "Нишка", how: "Отвори нишка от съобщение." },
    { id: "forum", title: "Форум", how: "Отвори форум канал със списък от публикации." },
    { id: "search", title: "Търсене в чата", how: "Кликни в търсачката горе вдясно, напиши нещо и остави резултатите." },
    { id: "inbox", title: "Inbox", how: "Иконата Inbox горе вдясно." },
    { id: "quick", title: "Ctrl+K", how: "Натисни Ctrl+K (бързият превключвател) и остави го отворен." },
    { id: "context", title: "Контекстно меню", how: "Десен бутон върху канал или съобщение; когато менюто е отворено, натисни F8." },
    { id: "embed", title: "Съобщение с embed и код", how: "Намери съобщение с картичка (embed) и блок с код." }
  ];

  function tourDone() { return TOUR.filter(function (s) { return tour.shots[s.id]; }).length; }

  function shotBlock(i, s, shot) {
    return ["=== " + (i + 1) + "/" + TOUR.length + " " + s.title + " · " + shot.lines + " реда · " + shot.w + "x" + shot.h + " ===", shot.hooks, shot.text, ""].join("\n");
  }
  function tourText() {
    var out = ["CYBERNETIC " + VERSION + " · обиколка на екраните", "тема " + (themeVersion() || "?") + " · " + envInfo(), "записани екрани: " + tourDone() + " от " + TOUR.length +
      ". Подредбата е само структура: без текст, имена, снимки и адреси. ⟨като в основния екран⟩ значи подреждане, еднакво с екрана от стъпка 1.", ""];
    TOUR.forEach(function (s, i) { if (tour.shots[s.id]) out.push(shotBlock(i, s, tour.shots[s.id])); });
    return out.join("\n");
  }

  /* saves the screen the person sees now as step i (the first one saved also becomes the baseline the others are compared with) */
  function captureStep(i) {
    var s = TOUR[i], base = tour.baseline && tour.baselineId !== s.id ? tour.baseline : null, sk, hk, present, miss, shot;
    if (!s) return null;
    sk = skeleton({ baseline: base, maxLines: 1600 });
    hk = scanHooks();
    present = hk.ctx.filter(function (x) { return x.found; }).map(function (x) { return x.name; });
    miss = hk.missing.map(function (x) { return x.name; });
    if (!tour.baseline && sk.tree) { tour.baseline = skHashes(sk.tree, {}); tour.baselineId = s.id; }
    shot = {
      id: s.id, lines: sk.lines, nodes: sk.nodes, cut: sk.cut, w: win.innerWidth, h: win.innerHeight, text: sk.text,
      hooks: "части на темата на екрана: " + (hk.present) + " от " + hk.total + (present.length ? " (" + present.join(", ") + ")" : "") + (miss.length ? " · липсват основни: " + miss.join(", ") : ""),
      at: Date.now()
    };
    tour.shots[s.id] = shot;
    return shot;
  }

  function hudFlash(text) {
    if (!tourHud) return;
    tourHud.msg.textContent = text;
    win.clearTimeout(tourHud.msgTimer);
    tourHud.msgTimer = win.setTimeout(function () { if (tourHud) tourHud.msg.textContent = ""; }, 4000 + TOUR_SLIM);
  }
  /* right after F8 the bar becomes a one-line pill on the (empty) middle of the title bar for a few seconds: the screenshot taken
     next shows the screen, not the bar. A click on the pill brings the bar back at once. */
  function hudSlim() {
    if (!tourHud || !TOUR_SLIM) return;
    tourHud.root.classList.add("cyb-ui-slim");
    win.clearTimeout(tourHud.slimTimer);
    tourHud.slimTimer = win.setTimeout(hudFull, TOUR_SLIM);
  }
  function hudFull() {
    if (!tourHud) return;
    win.clearTimeout(tourHud.slimTimer);
    tourHud.root.classList.remove("cyb-ui-slim");
  }
  var tourHud = null;
  function buildHud() {
    var root = el("div"), t = el("div", "cyb-ui-hudt"), how = el("div", "cyb-ui-hudh"), row = el("div", "cyb-ui-btns"), msg = el("div", "cyb-ui-hudm"), b1, b2, b3, b4;
    root.id = HUD_ID; root.setAttribute("role", "status");
    b1 = el("button", "cyb-ui-chip", "Запиши (F8)"); b2 = el("button", "cyb-ui-chip", "Пропусни"); b3 = el("button", "cyb-ui-chip", "Назад"); b4 = el("button", "cyb-ui-chip", "Край");
    [b1, b2, b3, b4].forEach(function (b) { b.type = "button"; row.appendChild(b); });
    root.appendChild(t); root.appendChild(how); root.appendChild(row); root.appendChild(msg);
    b1.addEventListener("click", tourCapture);
    b2.addEventListener("click", function () { tourGo(tour.step + 1); });
    b3.addEventListener("click", function () { tourGo(tour.step - 1); });
    b4.addEventListener("click", stopTour);
    root.addEventListener("click", function () { if (root.classList.contains("cyb-ui-slim")) hudFull(); });
    doc.body.appendChild(root);
    tourHud = { root: root, title: t, how: how, msg: msg, msgTimer: 0, slimTimer: 0 };
  }
  function renderHud() {
    var s, done;
    if (!tourHud) return;
    s = TOUR[tour.step];
    done = tourDone();
    tourHud.title.textContent = "Обиколка " + (tour.step + 1) + "/" + TOUR.length + " · " + s.title + (tour.shots[s.id] ? "  ✓" : "") + "  ·  записани " + done;
    tourHud.how.textContent = s.how + " Щом екранът е отворен, натисни F8" + (TOUR_SLIM ? " (лентата се свива за " + Math.round(TOUR_SLIM / 1000) + " с, за да не е на снимката)" : "") + ", после направи снимка с Win+Shift+S.";
  }
  function tourGo(i) {
    tour.step = Math.max(0, Math.min(TOUR.length - 1, i));
    renderHud();
    renderTour();
  }
  function tourCapture() {
    var i = tour.step, shot;
    try { shot = captureStep(i); } catch (e) { hudFlash("Не успях да запиша екрана."); return; }
    if (!shot) return;
    hudFlash("✓ Записах „" + TOUR[i].title + "“ · " + shot.lines + " реда · снимка: Win+Shift+S");
    if (i < TOUR.length - 1) { tour.step = i + 1; }
    renderHud();
    renderTour();
    hudSlim();
  }
  function startTour() {
    if (tour.running) return;
    tour.running = true;
    if (isOpen) close(false);
    buildHud();
    renderHud();
    renderTour();
  }
  function stopTour() {
    if (!tour.running) return;
    tour.running = false;
    if (tourHud) { win.clearTimeout(tourHud.msgTimer); win.clearTimeout(tourHud.slimTimer); tourHud.root.remove(); tourHud = null; }
    if (started) { open(); revealGroup("P"); renderTour(); }
  }
  function resetTour() {
    tour.shots = {}; tour.baseline = null; tour.baselineId = ""; tour.step = 0;
    renderHud(); renderTour();
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The panel's tool groups (L profiles, M servers and schedule, N theme check, O show element, P tour, Q automatic saving)
     --------------------------------------------------------------------------------------------------------------- */
  function chip(label, onClick) {
    var b = el("button", "cyb-ui-chip", label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  function copyChip(label, getText, area) {
    var b = chip(label, function () {
      copyText(getText()).then(function (ok) {
        b.textContent = ok ? "Копирано ✓" : "Маркирай и копирай ръчно";
        if (!ok && area) { area.focus(); area.select(); }
        win.setTimeout(function () { b.textContent = label; }, 2500);
      });
    });
    return b;
  }
  function readArea(label, rows) {
    var ta = el("textarea", "cyb-ui-ta");
    ta.readOnly = true; ta.rows = rows || 8; ta.spellcheck = false; ta.setAttribute("aria-label", label);
    return ta;
  }

  function buildHealthTool(rows) {
    var h = {}, det, row;
    rows.appendChild(el("div", "cyb-ui-small", "Показва версиите на плъгина и на темата, кои части на темата не намират елементите си на този екран (така се познава, че Discord е преименувал нещо) и колко кадъра в секунда има с ефектите и без тях."));
    h.stat = el("div", "cyb-ui-kv", "");
    h.list = el("ul", "cyb-ui-list");
    h.list.setAttribute("role", "status");
    h.area = readArea("Пълен отчет от проверката", 8);
    det = el("details", "cyb-ui-diag");
    det.appendChild(el("summary", "", "Пълен отчет (за копиране)"));
    det.appendChild(h.area);
    row = el("div", "cyb-ui-btns");
    row.appendChild(chip("Провери", runHealth));
    row.appendChild(copyChip("Копирай отчета", function () { if (!health) runHealth(); return h.area.value; }, h.area));
    rows.appendChild(h.stat); rows.appendChild(h.list); rows.appendChild(row); rows.appendChild(det);
    ui.health = h;
    renderHealth();
  }

  /* the frame test: it was the second part of the theme check, and is now the first part of "Производителност и анимации" */
  function buildFpsPart(rows) {
    var f = {}, row, head, thead, tr;
    rows.appendChild(el("div", "cyb-ui-kv", "Кадри в секунда"));
    rows.appendChild(el("div", "cyb-ui-small", "Три измервания, около 10 секунди общо: с ефектите както си ги настроил, с икономичната орбита и с Lite. Не мърдай мишката и не сменяй прозореца, докато върви."));
    f.start = chip("Измери (10 с)", runFpsTest);
    f.stop = chip("Спри", cancelFpsTest);
    f.stat = el("div", "cyb-ui-small", "");
    f.stat.setAttribute("role", "status");
    row = el("div", "cyb-ui-btns"); row.appendChild(f.start); row.appendChild(f.stop);
    f.table = el("table", "cyb-ui-tbl");
    thead = el("thead"); tr = el("tr");
    ["", "к/с", "най-слабите 5%", "мс на кадър"].forEach(function (t) { head = el("th", "", t); head.scope = "col"; tr.appendChild(head); });
    thead.appendChild(tr); f.table.appendChild(thead);
    f.body = el("tbody"); f.table.appendChild(f.body);
    f.verdict = el("div", "cyb-ui-note", "");
    f.area = readArea("Резултат от измерването", 8);
    f.copy = copyChip("Копирай резултата", function () { return f.area.value; }, f.area);
    rows.appendChild(row); rows.appendChild(f.stat); rows.appendChild(f.table); rows.appendChild(f.verdict); rows.appendChild(f.copy);
    rows.appendChild(f.area);
    ui.fps = f;
    renderFps();
  }

  function buildPickTool(rows) {
    var p = {}, s = {}, row, wrap;
    rows.appendChild(el("div", "cyb-ui-small", "Кликни върху нещо в Discord и получаваш кое правило му рисува рамка, сянка или контур. Докато избираш, кликовете не стигат до Discord. За менюта и подсказки, които се затварят, ползвай втория бутон: пускаш го, отваряш менюто и държиш мишката върху елемента."));
    p.status = el("div", "cyb-ui-small", "");
    p.status.setAttribute("role", "status");
    p.area = readArea("Правилата на избрания елемент", 12);
    row = el("div", "cyb-ui-btns");
    row.appendChild(chip("Избери елемент", function () { startPick("click"); }));
    row.appendChild(chip("Избери след " + PICK_SECONDS + " с", function () { startPick("timer"); }));
    wrap = el("div", "");
    wrap.appendChild(p.area);
    wrap.appendChild(copyChip("Копирай", function () { return p.area.value; }, p.area));
    p.wrap = wrap;
    rows.appendChild(row); rows.appendChild(p.status); rows.appendChild(wrap);
    ui.pick = p;

    rows.appendChild(el("hr", "cyb-ui-hr"));
    rows.appendChild(el("div", "cyb-ui-kv", "Скелет на екрана"));
    rows.appendChild(el("div", "cyb-ui-small", "Само структурата: етикети, имена на класове и роли. Без съобщения, имена, снимки, адреси и етикети. Първо го виждаш тук, после решаваш дали да го копираш."));
    s.stat = el("div", "cyb-ui-small", "");
    s.stat.setAttribute("role", "status");
    s.area = readArea("Скелет на екрана", 12);
    row = el("div", "cyb-ui-btns");
    row.appendChild(chip("Покажи скелета", makeSkeleton));
    s.copy = copyChip("Копирай скелета", function () { return s.area.value; }, s.area);
    row.appendChild(s.copy);
    rows.appendChild(row); rows.appendChild(s.stat); rows.appendChild(s.area);
    ui.skel = s;
    renderPick();
  }

  var skelResult = null;
  function makeSkeleton() {
    var sk = skeleton({ maxLines: 2500 });
    skelResult = sk;
    ui.skel.area.value = sk.text;
    ui.skel.stat.textContent = sk.lines + " реда, " + Math.max(1, Math.round(sk.text.length / 1024)) + " КБ, " + sk.nodes + " елемента" + (sk.hidden ? ", " + sk.hidden + " скрити са пропуснати" : "") +
      (sk.cut ? ". Изрязан: екранът е твърде голям." : ".") + " Няма текст, имена, снимки и адреси.";
  }

  function buildTourTool(rows) {
    var t = {}, row;
    rows.appendChild(el("div", "cyb-ui-small", "Тръгваш по екраните един по един. На всеки: отваряш го, натискаш F8 (записва структурата му, без да кликаш, затова менютата остават отворени; лентата горе се свива за няколко секунди, за да не е на снимката) и правиш снимка с Win+Shift+S. В края копираш всичко и ми го пращаш заедно със снимките. Записаното се пази само докато Discord е отворен."));
    t.start = chip("Започни обиколката", startTour);
    t.reset = chip("Нулирай", resetTour);
    row = el("div", "cyb-ui-btns"); row.appendChild(t.start); row.appendChild(t.reset);
    t.list = el("ol", "cyb-ui-steps");
    t.stat = el("div", "cyb-ui-small", "");
    t.stat.setAttribute("role", "status");
    t.area = readArea("Всичко записано от обиколката", 10);
    t.copy = copyChip("Копирай всичко", function () { return t.area.value; }, t.area);
    rows.appendChild(row); rows.appendChild(t.list); rows.appendChild(t.stat); rows.appendChild(t.copy); rows.appendChild(t.area);
    ui.tour = t;
    renderTour();
  }

  function cancelAutoLite() {
    suppressed.battery = suppressed.battery || auto.battery;
    suppressed.fps = suppressed.fps || auto.fps;
    auto.battery = false; auto.fps = false; autoWhy.battery = ""; autoWhy.fps = "";
    applyAuto();
  }
  function buildAutoTool(rows) {
    var a = {}, row;
    a.state = el("div", "cyb-ui-note", "");
    a.state.setAttribute("role", "status");
    a.back = chip("Върни ефектите", function () { cancelAutoLite(); });
    row = el("div", "cyb-ui-btns"); row.appendChild(a.back);
    rows.appendChild(a.state); rows.appendChild(row);
    ui.auto = a;
  }

  /* ---- group L: the profiles, with the text for another computer ---------------------------------------------------------- */
  function setText(node, text) { if (node && node.textContent !== text) node.textContent = text; }
  function setStatus(node, text, kind) {
    var c = "cyb-ui-status" + (kind ? " " + kind : "");
    if (!node) return;
    setText(node, text);
    if (node.className !== c) node.className = c;
  }

  function buildProfilesTool(rows) {
    var f = {}, row, look;
    rows.appendChild(el("div", "cyb-ui-small", "Профилът е снимка на настройките. „Приложи“ ги слага наведнъж (после има „Върни“). Игра и Стрийм пипат само ефектите и вида, цветът ти остава; Спокойно и Нощ са пълни и сменят и схемата. Тези четири са примери: презапиши ги, изтрий ги или направи свои."));
    f.list = el("ul", "cyb-ui-plist");
    rows.appendChild(f.list);
    f.restore = chip("Върни примерните профили", restoreSeeds);
    f.undel = chip("Върни изтрития", function () { var d = delStack[delStack.length - 1]; if (d) undoDelete(d.p.id); });
    f.undel.hidden = true;
    row = el("div", "cyb-ui-btns"); row.appendChild(f.restore); row.appendChild(f.undel);
    rows.appendChild(row);

    rows.appendChild(el("div", "cyb-ui-kv", "Нов профил от сегашните настройки"));
    f.name = el("input", "cyb-ui-in cyb-ui-grow");
    f.name.type = "text"; f.name.maxLength = NAME_MAX; f.name.placeholder = "Име на профила"; f.name.setAttribute("aria-label", "Име на новия профил");
    f.look = el("input"); f.look.type = "checkbox"; f.look.checked = true;
    look = el("label", "cyb-ui-chk"); look.appendChild(f.look); look.appendChild(doc.createTextNode("с цвят, шрифт и форма"));
    f.save = chip("Запази профила", function () {
      var p = saveProfile(f.name.value, f.look.checked);
      if (!p) { setStatus(f.stat, cleanName(f.name.value) ? "Повече от " + MAX_PROFILES + " профила не се събират." : "Напиши име на профила.", "bad"); return; }
      f.name.value = "";
      setStatus(f.stat, "Запазено: „" + p.n + "“.", "ok");
    });
    f.name.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); f.save.click(); } });
    row = el("div", "cyb-ui-btns"); row.appendChild(f.name); row.appendChild(look); row.appendChild(f.save);
    f.stat = el("div", "cyb-ui-status", ""); f.stat.setAttribute("role", "status");
    rows.appendChild(row); rows.appendChild(f.stat);

    rows.appendChild(el("hr", "cyb-ui-hr"));
    rows.appendChild(el("div", "cyb-ui-kv", "Пренос на друг компютър"));
    rows.appendChild(el("div", "cyb-ui-small", "Копирай текста долу и го сложи в „Внеси“ на другия компютър. В него са настройките, профилите, правилата за сървъри (с имената и номерата им) и графикът. Внасянето заменя сегашните; после има „Върни“."));
    f.exp = readArea("Текст за пренос", 4);
    f.expCopy = copyChip("Копирай текста", function () { f.exp.value = exportText(); return f.exp.value; }, f.exp);
    row = el("div", "cyb-ui-btns"); row.appendChild(f.expCopy);
    rows.appendChild(f.exp); rows.appendChild(row);
    f.imp = el("textarea", "cyb-ui-ta");
    f.imp.rows = 4; f.imp.spellcheck = false; f.imp.placeholder = "Постави тук текст, който започва с " + EXPORT_PREFIX + "."; f.imp.setAttribute("aria-label", "Текст за внасяне");
    f.impBtn = chip("Внеси", function () {
      var r = importText(f.imp.value);
      if (!r.ok) { setStatus(f.impStat, r.error, "bad"); return; }
      f.imp.value = "";
      setStatus(f.impStat, "Внесено.", "ok");
    });
    f.impStat = el("div", "cyb-ui-status", ""); f.impStat.setAttribute("role", "status");
    row = el("div", "cyb-ui-btns"); row.appendChild(f.impBtn);
    rows.appendChild(f.imp); rows.appendChild(row); rows.appendChild(f.impStat);
    ui.prof = f;
  }

  /* the profile buttons at the top and the list in group L: drawn again when the list changes */
  function renderProfiles() {
    var f = ui && ui.prof;
    if (!ui || !ui.profRow) return;
    ui.profRow.textContent = "";
    ui.profRow.appendChild(el("span", "cyb-ui-cap", "Профили"));
    profiles.forEach(function (p) {
      var b = el("button", "cyb-ui-chip", p.n);
      b.type = "button"; b.setAttribute("aria-pressed", "false"); b.setAttribute("data-profile", p.id); b.title = profileInfo(p);
      b.addEventListener("click", function () { applyProfile(p); });
      ui.profRow.appendChild(b);
    });
    if (!profiles.length) ui.profRow.appendChild(el("span", "cyb-ui-small", "Няма: запази първия в " + placeOf("L") + "."));
    if (!f) return;
    f.list.textContent = "";
    profiles.forEach(function (p) {
      var li = el("li", "cyb-ui-prow"), nm = el("span", "cyb-ui-pname"), a, o, d;
      nm.appendChild(el("b", "", p.n)); nm.appendChild(el("span", "", profileInfo(p)));
      a = chip("Приложи", function () { applyProfile(p); }); a.setAttribute("aria-label", "Приложи профила " + p.n);
      o = chip("Презапиши", function () { overwriteProfile(p); }); o.setAttribute("aria-label", "Презапиши профила " + p.n + " със сегашните настройки");
      d = chip("Изтрий", function () { deleteProfile(p.id); }); d.setAttribute("aria-label", "Изтрий профила " + p.n);
      li.appendChild(nm); li.appendChild(a); li.appendChild(o); li.appendChild(d);
      f.list.appendChild(li);
    });
    if (!profiles.length) f.list.appendChild(el("li", "cyb-ui-small", "Няма профили."));
    f.restore.hidden = SEEDS.every(function (s) { return !!profileById(s.id); });
    f.undel.hidden = !delStack.length;
    if (delStack.length) f.undel.textContent = "Върни „" + delStack[delStack.length - 1].p.n + "“";
  }
  function renderProfileState() {
    if (!ui || !ui.profRow) return;
    [].forEach.call(ui.profRow.querySelectorAll("button[data-profile]"), function (b) {
      var p = profileById(b.getAttribute("data-profile"));
      b.setAttribute("aria-pressed", p && profileActive(p) ? "true" : "false");
    });
  }

  /* ---- group M: a scheme for each server, and the schedule ------------------------------------------------------------------ */
  function buildRulesTool(rows) {
    var f = {}, row;
    rows.appendChild(el("div", "cyb-ui-kv", "Схема по сървър"));
    rows.appendChild(el("div", "cyb-ui-small", "Всеки сървър може да има своя схема. Отвори сървъра и натисни „Добави този сървър“. Докато си в него, схемата е от правилото му; в личните съобщения и в другите сървъри е твоята. Сървърът се познава по адреса на прозореца."));
    f.add = chip("Добави този сървър", function () { addServerRule(); });
    row = el("div", "cyb-ui-btns"); row.appendChild(f.add);
    f.addStat = el("div", "cyb-ui-status", ""); f.addStat.setAttribute("role", "status");
    f.servers = el("ul", "cyb-ui-rlist"); f.servers.setAttribute("aria-label", "Правила за сървъри");
    rows.appendChild(row); rows.appendChild(f.addStat); rows.appendChild(f.servers);

    rows.appendChild(el("hr", "cyb-ui-hr"));
    rows.appendChild(el("div", "cyb-ui-kv", "График"));
    rows.appendChild(el("div", "cyb-ui-small", "В посочените часове (всеки ден) избраният профил е върху настройките ти: каквото сменя, е заключено. Щом часовете минат, всичко се връща. Ако краят е по-рано от началото, времето минава през полунощ; ако са еднакви, правилото важи цял ден. Първото подходящо правило печели."));
    f.sched = el("ul", "cyb-ui-rlist"); f.sched.setAttribute("aria-label", "Правила по график");
    f.schedStat = el("div", "cyb-ui-status", ""); f.schedStat.setAttribute("role", "status");
    f.addRule = chip("Добави правило", function () { addSchedRule(); });
    row = el("div", "cyb-ui-btns"); row.appendChild(f.addRule);
    rows.appendChild(f.sched); rows.appendChild(f.schedStat); rows.appendChild(row);
    ui.rules = f;
  }

  function renderRules() {
    var f = ui && ui.rules;
    if (!f) return;
    f.servers.textContent = "";
    Object.keys(servers).forEach(function (g) {
      var r = servers[g], li = el("li", "cyb-ui-rrow"), here = el("span", "cyb-ui-here", "● тук"), nm = el("input", "cyb-ui-in cyb-ui-grow"), sel = el("select", "cyb-ui-in"), x, rng;
      li.setAttribute("data-gid", g);
      here.hidden = true;
      nm.type = "text"; nm.maxLength = NAME_MAX; nm.value = r.n; nm.setAttribute("aria-label", "Име на сървъра");
      nm.addEventListener("input", function () { var n = cleanName(nm.value); if (n) { r.n = n; scheduleSave(); } });
      sel.setAttribute("aria-label", "Схема за " + r.n);
      SCHEMES.forEach(function (sc) { var o = el("option", "", sc.n + " · " + sc.name); o.value = String(sc.n); sel.appendChild(o); });
      sel.value = String(r.s);
      sel.addEventListener("change", function () { setServerScheme(g, parseInt(sel.value, 10)); });
      x = chip("✕", function () { removeServerRule(g); }); x.setAttribute("aria-label", "Махни правилото за " + r.n);
      li.appendChild(here); li.appendChild(nm); li.appendChild(sel); li.appendChild(x);
      if (r.s === 5) {
        rng = el("input", "cyb-ui-rng cyb-ui-hue");
        rng.type = "range"; rng.min = "0"; rng.max = "360"; rng.step = "1"; rng.value = String(typeof r.h === "number" ? r.h : 200); rng.setAttribute("aria-label", "Нюанс за " + r.n);
        rng.addEventListener("input", function () { r.h = parseInt(rng.value, 10); scheduleSave(); refreshLayers(true); });
        li.appendChild(rng);
      }
      f.servers.appendChild(li);
    });
    f.sched.textContent = "";
    sched.forEach(function (rule) {
      var li = el("li", "cyb-ui-rrow"), sw2 = el("button", "cyb-ui-sw cyb-ui-sw-sm"), from = el("input", "cyb-ui-in"), to = el("input", "cyb-ui-in"), sel = el("select", "cyb-ui-in cyb-ui-grow"), x, o;
      sw2.type = "button"; sw2.setAttribute("role", "switch"); sw2.setAttribute("aria-label", "Правилото е включено"); sw2.setAttribute("aria-checked", rule.on ? "true" : "false");
      sw2.appendChild(el("span", "cyb-ui-knob"));
      sw2.addEventListener("click", function () { rule.on = rule.on ? 0 : 1; sw2.setAttribute("aria-checked", rule.on ? "true" : "false"); scheduleSave(); refreshLayers(true); });
      from.type = "time"; from.value = rule.f; from.setAttribute("aria-label", "От колко часа");
      to.type = "time"; to.value = rule.t; to.setAttribute("aria-label", "До колко часа");
      from.addEventListener("change", function () { if (cleanTime(from.value)) { rule.f = from.value; scheduleSave(); refreshLayers(true); } });
      to.addEventListener("change", function () { if (cleanTime(to.value)) { rule.t = to.value; scheduleSave(); refreshLayers(true); } });
      sel.setAttribute("aria-label", "Профил на правилото");
      profiles.forEach(function (p) { var op = el("option", "", p.n); op.value = p.id; sel.appendChild(op); });
      if (!profileById(rule.p)) { o = el("option", "", "(профилът е изтрит)"); o.value = rule.p; sel.appendChild(o); }
      sel.value = rule.p;
      sel.addEventListener("change", function () { rule.p = sel.value; scheduleSave(); refreshLayers(true); });
      x = chip("✕", function () { removeSchedRule(rule.id); }); x.setAttribute("aria-label", "Махни правилото");
      li.appendChild(sw2); li.appendChild(from); li.appendChild(el("span", "", "–")); li.appendChild(to); li.appendChild(sel); li.appendChild(x);
      f.sched.appendChild(li);
    });
    f.addRule.disabled = !profiles.length || sched.length >= MAX_RULES;
    renderRuleStatus();
  }
  /* the lines that change with the server you are in and with the clock (not the lists, so a field you are typing in keeps its focus) */
  function renderRuleStatus() {
    var f = ui && ui.rules, g = curGuild, sc;
    if (!f || !panel || panel.hidden) return;
    f.add.disabled = !g || !!servers[g] || Object.keys(servers).length >= MAX_SERVERS;
    setStatus(f.addStat, !g ? "Сега не си в сървър (лични съобщения или друг екран): отвори сървър, за да го добавиш."
                         : servers[g] ? "Този сървър вече има правило: „" + servers[g].n + "“." : "Този сървър: „" + guildLabel(g) + "“.");
    [].forEach.call(f.servers.children, function (li) {
      var here = li.getAttribute("data-gid") === g;
      li.classList.toggle("here", here);
      li.firstElementChild.hidden = !here;
    });
    sc = scheduleNow(nowDate());
    setStatus(f.schedStat, !sched.length ? "Няма правила." : sc ? "Сега действа: „" + sc.profile.n + "“ (" + sc.rule.f + "–" + sc.rule.t + ")." : "Сега не действа нито едно правило.");
  }

  /* ---- renderers: bring the DOM up to date with the state ---------------------------------------------------------------- */
  function renderHealth() {
    var h = ui && ui.health, hv;
    if (!h) return;
    h.list.textContent = "";
    if (!health) {
      h.stat.textContent = "Плъгин " + VERSION;
      h.area.value = "";
      return;
    }
    hv = health.ver;
    h.stat.textContent = "Плъгин " + VERSION + " · тема " + (hv.themeVer || (hv.kind === "off" ? "не е заредена" : "без маркер за версия"));
    healthLines(health).forEach(function (l) { h.list.appendChild(el("li", l.bad ? "cyb-ui-bad" : l.ok ? "cyb-ui-ok" : "", (l.bad ? "! " : l.ok ? "✓ " : "") + l.text)); });
    h.area.value = healthFull(health);
  }

  function renderFps() {
    var f = ui && ui.fps, run = testRun, res = fpsResult, name;
    if (!f) return;
    f.start.hidden = !!run;
    f.stop.hidden = !run;
    if (run) {
      PHASES.some(function (ph) { if (ph.key === run.phase) { name = ph.name; return true; } return false; });
      f.stat.textContent = "Измервам " + run.n + " от " + PHASES.length + ": " + (name || "") + ". Не мърдай мишката и не сменяй прозореца.";
    } else if (res) {
      f.stat.textContent = res.reason === "done" ? "Готово." : res.reason === "focus" ? "Прекъснато: прозорецът загуби фокус." : "Прекъснато.";
    } else f.stat.textContent = "Още не е измервано.";
    f.body.textContent = "";
    PHASES.forEach(function (ph) {
      var r = res && res.results[ph.key], tr = el("tr"), th = el("th", "", ph.name), mark = run && run.phase === ph.key ? "…" : "–";
      th.scope = "row";
      tr.appendChild(th);
      tr.appendChild(el("td", "", r ? fmt1(r.fps) : mark));
      tr.appendChild(el("td", "", r ? fmt1(r.low) : mark));
      tr.appendChild(el("td", "", r ? fmt1(r.busy) : mark));
      f.body.appendChild(tr);
    });
    f.verdict.textContent = res ? verdict(res.results) : "";
    f.verdict.hidden = !res || !f.verdict.textContent;
    f.copy.hidden = !res;
    f.area.hidden = !res;
    f.area.value = res ? fpsText(res) : "";
  }

  function renderPick() {
    var p = ui && ui.pick;
    if (!p) return;
    p.wrap.hidden = !pickResult;
    p.area.value = pickResult ? pickResult.text : "";
    p.status.textContent = pickResult ? "Готово: " + pickResult.text.split("\n").length + " реда. Копирай и ми ги прати." : (pick ? "Избирам…" : "");
  }

  function renderTour() {
    var t = ui && ui.tour, done = tourDone(), txt = "";
    if (!t) return;
    t.start.textContent = tour.running ? "Обиколката върви" : (done ? "Продължи обиколката" : "Започни обиколката");
    t.start.disabled = tour.running;
    t.list.textContent = "";
    TOUR.forEach(function (s, i) {
      var li = el("li", tour.running && i === tour.step ? "cur" : ""), shot = tour.shots[s.id], b;
      li.appendChild(el("span", "st" + (shot ? " ok" : ""), shot ? "✓" : String(i + 1)));
      li.appendChild(el("span", "", s.title));
      li.appendChild(el("span", "st", shot ? shot.lines + " реда" : "–"));
      b = chip(shot ? "Пак" : "Запиши сега", function () { tour.step = i; tourCapture(); });
      b.setAttribute("aria-label", (shot ? "Запиши пак: " : "Запиши сега: ") + s.title);
      li.appendChild(b);
      t.list.appendChild(li);
    });
    if (done) txt = tourText();
    t.area.value = txt;
    t.area.hidden = !done;
    t.copy.hidden = !done;
    t.stat.textContent = done + " от " + TOUR.length + " екрана са записани" + (done ? " · " + Math.max(1, Math.round(txt.length / 1024)) + " КБ" : "") + ". Ако текстът е твърде голям за чата, копирай обиколката на два пъти: Нулирай след първата половина.";
  }

  function autoLiteWhy() {
    var w = [];
    if (auto.battery) w.push("батерията е на " + autoWhy.battery);
    if (auto.fps) w.push("кадрите са паднали " + autoWhy.fps);
    return w.join(" и ");
  }
  function renderAuto() {
    var a = ui && ui.auto, s;
    if (!a) return;
    s = autoStatus();
    a.state.textContent = s.length ? "Сега: " + s.join("; ") + "." : "Сега: нищо не е включено автоматично." + (win.navigator.getBattery ? "" : " (Тук няма данни за батерия: правилото за нея не действа.)");
    a.back.hidden = !(auto.battery || auto.fps);
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Light and grid around the mouse pointer (1.8.0, --fx-cursor)
     The one effect of the theme that a style sheet cannot do alone: CSS does not know where the mouse is. The plugin adds one fixed layer and
     moves it with the pointer; what the layer looks like (a soft light, a fine grid that stays fixed to the window) is the theme's (section 5d).
     Two transforms are set per animation frame and nothing else: the layer follows the pointer, and the grid inside it moves the other way
     modulo one big cell (--cyb-cur-cell), so its lines stay where they are in the window. Nothing is laid out or repainted when the mouse moves.
     The layer exists only while it can be seen: the switch is on, the theme is on, and the theme's own number --cyb-cur is 1 (the theme makes
     it 0 in Lite mode, on a still page, with "reduce motion" and in high contrast, so this follows exactly what the theme paints). It listens to
     the pointer only then, reads nothing from the page, takes no click and sends nothing anywhere.
     --------------------------------------------------------------------------------------------------------------- */
  function cssNumber(name) {
    var n = NaN, el = doc.body || doc.documentElement;
    try {
      if (!curStyle || curStyleEl !== el) { curStyleEl = el; curStyle = win.getComputedStyle(el); }
      n = parseFloat(curStyle.getPropertyValue(name));
    } catch (e) { n = NaN; }
    return n;
  }
  function cursorWanted() { return started && themeOn() && val("fx-cursor") === 1 && cssNumber("--cyb-cur") === 1; }
  function curMetrics() {
    var size = cssNumber("--cyb-cur-size"), cell = cssNumber("--cyb-cur-cell");
    return { size: size >= 80 && size <= 2000 ? size : CUR_SIZE, cell: cell >= 8 && cell <= 800 ? cell : CUR_CELL };
  }
  function curMod(a, m) { return ((a % m) + m) % m; }
  function curPlace() {
    var c = cur, rx, ry;
    if (!c) return;
    rx = Math.round(c.x - c.size / 2);
    ry = Math.round(c.y - c.size / 2);
    c.root.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
    c.grid.style.transform = "translate3d(" + (-curMod(rx, c.cell)) + "px," + (-curMod(ry, c.cell)) + "px,0)";   /* the window's own lattice: a line is where a multiple of the cell is, whatever rx is */
  }
  function curFrame() {
    var c = cur;
    if (!c) return;
    c.raf = 0;
    curPlace();
    if (!c.shown) { c.shown = true; c.root.setAttribute("data-on", ""); }
  }
  function curMove(e) {
    var c = cur;
    if (!c || e.pointerType === "touch") return;
    c.x = e.clientX;
    c.y = e.clientY;
    if (!c.raf) c.raf = win.requestAnimationFrame(curFrame);
  }
  function curHide() {
    var c = cur;
    if (!c) return;
    if (c.raf) { win.cancelAnimationFrame(c.raf); c.raf = 0; }
    if (c.shown) { c.shown = false; c.root.removeAttribute("data-on"); }
  }
  function curOut(e) { if (!e.relatedTarget) curHide(); }                    /* the pointer left the window */
  function startCursor() {
    var m = curMetrics(), root, light, wnd, grid;
    if (!doc.body) return;
    root = doc.createElement("div"); root.id = CUR_ID; root.setAttribute("aria-hidden", "true");
    light = doc.createElement("i"); light.setAttribute("data-cyb", "light");
    wnd = doc.createElement("i"); wnd.setAttribute("data-cyb", "win");
    grid = doc.createElement("i"); grid.setAttribute("data-cyb", "grid");
    wnd.appendChild(grid); root.appendChild(light); root.appendChild(wnd);
    doc.body.appendChild(root);
    cur = { root: root, grid: grid, size: m.size, cell: m.cell, x: 0, y: 0, raf: 0, shown: false };
    win.addEventListener("pointermove", curMove, { capture: true, passive: true });
    win.addEventListener("mouseout", curOut, true);
    win.addEventListener("blur", curHide);
  }
  function stopCursor() {
    var c = cur;
    if (!c) return;
    win.removeEventListener("pointermove", curMove, true);
    win.removeEventListener("mouseout", curOut, true);
    win.removeEventListener("blur", curHide);
    if (c.raf) win.cancelAnimationFrame(c.raf);
    cur = null;
    c.root.remove();
  }
  /* called after every change and once a second: the layer is on the page exactly while it is wanted */
  function syncCursor() {
    var m;
    if (cursorWanted()) {
      if (!cur) startCursor();
      else if (!cur.root.isConnected) { if (doc.body) doc.body.appendChild(cur.root); }          /* Discord rebuilt the page body */
      else {
        m = curMetrics();
        if (m.size !== cur.size || m.cell !== cur.cell) { cur.size = m.size; cur.cell = m.cell; curPlace(); }
      }
    } else if (cur) stopCursor();
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Update of the theme from the panel (group R, 1.9.0)
     What it does: it asks the address of the theme file (the one the person gave) which version is there and, when that is newer than the
     theme on the page, puts the new file in place. This part changes the theme only and never writes into Quick CSS; the plugin has its own
     part further down (2.1.0), which the same button and the same timer use.
     What it sends: one plain GET to that address, without cookies and without anything about the person, and only when "Провери" is pressed
     or, once an address has been checked, by the timer that can be switched off. Nothing about the settings or the page goes anywhere.
     Two ways to ask, because what a page may do differs by host:
       - the link route (the host has no fetchText: Vencord): the file is loaded as a style sheet that does not apply yet (a <link> with media
         "not all", which is what Online Themes does too) and the version is read from the loaded sheet. No fetch and no XHR, so Discord's rule
         about where the page may connect does not matter, only where it may load style sheets from.
       - the text route (host.fetchText: BetterDiscord): the host fetches the text, the plugin checks it (header, version, size) and
         host.writeTheme puts it into the themes folder, keeping the old file as .bak ("Върни предишната" puts it back).
     Applying on the link route: the file is switched on as a style sheet placed where the old theme was (so Quick CSS still wins), the
     version on the page is checked and only then the older copies are switched off (never removed: "Върни предишната" switches them on
     again). That lasts until the next start. For good: "Свържи линка" (the address goes into Online Themes, the file is switched off, not
     deleted) or "Обнови от файл…" (a file you picked is written over the theme file).
     --------------------------------------------------------------------------------------------------------------- */

  /* ---- versions: x.y.z ---- */
  function verParts(v) {
    var m = /^(\d{1,4})\.(\d{1,4})\.(\d{1,4})$/.exec(String(v === undefined || v === null ? "" : v).trim());
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  /* -1, 0 or 1; 2 when one of the two is not a version */
  function verCmp(a, b) {
    var x = verParts(a), y = verParts(b), i;
    if (!x || !y) return 2;
    for (i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
    return 0;
  }
  /* the plugin and the theme only have to agree on the first two numbers: a theme newer than that is for a newer plugin */
  function updCompat(v) {
    var a = verParts(v), b = verParts(VERSION);
    return !!a && !!b && (a[0] < b[0] || (a[0] === b[0] && a[1] <= b[1]));
  }

  /* ---- the address of the theme file ---- */
  var UPD_HOSTS = ["raw.githubusercontent.com", "gist.githubusercontent.com", "cdn.jsdelivr.net", "raw.githack.com", "rawcdn.githack.com", "gitlab.com", "codeberg.org", "raw.codeberg.page", "cdn.statically.io"];
  function updHostOk(h) {
    h = String(h || "").toLowerCase();
    return UPD_HOSTS.indexOf(h) !== -1 || /^[a-z0-9][a-z0-9-]*\.github\.io$/.test(h);
  }
  function updBase(u) { return String(u || "").replace(/[?#].*$/, ""); }
  /* { url } for an address the update may use, { url: "", why } for one it may not */
  function updCleanUrl(raw) {
    var s = String(raw === undefined || raw === null ? "" : raw).replace(/^\s*@(?:light|dark)\s+/i, "").trim(), u, local;
    if (!s) return { url: "", why: "Няма адрес." };
    if (s.length > UPD_URL_MAX) return { url: "", why: "Адресът е твърде дълъг." };
    if (/[\u0000- "'<>\\^`{|}]/.test(s)) return { url: "", why: "В адреса има интервал или знак, който не е позволен." };
    if (pageLink(s)) return { url: "", why: "Това е страница в GitHub, не самият файл. Отвори файла там, натисни „Raw“ и копирай този адрес (започва с raw.githubusercontent.com)." };
    try { u = new URL(s); } catch (e) { return { url: "", why: "Това не прилича на адрес (трябва да започва с https://)." }; }
    local = !!host.updAllowLocal && u.protocol === "http:" && (u.hostname === "127.0.0.1" || u.hostname === "localhost");
    if (u.protocol !== "https:" && !local) return { url: "", why: "Приемам само адреси с https://." };
    if (u.username || u.password) return { url: "", why: "В адреса не бива да има име и парола." };
    if (!local && !host.updAnyHost && !updHostOk(u.hostname)) return { url: "", why: "Хостът " + u.hostname + " не е от познатите (GitHub, jsDelivr, GitLab, Codeberg, GitHub Pages). Discord зарежда стилове само от такива адреси." };
    if (!/\.css$/i.test(u.pathname)) return { url: "", why: "Адресът трябва да сочи към файл, който завършва на .css." };
    u.hash = "";
    return { url: u.href, why: "" };
  }
  /* a different address each time, so a copy kept by the browser or by the host's cache is not what answers */
  function updBust(u) { return u + (u.indexOf("?") === -1 ? "?" : "&") + "cyb=" + Date.now().toString(36); }
  /* where the plugin file of the same release lies, next to the theme (plugin/<file>); the repository layout of the package */
  function updPluginUrl() {
    var c = updCleanUrl(upd.u);
    if (!c.url || !host.pluginFile) return "";
    try { return new URL("plugin/" + host.pluginFile, c.url).href.replace(/[?#].*$/, ""); } catch (e) { return ""; }
  }

  /* what is saved (the key ~upd): the address, when it was last checked, the version and the plugin version seen there, the two switches, the version
     a message was shown for and the version the person went back from */
  function cleanUpd(x) {
    var o = { u: "", c: 0, v: "", p: "", a: 1, x: 1, t: "", s: "", q: "", m: 1 };
    if (!x || typeof x !== "object") return o;
    o.u = updCleanUrl(x.u).url;
    o.c = typeof x.c === "number" && isFinite(x.c) && x.c > 0 && x.c < 4e12 ? Math.floor(x.c) : 0;
    o.v = verParts(x.v) ? String(x.v) : "";
    o.p = verParts(x.p) ? String(x.p) : "";
    o.a = x.a === 0 || x.a === false ? 0 : 1;
    o.x = x.m !== 1 || x.x === undefined || x.x === 1 || x.x === true ? 1 : 0;
    o.t = verParts(x.t) ? String(x.t) : "";
    o.s = verParts(x.s) ? String(x.s) : "";
    o.q = verParts(x.q) ? String(x.q) : "";
    return o;
  }

  /* ---- what a theme file says about itself ---- */
  function updCleanNews(s) { return String(s || "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 200); }
  /* the text of a theme file: { ok, version, news, plugin } or { ok: false, why } */
  function updParseText(text) {
    var t = typeof text === "string" ? text : "", head = t.slice(0, 4000), hv, cv, nw, pv;
    if (t.length < 5000) return { ok: false, why: "Файлът е твърде малък, за да е темата." };
    if (t.length > 3000000) return { ok: false, why: "Файлът е твърде голям, за да е темата." };
    if (/^\s*<(?:!doctype|html)/i.test(t)) return { ok: false, why: "Това е уеб страница, не файл с тема." };
    if (!/@name\s+CYBERNETIC\b/i.test(head)) return { ok: false, why: "Това не е темата CYBERNETIC (в заглавието няма @name CYBERNETIC)." };
    cv = /--cyb-version\s*:\s*["']?(\d+\.\d+\.\d+)["']?/.exec(t);
    if (!cv) return { ok: false, why: "В файла няма --cyb-version: това е тема от преди версия 1.4.0." };
    hv = /@version\s+(\d+\.\d+\.\d+)/.exec(head);
    if (hv && hv[1] !== cv[1]) return { ok: false, why: "Файлът е повреден или недовършен: версията в заглавието (" + hv[1] + ") и в --cyb-version (" + cv[1] + ") не съвпадат." };
    nw = /--cyb-news\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(t);
    pv = /--cyb-plugin\s*:\s*["']?(\d+\.\d+\.\d+)["']?/.exec(t);
    return { ok: true, version: cv[1], news: nw ? updCleanNews(nw[1].replace(/\\(.)/g, "$1")) : "", plugin: pv ? pv[1] : "", size: t.length };
  }
  /* a style sheet the browser has loaded: { v, n, p, rules } (the strings stay empty when it does not say); throws when the sheet may not be read */
  function updSheetInfo(sheet) {
    var out = { v: "", n: "", p: "", rules: 0 };
    function clean(s) { return String(s || "").trim().replace(/^["']|["']$/g, ""); }
    function walk(rules, depth) {
      var i, r, v;
      for (i = 0; i < rules.length && !out.v; i++) {
        r = rules[i];
        if (r.style && r.style.getPropertyValue) {
          v = clean(r.style.getPropertyValue("--cyb-version"));
          if (v) { out.v = v; out.n = updCleanNews(clean(r.style.getPropertyValue("--cyb-news"))); out.p = clean(r.style.getPropertyValue("--cyb-plugin")); }
        } else if (depth < 5 && r.cssRules && !r.styleSheet) walk(r.cssRules, depth + 1);
      }
    }
    walk(sheet.cssRules, 0);
    out.rules = sheet.cssRules.length;
    if (!verParts(out.v)) out.v = "";
    return out;
  }

  /* ---- asking. Both routes always answer (never reject): { state: "ok" | "blind" | "nover" | "load" | "timeout" | "bad", version, news, plugin, via, link?, why? }
     "blind" = the file loads but the page may not read it (the version is not known) ---- */
  function updLoad(url, keep) {
    return new Promise(function (resolve) {
      var link = null, done = false, timer = 0, poll = 0, second = false;
      function fin(res) {
        if (done) return;
        done = true;
        win.clearTimeout(timer);
        win.clearInterval(poll);
        if (link) { link.onload = null; link.onerror = null; }
        if (link && !(keep && (res.state === "ok" || res.state === "blind"))) { link.remove(); link = null; }
        res.link = link;
        resolve(res);
      }
      /* What the sheet says (ev: "" while polling, or the event that came). A sheet can be read as soon as its file has arrived: the @import lines inside
         it may still be under way or may have failed (the theme imports its fonts; with those blocked, offline or slow the link only reports an error, or
         reports late), which does not matter here. But a load that failed (404, a type the browser refuses, a rule of the page) leaves a sheet too: an empty
         one, or one that may not be read; those count only together with the event that says what happened. */
      function judge(l, ev) {
        var sh = null, info = null;
        if (done || link !== l) return true;
        try { sh = l.sheet; info = sh ? updSheetInfo(sh) : null; } catch (e) { info = undefined; }
        if (!sh) return false;
        if (info === undefined) {
          if (ev !== "load") return false;
          fin({ state: "blind" });
        } else if (info.v) fin({ state: "ok", version: info.v, news: info.n, plugin: info.p, via: "link" });
        else if (!info.rules) {
          if (!ev) return false;
          fin({ state: "load" });
        } else fin({ state: "nover" });
        return true;
      }
      function attempt(anon) {
        var l;
        win.clearInterval(poll);
        if (link) { link.onload = null; link.onerror = null; link.remove(); }
        l = doc.createElement("link");
        link = l;
        l.id = UPD_PROBE_ID;
        l.rel = "stylesheet";
        l.media = "not all";                                    /* loaded, but it does not apply until it is switched on */
        l.referrerPolicy = "no-referrer";                       /* the address of the Discord window goes nowhere */
        if (anon) l.crossOrigin = "anonymous";                  /* the page may read a sheet that allows it; the request carries no cookies */
        l.onload = function () { if (!judge(l, "load")) fin({ state: "load" }); };
        l.onerror = function () {
          if (judge(l, "error")) return;
          if (anon && !second) { second = true; attempt(false); return; }   /* it may load without being readable: that is a different answer */
          fin({ state: "load" });
        };
        poll = win.setInterval(function () { judge(l); }, UPD_POLL);
        l.href = updBust(url);
        if (keep) updPlace(l); else doc.head.appendChild(l);
      }
      timer = win.setTimeout(function () { fin({ state: "timeout" }); }, UPD_WAIT);
      attempt(true);
    });
  }
  function updFetch(url) {
    return new Promise(function (resolve) {
      var done = false, timer = 0;
      function fin(r) { if (done) return; done = true; win.clearTimeout(timer); resolve(r); }
      timer = win.setTimeout(function () { fin({ state: "timeout" }); }, UPD_WAIT);
      try {
        Promise.resolve(host.fetchText(updBust(url))).then(function (text) {
          var p = updParseText(text);
          fin(p.ok ? { state: "ok", version: p.version, news: p.news, plugin: p.plugin, via: "text", text: text } : { state: "bad", why: p.why });
        }, function (e) {
          fin({ state: "load", why: e && e.message ? String(e.message).slice(0, 120) : "" });
        });
      } catch (e2) { fin({ state: "load" }); }
    });
  }
  function updRemote(url, keep) { return host.fetchText ? updFetch(url) : updLoad(url, keep); }

  /* ---- the file switched on over the page, and the older copies it replaces ---- */
  function updPlace(node) {
    var prev = updLive && updLive.el && updLive.el.parentNode ? updLive.el : null, a = doc.getElementById("vencord-themes"), q;
    if (prev) { prev.parentNode.insertBefore(node, prev.nextSibling); return; }        /* after the one before it, so the newer wins */
    if (a && a.parentNode) { a.parentNode.insertBefore(node, a.nextSibling); return; }  /* where the old theme was: Quick CSS stays above it */
    q = doc.getElementById("vencord-custom-css") || styleEl;
    if (q && q.parentNode) q.parentNode.insertBefore(node, q); else doc.head.appendChild(node);
  }
  /* the older copies of the theme on the page: the imports of Vencord's theme element (a file or a link); with deep also <link> and <style> elements that hold it */
  function updSheets(deep) {
    var out = [], i, r, s, rules, base = updBase(upd.u), a = doc.getElementById("vencord-themes"), mine = updLive && updLive.el, list;
    try {
      rules = a && a.sheet ? a.sheet.cssRules : [];
      for (i = 0; i < rules.length; i++) {
        r = rules[i];
        if (r.styleSheet && r.href && (/cybernetic/i.test(r.href) || (base && updBase(r.href) === base))) out.push(r.styleSheet);
      }
    } catch (e) { /* the theme element is not readable: leave it */ }
    if (!deep) return out;
    list = doc.querySelectorAll('link[rel~="stylesheet"],style');
    for (i = 0; i < list.length; i++) {
      s = list[i];
      if (s === mine || !s.sheet || s.id === UPD_PROBE_ID || s.id === UPD_LIVE_ID || s.id === STYLE_ID || s.id === UI_STYLE_ID || s.id === "vencord-themes" || s.id === "vencord-custom-css") continue;
      if (s.tagName === "LINK" ? /cybernetic/i.test(s.href || "") : (s.textContent.length > 20000 && s.textContent.indexOf("--cyb-version") !== -1)) out.push(s.sheet);
    }
    return out;
  }
  function updOff(list) {
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i].disabled) continue;
      try { list[i].disabled = true; updLive.off.push(list[i]); } catch (e) { /* leave it as it is */ }
    }
  }
  /* Vencord builds its theme element again when its settings change, and the old imports come back: they are switched off again */
  function updKeep() { if (updLive) updOff(updSheets(false)); }
  function updAdopt(node, ver, url) {
    var prev = updLive;
    if (prev && prev.el && prev.el !== node && prev.el.parentNode) prev.el.remove();
    node.id = UPD_LIVE_ID;
    updLive = { el: node, url: url || "", ver: ver, off: prev ? prev.off : [] };
    updOff(updSheets(true));
  }
  function updUndoLive() {
    var i;
    if (!updLive) return false;
    if (updLive.el && updLive.el.parentNode) updLive.el.remove();
    for (i = 0; i < updLive.off.length; i++) { try { updLive.off[i].disabled = false; } catch (e) { /* the sheet is gone */ } }
    updLive = null;
    return true;
  }
  /* waits until the page shows the version (want), or any other version than before when want is not known; true or false */
  function updSettle(want, before, ms) {
    return new Promise(function (resolve) {
      var t0 = Date.now();
      (function poll() {
        var v;
        if (!started) { resolve(false); return; }
        v = themeVersion();
        if (want ? v === want : v !== before) { resolve(true); return; }
        if (Date.now() - t0 >= ms) { resolve(false); return; }
        win.setTimeout(poll, UPD_POLL);
      })();
    });
  }

  /* ---- the actions. Each leaves a result in updRes (what the status line shows) and returns a promise of it ---- */
  function updSet(res) {
    res.at = Date.now();
    updRes = res;
    dlog(res.kind === "err" ? "warn" : "info", "обновяване", "тема: " + res.kind + (res.version ? " " + res.version : "") + (res.why ? " (" + res.why + ")" : ""));
    renderUpdate();
    updBadge();
    return res;
  }
  function updCheck(auto, url) {
    var f = ui && ui.upd, typed, c, tok;
    if (updRun) return Promise.resolve(updRes);
    typed = url !== undefined ? url : (!auto && f ? f.url.value : upd.u);
    if (!auto && !String(typed === undefined || typed === null ? "" : typed).trim()) {      /* an empty box and "Провери": forget the address */
      upd = cleanUpd(null); upd.a = 1; updTouched = true; scheduleSave();
      updUnschedule();
      updRes = null;
      if (f) f.touched = false;
      renderUpdate(); updBadge();
      return Promise.resolve(null);
    }
    c = updCleanUrl(typed);
    if (!c.url) return Promise.resolve(updSet({ kind: "err", why: "bad", text: c.why }));
    tok = ++updToken;
    updRun = "check";
    renderUpdate();
    return updRemote(c.url, false).then(function (r) {
      var res, cmp, now;
      if (!started || tok !== updToken) return updRes;
      updRun = "";
      now = themeVersion();
      if (r.state === "ok") {
        cmp = verCmp(r.version, now);
        res = { kind: !themeOn() ? "off" : cmp === 0 ? "same" : cmp === -1 ? "old" : "new", version: r.version, news: r.news || "", plugin: r.plugin || "", via: r.via };
      } else res = { kind: "err", why: r.state, text: r.why || "" };
      if (auto && res.kind === "err") { renderUpdate(); return res; }     /* a check nobody asked for that fails (no network at the start, say) leaves no message */
      if (r.state === "ok" || r.state === "blind") {                      /* an address that answers is kept; a mistyped one is not */
        upd.u = c.url; upd.c = Date.now();
        if (r.version) { upd.v = r.version; upd.p = verParts(r.plugin) ? r.plugin : ""; }
        updTouched = true; scheduleSave();
        if (f) f.touched = false;
        if (!updTimers.every) updSchedule();
      }
      updSet(res);
      if (auto) updNotify(res);
      return res;
    }, function () {
      if (!started || tok !== updToken) return updRes;
      updRun = "";
      return updSet({ kind: "err", why: "load" });
    });
  }
  function updApply(force) {
    var c = updCleanUrl(upd.u), before = themeVersion(), tok;
    if (updRun) return Promise.resolve(updRes);
    if (!c.url) return Promise.resolve(updSet({ kind: "err", why: "bad", text: c.why }));
    if (!themeOn()) return Promise.resolve(updSet({ kind: "err", why: "off" }));
    tok = ++updToken;
    updRun = "apply";
    renderUpdate();
    return (host.writeTheme ? updApplyWrite(c.url, force, before) : updApplyLive(c.url, force, before)).then(function (res) {
      if (!started || tok !== updToken) return updRes;
      updRun = "";
      if (res.kind === "applied" || res.kind === "written") {
        upd.c = Date.now(); upd.v = res.version || upd.v; upd.p = verParts(res.plugin) ? res.plugin : upd.p; upd.s = "";
        updTouched = true; scheduleSave();
      }
      return updSet(res);
    }, function () {
      if (!started || tok !== updToken) return updRes;
      updRun = "";
      return updSet({ kind: "err", why: "load" });
    });
  }
  /* the link route: load, compare, switch on, check the page, then switch the old copies off */
  function updApplyLive(url, force, before) {
    return updLoad(url, true).then(function (r) {
      var cmp, link = r.link;
      if (r.state !== "ok" && r.state !== "blind") return { kind: "err", why: r.state };
      if (r.state === "ok") {
        cmp = verCmp(r.version, before);
        if (!force && (cmp === 0 || cmp === -1)) { link.remove(); return { kind: cmp === 0 ? "same" : "old", version: r.version, news: r.news, plugin: r.plugin }; }
      } else if (!force) { link.remove(); return { kind: "err", why: "blind" }; }
      link.media = "all";
      return updSettle(r.version || "", before, UPD_POLL_MAX).then(function (good) {
        if (!good) { link.remove(); return { kind: "err", why: "nochange", version: r.version || "", now: themeVersion() }; }
        updAdopt(link, r.version || themeVersion(), url);
        return { kind: "applied", version: r.version || themeVersion(), news: r.news || "", plugin: r.plugin || "", how: "live" };
      });
    });
  }
  /* the text route: fetch, check, write the file, wait until the host has loaded it */
  function updApplyWrite(url, force, before) {
    return updFetch(url).then(function (r) {
      var cmp;
      if (r.state !== "ok") return { kind: "err", why: r.state, text: r.why || "" };
      cmp = verCmp(r.version, before);
      if (!force && (cmp === 0 || cmp === -1)) return { kind: cmp === 0 ? "same" : "old", version: r.version, news: r.news, plugin: r.plugin };
      return updWrite(r.text, r);
    });
  }
  function updWrite(text, p) {
    var before = themeVersion();
    return Promise.resolve(host.writeTheme(text)).then(function (w) {
      if (!w || !w.ok) return { kind: "err", why: "write", text: w && w.why ? String(w.why).slice(0, 120) : "" };
      updBak = !!w.backup;
      return updSettle(p.version, before, UPD_SETTLE).then(function (good) {
        return { kind: good ? "applied" : "written", version: p.version, news: p.news, plugin: p.plugin, file: w.file || "", how: "file" };
      });
    }, function (e) {
      return { kind: "err", why: "write", text: e && e.message ? String(e.message).slice(0, 120) : "" };
    });
  }
  /* a file the person picked, without the link route: switched on as a style element and, when the theme is a file of the host's themes folder, written over it */
  function updApplyText(text, p, before) {
    var st = doc.createElement("style"), info = updInfo, name = info && info.file && info.enabled ? String(info.file) : "";
    st.id = UPD_PROBE_ID;
    st.textContent = text;
    updPlace(st);
    return updSettle(p.version, before, UPD_POLL_MAX).then(function (good) {
      if (!good) { st.remove(); return { kind: "err", why: "nochange", version: p.version, now: themeVersion() }; }
      updAdopt(st, p.version, "");
      if (!name || !host.saveThemeFile) return { kind: "applied", version: p.version, news: p.news, plugin: p.plugin, how: "live", saved: "" };
      return Promise.resolve(host.saveThemeFile(name, text)).then(function (w) {
        return { kind: "applied", version: p.version, news: p.news, plugin: p.plugin, how: "live", saved: w && w.ok ? name : "", saveFailed: !(w && w.ok) };
      }, function () {
        return { kind: "applied", version: p.version, news: p.news, plugin: p.plugin, how: "live", saved: "", saveFailed: true };
      });
    });
  }
  function updReadFile(file) {
    return new Promise(function (resolve, reject) {
      var rd;
      if (file.text) { file.text().then(resolve, reject); return; }
      rd = new FileReader();
      rd.onload = function () { resolve(String(rd.result || "")); };
      rd.onerror = function () { reject(rd.error); };
      rd.readAsText(file);
    });
  }
  function updFromFile(file) {
    var tok, before = themeVersion();
    if (!file || updRun) return Promise.resolve(updRes);
    if (file.size > 3000000) return Promise.resolve(updSet({ kind: "err", why: "bad", text: "Файлът е твърде голям, за да е темата." }));
    if (!themeOn()) return Promise.resolve(updSet({ kind: "err", why: "off" }));
    tok = ++updToken;
    updRun = "apply";
    renderUpdate();
    return updReadFile(file).then(function (text) {
      var p = updParseText(text), cmp;
      if (!started || tok !== updToken) return null;
      if (!p.ok) return { kind: "err", why: "bad", text: p.why };
      cmp = verCmp(p.version, before);
      if (cmp === 0 || cmp === -1) return { kind: cmp === 0 ? "same" : "old", version: p.version, news: p.news, plugin: p.plugin };
      return host.writeTheme ? updWrite(text, p) : updApplyText(text, p, before);
    }).then(function (res) {
      if (!started || tok !== updToken || !res) return updRes;
      updRun = "";
      res.from = String(file.name || "файла").slice(0, 80);
      if (res.kind === "applied" || res.kind === "written") { upd.s = ""; updTouched = true; scheduleSave(); }
      return updSet(res);
    }, function () {
      if (!started || tok !== updToken) return updRes;
      updRun = "";
      return updSet({ kind: "err", why: "read" });
    });
  }
  /* back to what was there: the overlay comes off (the old copies switch on), or the host puts the .bak file back */
  function updBack() {
    var before = themeVersion(), tok, gone = updRes && updRes.version ? updRes.version : (updLive ? updLive.ver : "");
    if (updRun) return Promise.resolve(updRes);
    if (updLive) {
      updUndoLive();
      if (gone) { upd.s = gone; updTouched = true; scheduleSave(); }
      return Promise.resolve(updSet({ kind: "undone" }));
    }
    if (!host.restoreTheme || !updBak) return Promise.resolve(updRes);
    tok = ++updToken;
    updRun = "apply";
    renderUpdate();
    return Promise.resolve(host.restoreTheme()).then(function (w) {
      if (!w || !w.ok) return { kind: "err", why: "write", text: w && w.why ? String(w.why).slice(0, 120) : "" };
      updBak = false;
      return updSettle("", before, UPD_SETTLE).then(function (good) { return { kind: good ? "undone" : "restored" }; });
    }, function () { return { kind: "err", why: "write" }; }).then(function (res) {
      if (!started || tok !== updToken) return updRes;
      updRun = "";
      if (res.kind === "undone" && gone) { upd.s = gone; updTouched = true; scheduleSave(); }
      return updSet(res);
    });
  }
  /* Vencord: the address goes into Online Themes and the theme file is switched off (not deleted), so the next start loads the theme from the address */
  function updConnect() {
    var c = updCleanUrl(upd.u), info = updInfo, file = info && info.file && info.enabled ? String(info.file) : "";
    if (!c.url || !host.addThemeLink || updRun) return Promise.resolve(updRes);
    return Promise.resolve(host.addThemeLink(c.url, file)).then(function (r) {
      if (!started) return updRes;
      updInfoRefresh();
      return updSet({ kind: "linked", added: !!(r && r.added), disabled: !!(r && r.disabled), file: file });
    }, function () {
      if (!started) return updRes;
      return updSet({ kind: "err", why: "link" });
    });
  }

  /* ---- what the person is told ---- */
  /* v is newer than what the page shows (a page whose theme has no version counts as older) */
  function updIsNewer(v, now) { return !!verParts(v) && (verCmp(v, now) === 1 || (!now && themeOn())); }
  /* the newest version known at the address when it is newer than the theme on the page; with `any` also one the person went back from */
  function updNewer(any) {
    var r = updRes && !updRes.from ? updRes : null, v = (r && r.version) || upd.v;
    if (!v) return "";
    if (r && (r.kind === "same" || r.kind === "old" || r.kind === "applied" || r.kind === "off")) return "";
    if (!any && upd.s === v) return "";
    return updIsNewer(v, themeVersion()) ? v : "";
  }
  function updPluginNewer() {
    var p = (updRes && updRes.plugin) || upd.p;
    return p && verCmp(p, VERSION) === 1 ? p : "";
  }
  /* a dot on the title-bar button while a newer theme is known (no animation) */
  function updBadge() {
    var v;
    if (!btn) return;
    v = (upd.v || updRes) ? updAny() : "";
    if (v) {
      if (!btn.hasAttribute("data-cyb-update")) { btn.setAttribute("data-cyb-update", ""); btn.setAttribute("title", "CYBERNETIC настройки · има нова версия на " + (updNewer() ? "темата" : "плъгина")); }
    } else if (btn.hasAttribute("data-cyb-update")) { btn.removeAttribute("data-cyb-update"); btn.setAttribute("title", "CYBERNETIC настройки"); }
  }
  function updShowGroup() {
    open();
    if (ui && ui.groups.R) {
      revealGroup("R");
      renderUpdate();
      try { ui.groups.R.scrollIntoView({ block: "nearest" }); } catch (e) { /* the group is open anyway */ }
    }
  }
  function updToastApplied(res) {
    if (!res || !started) return;
    if (res.kind === "applied") toast("Темата е обновена до " + res.version + ".", null, 8000);
    else if (res.kind === "written") toast("Файлът на темата е записан (" + res.version + "). Натисни Ctrl+R, за да се види.", null, 12000);
    else if (res.kind === "err") toast("Обновяването не стана: " + updErrText(res), null, 14000);
  }
  /* after a check that nobody asked for just now (the timer): once per version, a message with the buttons; or the update itself when the person allowed it */
  function updNotify(res) {
    var v = res && res.version, tn = "", pn, ok, acts, quiet;
    if (!started || !res) return;
    pn = plugOffer();
    if (res.kind === "new" && upd.s !== v) tn = v;
    if (!tn && !pn) return;
    ok = !tn || updCompat(tn) || !!pn;                                  /* a theme for a newer plugin goes together with the plugin, when this core can take it */
    if (upd.x && ok) { quiet = !!pn && upd.q === pn; updAll(!!tn).then(function (r) { updToastAll(r, quiet); }); return; }
    if ((!tn || upd.t === tn) && (!pn || upd.q === pn)) return;        /* the person was told about exactly this already */
    if (tn) upd.t = tn;
    if (pn) upd.q = pn;
    updTouched = true; scheduleSave();
    acts = [];
    if (ok) acts.push({ label: "Обнови", run: function () { updAll(!!tn).then(updToastAll); } });
    acts.push({ label: "Отвори панела", run: updShowGroup });
    toast(pn ? "Има нова версия на CYBERNETIC: " + (tn ? "тема " + tn + ", " : "") + "плъгин " + pn + "." + (res.news ? " " + res.news : "")
             : "Има нова версия на темата CYBERNETIC: " + tn + "." + (updCompat(tn) ? "" : " Тя е за по-нов плъгин: първо смени плъгина.") + (res.news ? " " + res.news : ""), acts, 30000);
  }
  function updErrText(res) {
    var w = res.why;
    if (w === "bad") return res.text || "Адресът не върши работа.";
    if (w === "load") return "Не успях да заредя файла от адреса: няма интернет, адресът е грешен или Discord не го пуска." + (res.text ? " (" + res.text + ")" : "");
    if (w === "timeout") return "Няма отговор за " + Math.round(UPD_WAIT / 1000) + " секунди.";
    if (w === "blind") return "Файлът е на адреса, но Discord не ми позволява да чета версията в него. „Презареди от линка“ го слага и гледа дали темата се е сменила.";
    if (w === "nover") return "Файлът се зарежда, но не е темата CYBERNETIC (няма --cyb-version).";
    if (w === "nochange") return "Заредих файла, но темата на страницата не се смени (още е " + (res.now || themeVersion() || "?") + "). Друго копие на темата е над него, например в Quick CSS.";
    if (w === "off") return "Темата не е включена на страницата. Включи я в Themes и пробвай пак.";
    if (w === "write") return "Не можах да запиша файла" + (res.text ? ": " + res.text : ".");
    if (w === "read") return "Не можах да прочета избрания файл.";
    if (w === "link") return "Не можах да сложа линка в Online Themes.";
    return "Нещо не се получи.";
  }
  function updAgo(ms) {
    var m = Math.floor(ms / 60000);
    if (m < 1) return "току-що";
    if (m < 60) return "преди " + m + " мин";
    if (m < 2880) return "преди " + Math.floor(m / 60) + " ч";
    return "преди " + Math.floor(m / 1440) + " дни";
  }
  /* how the theme is loaded here: BetterDiscord (a file the plugin may write), from the address (Online Themes), or from a file of the themes folder */
  function updMode() {
    var info = updInfo, base = updBase(updCleanUrl(upd.u).url), links = themeLinks(info).map(updBase);
    return { bd: !!host.writeTheme, linked: !!base && links.indexOf(base) !== -1, anyLink: links.length > 0, file: !!(info && info.file && info.enabled) };
  }
  function updModeText() {
    var m = updMode();
    if (m.bd) return "„Обнови“ записва новия файл в папката на темата на BetterDiscord. Старият остава като .bak и „Върни предишната“ го връща.";
    if (m.linked) return "Темата се зарежда от този линк (Online Themes): при всяко стартиране идва последната версия. „Обнови“ я слага на живо веднага, без Ctrl+R.";
    if (m.file) return "Темата е файл в папката на Vencord. „Обнови“ я слага на живо. За да остане след рестарт: „Свържи линка“ (файлът се изключва, не се трие) или „Обнови от файл…“.";
    return "„Обнови“ слага новата версия на живо. Важи до следващото стартиране.";
  }
  function updSuggest() {
    var l = themeLinks(updInfo), i, c;
    for (i = 0; i < l.length; i++) { c = updCleanUrl(l[i]); if (c.url) return c.url.replace(/\/versions\/\d+\.\d+\//, "/"); }      /* never the older one */
    return "";
  }
  function updInfoRefresh() {
    if (!host.themeInfo) return;
    try {
      Promise.resolve(host.themeInfo()).then(function (info) {
        if (!started) return;
        updInfo = info || null;
        renderUpdate();
      }, function () { /* the host does not know the theme file: the update still works */ });
    } catch (e) { /* ignore */ }
  }
  /* the line under the address: { text, kind } */
  function updStatus() {
    var res = updRes, now = themeVersion(), v, c = updCleanUrl(upd.u), tail, how, when = upd.c ? updAgo(Date.now() - upd.c) : "";
    if (updRun) return { text: updRun === "check" ? "Проверявам…" : updRun === "back" ? "Връщам по-стара версия…" : "Обновявам…", kind: "" };
    if (!res) {
      if (!c.url) return { text: updSuggest() ? "Намерих адреса на темата в Online Themes и го сложих горе. Натисни „Провери“." : "Още няма адрес. Сложи го горе и натисни „Провери“.", kind: "" };
      if (upd.v) return updIsNewer(upd.v, now) ? { text: "На адреса има " + upd.v + " (сега е " + (now || "?") + ")" + (when ? ", проверено " + when : "") + ".", kind: "ok" }
                                                 : { text: (when ? "Последно проверено " + when + ": на" : "На") + " адреса е " + upd.v + ".", kind: "" };
      return { text: "Още не е проверявано.", kind: "" };
    }
    v = res.version;
    if (res.from && res.kind === "same") return { text: "Във файла е същата версия (" + v + ") като заредената. Нищо не променям.", kind: "" };
    if (res.kind === "new" || res.kind === "same") {
      return updIsNewer(v, now) ? { text: "Има нова версия: " + v + " (сега е " + (now || "?") + ")." + (updCompat(v) ? "" : " Тя е за по-нов плъгин."), kind: "ok" }
                                : { text: "Имаш последната версия: " + (now || v) + ".", kind: "ok" };
    }
    if (res.kind === "old") return { text: (res.from ? "Във файла е " : "На адреса е ") + v + ", по-стара от заредената (" + now + "). Нищо не променям.", kind: "" };
    if (res.kind === "off") return { text: "Темата не е заредена на страницата, затова няма какво да обновя. На адреса е версия " + v + ". Включи темата в Themes.", kind: "bad" };
    if (res.kind === "applied") {
      tail = "";
      if (res.how === "file") tail = " Файлът е записан" + (updBak ? ", старият е запазен като .bak." : ".");
      else if (res.saved) tail = " Файлът " + res.saved + " в папката на темата е презаписан.";
      else if (res.saveFailed) tail = " Файлът в папката не можа да се презапише: важи до следващото стартиране.";
      else if (res.from) tail = updMode().linked ? " Важи до следващото стартиране: тогава темата пак идва от линка." : " Важи до следващото стартиране.";
      else {
        how = updMode();
        tail = how.linked ? " При следващо стартиране Vencord ще я зареди от линка."
             : how.file && host.addThemeLink ? " Файлът в папката не е променен: за да остане след рестарт, натисни „Свържи линка“."
             : " Важи до следващото стартиране.";
      }
      return { text: "Обновено: темата е " + v + "." + tail, kind: "ok" };
    }
    if (res.kind === "written") return { text: "Файлът е записан (" + v + "), но BetterDiscord още не го е презаредил. Натисни Ctrl+R.", kind: "ok" };
    if (res.kind === "undone") return { text: "Върнах предишната версия" + (host.writeTheme ? "." : " до следващото стартиране."), kind: "ok" };
    if (res.kind === "restored") return { text: "Върнах стария файл. Натисни Ctrl+R, ако темата не се е сменила.", kind: "ok" };
    if (res.kind === "linked") return { text: "Линкът е в Online Themes" + (res.disabled ? ", а файлът " + res.file + " е изключен (не е изтрит)" : res.added ? "" : " (вече беше там)") + ". От следващото стартиране темата идва от линка; без интернет при стартиране няма да се зареди.", kind: "ok" };
    return { text: updErrText(res), kind: "bad" };
  }

  /* ---- the group ---- */
  /* ---------------------------------------------------------------------------------------------------------------
     The plugin updates itself (2.1.0)
     The theme is updated above. This is the plugin: the same "Обнови" button, and the timer when "Обновявай сам" is on, put the new core in place too.
     What it does: when the file of the theme at the address says (--cyb-plugin) that there is a newer plugin than the one that runs, it downloads the core
     from ONE fixed place, the repository of CYBERNETIC (plugin/core.css), checks it, and hands it to the runner (the part of the plugin file that stays as it
     is), which stops this core and starts the new one in its place: no build, no new file, no restart of Discord. The theme goes first, then the plugin.
     Where the code comes from: only from the address below, which is in this file and not in any box of the panel, so no text that is typed or pasted
     into the panel can ever bring code in. It is a file of your own repository: whoever can write to that repository can change what this plugin runs
     (the same as with any plugin that updates itself), so keep two-factor sign-in on the account.
     How it is checked: the file is a style sheet in form (what Discord allows the page to load: a fetch is refused here), and its code is text in custom
     properties, in base64, in pieces. Before anything runs: the size, the SHA-256 sum of the code, that it is a core and that the version it says is the
     version in its code. The runner then builds it and starts it; if it throws, the old one is started again and that version is not tried again.
     What it sends: one plain GET for that file, only when there is a newer plugin to take, and nothing about you or the page.
     What it needs from the runner (host.core): api, canSwap (this page allows new code), info(), swap({ version, text, say }), forget(), give(), take(), takeNote().
     Without them (a core that is started by hand, a test) none of this shows, and the panel says, as before, that a new plugin file is replaced by hand.
     --------------------------------------------------------------------------------------------------------------- */
  var PLUG_URL = typeof host.plugUrl === "string" && host.updAllowLocal ? host.plugUrl : "https://raw.githubusercontent.com/DiscordThemeMaker-x/cybernetic/main/plugin/core.css";
  var PLUG_MIN = 20000, PLUG_MAX = 3000000;                                           /* the size of the code, in bytes */
  var PLUG_PROBE_ID = "cybernetic-settings-core-probe";
  var plugRes = null;                                                                 /* the latest result about the plugin in this run (never saved): { kind, version, from, why, text, want, at } */

  /* ---- SHA-256 of bytes, as 64 hex characters (the same on every page: no Web Crypto needed, so it also works where that is not there) ---- */
  var SHA_K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function ror32(x, n) { return (x >>> n) | (x << (32 - n)); }
  function sha256Hex(bytes) {
    var n = bytes.length, total = ((n + 9 + 63) >> 6) << 6, buf = new Uint8Array(total), dv, w = new Int32Array(64), hs = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19],
        o, i, a, b, c, d, e, f, g, h, s0, s1, t1, t2, hex = "";
    buf.set(bytes);
    buf[n] = 0x80;
    dv = new DataView(buf.buffer);
    dv.setUint32(total - 8, Math.floor(n / 536870912));            /* the length in bits (n * 8) in 64 bits: the high half is n / 2^29 */
    dv.setUint32(total - 4, (n * 8) >>> 0);
    for (o = 0; o < total; o += 64) {
      for (i = 0; i < 16; i++) w[i] = dv.getInt32(o + i * 4);
      for (i = 16; i < 64; i++) {
        s0 = ror32(w[i - 15], 7) ^ ror32(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        s1 = ror32(w[i - 2], 17) ^ ror32(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      a = hs[0]; b = hs[1]; c = hs[2]; d = hs[3]; e = hs[4]; f = hs[5]; g = hs[6]; h = hs[7];
      for (i = 0; i < 64; i++) {
        s1 = ror32(e, 6) ^ ror32(e, 11) ^ ror32(e, 25);
        t1 = (h + s1 + ((e & f) ^ (~e & g)) + SHA_K[i] + w[i]) | 0;
        s0 = ror32(a, 2) ^ ror32(a, 13) ^ ror32(a, 22);
        t2 = (s0 + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      hs[0] = (hs[0] + a) | 0; hs[1] = (hs[1] + b) | 0; hs[2] = (hs[2] + c) | 0; hs[3] = (hs[3] + d) | 0;
      hs[4] = (hs[4] + e) | 0; hs[5] = (hs[5] + f) | 0; hs[6] = (hs[6] + g) | 0; hs[7] = (hs[7] + h) | 0;
    }
    for (i = 0; i < 8; i++) hex += ("00000000" + (hs[i] >>> 0).toString(16)).slice(-8);
    return hex;
  }

  /* ---- what the file says: --cyb-core-version, -host (the API of the runner it needs), -bytes, -sha256, -parts and -0, -1, ... (base64 of the code) ---- */
  function plugClean(s) { return String(s === undefined || s === null ? "" : s).trim().replace(/^["']|["']$/g, ""); }
  /* get(name) gives the value of one custom property. { state: "ok", cap } | { state: "nover" } (not a core file) | { state: "bad", why } */
  function plugProps(get) {
    var v = plugClean(get("--cyb-core-version")), n, i, p, b = "";
    if (!v) return { state: "nover" };
    n = parseInt(plugClean(get("--cyb-core-parts")), 10);
    if (!(n >= 1 && n <= 400)) return { state: "bad", why: "format" };
    for (i = 0; i < n; i++) {
      p = plugClean(get("--cyb-core-" + i));
      if (!p) return { state: "bad", why: "format" };
      b += p;
    }
    return { state: "ok", cap: { version: v, host: parseInt(plugClean(get("--cyb-core-host")), 10) || 0, bytes: parseInt(plugClean(get("--cyb-core-bytes")), 10) || 0, sha: plugClean(get("--cyb-core-sha256")).toLowerCase(), b64: b } };
  }
  function plugPropsOfText(text) {
    var map = {}, re = /(--cyb-core-[a-z0-9]+)\s*:\s*"([^"]*)"/g, m;
    if (typeof text !== "string" || text.length > 6000000) return { state: "bad", why: "format" };
    if (/^\s*<(?:!doctype|html)/i.test(text)) return { state: "bad", why: "page" };
    while ((m = re.exec(text)) !== null) map[m[1]] = m[2];
    return plugProps(function (name) { return map[name]; });
  }
  /* the checks, in this order: a version, the size and the shape of the text, the sum, that it is a core and that its own version is the one the file says */
  function plugVerify(c) {
    var bin, bytes, i, text, vm;
    if (!verParts(c.version)) return { ok: false, why: "format" };
    if (!(c.bytes >= PLUG_MIN && c.bytes <= PLUG_MAX) || !/^[0-9a-f]{64}$/.test(c.sha) || !/^[A-Za-z0-9+\/]+={0,2}$/.test(c.b64) || c.b64.length !== Math.ceil(c.bytes / 3) * 4) return { ok: false, why: "format" };
    try { bin = win.atob(c.b64); } catch (e) { return { ok: false, why: "format" }; }
    if (bin.length !== c.bytes) return { ok: false, why: "hash" };
    bytes = new Uint8Array(bin.length);
    for (i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (sha256Hex(bytes) !== c.sha) return { ok: false, why: "hash" };
    try { text = new win.TextDecoder("utf-8", { fatal: true }).decode(bytes); } catch (e2) { return { ok: false, why: "format" }; }
    if (!/^\s*function createCyberneticSettings\(host\)\s*\{/.test(text)) return { ok: false, why: "format" };
    vm = /var VERSION = "(\d+\.\d+\.\d+)";/.exec(text);
    if (!vm || vm[1] !== c.version) return { ok: false, why: "format" };
    return { ok: true, version: c.version, text: text };
  }

  /* ---- loading the file. Both routes always answer: { state: "ok", cap } | "nover" | "bad" (why) | "blind" | "load" | "timeout" ---- */
  function plugLoadLink(url) {
    return new Promise(function (resolve) {
      var link = null, done = false, timer = 0, poll = 0, second = false;
      function fin(res) {
        if (done) return;
        done = true;
        win.clearTimeout(timer);
        win.clearInterval(poll);
        if (link) { link.onload = null; link.onerror = null; link.remove(); link = null; }
        resolve(res);
      }
      /* ev: "" while polling, or the event that came: a sheet that is empty or may not be read counts only together with the event that says what happened */
      function judge(l, ev) {
        var sh = null, rules = null, i, st = null;
        if (done || link !== l) return true;
        try { sh = l.sheet; rules = sh ? sh.cssRules : null; } catch (e) { if (ev !== "load") return false; fin({ state: "blind" }); return true; }
        if (!sh) return false;
        if (!rules || !rules.length) { if (!ev) return false; fin({ state: "load" }); return true; }
        for (i = 0; i < rules.length; i++) {
          st = rules[i].style;
          if (st && st.getPropertyValue && plugClean(st.getPropertyValue("--cyb-core-version"))) break;
          st = null;
        }
        if (!st) { fin({ state: "nover" }); return true; }
        fin(plugProps(function (name) { return st.getPropertyValue(name); }));
        return true;
      }
      function attempt(anon) {
        var l;
        win.clearInterval(poll);
        if (link) { link.onload = null; link.onerror = null; link.remove(); }
        l = doc.createElement("link");
        link = l;
        l.id = PLUG_PROBE_ID;
        l.rel = "stylesheet";
        l.media = "not all";                                    /* loaded, but it never applies */
        l.referrerPolicy = "no-referrer";
        if (anon) l.crossOrigin = "anonymous";                  /* the request carries no cookies, and the page may read a sheet that allows it */
        l.onload = function () { if (!judge(l, "load")) fin({ state: "load" }); };
        l.onerror = function () {
          if (judge(l, "error")) return;
          if (anon && !second) { second = true; attempt(false); return; }
          fin({ state: "load" });
        };
        poll = win.setInterval(function () { judge(l, ""); }, UPD_POLL);
        l.href = updBust(url);
        doc.head.appendChild(l);
      }
      timer = win.setTimeout(function () { fin({ state: "timeout" }); }, UPD_WAIT * 2);
      attempt(true);
    });
  }
  function plugLoadText(url) {
    return new Promise(function (resolve) {
      var done = false, timer = 0;
      function fin(r) { if (done) return; done = true; win.clearTimeout(timer); resolve(r); }
      timer = win.setTimeout(function () { fin({ state: "timeout" }); }, UPD_WAIT * 2);
      try {
        Promise.resolve(host.fetchText(updBust(url))).then(function (text) { fin(plugPropsOfText(text)); }, function (e) { fin({ state: "load", text: e && e.message ? String(e.message).slice(0, 120) : "" }); });
      } catch (e2) { fin({ state: "load" }); }
    });
  }
  /* the core at the address, checked: { state: "ok", version, need, text } or { state, why? (a code, with "bad"), text? (a detail) }.
     url: another capsule of the same repository (an older version); without it, the newest */
  function plugFetch(url) {
    var u = url || PLUG_URL;
    return (host.fetchText ? plugLoadText(u) : plugLoadLink(u)).then(function (r) {
      var v;
      if (r.state !== "ok") return r;
      v = plugVerify(r.cap);
      return v.ok ? { state: "ok", version: v.version, need: r.cap.host, text: v.text } : { state: "bad", why: v.why };
    });
  }

  /* ---- what the runner says ---- */
  function plugInfo() {
    var c = host.core, i = null;
    if (!c || typeof c.info !== "function") return null;
    try { i = c.info(); } catch (e) { i = null; }
    return i && typeof i === "object" ? i : null;
  }
  /* the plugin version seen at the address, when this core can take it by itself: newer than the one that runs, and not one that failed on this computer before */
  function plugOffer() {
    var p = updPluginNewer(), i = plugInfo();
    if (!p || !i || !i.canSwap) return "";
    if (i.bad && i.bad.indexOf(p) !== -1) return "";
    return p;
  }
  /* the newest version, of the theme or of the plugin, that "Обнови" can put in place: for the dot on the button and on "Обновяване" */
  function updAny() {
    var v = updNewer() || plugOffer();
    return v && cybPinned() && verCmp(v, upd.s) !== 1 ? "" : v;      /* on an older version the dot is only for something newer than what was left */
  }

  function plugErrText(res) {
    var w = res.why;
    if (w === "noswap") return "Този Discord не позволява на плъгина да смени кода си сам. Смени файла на плъгина на ръка.";
    if (w === "eval") return "Този Discord не пуска нов код. Смени файла на плъгина на ръка.";
    if (w === "load") return "Не успях да заредя файла на плъгина от GitHub: няма интернет или адресът не отговаря." + (res.text ? " (" + res.text + ")" : "");
    if (w === "timeout") return "Няма отговор от GitHub за " + Math.round(UPD_WAIT * 2 / 1000) + " секунди.";
    if (w === "blind") return "Файлът на плъгина се зарежда, но Discord не ми позволява да го чета.";
    if (w === "nover" || w === "format" || w === "page") return "Файлът на плъгина не е какъвто трябва: не го слагам.";
    if (w === "hash") return "Файлът на плъгина е повреден (контролната сума не съвпада): не го слагам.";
    if (w === "host") return "Новото ядро иска по-нова обвивка на плъгина: смени файла на плъгина на ръка още веднъж (после пак е автоматично).";
    if (w === "bad") return "Ядро " + (res.version || "") + " не тръгна на този компютър и не го пробвам пак. Следващата версия ще се пробва.";
    if (w === "skew") return "Темата казва, че плъгинът е " + (res.want || "по-нов") + ", а файлът на плъгина още е " + (res.version || "?") + ". GitHub обновява с забавяне: опитай пак след няколко минути.";
    if (w === "start") return "Новото ядро не тръгна" + (res.text ? " (" + res.text + ")" : "") + ": остава старото.";
    if (w === "compile") return "Новото ядро не се зареди" + (res.text ? " (" + res.text + ")" : "") + ": остава старото.";
    if (w === "busy") return "Вече сменям ядрото. Изчакай малко.";
    return "Нещо не се получи.";
  }
  /* what the status line adds about the plugin ("" when there is nothing to say) */
  function plugStatusText() {
    var r = plugRes, o;
    if (r) {
      if (r.kind === "swapped") return "Плъгинът е обновен: " + r.from + " → " + r.version + ", без рестарт.";
      if (r.kind === "back") return "Върнато е вграденото ядро на плъгина (" + r.version + ").";
      if (r.kind === "err") return "Плъгинът не се обнови: " + plugErrText(r);
    }
    o = plugOffer();
    return o ? "Има нов плъгин: " + o + " (сега е " + VERSION + "). „Обнови“ го сменя сам, без рестарт." : "";
  }
  function plugSet(res) {
    res.at = Date.now();
    plugRes = res;
    dlog(res.kind === "err" ? "warn" : "info", "плъгин", "ядро: " + res.kind + (res.version ? " " + res.version : "") + (res.why ? " (" + res.why + ")" : ""));
    renderUpdate();
    updBadge();
    return res;
  }

  /* ---- the actions ---- */
  /* downloads the core, checks it and hands it to the runner. Resolves { kind: "swapped" | "same" | "old" | "err", version, why, text }. When the swap went through this core
     has been stopped, and the new one tells the person. say = a sentence the new core adds to its message (what happened to the theme just before). */
  function plugApply(say) {
    var i = plugInfo(), tok;
    if (!i || !i.canSwap || typeof host.core.swap !== "function") return Promise.resolve(plugSet({ kind: "err", why: "noswap" }));
    if (updRun) return Promise.resolve(plugRes);
    tok = ++updToken;
    updRun = "plug";
    renderUpdate();
    return plugFetch().then(function (r) {
      var c, up;
      if (!started || tok !== updToken) return plugRes;
      if (r.state !== "ok") { updRun = ""; return plugSet({ kind: "err", why: r.state === "bad" ? r.why : r.state, text: r.text || "" }); }
      c = verCmp(r.version, VERSION);
      if (c === 0 || c === -1) { updRun = ""; return plugSet({ kind: c === 0 ? "same" : "old", version: r.version }); }
      if ((r.need || 0) > (i.api || 0)) { updRun = ""; return plugSet({ kind: "err", why: "host", version: r.version }); }
      if (i.bad && i.bad.indexOf(r.version) !== -1) { updRun = ""; return plugSet({ kind: "err", why: "bad", version: r.version }); }
      up = updPluginNewer();
      if (up && verCmp(r.version, up) === -1) { updRun = ""; return plugSet({ kind: "err", why: "skew", version: r.version, want: up }); }
      return host.core.swap({ version: r.version, text: r.text, say: say || "" }).then(function (s) {
        if (!started || tok !== updToken) return plugRes;                       /* it went through: this core is stopped */
        updRun = "";
        return plugSet(s && s.ok ? { kind: "swapped", version: r.version, from: VERSION } : { kind: "err", why: (s && s.why) || "swap", version: r.version, text: (s && s.text) || "" });
      });
    }, function () {
      if (!started || tok !== updToken) return plugRes;
      updRun = "";
      return plugSet({ kind: "err", why: "load" });
    });
  }
  /* "Обнови": the theme when there is a newer one (withTheme), then the plugin when there is one that this core can take by itself. Resolves { theme, plug }, each a result or null */
  function updAll(withTheme) {
    var out = { theme: null, plug: null };
    if (updRun) return Promise.resolve(out);
    return (withTheme ? updApply(false) : Promise.resolve(null)).then(function (res) {
      var pn;
      out.theme = res;
      if (!started) return out;
      if (res && res.kind === "err" && (res.why === "load" || res.why === "timeout")) return out;      /* no network: the plugin would only wait just as long */
      pn = plugOffer();                                                /* after the theme: the check that the theme made may have found a newer plugin */
      if (!pn) return out;
      return plugApply(res && (res.kind === "applied" || res.kind === "written") ? "Темата е обновена до " + res.version + "." : "").then(function (pr) { out.plug = pr; return out; });
    });
  }
  /* back to the core of the plugin file (the one that runs is not offered again until a newer one comes) */
  function plugBack() {
    var i = plugInfo();
    if (!i || !host.core || typeof host.core.forget !== "function" || updRun || i.src !== "kept") return Promise.resolve(null);
    return host.core.forget().then(function (r) {
      if (!started) return plugRes;
      return plugSet(r && r.ok ? { kind: "back", version: i.embedded } : { kind: "err", why: (r && r.why) || "swap", text: (r && r.text) || "" });
    });
  }
  /* the message after "Обнови" or the timer, once the theme and the plugin are done (a theme alone is said as before) */
  function updToastAll(r, quiet) {
    var say = [], ms = 8000, pv;
    if (!r || !started) return;
    if (!r.plug) { if (r.theme) updToastApplied(r.theme); return; }
    if (r.theme && r.theme.kind === "applied") say.push("Темата е обновена до " + r.theme.version + ".");
    else if (r.theme && r.theme.kind === "written") say.push("Файлът на темата е записан (" + r.theme.version + "). Натисни Ctrl+R, за да се види.");
    else if (r.theme && r.theme.kind === "err") say.push("Темата не се обнови: " + updErrText(r.theme));
    if (r.plug.kind === "err") {
      if (quiet && !say.length) return;                              /* the timer found the same plugin that failed before: the panel still shows why, no new message every time */
      say.push("Плъгинът не се обнови: " + plugErrText(r.plug)); ms = 14000;
      pv = plugOffer();
      if (pv && upd.q !== pv) { upd.q = pv; updTouched = true; scheduleSave(); }
    }
    if (say.length) toast(say.join(" "), null, ms);
  }

  /* CYB-PINNED-BEGIN: gone back to an older version. A package made for that sets host.cybPin: say so and offer the way back.
     The same text goes into the packages for the older versions (tools/make-rollback.mjs reads it from here), so it only uses what every
     core since 2.3.0 has: el, chip, toast, plugApply, plugErrText, updRun. */
  function cybPinned() { return host.cybPin && typeof host.cybPin.v === "string" ? host.cybPin : null; }
  /* the newest core from GitHub takes over, and it puts the newest theme back when it starts */
  function cybNewest() {
    if (updRun) { toast("Изчакай малко: обновяването още работи.", null, 6000); return; }
    toast("Взимам най-новата версия…", null, 6000);
    plugApply("").then(function (r) {
      if (!r || r.kind === "swapped") return;
      toast("Най-новата версия не дойде: " + (r.kind === "err" ? plugErrText(r) : "на адреса още няма по-нова.") + " Нищо не е променено.", null, 14000);
    });
  }
  function cybPinBanner(parent) {
    var p = cybPinned(), box;
    if (!p) return null;
    box = el("div", "cyb-ui-note cyb-ui-upd cyb-ui-pinned", "");
    box.setAttribute("role", "status");
    box.appendChild(el("span", "", "Върнат си на по-стара версия: " + p.v + " (плъгин и тема). Настройките ти се пазят."));
    box.appendChild(chip("Най-новата версия", cybNewest));
    parent.appendChild(box);
    return box;
  }
  /* the note the runner leaves for this core when it has just taken over, said in its own words; true when it was */
  function cybPinHello(n) {
    var p = cybPinned();
    if (!p || !n || !n.ok) return false;
    toast("Готово: вече си на версия " + p.v + ". Когато искаш, се връщаш на най-новата с един бутон.", [{ label: "Най-новата версия", run: cybNewest }], 25000);
    return true;
  }
  /* CYB-PINNED-END */

  /* ---------------------------------------------------------------------------------------------------------------
     Going back to an older version, and forward again (2.7.0)
     "Обновяване" → "По-стари версии": the plugin and the theme go back together to the last release of an older line, after a question.
     An older version is in the repository in versions/<line>/ (built by tools/make-rollback.mjs): the theme of that release and a package
     of its plugin. The package of the line M.m is numbered x.y.(9000 + M * 100 + m), above every release, so the runner keeps it after a
     restart; it keeps the settings that the older code does not know, and it offers the way back. Coming back is taking the newest core
     again: that core finds the note left in the settings (~pin), puts the theme back as it was and lets the automatic update be as before.
     --------------------------------------------------------------------------------------------------------------- */
  var PIN_KEY = "~pin", CONFIRM_ID = "cybernetic-settings-confirm", PKG_FROM = 9000;
  var CONFIRM_ARM = typeof host.confirmArmMs === "number" ? host.confirmArmMs : 500;     /* a double click must not answer the question */
  var BACK = [                                                        /* newest first; v = the version of the theme of that release */
    { line: "2.7", v: "2.7.1", about: "по-леко отваряне на снимки и GIF" },
    { line: "2.6", v: "2.6.0", about: "по-лека графика и Автопилот" },
    { line: "2.5", v: "2.5.1", about: "олекотени тема и плъгин" },
    { line: "2.4", v: "2.4.0", about: "цели стилове, дъжд зад чата, неонов курсор" },
    { line: "2.3", v: "2.3.0", about: "режим за стрийм, мини HUD, командно меню" }
  ];
  var pin = null, backRes = null, confirmEl = null, confirmFrom = null;

  /* "2.5" for the number of a package (2.7.9205), "" for a version */
  function pkgName(v) {
    var p = verParts(v);
    return p && p[2] >= PKG_FROM ? Math.floor((p[2] - PKG_FROM) / 100) + "." + ((p[2] - PKG_FROM) % 100) : "";
  }
  /* the root of the repository: where plugin/core.css lies, without that part */
  function backBase() { return PLUG_URL.replace(/[?#].*$/, "").replace(/plugin\/[^\/]*$/, ""); }
  function linkBase(l) { return updBase(String(l).replace(/^\s*@(?:light|dark)\s+/i, "")); }
  function vencordSettings() {
    try {
      var s = win.Vencord && win.Vencord.Settings;
      return s && Array.isArray(s.themeLinks) ? s : null;
    } catch (e) { return null; }
  }
  /* can this Discord go back: a runner that may run new code, and a theme the plugin can change */
  function canBack() {
    var i = plugInfo();
    if (!i || !i.canSwap || cybPinned()) return false;
    return host.writeTheme ? !!host.fetchText : !!vencordSettings();
  }

  function cleanPin(x) {
    function list(a) { return Array.isArray(a) ? a.filter(function (s) { return typeof s === "string" && s.length < 600; }).slice(0, 120) : null; }
    function ver(v) { return verParts(v) ? String(v) : ""; }
    if (!x || typeof x !== "object" || !verParts(x.v) || typeof x.url !== "string") return null;
    return {
      line: String(x.line || "").slice(0, 8), v: String(x.v), url: x.url.slice(0, 600), at: +x.at || 0, links: list(x.links), themes: list(x.themes),
      upd: x.upd && typeof x.upd === "object" ? { x: x.upd.x ? 1 : 0, s: ver(x.upd.s), t: ver(x.upd.t), q: ver(x.upd.q), u: updCleanUrl(x.upd.u).url, w: updCleanUrl(x.upd.w).url } : null,
      profiles: Array.isArray(x.profiles) ? x.profiles.slice(0, MAX_PROFILES) : null, keep: list(x.keep)
    };
  }

  /* ---- the question ---- */
  function closeConfirm() {
    var from = confirmFrom;
    if (!confirmEl) return;
    win.removeEventListener("keydown", confirmKey, true);
    confirmEl.remove();
    confirmEl = null; confirmFrom = null;
    if (from && from.isConnected && typeof from.focus === "function") { try { from.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function confirmKey(e) {
    var b, i;
    if (!confirmEl) return;
    e.stopPropagation();                                              /* what is typed while asking does not reach the page behind */
    if (e.key === "Escape") { e.preventDefault(); closeConfirm(); return; }
    if (e.key === "Tab") {                                                                        /* the focus stays in the question */
      b = confirmEl.querySelectorAll("button");
      i = Array.prototype.indexOf.call(b, doc.activeElement);
      e.preventDefault();
      b[(i + (e.shiftKey ? b.length - 1 : 1) + b.length) % b.length].focus();
    }
  }
  /* asks before something that takes the person away from where they are; "Отказ" has the focus, Esc and a click beside it say no */
  function askConfirm(title, lines, yes, onYes) {
    var back, box, row, no, ok, from = doc.activeElement, since = Date.now();
    closeConfirm();
    back = el("div"); back.id = CONFIRM_ID;
    box = el("div", "cyb-ui-confirmbox");
    box.setAttribute("role", "alertdialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", title);
    box.appendChild(el("div", "cyb-ui-confirmh", title));
    lines.forEach(function (t) { box.appendChild(el("div", "cyb-ui-confirmt", t)); });
    no = chip("Отказ", closeConfirm);
    ok = chip(yes, function () {
      if (Date.now() - since < CONFIRM_ARM) return;
      closeConfirm();
      onYes();
    });
    ok.className += " cyb-ui-confirmyes";
    row = el("div", "cyb-ui-btns"); row.appendChild(no); row.appendChild(ok);
    box.appendChild(row); back.appendChild(box);
    back.addEventListener("click", function (e) { e.stopPropagation(); if (e.target === back) closeConfirm(); });
    back.addEventListener("mousedown", function (e) { e.stopPropagation(); });
    confirmEl = back; confirmFrom = from;
    doc.body.appendChild(back);
    win.addEventListener("keydown", confirmKey, true);
    no.focus();
  }

  /* ---- the theme ---- */
  /* puts the theme of the older version in place: Vencord — the link in Online Themes is changed (and a theme file of the same name is
     switched off); BetterDiscord — the file is written. Resolves { ok, links, themes } or { ok: false, why } */
  function pinTheme(url, probe) {
    var V, orig, links = [], themes, placed = false, before = themeVersion();
    if (host.writeTheme) {
      return updWrite(probe.text, probe).then(function (w) {
        return w && (w.kind === "applied" || w.kind === "written") ? { ok: true, links: null, themes: null }
          : { ok: false, why: "Темата не се записа: " + updErrText(w || { why: "write" }) };
      });
    }
    V = vencordSettings();
    if (!V) return Promise.resolve({ ok: false, why: "Не мога да сменя линка на темата от тук." });
    orig = { links: V.themeLinks.slice().map(String), themes: Array.isArray(V.enabledThemes) ? V.enabledThemes.slice().map(String) : null };
    updUndoLive();                                        /* an update put on top would stay above the older theme */
    orig.links.forEach(function (l) {
      if (!/cybernetic/i.test(l)) links.push(l);
      else if (!placed) { placed = true; links.push((/^@(?:light|dark) /.exec(l) || [""])[0] + url); }
    });
    if (!placed) links.push(url);
    V.themeLinks = links;
    if (orig.themes) {
      themes = orig.themes.filter(function (t) { return !/cybernetic/i.test(t); });
      if (themes.length !== orig.themes.length) V.enabledThemes = themes;
    }
    return updSettle(probe.version, before, UPD_WAIT).then(function (good) {
      if (good) return { ok: true, links: orig.links, themes: orig.themes };
      V.themeLinks = orig.links;
      if (orig.themes) V.enabledThemes = orig.themes;
      return { ok: false, why: "Темата " + probe.version + " не се показа на екрана (още е " + (themeVersion() || "?") + "). Може друго копие да е над нея, например в Quick CSS." };
    });
  }
  /* the theme as it was before going back: the links and the files of Vencord; in BetterDiscord the newest file */
  function restoreTheme(p) {
    var V, cur, orig, mine, res, add, url;
    if (host.writeTheme) {
      if (verCmp(themeVersion(), p.v) === 1) return;                    /* a newer one is there already */
      url = updCleanUrl(upd.u).url || backBase() + "CYBERNETIC.theme.css";
      updFetch(url).then(function (r) {
        if (!started) return null;
        if (r.state === "ok" && verCmp(r.version, p.v) === 1) return updWrite(r.text, r);
        return host.restoreTheme ? host.restoreTheme() : null;
      }).then(null, function () { /* the normal update still offers the newest one */ });
      return;
    }
    V = vencordSettings();
    if (!V) return;
    mine = linkBase(p.url);
    cur = V.themeLinks.slice().map(String);
    if (!cur.some(function (l) { return linkBase(l) === mine; })) return;          /* the person changed the links since: they stay */
    orig = p.links || [];
    res = orig.slice();
    cur.forEach(function (l) {
      var b = linkBase(l);
      if (b !== mine && !orig.some(function (o) { return linkBase(o) === b; })) res.push(l);
    });
    V.themeLinks = res;
    if (p.themes && Array.isArray(V.enabledThemes)) {
      add = p.themes.filter(function (t) { return /cybernetic/i.test(t) && V.enabledThemes.indexOf(t) === -1; });
      if (add.length) V.enabledThemes = V.enabledThemes.concat(add);
    }
    freshTheme();
  }
  /* Discord may still hold an older copy of that address in its cache (GitHub lets it for five minutes): when what shows after a moment
     is older than what was there before going back, the file is loaded past the cache and switched on, the way an update is */
  function freshTheme() {
    var want = verCmp(upd.v, VERSION) === 1 ? upd.v : VERSION;
    updSettle(want, "", UPD_POLL_MAX).then(function (good) {
      if (!good && started && !updRun && themeOn() && verCmp(themeVersion(), want) === -1) updApply(false);
    });
  }
  /* what an older version could not hold in a saved profile (settings it does not know) goes back in */
  function restoreProfiles(p) {
    if (!p.profiles || !p.keep) return;
    profiles.forEach(function (pr) {
      var was = p.profiles.filter(function (x) { return x && x.id === pr.id; })[0];
      if (!was || !was.s || typeof was.s !== "object" || !pr.s) return;
      p.keep.forEach(function (k) {
        if (BY_ID[k] && was.s[k] !== undefined && pr.s[k] === undefined && valid(BY_ID[k], was.s[k])) { pr.s[k] = was.s[k]; profilesTouched = true; }
      });
    });
  }
  /* this core is the newest again (or the swap did not go through): the theme, the automatic update and the profiles are put back */
  function healPin() {
    var p = pin, u;
    if (!p) return false;
    pin = null;
    try { restoreTheme(p); } catch (e) { dlog("warn", "версии", "Темата не се върна: " + String((e && e.message) || e)); }
    u = p.upd;
    if (u) {                                             /* only what going back set is undone: a choice made since then stays */
      if (upd.x === 0) upd.x = u.x;
      upd.s = u.s; upd.t = u.t; upd.q = u.q;
      if (upd.u === u.w || /\/versions\/\d+\.\d+\//.test(upd.u)) upd.u = u.u;
      updTouched = true;
    }
    restoreProfiles(p);
    dirty = true;
    flushSave();
    return true;
  }

  /* ---- going back ---- */
  function backSay(kind, text) { backRes = text ? { kind: kind, text: text } : null; renderUpdate(); }
  /* the package first, then the theme, and nothing is changed until both are here; then the theme, the note and the swap */
  function backTo(e) {
    var i = plugInfo(), tok, base = backBase() + "versions/" + e.line + "/";
    if (updRun || !canBack()) return Promise.resolve(false);
    tok = ++updToken;
    updRun = "back";
    backSay("", "Свалям версия " + e.line + "…");
    function gone() { return !started || tok !== updToken; }
    function fail(text) {
      if (gone()) return false;
      updRun = "";
      dlog("warn", "версии", "Връщане към " + e.line + ": " + text);
      backSay("bad", text);
      toast("Не върнах версия " + e.line + ": " + text, null, 14000);
      return false;
    }
    return plugFetch(base + "core.css").then(function (r) {
      if (gone()) return false;
      if (r.state !== "ok") return fail(plugErrText({ why: r.state === "bad" ? r.why : r.state, text: r.text || "" }) + " Нищо не е променено.");
      if (pkgName(r.version) !== e.line) return fail("Файлът не е пакетът за " + e.line + ". Нищо не е променено.");
      if ((r.need || 0) > (i.api || 0)) return fail(plugErrText({ why: "host" }) + " Нищо не е променено.");
      if (i.bad && i.bad.indexOf(r.version) !== -1) return fail("Версия " + e.line + " не тръгна на този компютър и не я пробвам пак. Нищо не е променено.");
      return updRemote(base + "CYBERNETIC.theme.css", false).then(function (t) {
        if (gone()) return false;
        if (t.state !== "ok" || t.version !== e.v) return fail("Темата " + e.v + " не дойде. " + updErrText({ why: t.state === "ok" ? "nover" : t.state, text: t.why || "" }) + " Нищо не е променено.");
        backSay("", "Слагам версия " + e.line + "…");
        return pinTheme(base + "CYBERNETIC.theme.css", t).then(function (done) {
          var newest, told, main;
          if (gone()) return false;
          if (!done.ok) return fail(done.why + " Нищо не е променено.");
          /* the older plugin checks the address of the newest theme, not the one of the older one it would find in Online Themes */
          main = updCleanUrl(upd.u).url || updCleanUrl((done.links || []).filter(function (l) { return /cybernetic/i.test(l); })[0]).url || backBase() + "CYBERNETIC.theme.css";
          pin = { line: e.line, v: e.v, url: base + "CYBERNETIC.theme.css", at: Date.now(), links: done.links, themes: done.themes,
                  upd: { x: upd.x, s: upd.s, t: upd.t, q: upd.q, u: upd.u, w: main }, profiles: copy(profiles), keep: null };
          newest = verCmp(upd.v, VERSION) === 1 ? upd.v : VERSION;
          told = verCmp(upd.p, VERSION) === 1 ? upd.p : VERSION;
          upd.u = main;
          upd.x = 0; upd.s = newest; upd.t = newest; upd.q = told;     /* the older version must not come back here by itself, nor keep saying there is a newer one */
          updTouched = true; dirty = true;
          flushSave();
          return host.core.swap({ version: r.version, text: r.text, say: "" }).then(function (s) {
            if (gone()) return true;                                    /* it went through: this core is stopped */
            if (s && s.ok) return true;
            healPin();
            return fail(plugErrText({ why: (s && s.why) || "swap", version: e.line, text: (s && s.text) || "" }) + " Темата е върната, както беше.");
          });
        });
      });
    }).then(null, function (x) { return fail("Нещо не се получи (" + String((x && x.message) || x).slice(0, 80) + ")."); });
  }
  function askBack(e) {
    if (updRun || !canBack()) return;
    askConfirm("Да върна ли версия " + e.line + "?", [
      "Плъгинът и темата заедно се връщат към " + e.line + " (" + e.about + "), без рестарт.",
      "Новото след " + e.line + " няма да го има, докато не се върнеш. Настройките ти се пазят.",
      "Връщаш се на най-новата с бутона „Най-новата версия“ горе в панела."
    ], "Да, върни " + e.line, function () { backTo(e); });
  }
  /* the theme alone, to what it was before the last update (the plugin stays): asked as well, a click by mistake costs nothing */
  function askThemeBack() {
    if (updRun) return;
    askConfirm("Да върна ли предишната тема?", [
      host.writeTheme ? "Темата се връща на тази отпреди последното обновяване (файлът .bak)." : "Темата се връща на тази отпреди последното обновяване, до следващото стартиране.",
      "Плъгинът не се пипа."
    ], "Да, върни темата", function () { updBack(); });
  }

  /* ---- in the card of "Обновяване" ---- */
  function buildVersions(f) {
    var box = el("div", "cyb-ui-versions"), row = el("div", "cyb-ui-btns");
    box.appendChild(el("hr", "cyb-ui-hr"));
    box.appendChild(el("div", "cyb-ui-kv", "По-стари версии"));
    box.appendChild(el("div", "cyb-ui-small", "Ако нещо в новата версия не ти харесва, върни плъгина и темата заедно към по-стара. Преди това питам. Настройките ти се пазят, а от старата версия се връщаш тук с бутона „Най-новата версия“."));
    f.verChips = BACK.map(function (e) {
      var b = chip("Върни " + e.line, function () { askBack(e); });
      b.title = "Плъгин и тема " + e.line + ": " + e.about;
      row.appendChild(b);
      return b;
    });
    box.appendChild(row);
    f.verStat = el("div", "cyb-ui-status"); f.verStat.setAttribute("role", "status");
    box.appendChild(f.verStat);
    f.verBox = box;
    return box;
  }
  function renderVersions(f, busy) {
    var ok;
    if (!f.verBox) return;
    ok = canBack();
    f.verBox.hidden = !ok;
    if (!ok) return;
    f.verChips.forEach(function (b) { b.disabled = busy; });
    setStatus(f.verStat, backRes ? backRes.text : "", backRes ? backRes.kind : "");
    f.verStat.hidden = !backRes;
  }

  /* ---- at the start: what the core that was stopped before this one (a swap) left, and what the runner says about it ---- */
  function plugAdoptLive(x) {
    if (!x || !x.el || x.el.nodeType !== 1 || x.el.id !== UPD_LIVE_ID || !x.el.parentNode) return;
    updLive = { el: x.el, url: String(x.url || ""), ver: String(x.ver || ""), off: Array.isArray(x.off) ? x.off.filter(function (s) { return s && typeof s === "object"; }) : [] };
  }
  function plugStart() {
    var g = null, n = null, say = "", line;
    plugRes = null;
    try {
      g = host.core && typeof host.core.take === "function" ? host.core.take() : null;
      n = host.core && typeof host.core.takeNote === "function" ? host.core.takeNote() : null;
    } catch (e) { g = null; n = null; }
    if (g && g.live) plugAdoptLive(g.live);
    if (cybPinHello(n)) n = null;                                  /* an older version was put on: it says so itself */
    if (n) {
      if (n.ok && !n.back) {
        plugRes = { kind: "swapped", version: n.to, from: n.from, at: Date.now() };
        say = pkgName(n.from) ? "Вече си на най-новата версия (" + n.to + ")." : "Плъгинът е обновен: " + n.from + " → " + n.to + ", без рестарт.";
      }
      else if (n.ok) { plugRes = { kind: "back", version: n.to, from: n.from, at: Date.now() }; say = "Върнах вграденото ядро на плъгина (" + n.to + ")."; }
      else {
        line = pkgName(n.to);
        say = (line ? "Версия " + line : "Ядро " + n.to) + " не тръгна" + (n.why ? " (" + n.why + ")" : "") + ": остава " + n.from + ".";
        if (line) backRes = { kind: "bad", text: say };
        else plugRes = { kind: "err", why: "start", version: n.to, text: n.why || "", at: Date.now() };
      }
      toast((g && g.say ? g.say + " " : "") + say, null, n.ok ? 9000 : 16000);
    }
    /* a newest core runs again (the button, a restart, a new plugin file): what going back changed is put back */
    if (pin && !cybPinned()) {
      healPin();
      if (!n) toast("Вече си на " + VERSION + ". Темата е върната, както беше преди връщането назад.", null, 12000);
    }
    if (g && g.open) win.setTimeout(function () { if (started) updShowGroup(); }, 150);
  }

  function buildUpdateTool(rows) {
    var f = { touched: false }, row, row2, row3;
    rows.appendChild(el("div", "cyb-ui-small", (plugInfo() ? "Обновява темата и плъгина с един бутон. " : "Обновява само темата, не плъгина. ") + "Адресът е на файла на темата (в GitHub: отваряш файла, натискаш „Raw“ и копираш адреса от лентата). Заявка се праща само когато натиснеш „Провери“ или когато проверката при стартиране е включена." + (plugInfo() ? " Плъгинът се сваля само от репото на CYBERNETIC в GitHub (един фиксиран адрес) и се проверява, преди да се сложи." : "")));
    f.url = el("input", "cyb-ui-in cyb-ui-grow");
    f.url.type = "text"; f.url.spellcheck = false; f.url.autocomplete = "off"; f.url.placeholder = "https://raw.githubusercontent.com/…/CYBERNETIC.theme.css"; f.url.setAttribute("aria-label", "Адрес на файла на темата");
    f.url.addEventListener("input", function () { f.touched = true; });
    f.url.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); updCheck(false); } });
    f.check = chip("Провери", function () { updCheck(false); });
    row = el("div", "cyb-ui-btns"); row.appendChild(f.url); row.appendChild(f.check);
    f.kv = el("div", "cyb-ui-kv", "");
    f.stat = el("div", "cyb-ui-status", ""); f.stat.setAttribute("role", "status");
    f.news = el("div", "cyb-ui-small", "");
    f.apply = chip("Обнови", function () { updAll(!!updNewer(true)); });
    f.force = chip("Презареди от линка", function () { updApply(true); });
    f.back = chip("Върни предишната", function () { askThemeBack(); });
    f.link = chip("Свържи линка", function () { updConnect(); });
    row2 = el("div", "cyb-ui-btns");
    [f.apply, f.force, f.back, f.link].forEach(function (b) { row2.appendChild(b); });
    f.mode = el("div", "cyb-ui-small", "");
    f.plug = el("div", "cyb-ui-note", "");
    f.plugText = el("span", "", "");
    f.plugCopy = copyChip("Копирай адреса на плъгина", function () { return updPluginUrl(); });
    f.plug.appendChild(f.plugText); f.plug.appendChild(f.plugCopy);
    if (plugInfo()) {                                                    /* only where a runner brings the core: without one the card is the one of 2.0.0, element for element */
      f.core = el("div", "cyb-ui-small", "");
    }
    f.pick = el("input"); f.pick.type = "file"; f.pick.accept = ".css,text/css"; f.pick.hidden = true;
    f.pick.setAttribute("aria-label", "Файл с тема CYBERNETIC");
    f.pick.addEventListener("change", function () { var fl = f.pick.files && f.pick.files[0]; if (fl) updFromFile(fl); try { f.pick.value = ""; } catch (e) { /* the box is the same next time */ } });
    f.file = chip("Обнови от файл…", function () { f.pick.click(); });
    f.autoCheck = chip("Проверявай при стартиране", function () {
      upd.a = upd.a ? 0 : 1; updTouched = true; scheduleSave(); updSchedule(); renderUpdate();
    });
    f.autoApply = chip("Обновявай сам", function () {
      if (!upd.u) { updSet({ kind: "err", why: "bad", text: "Първо провери един адрес: сам се обновява само от проверен адрес." }); return; }
      upd.x = upd.x ? 0 : 1; updTouched = true; scheduleSave(); renderUpdate();
    });
    row3 = el("div", "cyb-ui-btns");
    [f.autoCheck, f.autoApply, f.file, f.pick].forEach(function (b) { row3.appendChild(b); });
    rows.appendChild(row); rows.appendChild(f.kv); rows.appendChild(f.stat); rows.appendChild(f.news); rows.appendChild(row2);
    rows.appendChild(f.plug); rows.appendChild(f.mode); if (f.core) rows.appendChild(f.core); rows.appendChild(row3);
    rows.appendChild(el("div", "cyb-ui-small", plugInfo() ? "„Обновявай сам“ слага новата версия на темата и на плъгина веднага щом я намери, без рестарт. Иначе получаваш съобщение с бутон „Обнови“." : "„Обновявай сам“ слага новата версия веднага щом я намери (само ако е за този плъгин). Иначе получаваш съобщение с бутон „Обнови“."));
    if (plugInfo()) rows.appendChild(buildVersions(f));              /* only with a runner: without one the card is the one of 2.0.0 */
    ui.upd = f;
    onShown("R", function () { updInfoRefresh(); renderUpdate(); });
    renderUpdate();
  }
  /* the orange note "the plugin is older than the theme" (panel and notices): its last sentence follows what the last check found */
  function refreshVerWarn() {
    var vs;
    if (!ui || !ui.verWarn || ui.verWarn.hidden) return;
    vs = versionStatus();
    if (vs.kind === "mismatch") ui.verWarn.textContent = "Плъгинът е " + VERSION + ", а темата е " + vs.themeVer + ". " + (plugOffer() ? "„Обнови“ в „Обновяване“ ще смени и плъгина сам." : "Обнови и двата файла от един пакет. Подробности: Проверка на темата.");
  }

  function renderUpdate() {
    var f = ui && ui.upd, n = ui && ui.updNote, newer = updNewer(), offer = updNewer(true), busy = !!updRun, now = themeVersion(), c, known, plug, want, pinfo = plugInfo(), pnew = plugOffer(), st, ptxt, pkind;
    refreshVerWarn();
    if (n) {
      n.hidden = !(newer || pnew) || !!cybPinned();                /* on an older version its own note says it */
      if (newer || pnew) {
        setText(n.firstChild, pnew ? "Има нова версия: " + (newer ? "тема " + newer + ", " : "") + "плъгин " + pnew + "." : "Има нова версия на темата: " + newer + (updCompat(newer) ? "." : ". Тя е за по-нов плъгин."));
        n.lastChild.disabled = busy;
      }
      if (ui.ready) safe(syncUpdateView)();            /* the new panel: the strip of notices and the dot on "Обновяване" follow it */
    }
    if (!f) return;
    c = updCleanUrl(upd.u);
    want = upd.u || updSuggest();
    if (!f.touched && f.url.value !== want && doc.activeElement !== f.url) f.url.value = want;
    known = (updRes && !updRes.from && updRes.version) || upd.v;
    setText(f.kv, "Плъгин " + VERSION + (pinfo && pinfo.src === "kept" ? " (свален от GitHub)" : "") + " · тема " + (now || "не е заредена") + (known ? " · на адреса " + known + (pinfo && upd.p ? " (плъгин " + upd.p + ")" : "") : "") + (upd.c ? " · проверено " + updAgo(Date.now() - upd.c) : ""));
    st = updStatus();
    ptxt = pinfo && !busy ? plugStatusText() : "";
    pkind = plugRes && plugRes.kind === "err" ? "bad" : (plugRes && (plugRes.kind === "swapped" || plugRes.kind === "back")) || pnew ? "ok" : "";
    setStatus(f.stat, ptxt ? (st.text ? st.text + " " : "") + ptxt : st.text, ptxt ? (st.kind === "bad" || pkind === "bad" ? "bad" : (st.kind || pkind)) : st.kind);
    setText(f.news, updRes && updRes.news && (updRes.kind === "new" || updRes.kind === "applied") ? "Ново: " + updRes.news : "");
    f.news.hidden = !f.news.textContent;
    f.check.disabled = busy;
    f.apply.hidden = !(offer || pnew);
    if (offer || pnew) setText(f.apply, offer && pnew ? "Обнови всичко" : offer ? "Обнови до " + offer : "Обнови плъгина до " + pnew);
    f.apply.disabled = busy;
    f.force.hidden = !(updRes && updRes.kind === "err" && updRes.why === "blind");
    f.force.disabled = busy;
    f.back.hidden = !(updLive || (host.restoreTheme && updBak));
    f.back.disabled = busy;
    f.link.hidden = !(host.addThemeLink && c.url && !updMode().linked);
    f.link.disabled = busy;
    f.file.disabled = busy;
    plug = updPluginNewer();
    f.plug.hidden = !plug || !!pnew;
    if (plug && !pnew) {
      if (pinfo && pinfo.bad && pinfo.bad.indexOf(plug) !== -1) {
        setText(f.plugText, "Плъгин " + plug + " е пропуснат (не тръгна на този компютър или си го върнал): остава " + VERSION + ". Следващата версия ще се предложи сама.");
        f.plugCopy.hidden = true;
      } else {
        setText(f.plugText, "Има и нов плъгин: " + plug + " (този е " + VERSION + "). " + (pinfo ? "Този Discord не позволява на плъгина да смени кода си сам. Свали го" : "Той не се сменя от тук: свали го") + " от същото място като темата, замени стария файл и " +
          (host.writeTheme ? "презареди BetterDiscord (Ctrl+R)." : "пусни pnpm build, pnpm inject и рестартирай Discord."));
        f.plugCopy.hidden = !updPluginUrl();
      }
    }
    if (f.core) {
      f.core.hidden = !pinfo;
      if (pinfo) setText(f.core, cybPinned() ? "Ядро на плъгина: " + VERSION + " (върната по-стара версия)." : "Ядро на плъгина: " + (pinfo.version || VERSION) + (pinfo.src === "kept" ? " (свалено от GitHub; във файла на плъгина е " + pinfo.embedded + ")." : " (от файла на плъгина)."));
    }
    renderVersions(f, busy);
    setText(f.mode, updModeText());
    f.autoCheck.setAttribute("aria-pressed", upd.a ? "true" : "false");
    f.autoApply.setAttribute("aria-pressed", upd.x ? "true" : "false");
    f.autoApply.disabled = !upd.a;
  }

  /* ---- timers: the first check a little after the start, then every few hours; only for an address that was checked and only while it is switched on ---- */
  function updUnschedule() {
    if (updTimers.first) win.clearTimeout(updTimers.first);
    if (updTimers.every) win.clearInterval(updTimers.every);
    updTimers.first = 0; updTimers.every = 0;
  }
  function updAuto() {
    if (!started || updRun || !upd.u || !upd.a) return;
    updCheck(true);
  }
  function updSchedule() {
    var wait;
    updUnschedule();
    if (!started || !upd.u || !upd.a) return;
    wait = Math.max(UPD_FIRST, upd.c ? upd.c + UPD_GAP - Date.now() : 0);          /* a start soon after a check does not check again */
    updTimers.first = win.setTimeout(function () { updTimers.first = 0; updAuto(); }, wait);
    updTimers.every = win.setInterval(updAuto, UPD_EVERY);
  }
  function startUpd() {
    updRes = null; updRun = ""; updLive = null; updInfo = null; updBak = false;
    plugStart();                                  /* what the core that was replaced left, and what the runner says about it */
    updInfoRefresh();
    updSchedule();
    updBadge();
  }
  function stopUpd(swap) {
    var p;
    updUnschedule();
    updToken++;
    updRun = "";
    if (swap && updLive && host.core && typeof host.core.give === "function") { host.core.give({ live: updLive }); updLive = null; }       /* a swap: the theme file that was switched on stays, the next core takes it */
    else updUndoLive();
    p = doc.getElementById(UPD_PROBE_ID);
    if (p) p.remove();
    p = doc.getElementById(PLUG_PROBE_ID);
    if (p) p.remove();
    updRes = null; updInfo = null; updBak = false; plugRes = null;
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The new panel (2.0.0)
     The old panel is one long list of eighteen folded groups, A to R. The new one is a window: the categories on the left, a search box
     above, and on the right the settings of the category you picked (of every category while you search). It is only another way to HOLD the
     same controls: every row and every tool is made by the same code and kept in the same state, so what the new panel writes is exactly
     what the old one writes. The old panel stays as "Класически вид": a button in each of the two panels switches, the choice is remembered
     (~ui), and the new one is dropped for the old one by itself when it cannot be built or when it throws while you use it.
     --------------------------------------------------------------------------------------------------------------- */

  /* ---------------------------------------------------------------------------------------------------------------
     The extras of 2.3.0: stream mode (21), the small display in the title bar (22), the command window (23), "what is new" (24),
     the chat text size (26), interface sounds (27), neon snow (28) and the warning when a part of the theme stops being found (30).
     (25, the pause while Discord is in the background, is part of the automatic saving.) Everything here is made by the plugin,
     lives under its own ids and is taken away by xtraStop().
     --------------------------------------------------------------------------------------------------------------- */
  var SEEN_KEY = "~seen", PARTS_KEY = "~parts", ALERTED_KEY = "~alerted";            /* saved next to the choices: the version whose news were shown, the parts of the theme ever found, the ones warned about */
  var XT_STYLE = "cybernetic-xtra-style", XT_HUD = "cybernetic-hud-mini", XT_SNOW = "cybernetic-snow", XT_PAL = "cybernetic-palette", XT_NEWS = "cybernetic-news";
  var XS = { style: null, hud: null, hudN: 0, fps: 0, fpsRaf: 0, fpsTimer: 0, snow: null, pal: null, palList: [], palAt: 0, palBack: null, news: null, newsTimer: 0,
             alertN: 0, gone: {}, audio: null, sndAt: 0, bgTimer: 0, snowMonth: -1 };

  var NEWS = [
    ["2.8.0", [
      "Своя снимка или GIF зад чата, с притъмняване и размазване (Атмосфера → Фон зад чата).",
      "Кратък преход при смяна на канал и отворен профил като ID карта (Ефекти).",
      "„Отмени“ след „Върни началните настройки“ и след изтриване на профил."
    ]],
    ["2.7.1", [
      "Снимките и GIF-овете се отварят по-леко: докато ги гледаш, украсата отзад стои на място и после продължава.",
      "Темата вече не слага плътна карта със сенки върху целия прозорец със снимката."
    ]],
    ["2.7.0", [
      "Вече има връщане към по-стара версия (Обновяване → По-стари версии), с въпрос за потвърждение.",
      "С един бутон „Най-новата версия“ се връщаш напред. Настройките ти се пазят.",
      "Махнат е бутонът „Върни вграденото“, с който лесно можеше да останеш на стара версия."
    ]],
    ["2.6.0", [
      "Бавните анимации се прерисуват по-рядко, затова видеокартата работи по-малко (настройка „Кадри на анимациите“).",
      "Нов „Автопилот“ (Производителност): разглежда компютъра и сам олекотява, ако е нужно.",
      "Дъждът и снегът са по-леки, а затвореният панел освобождава паметта си."
    ]],
    ["2.5.0", [
      "Темата и плъгинът са по-леки: ново съобщение вече не кара Discord да преизчислява целия чат.",
      "Matrix дъждът не се рисува наново при всяка смяна на канал.",
      "Поправено: „Светлина и решетка около курсора“ отново работи (не се появяваше от 2.4.0)."
    ]],
    ["2.4.0", [
      "Цели стилове с един клик: Matrix, Synthwave, Blade Runner и чист минимален (Цветове).",
      "Matrix дъжд зад чата (Атмосфера).",
      "Неонов курсор със светеща следа (Атмосфера).",
      "Бутон „Изненадай ме“: случайна комбинация, която можеш да запазиш."
    ]],
    ["2.3.0", [
      "Режим за стрийм (Ctrl+Shift+H): замъглява имена, аватари и съобщения.",
      "Мини дисплей в заглавната лента: часовник, кадри и памет.",
      "Команден прозорец (Ctrl+Shift+Space): пиши и включвай всяка настройка.",
      "Украсата спира, докато Discord е на заден план.",
      "Плъзгач за размера на текста в чата (Шрифт и форма).",
      "Тихи звуци на интерфейса (изключени, докато не ги включиш).",
      "Неонов сняг през декември.",
      "Предупреждение, ако след обновяване на Discord част от темата спре да работи."
    ]]
  ];

  /* ---- 21: stream mode ---- */
  var PRIV_NAMES = ['[class*="username_"]', '[class*="nickname_"]', '[class*="nameTag_"]', '[class*="usernameFont_"]', '[class*="members_"] [class*="name_"]',
    '[class*="privateChannels_"] [class*="name_"]', '.mention', '[class*="roleMention_"]', '[class*="userPanelOverlay"] h1', '[class*="userProfile"] h1', '[class*="guildName_"]',
    '[class*="userTag_"]', '[class*="panels_"] [class*="panelTitle"]'];
  var PRIV_AVATARS = ['[class*="avatar_"]', '[class*="avatarWrapper_"]', '[class*="avatarStack_"]', 'img[src*="/avatars/"]', 'img[src*="/icons/"]', '[class*="guilds_"] foreignObject', '[class*="voiceUser_"] [class*="userAvatar_"]', '[class*="guilds_"] [class*="acronym_"]'];
  var PRIV_MSGS = ['[id^="message-content-"]', '[id^="message-accessories-"]', '[class*="messageContent_"]', '[class*="repliedTextPreview_"]', '[class*="repliedTextContent_"]',
    '[class*="activityStatus_"]', '[class*="subtext_"]', '[class*="activity_"]', '[class*="channelTextArea_"] [role="textbox"]'];
  function privCss() {
    var out = "", sel = [], R = "html body ";
    if (val("priv-names")) sel = sel.concat(PRIV_NAMES);
    if (val("priv-msgs")) sel = sel.concat(PRIV_MSGS);
    if (sel.length) {
      out += sel.map(function (s) { return R + s; }).join(",") + "{filter:blur(7px)!important}";
      if (val("priv-hover")) out += sel.map(function (s) { return R + s + ":hover"; }).join(",") + "{filter:none!important}";
    }
    if (val("priv-avatars")) {
      out += PRIV_AVATARS.map(function (s) { return R + s; }).join(",") + "{filter:blur(8px) saturate(.4)!important}";
      if (val("priv-hover")) out += PRIV_AVATARS.map(function (s) { return R + s + ":hover"; }).join(",") + "{filter:none!important}";
    }
    return out;
  }
  function togglePriv() {
    var on = val("priv") ? 0 : 1;
    state["priv"] = on;
    apply(true);
    toast("CYBERNETIC: режимът за стрийм " + (on ? "е включен" : "е изключен") + " (Ctrl+Shift+H)", null, 2500);
  }

  /* ---- 26: chat text size ---- */
  function chatCss() {
    var v = val("chat-size");
    if (!v || v === 100) return "";
    return 'html body #app-mount [class*="messageContent_"],html body #app-mount [class*="channelTextArea_"] [role="textbox"]{font-size:calc(1rem * ' + (v / 100).toFixed(2) + ')!important;line-height:1.375!important}';
  }

  /* ---- the style of the extras ---- */
  function xtraCss() {
    var out = [], mono = 'var(--cyb-font-mono,"JetBrains Mono",ui-monospace,Consolas,monospace)', font = 'var(--cyb-font-ui,Rajdhani,"Exo 2",system-ui,sans-serif)',
        cyan = "var(--cyb-cyan,#00F0FF)", pink = "var(--cyb-magenta,#FF2BD6)", panelBg = "var(--cyb-panel,#0D1117)", text = "var(--cyb-text,#D6E4F0)", dim = "var(--cyb-muted,#6B7F95)";
    function r(sel, body) { out.push(sel + "{" + body + "}"); }
    if (val("priv")) out.push(privCss());
    out.push(chatCss());
    r("#" + XT_HUD, "position:fixed;z-index:2147481500;display:flex;gap:10px;align-items:center;height:20px;padding:0 8px;pointer-events:none;white-space:nowrap;font:600 11px/20px " + mono + ";color:" + dim + ";border:1px solid color-mix(in srgb," + cyan + " 22%,transparent);border-radius:3px;background:color-mix(in srgb," + panelBg + " 85%,transparent)");
    r("#" + XT_HUD + " b", "font-weight:700;color:" + cyan);
    r("#" + XT_HUD + "[hidden]", "display:none");
    /* the snow: two layers of dots, each moves down by exactly one tile, so the loop has no seam; only transform is animated */
    r("#" + XT_SNOW, "position:fixed;inset:0;z-index:2147481000;pointer-events:none;overflow:hidden");
    r("#" + XT_SNOW + " i", "position:absolute;left:-240px;top:-240px;width:calc(100% + 240px);height:calc(100% + 240px);background-size:240px 240px;animation:cyb-snow-a 13s linear infinite;animation-play-state:var(--cyb-play,running);opacity:.6");
    r("#" + XT_SNOW + " i:first-child", "background-image:radial-gradient(1.6px 1.6px at 20px 30px," + cyan + " 50%,transparent 100%),radial-gradient(1.2px 1.2px at 130px 80px,#fff 50%,transparent 100%),radial-gradient(1.8px 1.8px at 70px 160px," + pink + " 50%,transparent 100%),radial-gradient(1px 1px at 190px 210px,#fff 50%,transparent 100%),radial-gradient(1.3px 1.3px at 215px 130px," + cyan + " 50%,transparent 100%)");
    r("#" + XT_SNOW + " i:last-child", "opacity:.33;animation-name:cyb-snow-b;animation-duration:21s;background-image:radial-gradient(1px 1px at 40px 110px,#fff 50%,transparent 100%),radial-gradient(1px 1px at 160px 20px," + cyan + " 50%,transparent 100%),radial-gradient(.9px .9px at 100px 220px,#fff 50%,transparent 100%),radial-gradient(1.1px 1.1px at 200px 170px," + pink + " 50%,transparent 100%)");
    out.push("@keyframes cyb-snow-a{from{transform:translate3d(0,0,0)}to{transform:translate3d(240px,240px,0)}}");
    out.push("@keyframes cyb-snow-b{from{transform:translate3d(240px,0,0)}to{transform:translate3d(0,240px,0)}}");
    out.push("@media (prefers-reduced-motion:reduce){#" + XT_SNOW + "{display:none}}");
    /* the command window and "what is new" */
    r("#" + XT_PAL + ",#" + XT_NEWS, "-webkit-app-region:no-drag;position:fixed;z-index:2147482500;box-sizing:border-box;color-scheme:dark;background:" + panelBg + ";color:" + text + ";border:1px solid color-mix(in srgb," + cyan + " 40%,transparent);border-top-color:" + cyan + ";border-radius:4px;box-shadow:0 18px 50px rgba(0,0,0,.7);font:500 14px/1.4 " + font);
    r("#" + XT_PAL, "left:50%;top:14vh;transform:translateX(-50%);width:min(520px,calc(100vw - 24px));padding:8px");
    r("#" + XT_PAL + " input", "box-sizing:border-box;width:100%;padding:9px 11px;margin:0;background:var(--cyb-void,#07090D);color:" + text + ";border:1px solid color-mix(in srgb," + cyan + " 35%,transparent);border-radius:3px;font:inherit;outline:none");
    r("#" + XT_PAL + " input:focus", "border-color:" + cyan);
    r("#" + XT_PAL + " ul", "list-style:none;margin:6px 0 0;padding:0;max-height:52vh;overflow:auto");
    r("#" + XT_PAL + " li", "display:flex;justify-content:space-between;gap:12px;padding:6px 10px;border-radius:3px;cursor:pointer;border:1px solid transparent");
    r("#" + XT_PAL + " li span:last-child", "color:" + dim + ";white-space:nowrap");
    r("#" + XT_PAL + " li[aria-selected=true]", "border-color:color-mix(in srgb," + cyan + " 45%,transparent);background:color-mix(in srgb," + cyan + " 10%,transparent)");
    r("#" + XT_PAL + " .cyb-x-empty", "color:" + dim + ";cursor:default");
    r("#" + XT_NEWS, "right:16px;bottom:16px;width:min(400px,calc(100vw - 32px));max-height:70vh;overflow:auto;padding:14px 16px");
    r("#" + XT_NEWS + " h2", "margin:0 0 8px;font-size:15px;letter-spacing:.06em;color:" + cyan);
    r("#" + XT_NEWS + " ul", "margin:0 0 12px;padding-left:18px");
    r("#" + XT_NEWS + " li", "margin:0 0 4px");
    r("#" + XT_NEWS + " button", "margin-right:8px;padding:5px 14px;font:inherit;font-weight:700;color:" + text + ";background:transparent;border:1px solid color-mix(in srgb," + cyan + " 45%,transparent);border-radius:3px;cursor:pointer");
    r("#" + XT_NEWS + " button:hover,#" + XT_NEWS + " button:focus-visible", "color:" + cyan + ";border-color:" + cyan);
    return out.join("");
  }

  /* ---- 28: snow ---- */
  function snowWanted() {
    var m = val("snow");
    if (!started || !themeOn() || !m) return false;
    if (m === 1 && new Date().getMonth() !== 11) return false;
    return !liteNow() && val("cyb-contrast") !== 1 && !mqOn("prefers-reduced-motion: reduce");
  }
  function snowSync() {
    if (snowWanted()) {
      if (!XS.snow || !XS.snow.isConnected) {
        XS.snow = el("div"); XS.snow.id = XT_SNOW; XS.snow.setAttribute("aria-hidden", "true");
        XS.snow.appendChild(el("i")); XS.snow.appendChild(el("i"));
        doc.body.appendChild(XS.snow);
      }
    } else if (XS.snow) { XS.snow.remove(); XS.snow = null; }
  }

  /* ---- 22: the small display ---- */
  function hudWanted() { return started && val("hud") === 1 && (val("hud-clock") || val("hud-fps") || val("hud-mem")); }
  function hudStopFps() { if (XS.fpsRaf) win.cancelAnimationFrame(XS.fpsRaf); XS.fpsRaf = 0; }
  /* frames are counted for one second out of five: the display costs next to nothing */
  function hudSample() {
    var n = 0, t0 = 0;
    if (XS.fpsRaf) return;
    function step(t) {
      if (!t0) t0 = t;
      else n++;
      if (t - t0 < 1000) { XS.fpsRaf = win.requestAnimationFrame(step); return; }
      XS.fpsRaf = 0;
      XS.fps = Math.round(n * 1000 / (t - t0));
      hudDraw();
    }
    XS.fpsRaf = win.requestAnimationFrame(step);
  }
  function hudDraw() {
    var h = XS.hud, d = new Date(), m = null, r, sig;
    if (!h) return;
    try { m = win.performance && win.performance.memory ? Math.round(win.performance.memory.usedJSHeapSize / 1048576) : null; } catch (e) { m = null; }
    sig = [val("hud-clock") ? pad2(d.getHours()) + ":" + pad2(d.getMinutes()) : "", val("hud-fps") ? (auto.bg ? "пауза" : XS.fps ? XS.fps + " к/с" : "… к/с") : "", val("hud-mem") && m !== null ? m + " МБ" : ""];
    if (h.getAttribute("data-sig") !== sig.join("|")) {
      h.setAttribute("data-sig", sig.join("|"));
      h.textContent = "";
      sig.forEach(function (s, i) { if (s) h.appendChild(el(i === 0 ? "b" : "span", "", s)); });
    }
    /* left of the settings button, wherever it is */
    if (btn && btn.isConnected) {
      r = btn.getBoundingClientRect();
      h.style.right = Math.max(4, Math.round(win.innerWidth - r.left + 8)) + "px";
      h.style.top = Math.max(2, Math.round(r.top + (r.height - 20) / 2)) + "px";
    }
    h.hidden = !(btn && btn.isConnected);
  }
  function hudSync() {
    if (!hudWanted()) {
      hudStopFps();
      if (XS.hud) { XS.hud.remove(); XS.hud = null; }
      return;
    }
    if (!XS.hud || !XS.hud.isConnected) {
      XS.hud = el("div"); XS.hud.id = XT_HUD; XS.hud.setAttribute("aria-hidden", "true");
      doc.body.appendChild(XS.hud);
      XS.hudN = 0;
    }
    hudDraw();
  }
  function hudTick() {
    if (!XS.hud) return;
    if (val("hud-fps") && !auto.bg && doc.visibilityState === "visible" && XS.hudN % 5 === 0) hudSample();
    XS.hudN++;
    hudDraw();
  }

  /* ---- 25: in the background the decorations stop (autoCss writes --cyb-play:paused) ---- */
  function bgNow() { try { return doc.visibilityState === "hidden" || !doc.hasFocus(); } catch (e) { return false; } }
  function bgSet(on) {
    on = !!on && !!val("auto-bg");
    if (auto.bg === on) return;
    auto.bg = on;
    if (on) hudStopFps();
    applyAuto();
    hudDraw();
  }
  /* a moment later: a click into an embedded video moves the focus without the window losing it */
  function bgCheck() {
    win.clearTimeout(XS.bgTimer);
    XS.bgTimer = win.setTimeout(function () { XS.bgTimer = 0; if (started) bgSet(bgNow()); }, 250);
  }
  function onFocusBack() { if (started) { win.clearTimeout(XS.bgTimer); XS.bgTimer = 0; bgSet(false); } }

  /* ---- 27: sounds, made on the spot (no files) ---- */
  function tone(freq, at, len, gain, type) {
    var c = XS.audio, o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, at);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g); g.connect(c.destination);
    o.start(at); o.stop(at + len + 0.02);
  }
  var SOUNDS = { click: [[880, 0, 0.05, "triangle"]], nav: [[520, 0, 0.05, "sine"], [780, 0.035, 0.06, "sine"]], on: [[660, 0, 0.06, "sine"], [990, 0.05, 0.08, "sine"]],
                 off: [[660, 0, 0.06, "sine"], [440, 0.05, 0.08, "sine"]], open: [[440, 0, 0.07, "triangle"], [660, 0.04, 0.07, "triangle"], [880, 0.08, 0.1, "triangle"]] };
  function play(name) {
    var Ctx, gain, t;
    if (!started || !val("snd")) return;
    if (Date.now() - XS.sndAt < 40) return;
    XS.sndAt = Date.now();
    try {
      Ctx = win.AudioContext || win.webkitAudioContext;
      if (!Ctx) return;
      if (!XS.audio) XS.audio = new Ctx();
      if (XS.audio.state === "suspended") XS.audio.resume();
      gain = 0.16 * val("snd-vol") / 100;
      t = XS.audio.currentTime;
      SOUNDS[name].forEach(function (n) { tone(n[0], t + n[1], n[2], gain, n[3]); });
    } catch (e) { dlog("warn", "звук", "Звукът не тръгна: " + String((e && e.message) || e), "snd"); }
  }
  function onSoundClick(e) {
    var t, s;
    if (!started || !val("snd")) return;
    t = e.target && e.target.closest ? e.target.closest('button,[role="button"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="treeitem"],a[href]') : null;
    if (!t) return;
    s = t.getAttribute("role") === "switch" ? (t.getAttribute("aria-checked") === "true" ? "off" : "on") : t.tagName === "A" || t.getAttribute("role") === "treeitem" ? "nav" : "click";
    play(s);
  }

  /* ---- 23: the command window ---- */
  function palItems() {
    var list = [];
    function add(label, hint, words, run) { list.push({ label: label, hint: hint, key: norm(label + " " + words), run: run }); }
    function show(key) { open(); revealGroup(key); }
    GROUPS.forEach(function (g) {
      g.items.forEach(function (it) {
        var words = (KW[it.id] || "") + " " + g.title, v = val(it.id), o;
        if (it.kind === "switch") add(it.title, v ? "включено" : "изключено", words, function () { state[it.id] = val(it.id) ? 0 : 1; pilotMine(it.id); apply(true); toast("CYBERNETIC: " + it.title + " — " + (val(it.id) ? "включено" : "изключено"), null, 2000); });
        else if (it.kind === "choice") it.options.forEach(function (opt) { add(it.title + ": " + opt.label, v === opt.v ? "избрано" : "", words, function () { state[it.id] = opt.v; pilotMine(it.id); apply(true); }); });
        else if (it.kind === "scheme") SCHEMES.forEach(function (s) { add("Цветова схема: " + s.name, val("cyb-scheme") === s.n ? "избрано" : "", "цвят тема палитра " + s.sub, function () { state["cyb-scheme"] = s.n; apply(true); }); });
        else { o = it.kind === "range" ? String(+Number(v).toFixed(2)) + (it.unit || "") : v === null ? "авто" : v; add(it.title, o + " · отвори", words, function () { show(g.key); }); }
      });
    });
    STYLES.forEach(function (s) { add("Стил: " + s.name, "приложи", "стил тема style " + s.sub, function () { applyStyle(s.id); }); });
    add("Изненадай ме", "случайно", "изненада случаен surprise random", surprise);
    add("Оригинален вид", "стил", "стил върни начален reset", originalStyle);
    add("Отвори настройките", "панел", "настройки settings panel", function () { open(); });
    CATS.forEach(function (c) { if (c.groups.length) add("Отвори: " + c.title, "панел", c.sub, function () { show(c.groups[0]); }); });
    add("Провери всичко", "диагностика", "диагностика проверка проблем", function () { show("S"); checkAll(); });
    add("Какво ново", "версия " + VERSION, "новини промени обновяване", function () { showNews(); });
    return list;
  }
  function palClose(back) {
    var p = XS.pal;
    if (!p) return;
    XS.pal = null; XS.palList = [];
    doc.removeEventListener("mousedown", onPalOutside, true);
    p.root.remove();
    if (back !== false) { try { if (XS.palBack && XS.palBack.isConnected) XS.palBack.focus(); } catch (e) { /* nothing to go back to */ } }
    XS.palBack = null;
  }
  function onPalOutside(e) { if (XS.pal && !XS.pal.root.contains(e.target)) palClose(false); }
  function palRender() {
    var p = XS.pal, words, all, i, n = 0, li;
    if (!p) return;
    words = norm(p.input.value).split(" ").filter(Boolean);
    all = XS.palList.filter(function (x) { return words.every(function (w) { return x.key.indexOf(w) !== -1; }); });
    /* a hit in the name goes before a hit that only the hidden words have */
    all.sort(function (a, b) { var q = words[0] || ""; return (norm(a.label).indexOf(q) === -1 ? 1 : 0) - (norm(b.label).indexOf(q) === -1 ? 1 : 0); });
    p.shown = all.slice(0, 40);
    if (XS.palAt >= p.shown.length) XS.palAt = 0;
    p.list.textContent = "";
    for (i = 0; i < p.shown.length; i++) {
      li = el("li"); li.id = "cyb-pal-" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", i === XS.palAt ? "true" : "false");
      li.appendChild(el("span", "", p.shown[i].label)); li.appendChild(el("span", "", p.shown[i].hint));
      (function (k) {
        li.addEventListener("click", function () { palRun(k); });
      })(i);
      p.list.appendChild(li); n++;
    }
    if (!n) { li = el("li", "cyb-x-empty", "Няма такава настройка."); p.list.appendChild(li); }
    p.input.setAttribute("aria-activedescendant", n ? "cyb-pal-" + XS.palAt : "");
  }
  function palMove(d) {
    var p = XS.pal, items;
    if (!p || !p.shown.length) return;
    XS.palAt = (XS.palAt + d + p.shown.length) % p.shown.length;
    items = p.list.children;
    Array.prototype.forEach.call(items, function (li, i) { li.setAttribute("aria-selected", i === XS.palAt ? "true" : "false"); });
    p.input.setAttribute("aria-activedescendant", "cyb-pal-" + XS.palAt);
    try { items[XS.palAt].scrollIntoView({ block: "nearest" }); } catch (e) { /* it is in view */ }
  }
  function palRun(i) {
    var x = XS.pal && XS.pal.shown[i];
    if (!x) return;
    palClose();
    play("click");
    try { x.run(); } catch (e) { dlog("error", "команди", String((e && e.message) || e)); }
  }
  function onPalKey(e) {
    if (e.key === "Escape") palClose();
    else if (e.key === "ArrowDown") palMove(1);
    else if (e.key === "ArrowUp") palMove(-1);
    else if (e.key === "Enter") palRun(XS.palAt);
    else if (e.key === "Tab") palMove(e.shiftKey ? -1 : 1);
    else { e.stopPropagation(); return; }                       /* typing stays in the box: Discord's own shortcuts do not get it */
    e.preventDefault();
    e.stopPropagation();
  }
  function togglePalette() {
    var root, input, list;
    if (XS.pal) { palClose(); return; }
    XS.palBack = doc.activeElement;
    root = el("div"); root.id = XT_PAL; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "CYBERNETIC команди");
    input = el("input"); input.type = "text"; input.placeholder = "Напиши настройка: lite, радар, схема…"; input.setAttribute("aria-label", "Търси настройка или команда");
    input.setAttribute("role", "combobox"); input.setAttribute("aria-expanded", "true"); input.setAttribute("aria-controls", "cyb-pal-list"); input.setAttribute("autocomplete", "off"); input.spellcheck = false;
    list = el("ul"); list.id = "cyb-pal-list"; list.setAttribute("role", "listbox");
    root.appendChild(input); root.appendChild(list);
    doc.body.appendChild(root);
    XS.pal = { root: root, input: input, list: list, shown: [] };
    XS.palList = palItems();
    XS.palAt = 0;
    input.addEventListener("input", function () { XS.palAt = 0; palRender(); });
    input.addEventListener("keydown", onPalKey);
    doc.addEventListener("mousedown", onPalOutside, true);
    palRender();
    play("open");
    try { input.focus(); } catch (e) { /* it takes the next click */ }
  }

  /* ---- 24: what is new ---- */
  function hideNews() { if (XS.news) { XS.news.remove(); XS.news = null; } }
  function showNews() {
    var box, ul, ok, more, entry = NEWS[0];
    hideNews();
    box = el("div"); box.id = XT_NEWS; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Какво ново в CYBERNETIC");
    box.appendChild(el("h2", "", "Какво ново в CYBERNETIC " + entry[0]));
    ul = el("ul");
    entry[1].forEach(function (t) { ul.appendChild(el("li", "", t)); });
    box.appendChild(ul);
    ok = el("button", "", "Разбрах"); ok.type = "button"; ok.addEventListener("click", hideNews);
    more = el("button", "", "Настройки"); more.type = "button"; more.addEventListener("click", function () { hideNews(); open(); revealGroup("AB"); });
    box.appendChild(ok); box.appendChild(more);
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); hideNews(); } });
    doc.body.appendChild(box);
    XS.news = box;
  }
  /* once for each new version, and only to a person who had the plugin before */
  function newsDue() {
    XS.newsTimer = 0;
    if (!started || seenVer === VERSION) return;
    if (seenVer && verCmp(VERSION, seenVer) !== 1) return;                   /* back to an older core: nothing to tell */
    if (hadPlugin && val("whatsnew") && NEWS[0][0] === VERSION) showNews();
    seenVer = VERSION;
    scheduleSave();
  }

  /* ---- 30: a part of the theme that was there before is not found any more (Discord changed a name) ---- */
  function partCheck() {
    var k, fresh = [], names = [], found;
    if (!started || !val("warn-theme") || !themeOn()) return;
    k = scanHooks();
    found = k.shell.concat(k.chat).filter(function (x) { return x.found; });
    found.forEach(function (x) { delete XS.gone[x.name]; if (seenParts.indexOf(x.name) === -1) { seenParts.push(x.name); names.push(x.name); } });
    k.missing.forEach(function (m) {
      if (seenParts.indexOf(m.name) === -1 || alerted.indexOf(m.name) !== -1) return;
      XS.gone[m.name] = (XS.gone[m.name] || 0) + 1;
      if (XS.gone[m.name] >= 3) fresh.push(m);                                /* three checks in a row: not a screen that is being drawn */
    });
    if (fresh.length) {
      fresh.forEach(function (m) { alerted.push(m.name); });
      dlog("warn", "тема", "Частите не се намират: " + fresh.map(function (m) { return m.name; }).join(", "));
      toast("CYBERNETIC: темата вече не намира: " + fresh.map(function (m) { return m.label; }).join(", ") + ". Вероятно Discord се е обновил и е сменил имена.",
            [{ label: "Виж", run: function () { open(); revealGroup("N"); } }], 30000);
    }
    /* a part that came back may be warned about again another time */
    found.forEach(function (x) { var i = alerted.indexOf(x.name); if (i !== -1) { alerted.splice(i, 1); names.push(x.name); } });
    if (names.length || fresh.length) scheduleSave();
  }

  /* ---- the life of the extras ---- */
  function xtraSync() {
    if (!started) return;
    if (!XS.style || !XS.style.isConnected) { XS.style = doc.createElement("style"); XS.style.id = XT_STYLE; doc.head.appendChild(XS.style); }
    RS.col = "";
    markSync();
    var t = xtraCss() + styleCss();
    if (XS.style.textContent !== t) XS.style.textContent = t;
    snowSync();
    hudSync();
    rainSync();
    trailSync();
    wpSync();
    idAll();
    if (!val("auto-bg") && auto.bg) { auto.bg = false; applyAuto(); }
    if (!val("palette")) palClose();
  }
  function xtraTick() {
    hudTick();
    markSync();
    rainSync();                                                               /* another channel: the chat is a new box */
    wpSync();
    trailSync();
    XS.alertN++;
    if (XS.alertN >= 20 && (XS.alertN - 20) % 20 === 0) partCheck();
    if (XS.alertN % 30 === 0 || XS.snow === null) snowSync();                  /* December begins, Lite is forced, the theme is switched on */
  }
  function xtraStart() {
    XS.alertN = 0; XS.gone = {};
    xtraSync();
    win.addEventListener("blur", bgCheck);
    win.addEventListener("focus", onFocusBack);
    doc.addEventListener("visibilitychange", bgCheck);
    doc.addEventListener("click", onSoundClick, true);
    XS.newsTimer = win.setTimeout(newsDue, 3000);
  }
  function xtraStop() {
    win.removeEventListener("blur", bgCheck);
    win.removeEventListener("focus", onFocusBack);
    doc.removeEventListener("visibilitychange", bgCheck);
    doc.removeEventListener("click", onSoundClick, true);
    win.clearTimeout(XS.bgTimer); XS.bgTimer = 0;
    win.clearTimeout(XS.newsTimer); XS.newsTimer = 0;
    auto.bg = false;
    palClose(false);
    hideNews();
    hudStopFps();
    styleStop();
    markStop();
    if (XS.hud) { XS.hud.remove(); XS.hud = null; }
    if (XS.snow) { XS.snow.remove(); XS.snow = null; }
    if (XS.style) { XS.style.remove(); XS.style = null; }
    if (XS.audio) { try { XS.audio.close(); } catch (e) { /* closed already */ } XS.audio = null; }
  }

  /* ---------------------------------------------------------------------------------------------------------------
     2.4.0: whole styles with one click (40), the falling characters behind the chat (41), the neon pointer (42) and
     "Surprise me" (43).
     --------------------------------------------------------------------------------------------------------------- */
  var XT_RAIN = "cybernetic-rain", XT_TRAIL = "cybernetic-trail";
  var RS = { box: null, sig: "", col: "", age: 0, tiles: {}, url: "", probe: null, trail: null, dots: [], x: 0, y: 0, raf: 0, on: false };

  /* the accessibility choices and Lite stay the person's own: a style never touches them */
  function styleKeys() {
    var out = [];
    LOOK_KEYS.concat(EFFECT_KEYS, ["line-speed", "line-width", "line-glow", "scanline-opacity", "grid-opacity", "vignette", "rain"]).forEach(function (k) {
      if (k !== "cyb-contrast" && k !== "cyb-focus" && k !== "lite-mode" && k.indexOf("wall-") !== 0 && out.indexOf(k) === -1) out.push(k);
    });
    return out;
  }
  var STYLES = [
    { id: "matrix", name: "Matrix", sub: "зелен терминал с падащи символи", set: { "cyb-scheme": 3, "cyb-font-ui": "mono", "cyb-corners": 3, "rain": 1, "fx-scanlines": 1, "scanline-opacity": 0.06, "vignette": 0.35, "line-glow": 0.7 } },
    { id: "synthwave", name: "Synthwave", sub: "розово и виолетово, решетка и мъглявина", set: { "cyb-scheme": 2, "cyb-font-ui": "exo2", "cyb-corners": 2, "grid-opacity": 0.06, "fx-nebula": 1, "fx-dust": 1, "line-glow": 0.85, "line-speed": 5 } },
    { id: "runner", name: "Blade Runner", sub: "нощен град: оранжево и тюркоаз", set: { "cyb-scheme": 7, "line-color-a": "#FF9E3D", "line-color-b": "#14B8B8", "line-color-focus-a": "#FF4F7B", "vignette": 0.5, "scanline-opacity": 0.05, "fx-nebula": 1, "fx-roll": 1, "line-speed": 9 } },
    { id: "minimal", name: "Чист минимален", sub: "спокойно, без движение и украси", set: { "cyb-scheme": 6, "cyb-font-ui": "inter", "cyb-font-msg": "inter", "cyb-corners": 2, "line-motion": 0, "line-glow": 0.15, "fx-orbit": 0, "fx-brackets": 0, "fx-scan": 0, "fx-stream": 0, "fx-trace": 0, "fx-burst": 0, "fx-focus": 0, "fx-alerts": 0, "fx-appear": 0, "fx-target": 0, "fx-arrive": 0, "fx-shock": 0, "fx-redact": 0, "fx-holo": 0, "fx-voice": 0, "fx-banner": 0, "fx-radar": 0, "fx-ring": 0, "fx-scanlines": 0, "fx-switch": 0, "fx-idcard": 0 } }
  ];
  function setStyleValues(set) {
    styleKeys().forEach(function (k) {
      if (!BY_ID[k]) return;
      if (set[k] !== undefined) { state[k] = set[k]; pilotMine(k); } else delete state[k];
    });
    apply(true);
  }
  function applyStyle(id) {
    var s = STYLES.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    rememberUndo();
    setStyleValues(s.set);
    toast("CYBERNETIC: стил „" + s.name + "“.", [{ label: "Върни", run: undo }], 9000);
  }
  function originalStyle() {
    rememberUndo();
    setStyleValues({});
    toast("CYBERNETIC: върнат е оригиналният вид на темата.", [{ label: "Върни", run: undo }], 9000);
  }

  /* 43 */
  function oneOf(a) { return a[Math.floor(Math.random() * a.length)]; }
  function surprise() {
    var set = {}, scheme = oneOf([1, 2, 3, 4, 5, 6, 7].filter(function (n) { return n !== val("cyb-scheme"); }));
    set["cyb-scheme"] = scheme;
    if (scheme === 5) set["cyb-hue"] = oneOf([20, 60, 90, 135, 200, 265, 300, 340]);
    set["cyb-font-ui"] = oneOf(["rajdhani", "exo2", "inter", "mono"]);
    set["cyb-corners"] = oneOf([1, 2, 3]);
    set["line-speed"] = oneOf([3, 4, 6, 9, 12]);
    set["line-width"] = oneOf([1, 1.5, 2]);
    set["line-glow"] = oneOf([0.3, 0.6, 0.85]);
    set["grid-opacity"] = oneOf([0, 0, 0.05]);
    set["vignette"] = oneOf([0, 0, 0.35]);
    set["rain"] = oneOf([0, 0, 0, 1]);
    ["fx-nebula", "fx-dust", "fx-runner", "fx-roll"].forEach(function (k) { set[k] = oneOf([0, 0, 1]); });
    rememberUndo();
    setStyleValues(set);
    toast("CYBERNETIC: изненада! Харесва ли ти?", [{ label: "Запази", run: keepSurprise }, { label: "Още една", run: surprise }, { label: "Върни", run: undo }], 20000);
  }
  function keepSurprise() {
    var i = 1, p;
    function taken(n) { return profiles.some(function (x) { return x.n.toLowerCase() === n.toLowerCase(); }); }
    while (taken("Изненада " + i)) i++;
    p = saveProfile("Изненада " + i, true);
    toast(p ? "CYBERNETIC: запазено като профил „" + p.n + "“." : "CYBERNETIC: няма място за още профили. Изтрий някой и опитай пак.", null, 6000);
    return p;
  }

  function buildStylesGroup(rows) {
    var row = el("div", "cyb-ui-btns"), more = el("div", "cyb-ui-btns");
    rows.appendChild(el("div", "cyb-ui-small", "Един бутон сменя цветовете, шрифта, ъглите, линиите и фона. Твоята снимка зад чата, достъпността и Lite остават както са. След всяко натискане има „Върни“."));
    STYLES.forEach(function (s) { var b = chip(s.name, function () { applyStyle(s.id); }); b.title = s.sub; row.appendChild(b); });
    row.appendChild(chip("Оригинален", originalStyle));
    more.appendChild(chip("Изненадай ме", surprise));
    more.appendChild(chip("Запази като профил", keepSurprise));
    rows.appendChild(row); rows.appendChild(more);
  }

  /* a theme colour as the browser computes it, for a picture drawn by the plugin */
  function themeColour(name, fallback) {
    var c = "";
    if (!RS.probe) RS.probe = el("i");
    RS.probe.style.cssText = "display:none;color:var(" + name + "," + fallback + ")";
    doc.documentElement.appendChild(RS.probe);
    try { c = win.getComputedStyle(RS.probe).color; } catch (e) { c = ""; }
    RS.probe.remove();
    return c || fallback;
  }

  /* ---- 41: one picture of characters, drawn once per colour, moved down by exactly its own height (only transform) ---- */
  var TILE_W = 640, TILE_H = 480;
  function rainTile(colour, seed) {
    var c = doc.createElement("canvas"), g, x, y, i, len, head, rnd = seed;
    var glyphs = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモ0123456789<>=+*";
    function r() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; }
    c.width = TILE_W; c.height = TILE_H;
    g = c.getContext && c.getContext("2d");
    if (!g) return "";
    g.font = "600 13px monospace"; g.textAlign = "center"; g.fillStyle = colour;
    for (x = 10; x < TILE_W; x += 20) {
      len = 6 + Math.floor(r() * 14); head = Math.floor(r() * 30);
      for (i = 0; i < len; i++) {
        y = ((head - i + 30) % 30) * 16 + 13;                           /* wraps inside the picture, so the loop has no seam */
        g.globalAlpha = i === 0 ? 1 : 0.75 * (1 - i / len);
        g.fillText(glyphs.charAt(Math.floor(r() * glyphs.length)), x, y);
      }
    }
    var url = c.toDataURL("image/png");
    c.width = c.height = 0;
    return url;
  }
  function rainWanted() { return started && themeOn() && val("rain") === 1 && !liteNow() && val("cyb-contrast") !== 1 && val("line-motion") !== 0 && !mqOn("prefers-reduced-motion: reduce"); }
  function rainRemove() { if (RS.box) { RS.box.remove(); RS.box = null; } RS.sig = ""; }
  function rainSync() {
    var host, colour, a, b, i;
    if (!rainWanted()) { rainRemove(); return; }
    host = doc.querySelector('[class*="chatContent_"]');
    if (!host) { rainRemove(); return; }
    if (!RS.box || RS.box.parentNode !== host) {
      rainRemove();
      RS.box = el("div"); RS.box.id = XT_RAIN; RS.box.setAttribute("aria-hidden", "true");
      RS.box.appendChild(el("i")); RS.box.appendChild(el("i"));
      host.appendChild(RS.box);                                          /* last: the chat keeps its own children where they were */
    }
    if (!RS.col || ++RS.age > 15) { RS.col = themeColour("--cyb-cyan", "#19FF6E"); RS.age = 0; }
    colour = RS.col;
    if (RS.sig !== colour || !RS.box.firstChild.style.backgroundImage) {
      if (!RS.tiles[colour]) {
        if (Object.keys(RS.tiles).length >= 4) RS.tiles = {};
        RS.tiles[colour] = [rainTile(colour, 7919), rainTile(colour, 104729)];
      }
      a = RS.tiles[colour][0]; b = RS.tiles[colour][1];
      for (i = 0; i < 2; i++) RS.box.children[i].style.backgroundImage = 'url("' + (i ? b : a) + '")';
      RS.sig = colour;
    }
  }

  /* ---- 42 ---- */
  function neonWanted() { return started && themeOn() && val("ncur") === 1; }
  function arrowUrl(fill, glow) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><path d="M4 3 L4 22 L9.5 17.5 L13 25 L17 23 L13.5 16 L21 15.5 Z" fill="#07090D" stroke="' + glow + '" stroke-width="4" stroke-opacity=".35" stroke-linejoin="round"/><path d="M4 3 L4 22 L9.5 17.5 L13 25 L17 23 L13.5 16 L21 15.5 Z" fill="#07090D" stroke="' + fill + '" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") 4 3';
  }
  function cursorCss() {
    var a, p, c, m;
    if (!neonWanted()) return "";
    c = themeColour("--cyb-cyan", "#00F0FF"); m = themeColour("--cyb-magenta", "#FF2BD6");
    a = arrowUrl(c, c); p = arrowUrl(m, m);
    return "html,html body,html body *{cursor:" + a + ",auto!important}" +
      'html body :is(a[href],button,select,summary,label,[role="button"],[role="tab"],[role="menuitem"],[role="option"],[role="switch"],[role="treeitem"],[class*="clickable_"]),html body :is(a[href],button,[role="button"],[class*="clickable_"]) *{cursor:' + p + ",pointer!important}" +
      'html body :is(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),textarea,[contenteditable="true"],[role="textbox"],[id^="message-content-"]),html body :is([contenteditable="true"],[role="textbox"],[id^="message-content-"]) *{cursor:text!important}' +
      'html body [class*="resize"]{cursor:ew-resize!important}';
  }
  function trailWanted() { return neonWanted() && val("ncur-trail") === 1 && !liteNow() && !auto.bg && !auto.idle && val("line-motion") !== 0 && !mqOn("prefers-reduced-motion: reduce"); }
  function trailStep() {
    var px = RS.x, py = RS.y, moving = false, i, d;
    RS.raf = 0;
    for (i = 0; i < RS.dots.length; i++) {
      d = RS.dots[i];
      d.x += (px - d.x) * 0.45; d.y += (py - d.y) * 0.45;
      if (Math.abs(px - d.x) > 0.6 || Math.abs(py - d.y) > 0.6) moving = true;
      d.el.style.transform = "translate3d(" + d.x.toFixed(1) + "px," + d.y.toFixed(1) + "px,0) scale(" + (1 - i / (RS.dots.length + 1)).toFixed(2) + ")";
      px = d.x; py = d.y;
    }
    if (moving) { RS.raf = win.requestAnimationFrame(trailStep); return; }
    if (RS.trail) RS.trail.className = "";                             /* at rest: nothing shown and nothing running */
  }
  function trailMove(e) {
    if (!RS.trail || e.pointerType === "touch") return;
    /* a jump (the pointer came back somewhere else) starts the tail there, not as a streak across the window */
    if (!RS.seen || Math.abs(e.clientX - RS.x) + Math.abs(e.clientY - RS.y) > 300) RS.dots.forEach(function (d) { d.x = e.clientX; d.y = e.clientY; });
    RS.seen = true;
    RS.trail.className = "on";
    RS.x = e.clientX; RS.y = e.clientY;
    if (!RS.raf) RS.raf = win.requestAnimationFrame(trailStep);
  }
  function trailRemove() {
    if (RS.on) { win.removeEventListener("pointermove", trailMove, true); RS.on = false; }
    if (RS.raf) win.cancelAnimationFrame(RS.raf);
    RS.raf = 0;
    if (RS.trail) { RS.trail.remove(); RS.trail = null; }
    RS.dots = [];
    RS.seen = false;
  }
  function trailSync() {
    var i, e;
    if (!trailWanted()) { trailRemove(); return; }
    if (!RS.trail || !RS.trail.isConnected) {
      trailRemove();
      RS.trail = el("div"); RS.trail.id = XT_TRAIL; RS.trail.setAttribute("aria-hidden", "true");
      for (i = 0; i < 9; i++) { e = el("i"); RS.trail.appendChild(e); RS.dots.push({ el: e, x: 0, y: 0 }); }
      doc.body.appendChild(RS.trail);
      win.addEventListener("pointermove", trailMove, { capture: true, passive: true });
      RS.on = true;
    }
  }

  function styleCss() {
    var out = "", cyan = "var(--cyb-cyan,#00F0FF)";
    if (rainWanted()) {
      out += '[class*="chatContent_"]{position:relative;isolation:isolate}' +
        "#" + XT_RAIN + "{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}" +
        "#" + XT_RAIN + " i{position:absolute;left:0;right:0;top:-" + TILE_H + "px;bottom:0;background-size:" + TILE_W + "px " + TILE_H + "px;animation:cyb-rain 11s linear infinite;animation-play-state:var(--cyb-play,running);opacity:" + (val("rain-op") / 100) + "}" +
        "#" + XT_RAIN + " i:last-child{opacity:" + (val("rain-op") / 200) + ";background-position:270px 0;animation-duration:19s}" +
        "@keyframes cyb-rain{from{transform:translate3d(0,0,0)}to{transform:translate3d(0," + TILE_H + "px,0)}}";
    }
    out += cursorCss();
    if (val("wall-on") === 1) out += wpCss();
    if (val("fx-switch") === 1) out += swCss();
    if (val("fx-idcard") === 1) out += idCss();
    if (trailWanted()) {
      out += "#" + XT_TRAIL + "{position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;opacity:0}#" + XT_TRAIL + ".on{opacity:1}" +
        "#" + XT_TRAIL + " i{position:fixed;left:-3px;top:-3px;width:7px;height:7px;border-radius:50%;background:" + cyan + ";box-shadow:0 0 8px " + cyan + ";opacity:.55}";
    }
    return out;
  }
  function styleStop() { rainRemove(); trailRemove(); RS.tiles = {}; RS.col = ""; }
  /* ---------------------------------------------------------------------------------------------------------------
     2.5.0: the newest message is marked here, so the theme does not have to ask "is there a message after this one?"
     (that question made the browser restyle the whole chat on every change).
     --------------------------------------------------------------------------------------------------------------- */
  var MK = { list: null, last: null, el: null, obs: null };
  var MK_ATTR = "data-cyb-last";

  function newestIn(list) {
    var e = list.lastElementChild;
    while (e && !(e.id && e.id.indexOf("chat-messages-") === 0)) e = e.previousElementSibling;
    return e;
  }
  function markNew() {
    var last;
    if (!MK.list) return;
    last = newestIn(MK.list);
    if (last === MK.last) return;                                        /* older messages loaded above, or nothing new */
    MK.last = last;
    if (MK.el) MK.el.removeAttribute(MK_ATTR);
    MK.el = last;
    if (last) last.setAttribute(MK_ATTR, "");
  }
  function markStop() {
    if (MK.obs) MK.obs.disconnect();
    if (MK.el) MK.el.removeAttribute(MK_ATTR);
    MK.list = MK.last = MK.el = MK.obs = null;
  }
  /* only the list of the open channel is watched, and only its own children: one callback per message, nothing else */
  function markSync() {
    var m, list;
    if (!started || !win.MutationObserver || val("fx-arrive") !== 1 || !themeOn()) { markStop(); return; }
    if (MK.list && MK.list.isConnected) return;
    markStop();
    m = doc.querySelector('[id^="chat-messages-"]');
    list = m && m.parentElement;
    if (!list) return;
    MK.list = list;
    MK.last = newestIn(list);                                            /* opening a channel is not an arrival */
    MK.obs = new win.MutationObserver(markNew);
    MK.obs.observe(list, { childList: true });
  }

  /* ===== Кадри на анимациите и „Автопилот“ (2.6.0) ===== */

  /* ---- the frame cadence ----
     Chromium draws a new frame only when something on the screen changes. An endless animation that moves on every frame keeps the
     graphics card working at the full rate of the screen; one that moves in steps does not. The steps are set on the effect through
     the Web Animations API, so the keyframes, their easing, the colours and the speed stay those of the theme: every step shows a
     frame the smooth animation would have shown, only less often. The steps of all animations are lined up on one grid in the middle
     of the screen's frame: otherwise they would take turns and the screen would be drawn as often as before. */
  var CAD = { mraf: 0, hz: 0, g0: 0, on: false, timer: 0, raf: 0, meas: 0, at: 0, mine: typeof WeakMap === "function" ? new WeakMap() : null };
  /* fast: the eye follows it (the comets, the runner, the roll, the sweeping lights, the radar beam); mid: small or slow shapes;
     slow: the pulsing corners, the clouds and the dust. Each was checked for how far it moves in one step at these rates. */
  var CAD_TIER = {
    "cyb-orbit": "fast", "cyb-orbit-angle": "fast", "cyb-run": "fast", "cyb-roll": "fast", "cyb-scan": "fast", "cyb-stream": "fast",
    "cyb-radar": "fast", "cyb-trace": "mid", "cyb-voice": "mid", "cyb-eq": "mid", "cyb-seek": "mid",
    "cyb-hazard": "mid", "cyb-breathe": "mid", "cyb-rain": "mid", "cyb-snow-a": "mid", "cyb-snow-b": "mid",
    "cyb-bracket": "slow", "cyb-nebula": "slow", "cyb-dust": "slow"
  };
  var CAD_RATES = [60, 75, 90, 100, 120, 144, 165, 180, 200, 240, 360];
  /* steps per second an animation gets on a screen of `hz` pictures a second; 0 = leave it as smooth as the screen.
     mode 1 "smooth": the fast ones never below 60 (on 144 Hz: 72), the others a half and a quarter of that.
     mode 2 "saving": everything about 30 a second, the slow ones 15. */
  function cadRate(name, mode, hz, econ) {
    var tier = CAD_TIER[name], R = hz || 60, d, f;
    if (!tier || !mode) return 0;
    if (econ && name === "cyb-orbit-angle") return 0;        /* "economical orbit": the theme steps that one itself (--cyb-econ-ease) */
    if (mode === 3) { f = R / Math.max(1, Math.ceil(R / 31)); return tier === "slow" ? f / 2 : f; }
    d = Math.max(1, Math.floor(R / 60 + 0.05)); f = R / d;
    if (tier === "fast") return mode === 2 && d > 1 ? f : 0;      /* the moving lines: every frame of the screen, unless "balanced" */
    return tier === "slow" ? f / 4 : f / 2;
  }
  function cadHz() { return host.cadHz || CAD.hz || 60; }
  function snapHz(x) {
    var i;
    for (i = 0; i < CAD_RATES.length; i++) if (Math.abs(CAD_RATES[i] - x) / CAD_RATES[i] < 0.045) return CAD_RATES[i];
    return x > 66 ? Math.round(x) : 60;                        /* anything slower is the page being busy, not the screen */
  }
  /* the next step of this animation is moved onto the grid: a shift of at most half a step, which cannot be seen */
  function cadAlign(a, t, n, P) {
    var st = a.startTime, now = doc.timeline && doc.timeline.currentTime, per = t.duration / n, b, d;
    if (st === null || st === undefined || now === null || now === undefined || !CAD.g0) return;
    st = Number(st); now = Number(now);
    b = st + t.delay + Math.ceil((now - st - t.delay) / per) * per;
    d = CAD.g0 + Math.round((b - CAD.g0) / P) * P - b;
    if (Math.abs(d) > 1.5) a.startTime = st + d;
  }
  function cadStep(a, mode, econ) {
    var name = a.animationName, t, rate, n, want;
    if (!name || !CAD_TIER[name] || !a.effect) return;
    t = a.effect.getTiming();
    if (!(t.iterations > 1000) || !(t.duration > 0)) return;   /* the endless ones only: a burst or a flick stays as it is */
    rate = cadRate(name, mode, cadHz(), econ);
    n = rate ? Math.max(2, Math.round(t.duration * rate / 1000)) : 0;
    if (!n && !CAD.mine.has(a)) return;
    want = n ? "steps(" + n + ")" : "linear";
    if (t.easing !== want) a.effect.updateTiming({ easing: want });
    if (n) CAD.mine.set(a, 1); else CAD.mine.delete(a);
    if (n && a.playState === "running") cadAlign(a, t, n, 1000 / rate);
  }
  function cadPass(ts) {
    var mode, econ, P, x, list, i;
    CAD.raf = 0;
    if (!started || !CAD.on || VIEW.el || !doc.getAnimations) return;
    mode = val("anim-fps"); econ = !!val("econ-orbit");
    P = 1000 / cadHz();
    /* the grid stays in the middle of the frames; only the slow drift between the two clocks is corrected */
    if (!CAD.g0) CAD.g0 = ts + P / 2;
    else { x = (((ts + P / 2 - CAD.g0) % P) + P) % P; CAD.g0 += x > P / 2 ? x - P : x; }
    list = doc.getAnimations();
    for (i = 0; i < list.length; i++) { try { cadStep(list[i], mode, econ); } catch (e) { /* this one stays smooth */ } }
  }
  function cadSync() { if (CAD.on && !CAD.raf) CAD.raf = win.requestAnimationFrame(cadPass); }
  function cadOnStart(e) { if (CAD_TIER[e.animationName]) cadSync(); }
  function cadTick() {
    if (auto.idle || auto.bg || doc.visibilityState !== "visible") return;
    if (Date.now() - CAD.at > 300000) cadMeasure();             /* the window may be on another screen by now */
    /* once a second, without asking for a frame of its own: the time of the last frame keeps the same grid */
    var ts = doc.timeline && doc.timeline.currentTime;
    if (ts === null || ts === undefined) cadSync(); else if (!CAD.raf) cadPass(Number(ts));
  }
  /* the refresh rate of the screen: the shortest common gap between two frames */
  function cadMeasure() {
    var gen = ++CAD.meas, gaps = [], last = 0;
    CAD.at = Date.now();
    function f(ts) {
      CAD.mraf = 0;
      if (gen !== CAD.meas || !CAD.on) return;
      if (last) gaps.push(ts - last);
      last = ts;
      if (gaps.length < 40) { CAD.mraf = win.requestAnimationFrame(f); return; }
      gaps.sort(num);
      CAD.hz = snapHz(1000 / gaps[12]);                        /* the longer gaps are the page's, not the screen's */
      cadSync();
    }
    if (CAD.mraf) win.cancelAnimationFrame(CAD.mraf);
    CAD.mraf = win.requestAnimationFrame(f);
  }
  function cadLife() {
    var want = started && val("anim-fps") !== 0 && !!(CAD.mine && doc.getAnimations && win.requestAnimationFrame);
    if (want && !CAD.on) {
      CAD.on = true;
      doc.addEventListener("animationstart", cadOnStart, true);
      CAD.timer = win.setInterval(cadTick, 1000);
      if (!CAD.hz || Date.now() - CAD.at > 300000) cadMeasure();   /* measured once; again only when it may be old */
    } else if (!want && CAD.on) cadStop();
    cadSync();
  }
  function cadStop() {
    var list, i;
    if (!CAD.on) return;
    CAD.on = false; CAD.meas++; CAD.g0 = 0;
    doc.removeEventListener("animationstart", cadOnStart, true);
    win.clearInterval(CAD.timer); CAD.timer = 0;
    if (CAD.raf) { win.cancelAnimationFrame(CAD.raf); CAD.raf = 0; }
    if (CAD.mraf) { win.cancelAnimationFrame(CAD.mraf); CAD.mraf = 0; }
    list = doc.getAnimations ? doc.getAnimations() : [];
    for (i = 0; i < list.length; i++) {
      if (!CAD.mine.has(list[i])) continue;
      try { list[i].effect.updateTiming({ easing: "linear" }); } catch (e) { /* gone already */ }
      CAD.mine.delete(list[i]);
    }
  }

  /* ---- „Автопилот“ ----
     It looks at the computer (graphics card, processor, memory, screen, battery) and keeps the heavy effects off where they would
     cost too much. It never switches an effect on, never writes over the person's choices (it is a layer on top of them, like a
     server's rule), and what the person changes while it is on stays theirs. */
  var PM_KEY = "~pm", PILOT_KEY = "~pilot", PILOT_EVERY = 40000;
  var PILOT = { raf: 0, set: {}, level: 0, base: 0, down: 0, hw: null, why: [], mine: {}, timer: 0, first: 0, busy: false, bad: 0, good: 0, scanned: false, now: false };
  var PILOT_NAMES = ["", "Максимум", "Балансиран", "Пестелив", "Минимален"];
  var PILOT_SETS = {
    1: { "anim-fps": 1 },
    2: { "anim-fps": 2, "snow": 0, "ncur-trail": 0 },
    3: { "anim-fps": 3, "snow": 0, "rain": 0, "ncur-trail": 0, "fx-cursor": 0, "fx-nebula": 0, "fx-dust": 0, "fx-runner": 0, "fx-roll": 0, "fx-holo": 0, "fx-radar": 0, "hud-fps": 0 },
    4: { "lite-mode": 1, "anim-fps": 3, "snow": 0, "rain": 0, "ncur-trail": 0, "hud-fps": 0 }
  };

  function pilotLevel() {
    var pick;
    if (val("autopilot") !== 1) return 0;
    pick = val("autopilot-level");
    if (pick) return pick;
    if (!PILOT.base) return 0;                                 /* not looked at yet: nothing changes */
    return PILOT.base === 4 ? 4 : Math.min(3, PILOT.base + PILOT.down);
  }
  /* what the autopilot holds right now; called before anything is written on the page */
  function pilotSync() {
    var l = pilotLevel(), s = PILOT_SETS[l], set = {}, k;
    for (k in s) if (BY_ID[k]) set[k] = s[k];
    PILOT.level = l; PILOT.set = set;
  }
  function ownValue(id) { return state[id] !== undefined ? state[id] : DEFAULTS[id]; }
  function pilotVal(id) {
    var v = PILOT.set[id];
    if (v === undefined || PILOT.mine[id]) return undefined;
    if (id === "anim-fps") return Math.max(v, ownValue(id));   /* never less saving than the person asked for */
    return v;
  }
  /* the person chose this one: the autopilot leaves it alone from now on */
  function pilotMine(id) {
    if (id === "autopilot" || id === "autopilot-level") {
      PILOT.mine = {}; PILOT.down = 0; PILOT.bad = PILOT.good = 0;
      if (id === "autopilot") PILOT.now = true;
      return;
    }
    PILOT.mine[id] = 1;
  }

  /* "ANGLE (Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11)" -> "Intel UHD Graphics 620" */
  function gpuName(r) {
    var s = String(r || "");
    if (/^ANGLE \(/.test(s)) s = s.replace(/^ANGLE \([^,]*,\s*/, "").replace(/,[^,()]*\)?$/, "");
    return s.replace(/\(0x[0-9a-f]{1,8}\)?/ig, "").replace(/\s*(Direct3D|D3D\d+|vs_\d|OpenGL|Vulkan)[\s\S]*$/i, "").replace(/\((R|TM)\)/ig, "").replace(/\s+/g, " ").trim();
  }
  /* 0 software, 1 weak, 2 middle, 3 strong. The name is all there is to go by; an unknown card counts as a middle one. */
  function gpuTier(name, soft, cores) {
    var s = String(name || "").toLowerCase();
    if (soft) return 0;
    if (!s) return 2;
    if (/rtx|\brx\s?[5-9]\d{3}\b|\brx\s?(4[7-9]0|5[7-9]0)\b|gtx\s?(10[6-8]0|16\d0|9[78]0)|\barc\b.*\b[ab]\d{3}\b|apple m\d/.test(s)) return 3;
    if (/\bhd graphics|uhd graphics|\bgma\b|\bgt\s?\d{3,4}\b|\bgeforce\s\d{3}m?\b|\b[89]\d0mx?\b|\bmx1[1-5]0\b|radeon r[2-7]\b|radeon hd [2-6]\d{3}|mali|adreno|powervr|videocore/.test(s)) return 1;
    if (/radeon graphics/.test(s) && !(cores >= 12)) return 1;
    return 2;
  }
  /* hardware -> a level and the reasons for it (1 = everything, 4 = software rendering: nothing moves) */
  function pilotRate(h) {
    var cls = gpuTier(h.name, h.soft, h.cores), l = [4, 3, 2, 1][cls];
    var why = [["софтуерно рисуване, без видеокарта", "слаба или вградена видеокарта", "средна видеокарта", "мощна видеокарта"][cls]];
    if (cls) {
      if (h.cores && h.cores <= 4) { l = Math.max(l, h.cores <= 2 ? 3 : 2); why.push(h.cores + " нишки на процесора"); }
      if (h.mem && h.mem <= 4) { l = Math.max(l, h.mem <= 2 ? 3 : 2); why.push("малко памет (" + h.mem + " GB)"); }
      if (h.w * h.h > 4500000 && l >= 2) { l++; why.push("голям екран"); }
      if (h.battery) { l++; why.push("на батерия"); }
      l = Math.min(3, l);
    }
    if (l < 3 && h.fps && h.fps < Math.min(h.hz || 60, 60) * 0.7) { l++; why.push("кадрите падат (" + Math.round(h.fps) + " к/с)"); }
    return { level: l, cls: cls, why: why };
  }
  function pilotHardware() {
    var n = win.navigator, sc = win.screen || {}, d = win.devicePixelRatio || 1, g, h;
    if (host.pilotHw) return Promise.resolve(copy(host.pilotHw));        /* the tests say what the computer is */
    g = probeGpu();
    h = { name: gpuName(g.renderer), soft: !!g.soft, cores: +n.hardwareConcurrency || 0, mem: +n.deviceMemory || 0,
      w: Math.round((sc.width || win.innerWidth) * d), h: Math.round((sc.height || win.innerHeight) * d), battery: false };
    if (!n.getBattery) return Promise.resolve(h);
    return n.getBattery().then(function (b) { h.battery = b.charging === false; return h; }, function () { return h; });
  }
  /* the frames that really come in `ms`; 0 = not measured, the window is not in front */
  function pilotSample(ms) {
    return new Promise(function (resolve) {
      var t0 = 0, n = 0;
      if (host.pilotFps !== undefined) { resolve(host.pilotFps); return; }
      if (!started || doc.visibilityState !== "visible" || !doc.hasFocus()) { resolve(0); return; }
      function f(ts) {
        PILOT.raf = 0;
        if (!started || doc.visibilityState !== "visible" || !doc.hasFocus()) { resolve(0); return; }
        if (!t0) t0 = ts; else n++;
        if (ts - t0 < ms) { PILOT.raf = win.requestAnimationFrame(f); return; }
        resolve(n * 1000 / (ts - t0));
      }
      PILOT.raf = win.requestAnimationFrame(f);
    });
  }
  function pilotShow() { open(); revealGroup("AP"); }
  function pilotScan(user) {
    if (!started || PILOT.busy || val("autopilot") !== 1) return;
    PILOT.busy = true; renderPilot();
    pilotHardware().then(function (h) {
      return pilotSample(1500).then(function (fps) { h.fps = fps; h.hz = cadHz(); return h; });
    }).then(function (h) {
      var r, before = PILOT.level;
      PILOT.busy = false;
      if (!started || val("autopilot") !== 1) { renderPilot(); return; }
      r = pilotRate(h);
      PILOT.hw = h; PILOT.why = r.why; PILOT.base = r.level; PILOT.down = 0; PILOT.bad = PILOT.good = 0; PILOT.scanned = true;
      dlog("info", "автопилот", "Ниво " + PILOT_NAMES[r.level] + " (" + r.why.join(", ") + ")");
      apply(false); scheduleSave();
      if (user || before !== PILOT.level) toast("CYBERNETIC Автопилот: ниво „" + PILOT_NAMES[PILOT.level] + "“.", [{ label: "Виж", run: pilotShow }], 8000);
    }).catch(function (e) {
      PILOT.busy = false;
      dlog("warn", "автопилот", "Огледът не успя: " + String((e && e.message) || e));
      renderPilot();
    });
  }
  /* while the level is the autopilot's own: two bad samples in a row step down, a long smooth stretch steps back up */
  function pilotWatch() {
    var target;
    if (!started || PILOT.busy || val("autopilot") !== 1) return;
    if (battery && PILOT.hw && !host.pilotHw && (battery.charging === false) !== PILOT.hw.battery) { pilotScan(false); return; }
    if (val("autopilot-level") || !PILOT.base || PILOT.base === 4 || auto.idle || auto.bg || testRun || pick) return;
    target = Math.min(cadHz(), 60);
    pilotSample(2000).then(function (fps) {
      var was = PILOT.level;
      if (!fps || !started || val("autopilot") !== 1 || val("autopilot-level")) return;
      if (fps < target * 0.72) { PILOT.bad++; PILOT.good = 0; }
      else if (fps > target * 0.93) { PILOT.good++; PILOT.bad = 0; }
      else PILOT.bad = PILOT.good = 0;
      if (PILOT.bad >= 2 && PILOT.base + PILOT.down < 3) { PILOT.down++; PILOT.bad = 0; }
      else if (PILOT.good >= 15 && PILOT.down > 0) { PILOT.down--; PILOT.good = 0; }
      else return;
      apply(false);
      dlog("info", "автопилот", "Ниво " + PILOT_NAMES[PILOT.level] + " (кадри " + Math.round(fps) + " к/с)");
      toast("CYBERNETIC Автопилот: " + (PILOT.level > was ? "кадрите паднаха, минах на ниво „" : "отново върви гладко, върнах ниво „") + PILOT_NAMES[PILOT.level] + "“.", [{ label: "Виж", run: pilotShow }], 8000);
    });
  }
  function pilotLife() {
    if (!started || val("autopilot") !== 1) { pilotStop(); return; }
    if (!PILOT.timer) PILOT.timer = win.setInterval(pilotWatch, host.pilotEvery || PILOT_EVERY);
    if (PILOT.now) {                                           /* just switched on by the person: look right away */
      PILOT.now = false; PILOT.scanned = false;
      win.clearTimeout(PILOT.first);
      PILOT.first = win.setTimeout(function () { PILOT.first = 0; pilotScan(true); }, 60);
    } else if (!PILOT.scanned && !PILOT.busy && !PILOT.first) {
      PILOT.first = win.setTimeout(function () { PILOT.first = 0; pilotScan(false); }, PILOT.base ? (host.pilotLater || 6000) : 60);
    }
  }
  function pilotStop() {
    if (PILOT.raf) { win.cancelAnimationFrame(PILOT.raf); PILOT.raf = 0; PILOT.busy = false; }
    win.clearInterval(PILOT.timer); PILOT.timer = 0;
    win.clearTimeout(PILOT.first); PILOT.first = 0;
    PILOT.scanned = false; PILOT.now = false; PILOT.down = 0; PILOT.bad = PILOT.good = 0;
  }

  /* ---- what the panel shows ---- */
  function pilotText(id, v) {
    var it = BY_ID[id], o;
    if (it.kind === "choice") { o = optionOf(it, v); return it.title + ": " + (o ? o.label : v); }
    return it.title + ": " + (v ? "включено" : "изключено");
  }
  /* a line under a setting the autopilot holds differently from the person's own choice */
  function pilotNote(id) {
    var v = ovl[id] === undefined ? pilotVal(id) : undefined;
    return v === undefined || v === ownValue(id) ? "" : "Автопилотът го държи така. Смениш ли го, остава твоето.";
  }
  function buildPilotTool(rows) {
    var p = {}, row;
    p.state = el("div", "cyb-ui-note", "");
    p.state.setAttribute("role", "status");
    p.info = el("div", "cyb-ui-pilot");
    p.scan = chip("Сканирай пак", function () { pilotScan(true); });
    p.all = chip("Остави всичко на Автопилота", function () { PILOT.mine = {}; PILOT.down = 0; apply(false); scheduleSave(); });
    row = el("div", "cyb-ui-btns"); row.appendChild(p.scan); row.appendChild(p.all);
    rows.appendChild(p.state); rows.appendChild(p.info); rows.appendChild(row);
    ui.pilot = p;
    renderPilot();
  }
  function pilotLine(box, name, text) {
    var d = el("div", "cyb-ui-small");
    d.appendChild(el("b", "", name + ": "));
    d.appendChild(doc.createTextNode(text));
    box.appendChild(d);
  }
  function renderPilot() {
    var p = ui && ui.pilot, on, h, held = [], mine = [], sig;
    if (!p) return;
    on = val("autopilot") === 1;
    if (on) Object.keys(PILOT.set).forEach(function (id) {
      var v = pilotVal(id);
      if (PILOT.mine[id]) mine.push(BY_ID[id].title);
      else if (v !== undefined && v !== ownValue(id)) held.push(pilotText(id, v));
    });
    h = PILOT.hw;
    sig = JSON.stringify([on, PILOT.busy, PILOT.level, h, PILOT.why, held, mine, val("autopilot-level")]);
    if (p.sig === sig) return;
    p.sig = sig;
    p.scan.hidden = !on;
    p.all.hidden = !mine.length;
    setText(p.state, !on ? "Изключен е. Включи „Автопилот“ отгоре: ще разгледа компютъра и ще избере кое да олекоти."
      : PILOT.busy ? "Разглеждам компютъра…"
      : PILOT.level ? "Ниво „" + PILOT_NAMES[PILOT.level] + "“" + (val("autopilot-level") ? " (избрано от теб)." : " (избрано от Автопилота).")
      : "Още не съм разгледал компютъра.");
    p.info.textContent = "";
    if (!on) return;
    if (h) {
      pilotLine(p.info, "Видеокарта", h.name || "не се чете");
      if (h.cores) pilotLine(p.info, "Процесор", h.cores + " нишки");
      if (h.mem) pilotLine(p.info, "Памет", h.mem >= 8 ? "8 GB или повече" : "около " + h.mem + " GB");
      pilotLine(p.info, "Екран", h.w + "×" + h.h + ", " + (h.hz || cadHz()) + " Hz");
      if (h.battery) pilotLine(p.info, "Захранване", "на батерия");
      if (h.fps) pilotLine(p.info, "Кадри при огледа", Math.round(h.fps) + " в секунда");
      if (PILOT.why.length) pilotLine(p.info, "Защо това ниво", PILOT.why.join(", "));
    }
    pilotLine(p.info, "Държи по-леко", held.length ? held.join("; ") : "нищо: всичко е, както си го избрал");
    if (mine.length) pilotLine(p.info, "Твои избори (не ги пипа)", mine.join(", "));
  }

  /* ---- the panel's memory: a closed panel that nobody comes back to is taken down, and built again when it is opened ---- */
  var PANEL_KEEP = 180000, panelSweep = 0;
  function panelLater() { win.clearTimeout(panelSweep); panelSweep = win.setTimeout(panelFree, host.panelKeepMs || PANEL_KEEP); }
  /* text the person typed there and has not saved or imported yet */
  function panelHoldsTyped() {
    var p = ui && ui.prof, u = ui && ui.upd, a;
    if (p && (p.name.value || p.imp.value)) return true;
    a = u && u.touched ? String(u.url.value).trim() : "";
    return !!a && a !== upd.u;
  }
  function panelFree() {
    panelSweep = 0;
    if (!started || !panel || isOpen) return;
    if (pick || tour.running || testRun) { panelLater(); return; }        /* these come back to the panel */
    if (panelHoldsTyped()) return;
    try { diagOnClose(); } catch (eD) { /* the monitor goes with the panel */ }
    try { panel.remove(); } catch (e) { /* gone already */ }
    panel = null; ui = null; uiView = ""; uiQuery = ""; themeTextCache = null;
  }

  /* ===== Диагностика (2.2.0) ===== *//* ---------------------------------------------------------------------------------------------------------------
   Diagnostics (2.2.0)
   The category "Диагностика" gathers every check and every measurement the plugin can make, in eight cards (S status, N theme check, T performance and
   animations, U themes and styles, V environment and support, W connection, X settings and storage, Y self-test of the plugin, Z log and report), and
   keeps what was already there (O show element, P tour, and the text for the icon in the title bar).
   What it reads: the page (style sheets, fonts, animations, timing), what the host says (the theme file, the saved settings, the kept core) and the
   browser's own answers (versions, media settings, what CSS and scripts it supports). Every collector answers "няма данни" instead of throwing: a Discord
   or a host that lacks a thing must not break a panel that exists to find faults.
   What leaves the computer: nothing, except the tests of the connection that the person starts with a button (the file of the theme and the file of the
   plugin at their own addresses, and one style sheet of Google Fonts, which the theme loads anyway). The log is in the memory of this run only. The report is
   text that the person copies or saves; it holds no messages, no names of people, servers or channels, no pictures and no Discord numbers (ID), and an
   address is cut to its host and the name of its file.
   --------------------------------------------------------------------------------------------------------------- */
  var LOG_MAX = 300;                    /* the log keeps the last 300 events */
  var MON_MAX_MS = 600000;              /* the live monitor stops by itself after 10 minutes */
  var NET_ID = "cybernetic-settings-net-probe";
  var dlogBuf = [];                     /* the log of this run: [{ t: ms, l: "info" | "warn" | "error", g: tag, x: text }]; never saved, never sent */
  var dlogLast = {};                    /* the last text of a message that is written only when it changes: key -> text */
  var dlogTimer = 0;
  var DG = {
    status: null, statusAt: 0, issues: 0,         /* "Състояние": the rows of the last count, when, how many of them want attention */
    env: null, gpu: null, hz: null,               /* the environment, the graphics probe and the refresh rate of the screen */
    styles: null, store: null, self: null,        /* what the style sheets, the saved settings and the self-test found */
    net: { theme: null, core: null, fonts: null, at: 0, busy: {}, seq: { theme: 0, core: 0, fonts: 0 } },     /* the tests of the connection: { ok: true | false | null, text, ms }; busy = which run now; seq = the number of the last run of each */
    mon: null, monLast: null, anim: null,         /* the live monitor while it runs, how the last run ended, the last snapshot of the animations */
    run: 0, token: 0, gen: 0, timers: [], hzCancel: null, netProbe: null, info: null, qcss: null, errOn: false     /* gen: goes up at every stop, so what comes back late from an earlier run is dropped */
  };
  var DW = { theme: null, ver: "", via: null };   /* what the watcher saw the last time: the theme is on, its version, where the button sits */

  /* the one guard that every text of the diagnostics passes: paths and addresses of the computer (they hold the name of the Windows user) are taken out */
  function dscrub(t) {
    return String(t === undefined || t === null ? "" : t)
      .replace(/(?:file|vencord|vesktop|betterdiscord|app|chrome-extension|devtools):\/\/[^\s)'"]*/gi, "<адрес>")
      .replace(/\b[A-Za-z]:[\\\/][^\s)'"]*/g, "<път>")
      .replace(/(?:\/Users|\/home)\/[^\s)'"\/]+/g, "<път>");
  }

  /* ---- the log ---- */
  function dlog(level, tag, text, onceKey) {
    var t = dscrub(text).replace(/\s+/g, " ").trim().slice(0, 300);
    if (!t) return;
    if (onceKey) {
      if (dlogLast[onceKey] === t) return;
      dlogLast[onceKey] = t;
    }
    dlogBuf.push({ t: Date.now(), l: level === "error" || level === "warn" ? level : "info", g: String(tag || "").slice(0, 24), x: t });
    if (dlogBuf.length > LOG_MAX) dlogBuf.splice(0, dlogBuf.length - LOG_MAX);
    if (started && ui && ui.dx && ui.dx.Z && !dlogTimer) {
      dlogTimer = win.setTimeout(function () { dlogTimer = 0; try { if (started && ui) renderLog(); } catch (e) { /* the log is not worth a failure */ } }, 150);
    }
  }
  function logCounts() {
    var c = { info: 0, warn: 0, error: 0 };
    dlogBuf.forEach(function (e) { c[e.l]++; });
    return c;
  }

  /* ---- small things the cards share ---- */
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function clockText(ms) { var d = new Date(ms); return pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds()); }
  function stampText(ms) { var d = new Date(ms); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes()); }
  function fileStamp(ms) { var d = new Date(ms); return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + "-" + pad2(d.getHours()) + pad2(d.getMinutes()); }
  function offsetText(d) { var o = -d.getTimezoneOffset(), a = Math.abs(o); return "UTC" + (o < 0 ? "-" : "+") + pad2(Math.floor(a / 60)) + ":" + pad2(a % 60); }
  function kbText(n) { return n >= 1048576 ? fmt1(n / 1048576) + " МБ" : n > 0 ? Math.max(1, Math.round(n / 1024)) + " КБ" : "0 Б"; }
  function secText(ms) { return fmt1(ms / 1000) + " с"; }
  function msText(ms) { return ms < 1000 ? Math.round(ms) + " мс" : secText(ms); }
  function medianOf(a) {
    var s = a.slice().sort(num), n = s.length;
    return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0;
  }
  function nowMs() { try { return win.performance.now(); } catch (e) { return Date.now(); } }
  /* runs fn; a failure is written to the log and the fallback is what the caller gets (the cards go on without that one answer) */
  function dtry(what, fn, fallback) {
    try { return fn(); } catch (e) { dlog("error", what, String((e && e.message) || e)); return fallback; }
  }
  /* a function for a button or a timer of the diagnostics: it never throws into the page, and a failure is in the log, not in a fall back to the classic panel */
  function guard(what, fn) {
    return function () {
      try { return fn.apply(this, arguments); } catch (e) { dlog("error", what, String((e && e.message) || e)); }
      return undefined;
    };
  }
  function later(ms, fn) {
    var id = win.setTimeout(function () {
      var i = DG.timers.indexOf(id);
      if (i !== -1) DG.timers.splice(i, 1);
      if (started) guard("диагностика", fn)();
    }, ms);
    DG.timers.push(id);
    return id;
  }
  function clearLater() { DG.timers.forEach(function (id) { win.clearTimeout(id); }); DG.timers = []; }

  /* which mod hosts the plugin (what the wrapper gave the core, then what the page has) */
  function hostKind() {
    var k = "";
    try {
      if (host.toolbox) k = "Vencord";
      else if (host.writeTheme || host.fetchText) k = "BetterDiscord";
      if (k === "Vencord" && win.VesktopNative) k = "Vesktop (Vencord)";
      if (!k) k = win.Vencord ? "Vencord" : win.BdApi ? "BetterDiscord" : "";
    } catch (e) { /* the globals are not readable */ }
    return k || "не познавам";
  }
  function isVencordHost() { return hostKind().indexOf("Vencord") !== -1 || hostKind().indexOf("Vesktop") !== -1; }

  /* ---------------------------------------------------------------------------------------------------------------
     What the hosts and the browser say about themselves. Each reader is guarded: a missing or changed API gives "няма данни", never a failure.
     --------------------------------------------------------------------------------------------------------------- */
  function vencordInfo() {
    var V = null, S = null, o = { present: false, plugins: -1, themes: -1, links: -1, quick: null, frameless: null, nativeBar: null }, n = 0, k, p;
    try { V = win.Vencord; S = V ? V.Settings : null; } catch (e) { V = null; }
    if (!V) return null;
    o.present = true;
    if (!S) return o;
    function get(key) { try { return S[key]; } catch (e2) { return undefined; } }
    if (Array.isArray(get("enabledThemes"))) o.themes = get("enabledThemes").length;
    if (Array.isArray(get("themeLinks"))) o.links = get("themeLinks").length;
    if (typeof get("useQuickCss") === "boolean") o.quick = get("useQuickCss");
    if (typeof get("frameless") === "boolean") o.frameless = get("frameless");
    if (typeof get("winNativeTitleBar") === "boolean") o.nativeBar = get("winNativeTitleBar");
    try {
      p = S.plugins;
      if (p && typeof p === "object") { for (k in p) if (p[k] && p[k].enabled === true) n++; o.plugins = n; }
    } catch (e3) { o.plugins = -1; }
    return o;
  }
  function bdInfo() {
    var B = null, o = { present: false, plugins: -1, pluginsOn: -1, themes: -1, themesOn: -1, version: "" }, list, n;
    try { B = win.BdApi; } catch (e) { B = null; }
    if (!B) return null;
    o.present = true;
    try { if (typeof B.version === "string" && /^\d+\.\d+/.test(B.version)) o.version = B.version.slice(0, 20); } catch (e1) { /* not told */ }
    function count(api) {
      var all = api && typeof api.getAll === "function" ? api.getAll() : null, on = 0, i, a;
      if (!Array.isArray(all)) return null;
      for (i = 0; i < all.length; i++) {
        a = all[i];
        try { if (api.isEnabled(a.id || a.name)) on++; } catch (e2) { /* not told */ }
      }
      return { all: all.length, on: on };
    }
    try { list = count(B.Plugins); if (list) { o.plugins = list.all; o.pluginsOn = list.on; } } catch (e3) { /* not told */ }
    try { n = count(B.Themes); if (n) { o.themes = n.all; o.themesOn = n.on; } } catch (e4) { /* not told */ }
    return o;
  }
  /* Vencord only: what the person's own Quick CSS says about this theme (counts, never the text). Resolves with null when it cannot be read. */
  function quickCssInfo() {
    return new Promise(function (resolve) {
      var q = null, p, done = false, timer;
      function fin(v) { if (done) return; done = true; win.clearTimeout(timer); resolve(v); }
      try { q = win.VencordNative ? win.VencordNative.quickCss : null; } catch (e) { q = null; }
      if (!q || typeof q.get !== "function") { resolve(null); return; }
      timer = win.setTimeout(function () { fin(null); }, 3000);
      try { p = Promise.resolve(q.get()); } catch (e2) { fin(null); return; }
      p.then(function (t) {
        var s = typeof t === "string" ? t : "", names = {}, found = s.match(/--[a-z0-9-]+\s*:/gi) || [], i, nm, mine = [];
        for (i = 0; i < found.length; i++) {
          nm = found[i].replace(/\s*:$/, "");
          if (nm.indexOf("--cyb-") === 0 || BY_ID[nm.slice(2)]) names[nm] = 1;
        }
        mine = Object.keys(names);
        fin({ lines: s ? s.split("\n").length : 0, bytes: s.length, mine: mine.length, names: mine.slice(0, 8), mentions: /cybernetic/i.test(s) });
      }, function () { fin(null); });
    });
  }

  var PREFS = [
    ["prefers-reduced-motion: reduce", "Намалено движение в системата", "reduced"],
    ["forced-colors: active", "Принудителни цветове (висок контраст на Windows)", "forced"],
    ["prefers-contrast: more", "По-висок контраст в системата", "contrast"],
    ["prefers-color-scheme: dark", "Тъмна тема на системата", "dark"],
    ["prefers-reduced-transparency: reduce", "Намалена прозрачност в системата", ""],
    ["hover: hover", "Посочване с мишка", ""],
    ["pointer: fine", "Точна показалка (мишка)", ""],
    ["color-gamut: p3", "Широка цветова гама (P3)", ""],
    ["dynamic-range: high", "Екран с висок динамичен обхват (HDR)", ""]
  ];
  function mqOn(q) { try { return !!win.matchMedia("(" + q + ")").matches; } catch (e) { return false; } }

  /* the environment: { app, sys, prefs: [[label, value]], flags } (the graphics and the refresh rate come from their own buttons) */
  function collectEnv() {
    var n = win.navigator, ua = "", e = { at: Date.now(), app: [], sys: [], prefs: [], flags: {}, chrome: 0, electron: "", os: "" }, m, ge = null, ch = "", build = "", scr = null, conn = null, vi, bi, dpr = 1, lang = "", b = "няма данни";
    try { ua = String(n.userAgent || ""); } catch (x) { ua = ""; }
    e.app.push(["Мод", hostKind()]);
    m = /discord\/(\d+(?:\.\d+){1,3})/i.exec(ua);
    e.app.push(["Приложение Discord", m ? m[1] : "не се чете"]);
    try { ge = win.GLOBAL_ENV; } catch (x1) { ge = null; }
    try { if (ge && typeof ge.RELEASE_CHANNEL === "string" && /^[a-z]{3,12}$/i.test(ge.RELEASE_CHANNEL)) ch = ge.RELEASE_CHANNEL; } catch (x2) { ch = ""; }
    try { if (ge && ge.SENTRY_TAGS && typeof ge.SENTRY_TAGS.buildId === "string" && /^[0-9a-f]{6,40}$/i.test(ge.SENTRY_TAGS.buildId)) build = ge.SENTRY_TAGS.buildId.slice(0, 12); } catch (x3) { build = ""; }
    e.app.push(["Канал и build на Discord", ch ? ch + (build ? " · " + build : "") : "не се чете"]);
    m = /Electron\/(\d+(?:\.\d+)*)/.exec(ua);
    e.electron = m ? m[1] : "";
    e.app.push(["Electron", e.electron || "не се чете"]);
    m = /Chrome\/(\d+)/.exec(ua);
    e.chrome = m ? parseInt(m[1], 10) : 0;
    e.app.push(["Chromium", e.chrome ? String(e.chrome) : "не се чете"]);
    m = /Windows NT (\d+\.\d+)/.exec(ua);
    e.os = m ? (m[1] === "10.0" ? "Windows 10/11 (NT 10.0)" : "Windows (NT " + m[1] + ")") : /Mac OS X/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "не се чете";
    e.app.push(["Система", e.os]);
    vi = dtry("vencord", vencordInfo, null);
    if (vi) {
      e.app.push(["Vencord", "намерен" + (vi.plugins >= 0 ? " · включени плъгини: " + vi.plugins : "")]);
      if (vi.themes >= 0 || vi.links >= 0) e.app.push(["Vencord: теми", (vi.themes >= 0 ? "файлове: " + vi.themes : "") + (vi.themes >= 0 && vi.links >= 0 ? " · " : "") + (vi.links >= 0 ? "линкове (Online Themes): " + vi.links : "")]);
      e.app.push(["Vencord: Quick CSS", vi.quick === true ? "включен" : vi.quick === false ? "изключен" : "не се чете"]);
      if (vi.frameless !== null || vi.nativeBar !== null) e.app.push(["Vencord: заглавна лента", vi.frameless ? "без рамка (frameless)" : vi.nativeBar ? "собствена на Windows" : "стандартна"]);
    }
    bi = dtry("betterdiscord", bdInfo, null);
    if (bi) {
      e.app.push(["BetterDiscord", "намерен" + (bi.version ? " " + bi.version : "")]);
      if (bi.plugins >= 0) e.app.push(["BetterDiscord: плъгини", bi.pluginsOn + " включени от " + bi.plugins]);
      if (bi.themes >= 0) e.app.push(["BetterDiscord: теми", bi.themesOn + " включени от " + bi.themes]);
    }

    try { dpr = win.devicePixelRatio || 1; } catch (x4) { dpr = 1; }
    e.sys.push(["Прозорец", win.innerWidth + " × " + win.innerHeight + " CSS пиксела"]);
    e.sys.push(["Мащаб на екрана (DPR)", String(dpr)]);
    try { scr = win.screen; } catch (x5) { scr = null; }
    if (scr && scr.width) e.sys.push(["Екран", scr.width + " × " + scr.height + (dpr !== 1 ? " (≈ " + Math.round(scr.width * dpr) + " × " + Math.round(scr.height * dpr) + " физически)" : "")]);
    e.sys.push(["Нишки на процесора", n.hardwareConcurrency ? String(n.hardwareConcurrency) : "не се чете"]);
    e.sys.push(["Памет (приблизително)", n.deviceMemory ? n.deviceMemory + " ГБ" : "не се чете"]);
    if (battery) b = Math.round(battery.level * 100) + "% · " + (battery.charging ? "зарежда" : "не зарежда");
    e.sys.push(["Батерия", b]);
    try { conn = n.connection; } catch (x6) { conn = null; }
    e.sys.push(["Мрежа", (n.onLine === false ? "няма връзка" : "има връзка") + (conn && conn.effectiveType ? " · " + conn.effectiveType + (conn.rtt ? ", " + conn.rtt + " мс" : "") : "")]);
    try { lang = String(n.language || ""); } catch (x7) { lang = ""; }
    e.sys.push(["Език и часова зона", (lang || "?") + " · " + offsetText(new Date())]);

    PREFS.forEach(function (p) {
      var on = mqOn(p[0]);
      e.prefs.push([p[1], on ? "да" : "не"]);
      if (p[2]) e.flags[p[2]] = on;
    });
    return e;
  }

  /* ---- support: what the theme and the plugin need, and what happens without it ---- */
  function cssOk(prop, value) { try { return !!(win.CSS && typeof win.CSS.supports === "function" && win.CSS.supports(prop, value)); } catch (e) { return false; } }
  function selOk(sel) { try { return !!(win.CSS && typeof win.CSS.supports === "function" && win.CSS.supports("selector(" + sel + ")")); } catch (e) { return false; } }
  function evalOk() {
    var i = plugInfo();
    if (i) return !!i.canSwap;
    try { return (0, win.eval)("1+1") === 2; } catch (e) { return false; }
  }
  var FEATS = [
    { id: "mix", label: "color-mix()", use: "почти всички цветове и светене на темата", crit: true, ok: function () { return cssOk("color", "color-mix(in srgb, red 50%, blue)"); } },
    { id: "has", label: ":has()", use: "състоянията на съобщения, канали и менюта", crit: true, ok: function () { return selOk(":has(a)"); } },
    { id: "prop", label: "@property", use: "въртящите се линии (орбитата и ъгълът)", crit: true, ok: function () { return !!(win.CSS && typeof win.CSS.registerProperty === "function"); } },
    { id: "offset", label: "offset-path", use: "бегачът по ръба на прозореца", ok: function () { return cssOk("offset-path", "inset(0)"); } },
    { id: "mask", label: "mask-image", use: "линиите и скосените краища", ok: function () { return cssOk("mask-image", "linear-gradient(#000,transparent)") || cssOk("-webkit-mask-image", "linear-gradient(#000,transparent)"); } },
    { id: "clip", label: "clip-path", use: "скосените ъгли на малките елементи", ok: function () { return cssOk("clip-path", "polygon(0 0,100% 0,100% 100%)"); } },
    { id: "cq", label: "@container", use: "подредбата на тесните панели", ok: function () { return cssOk("container-type", "inline-size"); } },
    { id: "conic", label: "conic-gradient()", use: "въртящото се светене", ok: function () { return cssOk("background-image", "conic-gradient(red,blue)"); } },
    { id: "oklab", label: "цветове в oklab", use: "смесването на цветовете", ok: function () { return cssOk("color", "oklab(0.7 0 0)"); } },
    { id: "anim", label: "Web Animations (getAnimations)", use: "броенето на анимациите в тази диагностика", ok: function () { return typeof doc.getAnimations === "function"; } },
    { id: "lt", label: "Long Tasks (PerformanceObserver)", use: "заетостта на страницата на живо", ok: function () { var s = win.PerformanceObserver && win.PerformanceObserver.supportedEntryTypes; return !!s && s.indexOf("longtask") !== -1; } },
    { id: "mem", label: "performance.memory", use: "паметта на скриптовете на живо", ok: function () { return !!(win.performance && win.performance.memory); } },
    { id: "fonts", label: "document.fonts", use: "проверката на шрифтовете", ok: function () { return !!(doc.fonts && typeof doc.fonts.forEach === "function"); } },
    { id: "eval", label: "нов код (eval)", use: "обновяването на плъгина без рестарт (иначе файлът се сменя на ръка)", ok: evalOk },
    { id: "clipb", label: "клипборд (navigator.clipboard)", use: "бутоните „Копирай“ (има запасен начин)", ok: function () { return !!(win.navigator.clipboard && win.navigator.clipboard.writeText); } },
    { id: "blob", label: "запис на файл (Blob)", use: "„Запази като файл“ в дневника", ok: function () { return typeof win.Blob === "function" && !!(win.URL && typeof win.URL.createObjectURL === "function"); } }
  ];
  function featRows() {
    return FEATS.map(function (f) {
      var ok = false;
      try { ok = !!f.ok(); } catch (e) { ok = false; }
      return { id: f.id, label: f.label, use: f.use, crit: !!f.crit, ok: ok };
    });
  }

  /* the graphics: a WebGL context is made (and given back at once) to read the name of the renderer: a software one (SwiftShader, llvmpipe, Basic Render Driver)
     means no graphics card does the work, which alone explains slow frames */
  function probeGpu() {
    var r = { at: Date.now(), ok: false, renderer: "", vendor: "", soft: false, hw: null, why: "" }, c, gl = null, ext, lose, g2;
    try {
      c = doc.createElement("canvas");
      try { g2 = c.getContext("webgl", { failIfMajorPerformanceCaveat: true }); r.hw = !!g2; } catch (e0) { g2 = null; }
      if (!g2) {
        c = doc.createElement("canvas");
        gl = c.getContext("webgl") || c.getContext("experimental-webgl");
      } else gl = g2;
      if (!gl) { r.why = "няма WebGL"; return r; }
      ext = gl.getExtension("WEBGL_debug_renderer_info");
      r.renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).replace(/\s+/g, " ").slice(0, 90);
      r.vendor = String(ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR)).replace(/\s+/g, " ").slice(0, 60);
      r.soft = r.hw === false || /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic|mesa offscreen/i.test(r.renderer + " " + r.vendor);
      r.ok = true;
      lose = gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
    } catch (e) { r.why = "не се чете"; }
    return r;
  }

  /* the refresh rate of the screen: the typical gap between two frames for one second */
  function measureHz(ms) {
    return new Promise(function (resolve) {
      var last = 0, gaps = [], t0 = 0, raf = 0, done = false;
      function fin(res) {
        if (done) return;
        done = true;
        try { win.cancelAnimationFrame(raf); } catch (e) { /* gone already */ }
        DG.hzCancel = null;
        resolve(res);
      }
      DG.hzCancel = function () { fin({ ok: false, why: "cancel" }); };
      if (!win.requestAnimationFrame || doc.visibilityState !== "visible") { fin({ ok: false, why: "background" }); return; }
      function frame(ts) {
        var med, hz, snap = [30, 48, 50, 60, 72, 75, 90, 100, 120, 144, 165, 180, 240, 360], best = 0, i;
        if (done) return;
        if (!t0) t0 = ts;
        if (last) gaps.push(ts - last);
        last = ts;
        if (ts - t0 < (ms || 1000)) { raf = win.requestAnimationFrame(frame); return; }
        gaps = gaps.slice(3);                      /* the first frames come late while the page wakes up */
        if (gaps.length < 6) { fin({ ok: false, why: "few" }); return; }
        med = medianOf(gaps);
        hz = 1000 / med;
        for (i = 0; i < snap.length; i++) if (Math.abs(snap[i] - hz) / snap[i] < 0.06) best = snap[i];
        fin({ ok: true, at: Date.now(), hz: best || Math.round(hz), raw: hz, n: gaps.length });
      }
      raf = win.requestAnimationFrame(frame);
    });
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Style sheets: where the theme and the other styles on the page come from, what changes the variables of the theme from outside, and the fonts
     --------------------------------------------------------------------------------------------------------------- */
  function sheetKind(sh) {
    var o = null, id = "", href = "", origin = "";
    try { o = sh.ownerNode; id = o && o.id ? String(o.id) : ""; } catch (e) { o = null; }
    try { href = sh.href ? String(sh.href) : ""; } catch (e1) { href = ""; }
    try { origin = win.location.origin || ""; } catch (e2) { origin = ""; }
    if (id.indexOf("cybernetic-settings") === 0) return "ours";
    if (/^vencord/i.test(id)) return "vencord";
    try { if (/^(bd-|betterdiscord|customcss$)/i.test(id) || (o && o.closest && o.closest("bd-head,bd-themes,bd-styles,bd-scripts"))) return "bd"; } catch (e3) { /* it is not a sheet of BetterDiscord */ }
    if (href && ((origin && origin !== "null" && href.indexOf(origin) === 0) || /^https:\/\/([a-z0-9-]+\.)*(discord|discordapp)\.(com|net)\//i.test(href))) return "discord";
    return "other";
  }
  var KIND_NAMES = { ours: "този плъгин", vencord: "Vencord", bd: "BetterDiscord", discord: "Discord", other: "друг", "import": "@import" };
  /* looks at one sheet and, through its @import rules, at the sheets it brings: the kind, the size, whether it is the theme (it says --cyb-version), and which
     variables of the theme or of this panel it sets from outside (a rule on :root, html or body). budget.n bounds the rules looked at, so a very big sheet cannot hold the page. */
  function inspectSheet(sh, parentKind, depth, out, budget) {
    var kind = depth ? (parentKind === "discord" ? "discord" : "import") : sheetKind(sh), rules = null, rec, vars = {}, ver = false, names, id = "", href = "";
    function walk(list, d) {
      var i, r, st, j, nm, sel;
      for (i = 0; i < list.length && budget.n > 0; i++) {
        r = list[i];
        budget.n--;
        if (r.styleSheet && depth < 3) { inspectSheet(r.styleSheet, kind, depth + 1, out, budget); continue; }
        st = r.style;
        if (st && typeof st.length === "number" && typeof r.selectorText === "string") {
          sel = r.selectorText;
          if (st.getPropertyValue("--cyb-version")) ver = true;
          if (/(^|[\s,>+~])(?::root|html|body)(?![\w-])/.test(sel)) {
            for (j = 0; j < st.length; j++) {
              nm = st[j];
              if (nm.indexOf("--cyb-") === 0 || BY_ID[nm.slice(2)]) vars[nm] = st.getPropertyPriority(nm) === "important" ? "!" : "";
            }
          }
        } else if (d < 3 && r.cssRules && !r.styleSheet) walk(r.cssRules, d + 1);
      }
    }
    try { id = sh.ownerNode && sh.ownerNode.id ? dscrub(String(sh.ownerNode.id).slice(0, 40)) : ""; } catch (e0) { id = ""; }
    try { href = sh.href ? dscrub(shortLink(sh.href)) : ""; } catch (e1) { href = ""; }
    out.by[kind] = (out.by[kind] || 0) + 1;
    out.sheets++;
    if (depth) out.imports++;
    rec = { kind: kind, id: id, href: href, rules: -1, off: !!sh.disabled, imp: depth > 0, theme: false, blocked: false };
    if (sh.disabled) out.off++;
    try { rules = sh.cssRules; rec.rules = rules.length; } catch (e2) { rules = null; rec.blocked = true; out.blocked++; }
    if (kind !== "discord" && out.list.length < 40) out.list.push(rec);
    if (rules && kind !== "ours" && kind !== "discord") {
      try { walk(rules, 0); } catch (e3) { /* a rule that cannot be read */ }
    }
    rec.theme = ver;
    if (ver) out.themeSheets++;
    names = Object.keys(vars);
    if (!ver && names.length) out.foreign.push({ src: id || href || "style", kind: kind, vars: names.slice(0, 8), n: names.length, important: names.filter(function (k) { return vars[k] === "!"; }).length });
  }
  var FONT_FAMS = ["Rajdhani", "Exo 2", "Inter", "JetBrains Mono"];
  function collectStyles() {
    var out = { at: Date.now(), sheets: 0, blocked: 0, off: 0, imports: 0, by: {}, list: [], themeSheets: 0, foreign: [], inline: [], fonts: [], fontsOk: false, partial: false, ms: 0 }, t0 = nowMs(), all = null, i, budget = { n: 24000 }, counts = {}, st, nm;
    try { all = doc.styleSheets; } catch (e) { all = null; }
    if (all) {
      for (i = 0; i < all.length; i++) { try { inspectSheet(all[i], "", 0, out, budget); } catch (e2) { dlog("error", "стилове", String((e2 && e2.message) || e2)); } }
      out.partial = budget.n <= 0;
    }
    try {
      st = doc.documentElement.style;
      for (i = 0; i < st.length; i++) { nm = st[i]; if (nm.indexOf("--cyb-") === 0 || BY_ID[nm.slice(2)]) out.inline.push(nm); }
      out.inline = out.inline.slice(0, 12);
    } catch (e3) { out.inline = []; }
    try {
      if (doc.fonts && typeof doc.fonts.forEach === "function") {
        out.fontsOk = true;
        FONT_FAMS.forEach(function (f) { counts[f] = { fam: f, loaded: 0, unloaded: 0, loading: 0, error: 0 }; });
        doc.fonts.forEach(function (ff) {
          var fam = String(ff.family || "").replace(/^["']|["']$/g, "");
          if (counts[fam] && counts[fam][ff.status] !== undefined) counts[fam][ff.status]++;
        });
        out.fonts = FONT_FAMS.map(function (f) { return counts[f]; });
      }
    } catch (e4) { out.fontsOk = false; }
    out.ms = nowMs() - t0;
    return out;
  }

  /* ---------------------------------------------------------------------------------------------------------------
     What is saved: what the host gives back, against what the plugin holds in memory
     --------------------------------------------------------------------------------------------------------------- */
  function collectStore() {
    var r = { at: Date.now(), has: false, why: "", keys: 0, bytes: 0, items: 0, badValues: 0, unknown: [], unknownN: 0, profiles: -1, servers: 0, sched: 0, hasUpd: false, ui: "", hello: false, dirty: dirty, same: null, mem: {}, core: null }, saved = null, special = {}, k, json = "", cl, it, ids = 0;
    special[HELLO_KEY] = 1; special[PROFILES_KEY] = 1; special[SERVERS_KEY] = 1; special[SCHED_KEY] = 1; special[UPD_KEY] = 1; special[UI_KEY] = 1; special[SEEN_KEY] = 1; special[PARTS_KEY] = 1; special[PM_KEY] = 1; special[PILOT_KEY] = 1; special[ALERTED_KEY] = 1; special[PIN_KEY] = 1;
    try { saved = host.load ? host.load() : null; } catch (e) { r.why = "read"; saved = null; }
    if (typeof saved === "string") { try { saved = JSON.parse(saved); } catch (e1) { r.why = "json"; saved = null; } }
    r.has = !!saved && typeof saved === "object";
    if (r.has) {
      try {
        for (k in saved) {
          if (!Object.prototype.hasOwnProperty.call(saved, k)) continue;
          r.keys++;
          if (special[k]) continue;
          it = BY_ID[k];
          if (!it) { r.unknownN++; if (r.unknown.length < 6) r.unknown.push(clip(k, 24)); continue; }
          ids++;
          if (!valid(it, saved[k])) r.badValues++;
        }
        r.items = ids - r.badValues;
        json = JSON.stringify(saved);
        r.bytes = json.length;
        r.profiles = Array.isArray(saved[PROFILES_KEY]) ? saved[PROFILES_KEY].length : -1;
        r.servers = saved[SERVERS_KEY] && typeof saved[SERVERS_KEY] === "object" ? Object.keys(saved[SERVERS_KEY]).length : 0;
        r.sched = Array.isArray(saved[SCHED_KEY]) ? saved[SCHED_KEY].length : 0;
        r.hasUpd = !!(saved[UPD_KEY] && saved[UPD_KEY].u);
        r.ui = saved[UI_KEY] === "new" || saved[UI_KEY] === "classic" ? saved[UI_KEY] : "";
        r.hello = !!saved[HELLO_KEY];
        if (!dirty) { cl = cleanState(saved); r.same = JSON.stringify(cl) === JSON.stringify(overrides()); }
      } catch (e2) { r.why = "scan"; }
    }
    r.mem = { items: Object.keys(state).length, profiles: profiles.length, servers: Object.keys(servers).length, sched: sched.length };
    r.core = plugInfo();
    return r;
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The self-test of the plugin: the parts that updating depends on (the checksum, the decoding, the rules for versions and addresses), the settings
     (cleaning, export), the style text the panel writes, and whether the theme knows every variable that the panel sets. Each check answers true or a text.
     --------------------------------------------------------------------------------------------------------------- */
  var SHA_VECTORS = [
    ["t", "", "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"],
    ["t", "abc", "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"],
    ["t", "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq", "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1"],
    ["a", 55, "9f4390f8d30c2dd92ec9f095b65e2b9ae9b0a925a5258e241c9f1e910f734318"],
    ["a", 56, "b35439a4ac6f0948b6d6f9e3c6af0f5f590ce20f1bde7090ef7970686ec6738a"],
    ["a", 64, "ffe054fe7ae0cb6dc65c3af9b61d5209f439851db43d0ba5997337df154668eb"],
    ["a", 119, "31eba51c313a5c08226adf18d4a359cfdfd8d2e816b13f4af952f7ea6584dcfb"],
    ["a", 120, "2f3d335432c70b580af0e8e1b3674a7c020d683aa5f73aaaedfdc55af904c21c"],
    ["a", 1000, "41edece42d63e8d9bf515a9ba6932e1c20cbc9f5a5d134645adb5db1b9737ea3"]
  ];
  function repeatText(ch, n) { var s = "", i; for (i = 0; i < n; i++) s += ch; return s; }
  function utf8(s) { return new win.TextEncoder().encode(s); }
  /* a core file made here out of a small piece of text: the whole path of verifying a downloaded core runs on it (the sum, the decoding, the checks of the code) */
  function fakeCapsule(version, corrupt) {
    /* the two names are put together here: the tool that makes core.css wants each of them exactly once in the plugin file */
    var text = "function createCybernetic" + "Settings(host) {\n  var VERSION = \"" + version + "\";\n  /* " + repeatText("x", PLUG_MIN + 64) + " */\n  return { version: VERSION };\n}\n/*CYBERNETIC-CORE-" + "END*/\n", bytes = utf8(text), bin = "", i, b64, sha, parts, css = "";
    for (i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    b64 = win.btoa(bin);
    sha = sha256Hex(bytes);
    if (corrupt) sha = (sha.charAt(0) === "0" ? "1" : "0") + sha.slice(1);
    parts = [];
    for (i = 0; i < b64.length; i += 60000) parts.push(b64.slice(i, i + 60000));
    css = ".cybernetic-core-capsule{--cyb-core-version:\"" + version + "\";--cyb-core-host:\"1\";--cyb-core-bytes:\"" + bytes.length + "\";--cyb-core-sha256:\"" + sha + "\";--cyb-core-parts:\"" + parts.length + "\";";
    parts.forEach(function (p, k) { css += "--cyb-core-" + k + ":\"" + p + "\";"; });
    return css + "}";
  }
  function selfChecks() {
    return [
      ["SHA-256 на известни текстове", function () {
        var i, v, bytes, got;
        for (i = 0; i < SHA_VECTORS.length; i++) {
          v = SHA_VECTORS[i];
          bytes = utf8(v[0] === "t" ? v[1] : repeatText("a", v[1]));
          got = sha256Hex(bytes);
          if (got !== v[2]) return "дължина " + bytes.length + ": " + got.slice(0, 12) + "… вместо " + v[2].slice(0, 12) + "…";
        }
        return true;
      }],
      ["Base64 и UTF-8 (кирилица, символи)", function () {
        var s = "Привет, CYBERNETIC ✓ 𝄞";
        if (fromB64(toB64(s)) !== s) return "текстът не се връща такъв, какъвто е";
        if (win.atob(win.btoa("abc")) !== "abc") return "atob/btoa не работят";
        return true;
      }],
      ["Сравняване на версии", function () {
        if (verCmp("2.1.1", "2.2.0") !== -1 || verCmp("2.10.0", "2.9.9") !== 1 || verCmp("2.2.0", "2.2.0") !== 0) return "verCmp греши";
        if (verCmp("x", "2.2.0") !== 2) return "verCmp не познава грешна версия";
        if (minor("2.2.0") !== "2.2" || minor("zz") !== "") return "minor греши";
        if (!updCompat(VERSION) || updCompat("99.0.0")) return "updCompat греши";
        return true;
      }],
      ["Кои адреси приема обновяването", function () {
        var ok = updCleanUrl("https://raw.githubusercontent.com/o/r/main/x.css").url;
        if (!ok) return "добър адрес е отказан";
        if (updCleanUrl("http://raw.githubusercontent.com/o/r/main/x.css").url) return "прие адрес без https";
        if (updCleanUrl("javascript:alert(1)").url) return "прие javascript:";
        if (updCleanUrl("https://github.com/o/r/blob/main/x.css").url) return "прие страница на GitHub";
        if (!host.updAnyHost && updCleanUrl("https://example.com/x.css").url) return "прие непознат хост";
        return true;
      }],
      ["Проверка на изтеглено ядро (цял път, на пробен файл)", function () {
        var p = plugPropsOfText(fakeCapsule("9.9.9", false)), v, bad, p2;
        if (p.state !== "ok") return "файлът не се чете: " + p.state + (p.why ? " (" + p.why + ")" : "");
        v = plugVerify(p.cap);
        if (!v.ok) return "верният файл е отказан: " + v.why;
        p2 = plugPropsOfText(fakeCapsule("9.9.9", true));
        bad = p2.state === "ok" ? plugVerify(p2.cap) : { ok: false };
        if (bad.ok) return "файл с грешна контролна сума е приет";
        return true;
      }],
      ["Чистене на запазеното", function () {
        var o = cleanState({ "lite-mode": 1, "fx-orbit": 7, "no-such-setting": 1, "line-speed": "fast" });
        if (JSON.stringify(Object.keys(o)) !== '["lite-mode"]') return "ключове: " + Object.keys(o).join(",");
        if (cleanTime("07:30") !== "07:30" || cleanTime("25:00") !== "" || cleanTime("7:30") !== "") return "cleanTime греши";
        if (!inWindow("22:00", "07:00", 23 * 60) || inWindow("22:00", "07:00", 12 * 60) || !inWindow("09:00", "17:00", 12 * 60)) return "inWindow греши";
        return true;
      }],
      ["Износ и внос на настройките (кръг)", function () {
        var t = exportText(), r = parseImport(t), bad = parseImport(t.replace(/.$/, function (c) { return c === "0" ? "1" : "0"; }));
        if (!r.ok) return "собственият износ не се чете: " + (r.error || "");
        if (JSON.stringify(r.set) !== JSON.stringify(cleanState(state))) return "настройките се връщат различни";
        if (bad.ok) return "текст с развалена контролна сума е приет";
        if (parseImport("нещо друго").ok) return "прие непознат текст";
        return true;
      }],
      ["Списъкът с настройки: стойности по подразбиране и имена", function () {
        var bad = [], seen = {}, miss = [];
        ITEMS.forEach(function (it) {
          if (seen[it.id]) bad.push(it.id + " (два пъти)");
          seen[it.id] = 1;
          if (it.kind !== "colour" && !valid(it, DEFAULTS[it.id])) bad.push(it.id);
        });
        Object.keys(KW).forEach(function (k) { if (!BY_ID[k]) miss.push(k); });
        if (bad.length) return "грешни: " + bad.slice(0, 4).join(", ");
        if (miss.length) return "думи за търсене без настройка: " + miss.slice(0, 4).join(", ");
        return true;
      }],
      ["Стилът, който панелът пише (краища и без NaN)", function () {
        var keepState = state, keepOvl = ovl, lo = {}, hi = {}, a, b, bad = /NaN|undefined|\[object|Infinity/;
        ITEMS.forEach(function (it) {
          if (it.plugin) return;
          if (it.kind === "range") { lo[it.id] = it.min; hi[it.id] = it.max; }
          else if (it.kind === "switch") { lo[it.id] = 0; hi[it.id] = 1; }
          else if (it.kind === "choice") { lo[it.id] = it.options[0].v; hi[it.id] = it.options[it.options.length - 1].v; }
          else if (it.kind === "scheme") { lo[it.id] = 1; hi[it.id] = 7; }
        });
        try { state = lo; ovl = {}; a = cssText(); state = hi; b = cssText(); } finally { state = keepState; ovl = keepOvl; pilotSync(); }
        if (bad.test(a) || bad.test(b)) return "в текста има " + (bad.exec(a) || bad.exec(b))[0];
        if (a.indexOf(":root:root{") === -1 || b.indexOf(":root:root{") === -1) return "няма :root:root";
        return true;
      }],
      ["Темата знае променливите на панела", function () {
        var miss = [], rs, raw;
        if (!themeOn()) return true;
        try { rs = win.getComputedStyle(doc.documentElement); } catch (e) { return true; }
        ITEMS.forEach(function (it) {
          if (it.plugin || it.kind === "colour") return;
          raw = String(rs.getPropertyValue("--" + it.id)).trim();
          if (raw === "") miss.push(it.id);
        });
        if (miss.length) return miss.length + " липсват в темата (" + miss.slice(0, 3).join(", ") + (miss.length > 3 ? "…" : "") + "): старата тема не знае тези настройки, те няма да действат";
        return true;
      }],
      ["Всяка настройка има контрола в панела", function () {
        if (!ui || !ui.ready) return true;
        try { validateNew(); } catch (e) { return String((e && e.message) || e); }
        return true;
      }],
      ["Часовникът и кодирането на текст", function () {
        var y = new Date().getFullYear();
        if (y < 2024 || y > 2100) return "часовникът показва година " + y + ": графикът и проверките за обновяване ще се объркат";
        if (typeof win.TextDecoder !== "function" || typeof win.TextEncoder !== "function") return "няма TextEncoder/TextDecoder";
        return true;
      }]
    ];
  }
  function runSelfTest() {
    var t0 = nowMs(), list = [], pass = 0, fail = 0, sig = "";
    selfChecks().forEach(function (c) {
      var r, ok;
      try { r = c[1](); } catch (e) { r = "изключение: " + String((e && e.message) || e); }
      ok = r === true;
      if (ok) pass++; else fail++;
      list.push({ name: c[0], ok: ok, detail: ok ? "" : String(r).slice(0, 200) });
    });
    try {
      if (typeof createCyberneticSettings === "function") sig = sha256Hex(utf8(Function.prototype.toString.call(createCyberneticSettings)));
    } catch (e2) { sig = ""; }
    return { at: Date.now(), ms: nowMs() - t0, list: list, pass: pass, fail: fail, sig: sig };
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Animations on the page: what runs right now, and which of it is the theme's (all its keyframes are named cyb-...)
     --------------------------------------------------------------------------------------------------------------- */
  function snapAnims() {
    var r = { ok: false, at: Date.now(), total: 0, running: 0, paused: 0, trans: 0, themeRun: 0, themePaused: 0, themeInf: 0, themeInfRun: 0, other: 0, by: [] }, list, i, a, nm, run, inf, t, by = {}, row;
    try {
      if (typeof doc.getAnimations !== "function") return r;
      list = doc.getAnimations();
    } catch (e) { return r; }
    r.ok = true;
    r.total = list.length;
    for (i = 0; i < list.length; i++) {
      a = list[i];
      try {
        run = a.playState === "running";
        if (run) r.running++; else if (a.playState === "paused") r.paused++;
        if (typeof a.animationName === "string") {
          nm = a.animationName;
          if (nm.indexOf("cyb-") !== 0) { r.other++; continue; }
          inf = false;
          try { t = a.effect && typeof a.effect.getComputedTiming === "function" ? a.effect.getComputedTiming() : null; inf = !!t && t.iterations === Infinity; } catch (e1) { inf = false; }
          row = by[nm] || (by[nm] = { name: nm, n: 0, run: 0, paused: 0, inf: inf });
          row.n++;
          if (run) { row.run++; r.themeRun++; if (inf) r.themeInfRun++; } else if (a.playState === "paused") { row.paused++; r.themePaused++; }
          if (inf) r.themeInf++;
        } else if (typeof a.transitionProperty === "string") r.trans++;
        else r.other++;
      } catch (e2) { r.other++; }
    }
    r.by = Object.keys(by).map(function (k) { return by[k]; }).sort(function (x, y) { return y.run - x.run || y.n - x.n || (x.name < y.name ? -1 : 1); });
    return r;
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The live monitor: the frames, how busy the page is, the memory of the scripts and the animations while the person works.
     It runs only while its card is on screen and the panel is open, and stops by itself after ten minutes.
     --------------------------------------------------------------------------------------------------------------- */
  var MON_STOP = { stop: "спряно от теб", hidden: "картата или панелът не се виждат", limit: "изтекоха 10 минути", close: "панелът се затвори", gone: "плъгинът спря" };
  function monStart() {
    var m;
    if (DG.mon || !started) return;
    m = DG.mon = { t0: nowMs(), ts: [], last: 0, raf: 0, timer: 0, lt: null, ltList: [], hist: [], gaps: 0, k: 0, fps: 0, avg: 0, low: 0, worst: 0, long: 0, longMs: 0, heap: null, dom: 0, anim: null, frames: 0 };
    try {
      if (win.PerformanceObserver && win.PerformanceObserver.supportedEntryTypes && win.PerformanceObserver.supportedEntryTypes.indexOf("longtask") !== -1) {
        m.lt = new win.PerformanceObserver(function (list) {
          var es = list.getEntries(), i;
          for (i = 0; i < es.length; i++) m.ltList.push({ t: es[i].startTime, d: es[i].duration });
          if (m.ltList.length > 400) m.ltList.splice(0, m.ltList.length - 400);
        });
        m.lt.observe({ entryTypes: ["longtask"] });
      }
    } catch (e) { m.lt = null; }
    m.raf = win.requestAnimationFrame(monFrame);
    m.timer = win.setInterval(guard("монитор", monTick), 500);
    dlog("info", "монитор", "Наблюдението на живо е пуснато");
    renderLive();
  }
  function monFrame(ts) {
    var m = DG.mon, d;
    if (!m) return;
    m.raf = win.requestAnimationFrame(monFrame);
    if (m.last) {
      d = ts - m.last;
      if (d > 500) { m.ts.length = 0; m.gaps++; }           /* the window was in the background or the computer slept: those frames say nothing about the page */
      else { m.ts.push(ts); m.frames++; if (m.ts.length > 4000) m.ts.splice(0, 1000); }
    }
    m.last = ts;
  }
  function monTick() {
    var m = DG.mon, now, ts, i, j, n, deltas, sorted, k, mem, cut;
    if (!m) return;
    if (!started || !ui || !isOpen || !groupShown("T")) { monStop("hidden"); return; }
    now = nowMs();
    if (now - m.t0 > MON_MAX_MS) { monStop("limit"); return; }
    cut = now - 10000;
    ts = m.ts;
    i = 0;
    while (i < ts.length && ts[i] < cut) i++;
    if (i) ts.splice(0, i);
    n = ts.length;
    if (n >= 3) {
      deltas = [];
      for (i = 1; i < n; i++) deltas.push(ts[i] - ts[i - 1]);
      m.avg = 1000 * (n - 1) / (ts[n - 1] - ts[0]);
      j = n - 1;
      while (j > 0 && ts[n - 1] - ts[j - 1] <= 1000) j--;
      m.fps = j < n - 1 ? 1000 * (n - 1 - j) / (ts[n - 1] - ts[j]) : m.avg;
      sorted = deltas.slice().sort(num);
      k = Math.max(1, Math.round(sorted.length * 0.05));
      m.low = 1000 / mean(sorted.slice(sorted.length - k));
      m.worst = sorted[sorted.length - 1];
    } else { m.fps = 0; m.avg = 0; m.low = 0; m.worst = 0; }
    m.k++;
    if (m.k % 2 === 0) { m.hist.push(Math.round(m.fps * 10) / 10); if (m.hist.length > 60) m.hist.shift(); }
    m.ltList = m.ltList.filter(function (e) { return e.t >= now - 60000; });
    m.long = m.ltList.length;
    m.longMs = 0;
    m.ltList.forEach(function (e) { m.longMs += e.d; });
    try { mem = win.performance.memory; m.heap = mem && mem.usedJSHeapSize ? { used: mem.usedJSHeapSize, total: mem.totalJSHeapSize, limit: mem.jsHeapSizeLimit } : null; } catch (e1) { m.heap = null; }
    if (m.k % 4 === 1) { try { m.dom = doc.getElementsByTagName("*").length; } catch (e2) { m.dom = 0; } }
    if (m.k % 2 === 1) { m.anim = snapAnims(); DG.anim = m.anim; }
    renderLive();
  }
  function monStop(why) {
    var m = DG.mon;
    if (!m) return;
    DG.mon = null;
    try { win.cancelAnimationFrame(m.raf); } catch (e) { /* gone already */ }
    win.clearInterval(m.timer);
    if (m.lt) { try { m.lt.disconnect(); } catch (e2) { /* gone already */ } }
    DG.monLast = { at: Date.now(), secs: Math.round((nowMs() - m.t0) / 1000), avg: m.avg, fps: m.fps, low: m.low, worst: m.worst, long: m.long, longMs: m.longMs, gaps: m.gaps, why: why || "stop", hist: m.hist.slice(), heap: m.heap, dom: m.dom, anim: m.anim };
    dlog("info", "монитор", "Наблюдението е спряно (" + (MON_STOP[why] || why) + "): " + (m.avg ? "средно " + fmt1(m.avg) + " к/с, най-слабите 5%: " + fmt1(m.low) + ", " : "") + "дълги задачи " + m.long);
    if (started && ui) { try { renderLive(); } catch (e3) { /* the card is gone */ } try { statusSoon(); } catch (e4) { /* the card is gone */ } }
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The connection: the files the update uses, and one style sheet of Google Fonts, which the theme loads too. Each test is started by a button.
     --------------------------------------------------------------------------------------------------------------- */
  function probeLink(url, ms) {
    return new Promise(function (resolve) {
      var l = doc.createElement("link"), done = false, t0 = nowMs(), timer = 0;
      function fin(res) {
        if (done) return;
        done = true;
        win.clearTimeout(timer);
        l.onload = null; l.onerror = null;
        try { l.remove(); } catch (e) { /* gone already */ }
        DG.netProbe = null;
        res.ms = nowMs() - t0;
        resolve(res);
      }
      DG.netProbe = function () { fin({ ok: false, why: "cancel" }); };
      l.id = NET_ID;
      l.rel = "stylesheet";
      l.media = "not all";                              /* loaded, but it never applies */
      l.referrerPolicy = "no-referrer";
      l.onload = function () { fin({ ok: true }); };
      l.onerror = function () { fin({ ok: false, why: "load" }); };
      timer = win.setTimeout(function () { fin({ ok: false, why: "timeout" }); }, ms || UPD_WAIT);
      l.href = url;
      doc.head.appendChild(l);
    });
  }
  var NET_BUSY = "върви проверка или обновяване: опитай след малко";     /* one probe of the address at a time: the update and this test use the same ways */
  function netTheme() {
    if (updRun) return Promise.resolve({ ok: null, ms: 0, text: NET_BUSY });
    var u = updCleanUrl(upd.u).url, t0 = nowMs();
    if (!u) return Promise.resolve({ ok: null, ms: 0, text: "няма зададен адрес на темата (виж „Обновяване“)" });
    return updRemote(u, false).then(function (r) {
      var ms = nowMs() - t0;
      if (r.state === "ok") return { ok: true, ms: ms, text: "темата " + r.version + (r.plugin ? ", за плъгин " + r.plugin : "") + " · " + shortLink(u) };
      if (r.state === "blind") return { ok: true, ms: ms, text: "файлът се зарежда, но Discord не ми позволява да чета версията му · " + shortLink(u) };
      if (r.state === "nover") return { ok: false, ms: ms, text: "файлът се зарежда, но не е темата CYBERNETIC (няма --cyb-version)" };
      return { ok: false, ms: ms, text: clip(updErrText({ why: r.state === "bad" ? r.why : r.state, text: r.why }), 150) };
    });
  }
  function netCore() {
    if (updRun) return Promise.resolve({ ok: null, ms: 0, text: NET_BUSY });
    var t0 = nowMs();
    return plugFetch().then(function (r) {
      var ms = nowMs() - t0;
      if (r.state === "ok") return { ok: true, ms: ms, version: r.version, text: "ядро " + r.version + (r.text ? ", " + kbText(r.text.length) : "") + ", контролната сума е вярна" };
      return { ok: false, ms: ms, text: clip(plugErrText({ why: r.state === "bad" ? r.why : r.state, text: r.text }), 150) };
    });
  }
  function netFonts() {
    return probeLink("https://fonts.googleapis.com/css2?family=Rajdhani:wght@400&display=swap", 10000).then(function (r) {
      if (r.ok) return { ok: true, ms: r.ms, text: "fonts.googleapis.com отговори" + (r.ms < 20 ? " (вероятно от кеша)" : "") };
      if (r.why === "cancel") return { ok: null, ms: r.ms, text: "прекъснато" };
      return { ok: false, ms: r.ms, text: r.why === "timeout" ? "няма отговор от fonts.googleapis.com" : "не се зареди (няма интернет, блокирано е от защитата на Discord или услугата не работи)" };
    });
  }
  var NET_TESTS = { theme: netTheme, core: netCore, fonts: netFonts };
  var NET_NAMES = { theme: "Файлът на темата", core: "Ядрото на плъгина в GitHub", fonts: "Шрифтове от Google" };
  /* keys: which tests to run; resolves when they all are done. A test that is started again while it runs is the newer one's: the older answer is dropped, and only the newer one frees the button. */
  function netRun(keys) {
    var gen = DG.gen;
    keys.forEach(function (k) { DG.net.busy[k] = true; });
    renderNet();
    return Promise.all(keys.map(function (k) {
      var my = ++DG.net.seq[k];
      return NET_TESTS[k]().then(function (r) { return r; }, function (e) { return { ok: false, ms: 0, text: "изключение: " + String((e && e.message) || e) }; }).then(function (r) {
        if (!started || DG.gen !== gen || DG.net.seq[k] !== my) return r;
        DG.net[k] = r;
        DG.net.busy[k] = false;
        DG.net.at = Date.now();
        dlog(r.ok === false ? "warn" : "info", "връзка", NET_NAMES[k] + ": " + (r.ok === true ? "отговаря" : r.ok === false ? "проблем" : "пропуснато") + " · " + r.text + (r.ms ? " (" + msText(r.ms) + ")" : ""));
        renderNet();
        return r;
      });
    })).then(function (rs) { if (started && DG.gen === gen) statusSoon(); return rs; });
  }

  /* ---------------------------------------------------------------------------------------------------------------
     "Състояние": one row for each thing that can be wrong, each with the card that explains it. lv: ok | warn | bad | na
     --------------------------------------------------------------------------------------------------------------- */
  var MARKS = { ok: "✓", warn: "!", bad: "✕", na: "–" };
  /* what a collector found is kept for a while, so that opening the panel is cheap; "Провери всичко" and the buttons of the cards read again */
  function cached(k, fn, age) {
    var v = DG[k];
    if (!v || !v.at || Date.now() - v.at > age) v = DG[k] = dtry(k, fn, null);
    return v;
  }
  function computeStatus() {
    var rows = [];
    function row(id, label, fn) {
      var done = false;
      function set(lv, text, go) { if (done) return; done = true; rows.push({ id: id, label: label, lv: lv, text: text, go: go || "" }); }
      try { fn(set); } catch (e) { dlog("error", "състояние", id + ": " + String((e && e.message) || e)); }
      if (!done) rows.push({ id: id, label: label, lv: "na", text: "няма данни", go: "" });
    }
    row("plugin", "Плъгин", function (set) {
      var i = plugInfo(), t = "v" + VERSION, lv = "ok", go = "";
      if (i) {
        t += i.src === "kept" ? " · ядро от GitHub (във файла има " + i.embedded + ")" : " · ядро от файла";
        if (i.bad && i.bad.length) { lv = "warn"; t += " · не тръгнали версии: " + i.bad.join(", "); go = "X"; }
        if (!i.canSwap) { lv = "warn"; t += " · Discord не пуска нов код: плъгинът се сменя на ръка"; go = go || "X"; }
      } else t += " · без управител на ядрото";
      set(lv, t, go);
    });
    row("theme", "Тема", function (set) {
      var v = versionStatus(), links, info;
      if (v.kind === "off") { set("bad", "не е заредена на страницата", "N"); return; }
      if (v.kind === "old") { set("warn", "по-стара от плъгина (няма маркер за версия)", "N"); return; }
      if (v.kind === "mismatch") { set("warn", "заредена " + v.themeVer + ", а плъгинът е " + VERSION, "R"); return; }
      info = DG.info || (health && health.info);
      links = themeLinks(info);
      if (info && info.file && info.enabled && links.length) { set("warn", "включена е два пъти: като файл и като линк", "N"); return; }
      if (info && info.file && info.version && info.version !== v.themeVer) { set("warn", "заредена " + v.themeVer + ", а файлът на диска е " + info.version + " (презареди с Ctrl+R)", "N"); return; }
      set("ok", "заредена " + v.themeVer + " · съвпада с плъгина", "N");
    });
    row("hooks", "Части на темата", function (set) {
      var k = (health && health.hooks) || scanHooks(), m = k.missing;
      if (versionStatus().kind === "off") { set("na", "темата не е заредена", ""); return; }
      if (m.length) set("warn", "не намирам " + m.length + ": " + m.slice(0, 3).map(function (x) { return x.label; }).join(", ") + (m.length > 3 ? " и още " + (m.length - 3) : "") + " (Discord може да е сменил имената)", "N");
      else if (!k.chatOpen) set("ok", "приложението е на място (" + k.shell.length + " от " + k.shell.length + "); отвори текстов канал, за да проверя и чата", "N");
      else set("ok", "на екрана са " + k.present + " от " + k.total + " части (останалите са на други екрани)", "N");
    });
    row("update", "Обновяване", function (set) {
      var tn = updNewer(), pn = updPluginNewer();
      if (tn || pn) { set("warn", "има нова версия: " + (tn ? "тема " + tn : "") + (tn && pn ? ", " : "") + (pn ? "плъгин " + pn : ""), "R"); return; }
      if (plugRes && plugRes.kind === "err") { set("warn", "плъгинът не се обнови: " + clip(plugErrText(plugRes), 120), "R"); return; }
      if (updRes && updRes.kind === "err") { set("warn", "последната проверка не успя: " + clip(updErrText(updRes), 120), "R"); return; }
      if (!updCleanUrl(upd.u).url) { set("na", "няма зададен адрес на темата (виж „Обновяване“)", "R"); return; }
      if (upd.c) set("ok", "няма нова версия · проверено " + updAgo(Date.now() - upd.c), "R");
      else set("na", "още не е проверявано", "R");
    });
    row("frames", "Кадри", function (set) {
      var cand = [], c, lv;
      if (DG.mon && DG.mon.avg) cand.push({ fps: DG.mon.avg, at: Date.now(), src: "наблюдението на живо" });
      if (DG.monLast && DG.monLast.avg) cand.push({ fps: DG.monLast.avg, at: DG.monLast.at, src: "наблюдението на живо" });
      if (fpsResult && fpsResult.at && fpsResult.results && fpsResult.results.on && fpsResult.results.on.fps) cand.push({ fps: fpsResult.results.on.fps, at: fpsResult.at, src: "измерването" });
      if (lastSample && lastSample.at && lastSample.fps) cand.push({ fps: lastSample.fps, at: lastSample.at, src: "автоматичната проба" });
      if (!cand.length) { set("na", "още не са мерени (виж „Производителност“)", "T"); return; }
      cand.sort(function (a, b) { return b.at - a.at; });
      c = cand[0];
      lv = c.fps >= 50 ? "ok" : c.fps >= 30 ? "warn" : "bad";
      set(lv, fmt1(c.fps) + " к/с (" + c.src + ", " + updAgo(Date.now() - c.at) + ")" + (lv === "ok" ? "" : " · виж „Производителност“"), "T");
    });
    row("motion", "Движение", function (set) {
      var a = DG.anim && Date.now() - DG.anim.at < 60000 ? DG.anim : (DG.anim = snapAnims()), still = liteNow() || (DG.env ? !!DG.env.flags.reduced : mqOn("prefers-reduced-motion: reduce"));
      if (!a.ok) { set("na", "този Discord не дава списък на анимациите", ""); return; }
      if (still && a.themeRun > 0) set("warn", (liteNow() ? "Lite е включен" : "системата иска намалено движение") + ", а " + a.themeRun + " анимации на темата още вървят", "T");
      else set("ok", plural(a.themeRun, "анимация на темата върви", "анимации на темата вървят") + (a.themePaused ? ", " + plural(a.themePaused, "е на пауза", "са на пауза") : "") + (still ? " (очаквано: Lite или намалено движение)" : ""), "T");
    });
    row("styles", "Стилове", function (set) {
      var s = cached("styles", collectStyles, 60000);
      if (!s) { set("na", "не мога да прочета листовете със стилове", "U"); return; }
      if (s.themeSheets > 1) set("bad", "темата е заредена " + s.themeSheets + " пъти", "U");
      else if (s.foreign.length) set("warn", s.foreign.length + " чужд" + (s.foreign.length === 1 ? " източник сменя" : "и източника сменят") + " променливи на темата или на панела (" + s.foreign.slice(0, 2).map(function (f) { return clip(f.src, 28); }).join(", ") + ")", "U");
      else if (s.inline.length) set("warn", s.inline.length + " променливи са сложени направо върху страницата", "U");
      else set("ok", s.sheets + " стила на страницата, нищо не пречи на темата", "U");
    });
    row("env", "Среда", function (set) {
      var e = cached("env", collectEnv, 60000), g = DG.gpu, f = featRows(), miss = f.filter(function (x) { return !x.ok; }), crit = miss.filter(function (x) { return x.crit; });
      if (!e) { set("na", "няма данни", "V"); return; }
      if (crit.length) set("bad", "този Discord не поддържа " + crit.map(function (x) { return x.label; }).join(", ") + ": темата ще е по-плоска или счупена", "V");
      else if (g && g.ok && g.soft) set("warn", "графиката е софтуерна (" + clip(g.renderer, 44) + "): ще е бавно", "V");
      else if (miss.length) set("warn", "липсва: " + miss.slice(0, 3).map(function (x) { return x.label; }).join(", ") + (miss.length > 3 ? " и още " + (miss.length - 3) : ""), "V");
      else set("ok", hostKind() + " · Chromium " + (e.chrome || "?") + (e.electron ? " · Electron " + e.electron : "") + " · всичко нужно се поддържа", "V");
    });
    row("net", "Връзка", function (set) {
      var n = DG.net, bad = [], any = false;
      [["theme", "темата"], ["core", "плъгина"], ["fonts", "шрифтовете"]].forEach(function (t) {
        var r = n[t[0]];
        if (r && r.ok !== null) any = true;
        if (r && r.ok === false) bad.push(t[1]);
      });
      if (!any) { set("na", "още не е проверявана (виж „Връзка“)", "W"); return; }
      if (bad.length) set("bad", "не отговарят: " + bad.join(", "), "W");
      else set("ok", "адресите отговарят (проверено " + updAgo(Date.now() - n.at) + ")", "W");
    });
    row("store", "Настройки", function (set) {
      var s = cached("store", collectStore, 0);
      if (!s) { set("na", "не мога да прочета запазеното", "X"); return; }
      if (!s.has && s.why) { set("warn", "не мога да прочета запазеното (" + s.why + ")", "X"); return; }
      if (!s.has) { set("ok", "още нищо не е запазено: всичко е по подразбиране", "X"); return; }
      if (s.same === false) { set("warn", "запазеното не съвпада с това в паметта на плъгина", "X"); return; }
      if (s.badValues) { set("warn", s.badValues + " запазени стойности не са валидни и се пропускат", "X"); return; }
      set("ok", plural(s.items, "избрана настройка", "избрани настройки") + " · профили: " + (s.profiles >= 0 ? s.profiles : "примерите") + " · правила за сървъри: " + s.servers + " · график: " + s.sched, "X");
    });
    row("self", "Самопроверка", function (set) {
      var t = DG.self, bad;
      if (!t) { set("na", "още не е пускана (виж „Самопроверка“)", "Y"); return; }
      if (t.fail) {
        bad = t.list.filter(function (x) { return !x.ok; });
        set("bad", t.fail + " от " + (t.pass + t.fail) + " проверки не минаха: " + bad.slice(0, 2).map(function (x) { return x.name; }).join("; "), "Y");
      } else set("ok", "всички " + t.pass + " проверки минаха (" + Math.round(t.ms) + " мс)", "Y");
    });
    row("log", "Дневник", function (set) {
      var c = logCounts();
      if (c.error) set("warn", plural(c.error, "грешка", "грешки") + " и " + plural(c.warn, "предупреждение", "предупреждения") + " от стартирането", "Z");
      else if (c.warn) set("warn", plural(c.warn, "предупреждение", "предупреждения") + " от стартирането", "Z");
      else set("ok", dlogBuf.length + " събития, без грешки", "Z");
    });
    row("look", "Вид сега", function (set) {
      var parts = [], s = scheme(), n = Object.keys(state).length;
      parts.push("схема „" + s.name + "“" + (val("cyb-scheme") === 5 ? ", нюанс " + val("cyb-hue") + "°" : ""));
      if (ovlSched && ovlSched.profile) parts.push("графикът действа");        /* not the name of the profile: the report goes to other people */
      if (ovlServer) parts.push("правило за този сървър");
      if (testForce) parts.push("върви тест на кадрите");
      else if (auto.battery) parts.push("Lite заради батерията");
      else if (auto.fps) parts.push("Lite заради ниските кадри");
      else if (liteNow()) parts.push("Lite");
      if (auto.idle) parts.push("украсата е на пауза (няма движение)");
      parts.push(n ? plural(n, "настройка е сменена", "настройки са сменени") + " от теб" : "без твои промени");
      set("ok", parts.join(" · "), "");          /* not a check: what is on right now */
    });
    return rows;
  }
  /* recount the rows and what they say about the tab: a dot while something wants attention */
  function refreshStatus() {
    var rows = computeStatus(), issues = 0;
    rows.forEach(function (r) { if (r.lv === "warn" || r.lv === "bad") issues++; });
    DG.status = rows;
    DG.statusAt = Date.now();
    DG.issues = issues;
    if (ui && ui.dx && ui.dx.S) renderStatus();
    if (ui && ui.ready) { try { updateRail(); } catch (e) { /* the rail is rebuilt with the panel */ } }
    return rows;
  }
  var statusTimer = 0;
  function statusSoon() {
    if (statusTimer || !started) return;
    statusTimer = win.setTimeout(function () { statusTimer = 0; if (started && ui) guard("състояние", refreshStatus)(); }, 400);
  }

  /* ---------------------------------------------------------------------------------------------------------------
     "Провери всичко": every check that costs nothing, and the tests of the connection (about 1 MB from GitHub and Google Fonts)
     --------------------------------------------------------------------------------------------------------------- */
  function checkAll() {
    var tok, gen = DG.gen;
    if (DG.run || !started) return;
    tok = DG.run = ++DG.token;
    dlog("info", "диагностика", "„Провери всичко“ започна");
    renderStatus();
    guard("проверка на темата", runHealth)();
    DG.env = dtry("среда", collectEnv, null);
    DG.gpu = dtry("графика", probeGpu, null);
    DG.styles = dtry("стилове", collectStyles, null);
    DG.store = dtry("съхранение", collectStore, null);
    DG.self = dtry("самопроверка", runSelfTest, null);
    refreshInfo(true);
    refreshStatus();
    renderAllDiag();
    Promise.all([runHz(), netRun(["theme", "core", "fonts"])]).then(function () {
      var rows, bad = 0, warn = 0;
      if (DG.run !== tok || DG.gen !== gen) return;
      DG.run = 0;
      if (!started) return;
      rows = refreshStatus();
      rows.forEach(function (r) { if (r.lv === "bad") bad++; else if (r.lv === "warn") warn++; });
      dlog(bad ? "warn" : "info", "диагностика", "„Провери всичко“ свърши: " + plural(bad, "проблем", "проблема") + ", " + plural(warn, "предупреждение", "предупреждения"));
      renderAllDiag();
    });
  }
  /* what the host and Vencord say that cannot be had at once: the theme file and the person's Quick CSS (counts only). Not more often than every 30 s unless forced. */
  function refreshInfo(force) {
    if (!force && Date.now() - (DG.infoAt || 0) < 30000) return;
    DG.infoAt = Date.now();
    if (host.themeInfo) {
      try {
        Promise.resolve(host.themeInfo()).then(function (info) {
          if (!started) return;
          DG.info = info || null;
          updInfo = info || updInfo;
          renderStyles(); renderStatusIfShown();
        }, function () { /* the host does not know the theme file */ });
      } catch (e) { /* ignore */ }
    }
    if (isVencordHost()) {
      quickCssInfo().then(function (q) { if (!started) return; DG.qcss = q; renderStyles(); }, function () { /* not readable */ });
    }
  }
  function renderStatusIfShown() { if (ui && ui.dx && ui.dx.S) statusSoon(); }

  /* ---------------------------------------------------------------------------------------------------------------
     The report: everything in one text for the person to copy or save and send. No messages, no names of people, servers or channels, no pictures, no
     Discord numbers; the addresses are cut to host and file name. Heavy readings (graphics, refresh rate, connection) appear only if they were made.
     Each part is also what the "Копирай" button of its card gives.
     --------------------------------------------------------------------------------------------------------------- */
  function repKv(L, pairs) { pairs.forEach(function (p) { if (p[1] !== undefined && p[1] !== null && p[1] !== "") L.push(p[0] + ": " + p[1]); }); }
  function repRes(r) { return r ? r.kind + (r.version ? " " + r.version : "") + (r.why ? " (" + r.why + ")" : "") : ""; }
  var REP = {
    status: ["Състояние", function (L) {
      var rows = DG.status || refreshStatus();
      rows.forEach(function (r) { L.push("[" + MARKS[r.lv] + "] " + r.label + ": " + r.text); });
    }],
    plugin: ["Плъгин", function (L) {
      var i = plugInfo();
      repKv(L, [["версия", VERSION],
        ["ядро", i ? i.version + " " + (i.src === "kept" ? "от GitHub (във файла има " + i.embedded + ")" : "от файла") : "без управител на ядрото"],
        ["нов код (eval)", i ? (i.canSwap ? "позволен" : "не е позволен") : ""],
        ["не тръгнали версии", i && i.bad && i.bad.length ? i.bad.join(", ") : ""],
        ["панел", (uiView || "-") + " (избран: " + uiPref + (uiTouched ? "" : ", по подразбиране") + ")" + (uiFail ? " · новият се счупи: " + uiFail : "")],
        ["бутон", btn && btn.isConnected ? "на място (" + via + ")" : "липсва"],
        ["обновяване", (upd.u ? shortLink(upd.u) : "няма адрес") + " · проверка при старт: " + (upd.a ? "да" : "не") + " · сам: " + (upd.x ? "да" : "не") + " · последна проверка: " + (upd.c ? updAgo(Date.now() - upd.c) : "никога") + " · видяна тема: " + (upd.v || "-") + " · видян плъгин: " + (upd.p || "-")],
        ["резултат (тема)", repRes(updRes)],
        ["резултат (плъгин)", repRes(plugRes)],
        ["отпечатък на кода (SHA-256)", DG.self && DG.self.sig ? DG.self.sig.slice(0, 16) : ""]]);
    }],
    theme: ["Тема", function (L) {
      var v = versionStatus(), k = (health && health.hooks) || scanHooks(), info = DG.info || (health && health.info);
      repKv(L, [["на страницата", themeOn() ? (v.themeVer || "без маркер за версия") + " (" + v.kind + ")" : "не е заредена"],
        ["списък на частите", "за тема " + HOOKS_THEME],
        ["файл", info && info.file ? info.file + " " + (info.version || "?") + (info.enabled ? " (включен)" : " (не е включен)") : ""],
        ["линкове", info && themeLinks(info).length ? themeLinks(info).map(shortLink).join(", ") : ""],
        ["части на екрана", k.present + " от " + k.total + (k.missing.length ? " · липсват: " + k.missing.map(function (x) { return x.name; }).join(", ") : "")],
        ["Lite", liteNow() ? "да" + (auto.battery ? " (батерия)" : auto.fps ? " (кадри)" : "") : "не"],
        ["Автопилот", val("autopilot") !== 1 ? "изключен" : PILOT.level ? "ниво " + PILOT_NAMES[PILOT.level] + (PILOT.why.length ? " (" + PILOT.why.join(", ") + ")" : "") : "още не е разгледал компютъра"],
        ["кадри на анимациите", (optionOf(BY_ID["anim-fps"], val("anim-fps")) || {}).label + " · екран ≈ " + cadHz() + " Hz"],
        ["схема", scheme().name + (val("cyb-scheme") === 5 ? ", нюанс " + val("cyb-hue") : "")],
        ["график и сървър", (ovlSched && ovlSched.profile ? "графикът действа" : "графикът не действа") + " · " + (ovlServer ? "правило за сървъра" : "без правило за сървъра")],
        ["избрани в панела", JSON.stringify(overrides())]]);
    }],
    env: ["Среда", function (L) {
      var e = cached("env", collectEnv, 60000);
      if (!e) { L.push("няма данни"); return; }
      repKv(L, e.app); repKv(L, e.sys); repKv(L, e.prefs);
      if (DG.gpu && DG.gpu.ok) repKv(L, [["графика", DG.gpu.renderer + (DG.gpu.soft ? " · СОФТУЕРНА" : " · хардуерна")]]);
      else if (DG.gpu) repKv(L, [["графика", "няма данни (" + (DG.gpu.why || "?") + ")"]]);
      if (DG.hz && DG.hz.ok) repKv(L, [["честота на екрана", "≈ " + DG.hz.hz + " Гц"]]);
    }],
    support: ["Поддръжка", function (L) {
      featRows().forEach(function (x) { L.push("[" + (x.ok ? "✓" : x.crit ? "✕" : "!") + "] " + x.label + " — " + x.use); });
    }],
    perf: ["Производителност", function (L) {
      var m = DG.mon || DG.monLast, a = DG.anim || snapAnims();
      if (fpsResult) L.push(fpsText(fpsResult).split("\n").filter(function (x, k) { return k !== 1 && x.indexOf("избрани в панела") !== 0; }).join("\n"));
      if (lastSample) L.push("автоматична проба: " + fmt1(lastSample.fps) + " к/с, най-слабите 5%: " + fmt1(lastSample.low));
      if (m) L.push("наблюдение на живо" + (DG.mon ? " (върви)" : " (" + (MON_STOP[m.why] || m.why) + ")") + ": средно " + fmt1(m.avg) + " к/с, най-слабите 5%: " + fmt1(m.low) + ", най-дълъг кадър " + fmt1(m.worst) + " мс, дълги задачи за 60 с: " + m.long + " (" + Math.round(m.longMs) + " мс)" + (m.heap ? ", памет на скриптовете: " + Math.round(m.heap.used / 1048576) + " от " + Math.round(m.heap.limit / 1048576) + " МБ" : "") + (m.dom ? ", елементи: " + m.dom : ""));
      if (a.ok) {
        L.push("анимации: " + a.total + " общо · вървят " + a.running + " · на пауза " + a.paused + " · на темата: вървят " + a.themeRun + ", на пауза " + a.themePaused + ", безкрайни " + a.themeInf);
        if (a.by.length) L.push(a.by.slice(0, 8).map(function (r) { return r.name + " ×" + r.n + (r.paused ? " (пауза " + r.paused + ")" : ""); }).join(", "));
      } else L.push("анимации: няма данни");
      if (!fpsResult && !lastSample && !m) L.push("още не са правени измервания на кадрите");
    }],
    styles: ["Стилове", function (L) {
      var s = cached("styles", collectStyles, 60000);
      if (!s) { L.push("няма данни"); return; }
      repKv(L, [["листове", s.sheets + " (непрочетими: " + s.blocked + ", изключени: " + s.off + ", @import: " + s.imports + ")" + (s.partial ? " · прегледът е частичен" : "")],
        ["по вид", Object.keys(s.by).map(function (k) { return (KIND_NAMES[k] || k) + " " + s.by[k]; }).join(", ")],
        ["листове с темата", String(s.themeSheets)],
        ["чужди промени на променливите", s.foreign.length ? s.foreign.map(function (x) { return x.src + ": " + x.vars.join(" "); }).join(" | ") : "няма"],
        ["сложени върху страницата", s.inline.length ? s.inline.join(" ") : "няма"],
        ["шрифтове", s.fontsOk ? s.fonts.map(function (x) { return x.fam + " " + x.loaded + "/" + (x.loaded + x.unloaded + x.loading + x.error) + (x.error ? " грешки " + x.error : ""); }).join(", ") : "няма данни"]]);
      s.list.slice(0, 20).forEach(function (r) { L.push("- " + (KIND_NAMES[r.kind] || r.kind) + (r.id ? " #" + r.id : "") + (r.href ? " " + r.href : "") + " · правила: " + (r.blocked ? "непрочетими" : r.rules) + (r.theme ? " · ТЕМАТА" : "") + (r.off ? " · изключен" : "")); });
      if (DG.qcss) repKv(L, [["Quick CSS", DG.qcss.lines + " реда · пипа " + DG.qcss.mine + " променливи на темата" + (DG.qcss.names.length ? " (" + DG.qcss.names.join(" ") + ")" : "")]]);
    }],
    net: ["Връзка", function (L) {
      var n = DG.net;
      if (!n.at) { L.push("още не е проверявана"); return; }
      Object.keys(NET_NAMES).forEach(function (k) { if (n[k]) L.push("[" + (n[k].ok === true ? "✓" : n[k].ok === false ? "✕" : "–") + "] " + NET_NAMES[k] + ": " + n[k].text + (n[k].ms ? " (" + msText(n[k].ms) + ")" : "")); });
    }],
    store: ["Настройки и съхранение", function (L) {
      var c = cached("store", collectStore, 0);
      if (!c) { L.push("няма данни"); return; }
      repKv(L, [["запазено", c.has ? plural(c.keys, "ключ", "ключа") + ", ≈ " + kbText(c.bytes) + " · избрани: " + c.items + (c.badValues ? " (невалидни: " + c.badValues + ")" : "") + (c.unknownN ? " · непознати ключове: " + c.unknownN + (c.unknown.length ? " (" + c.unknown.join(", ") + ")" : "") : "") : "още нищо" + (c.why ? " (" + c.why + ")" : "")],
        ["профили, сървъри, график", (c.profiles >= 0 ? c.profiles : "примерите") + ", " + c.servers + ", " + c.sched],
        ["в паметта", c.mem.items + " избрани, " + c.mem.profiles + " профила, " + c.mem.servers + " сървъра, " + c.mem.sched + " правила"],
        ["запазеното съвпада с паметта", c.same === null ? "има неизписани промени" : c.same ? "да" : "НЕ"]]);
    }],
    self: ["Самопроверка", function (L) {
      var t = DG.self;
      if (!t) { L.push("още не е пускана"); return; }
      t.list.forEach(function (x) { L.push("[" + (x.ok ? "✓" : "✕") + "] " + x.name + (x.ok ? "" : " — " + x.detail)); });
    }],
    log: ["Дневник (последните 40)", function (L) {
      var list = dlogBuf.slice(-40);
      if (!list.length) L.push("празен");
      list.forEach(function (x) { L.push(clockText(x.t) + " [" + x.l + "] " + x.g + ": " + x.x); });
    }],
    icon: ["Иконата в заглавната лента", function (L) { L.push(report()); }]
  };
  var REP_ORDER = ["status", "plugin", "theme", "env", "support", "perf", "styles", "net", "store", "self", "log", "icon"];
  function sectionLines(id) {
    var L = [];
    try { REP[id][1](L); } catch (x) { L.push("няма данни (" + String((x && x.message) || x).slice(0, 80) + ")"); }
    return L;
  }
  function sectionText(id) { return "CYBERNETIC " + VERSION + " · " + REP[id][0] + " · " + stampText(Date.now()) + "\n" + sectionLines(id).join("\n"); }
  function buildReport() {
    var L = [], now = new Date();
    L.push("CYBERNETIC · диагностичен доклад");
    L.push("плъгин " + VERSION + " · " + stampText(now.getTime()) + " (" + offsetText(now) + ") · " + hostKind());
    L.push("Без съобщения, имена на хора, сървъри и канали, снимки и номера от Discord. Адресите са съкратени до хост и име на файл.");
    REP_ORDER.forEach(function (id) {
      L.push("");
      L.push("== " + REP[id][0] + " ==");
      sectionLines(id).forEach(function (x) { L.push(x); });
    });
    return L.join("\n");
  }
  /* the whole log, oldest first (the card shows the last 50, the report the last 40) */
  function logText() {
    var L = ["CYBERNETIC " + VERSION + " · дневник · " + stampText(Date.now())];
    dlogBuf.forEach(function (x) { L.push(clockText(x.t) + " [" + x.l + "] " + x.g + ": " + x.x); });
    if (L.length === 1) L.push("празен");
    return L.join("\n");
  }
  /* the report as a file (a Blob and a link with a name): the name of the file, or "" when this Discord did not let it */
  function saveReport(text) {
    var name = "cybernetic-diagnostics-" + fileStamp(Date.now()) + ".txt", url = "", a;
    try {
      url = win.URL.createObjectURL(new win.Blob([text], { type: "text/plain;charset=utf-8" }));
      a = doc.createElement("a");
      a.href = url; a.download = name; a.rel = "noopener"; a.style.display = "none";
      doc.body.appendChild(a);
      a.click();
      a.remove();
      win.setTimeout(function () { try { win.URL.revokeObjectURL(url); } catch (e) { /* gone already */ } }, 4000);
      return name;
    } catch (e2) {
      dlog("warn", "доклад", "Файлът не се записа: " + String((e2 && e2.message) || e2));
      return "";
    }
  }
  /* the refresh rate of the screen, from a button or from "Провери всичко" (one measurement at a time) */
  function runHz() {
    var gen = DG.gen;
    if (DG.hzBusy) return Promise.resolve();
    DG.hzBusy = true;
    renderEnv();
    return measureHz(1000).then(function (r) {
      DG.hzBusy = false;
      if (!started || DG.gen !== gen) return;
      if (r.ok) { DG.hz = r; DG.hzWhy = ""; } else DG.hzWhy = r.why;
      dlog(r.ok ? "info" : "warn", "екран", r.ok ? "Честотата на екрана е ≈ " + r.hz + " Гц" : "Честотата на екрана не се измери (" + r.why + ")");
      renderEnv();
    });
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The cards of "Диагностика": how they are built. What they show is drawn from DG by the render functions that follow (04b). A card whose render
     throws is written to the log and the others go on: a fault in a diagnostic must never take the settings panel with it.
     --------------------------------------------------------------------------------------------------------------- */
  var LV_WORD = { ok: "наред", warn: "внимание", bad: "проблем", na: "няма данни" };
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
  function dxKv(rows, text) { var e = el("div", "cyb-ui-kv", text); rows.appendChild(e); return e; }
  function dxSmall(rows, text) { var e = el("div", "cyb-ui-small", text); rows.appendChild(e); return e; }
  function dxStat(rows) { var e = el("div", "cyb-ui-status", ""); e.setAttribute("role", "status"); rows.appendChild(e); return e; }
  function dxBtns(rows, list) { var row = el("div", "cyb-ui-btns"); list.forEach(function (b) { row.appendChild(b); }); rows.appendChild(row); return row; }
  function dxList(rows, cls) { var u = el("ul", "cyb-ui-ls" + (cls ? " " + cls : "")); rows.appendChild(u); return u; }
  function dxDl(rows) { var d = el("dl", "cyb-ui-dl"); rows.appendChild(d); return d; }
  function dxFill(dl, pairs) {
    dl.textContent = "";
    pairs.forEach(function (p) {
      if (p[1] === undefined || p[1] === null || p[1] === "") return;
      dl.appendChild(el("dt", "", p[0]));
      dl.appendChild(el("dd", "", String(p[1])));
    });
  }
  /* a folded part: <details> with a title; the box is where its content goes */
  function dxFold(rows, title) {
    var det = el("details", "cyb-ui-diag"), box = el("div", "cyb-ui-foldbox");
    det.appendChild(el("summary", "", title));
    det.appendChild(box);
    rows.appendChild(det);
    return { det: det, box: box };
  }
  function dxTable(rows, heads, cls) {
    var t = el("table", "cyb-ui-tbl" + (cls ? " " + cls : "")), head = el("thead"), tr = el("tr"), body = el("tbody");
    heads.forEach(function (h) { var c = el("th", "", h); c.scope = "col"; tr.appendChild(c); });
    head.appendChild(tr); t.appendChild(head); t.appendChild(body);
    rows.appendChild(t);
    return { table: t, body: body };
  }
  /* a line of a list: a mark (✓ ! ✕ –, which says it without colour) and a text; a word for screen readers in front of the text */
  function dxLine(list, lv, text) {
    var li = el("li", "cyb-ui-ln lv-" + lv), m = el("span", "cyb-ui-sm", MARKS[lv] || "–"), t = el("span", "cyb-ui-lt");
    m.setAttribute("aria-hidden", "true");
    t.appendChild(el("span", "cyb-ui-vh", (LV_WORD[lv] || "") + ": "));
    t.appendChild(doc.createTextNode(text));
    li.appendChild(m); li.appendChild(t);
    list.appendChild(li);
    return li;
  }
  /* to the card of another group (the one the "Виж" button names): its category in the new panel, its fold in the old one */
  function goGroup(key) {
    if (!ui || !ui.groups || !ui.groups[key] || !revealGroup(key)) return;
    win.setTimeout(function () {
      try { if (started && ui && ui.groups[key]) ui.groups[key].scrollIntoView({ block: "start" }); } catch (e) { /* it is in view anyway */ }
    }, 0);
  }
  function ltOk() {
    try { return !!(win.PerformanceObserver && win.PerformanceObserver.supportedEntryTypes && win.PerformanceObserver.supportedEntryTypes.indexOf("longtask") !== -1); } catch (e) { return false; }
  }
  function mbText(n) { return n >= 10485760 ? Math.round(n / 1048576) + " МБ" : fmt1(n / 1048576) + " МБ"; }

  /* ---- S: the table of states ---- */
  function buildStatusTool(rows) {
    var d = ui.dx.S = { sig: "" };
    d.sum = dxStat(rows);
    d.list = dxList(rows, "cyb-ui-sl");
    d.run = chip("Провери всичко", guard("проверка", checkAll));
    d.copy = copyChip("Копирай доклада", function () { return dtry("доклад", buildReport, "докладът не се получи: виж дневника"); });
    dxBtns(rows, [d.run, d.copy]);
    dxSmall(rows, "„Провери всичко“ пуска наведнъж проверките на темата, на средата, на стиловете, на настройките и самопроверката, мери честотата на екрана и пита адресите на обновяването (до 1 МБ от GitHub и Google). Докладът не съдържа съобщения и имена.");
    onShown("S", function () { statusSoon(); });
    renderStatus();
  }

  /* ---- T: the frame test (it was part of the theme check) and the live monitor with the animations ---- */
  function buildLiveTool(rows) {
    var d = ui.dx.T = {};
    rows.appendChild(el("hr", "cyb-ui-hr"));
    dxKv(rows, "Наблюдение на живо");
    dxSmall(rows, "Следи кадрите, заетостта и паметта, докато работиш или играеш. Върви само докато гледаш тази карта и спира само след 10 минути. Нищо не се записва на диска.");
    d.start = chip("Пусни наблюдението", guard("монитор", monStart));
    d.stop = chip("Спри", guard("монитор", function () { monStop("stop"); }));
    dxBtns(rows, [d.start, d.stop]);
    d.stat = dxStat(rows);
    d.svg = svgEl("svg", { viewBox: "0 0 240 54", "class": "cyb-ui-spark", role: "img", "aria-label": "Кадри в секунда по секунди", preserveAspectRatio: "none" });
    d.g60 = svgEl("line", { "class": "cyb-ui-sg", x1: "0", x2: "240", y1: "0", y2: "0" });
    d.g30 = svgEl("line", { "class": "cyb-ui-sg", x1: "0", x2: "240", y1: "0", y2: "0" });
    d.line = svgEl("polyline", { "class": "cyb-ui-sp", points: "" });
    d.svg.appendChild(d.g60); d.svg.appendChild(d.g30); d.svg.appendChild(d.line);
    rows.appendChild(d.svg);
    d.cap = dxSmall(rows, "Линията е кадрите в секунда за последната минута; пунктираните са 60 и 30.");
    d.dl = dxDl(rows);
    rows.appendChild(el("hr", "cyb-ui-hr"));
    dxKv(rows, "Анимации");
    dxSmall(rows, "Колко анимации вървят на страницата и кои са на темата (имената им започват с cyb-). При Lite или „намалено движение“ анимациите на темата трябва да са спрени.");
    d.animBtn = chip("Преброй сега", guard("анимации", function () { DG.anim = snapAnims(); renderLive(); statusSoon(); }));
    dxBtns(rows, [d.animBtn]);
    d.animStat = dxStat(rows);
    d.animTbl = dxTable(rows, ["анимация", "брой", "вървят", "пауза", "безкр."]);
    onShown("T", function () { renderLive(); });
    renderLive();
  }

  /* ---- U: themes and styles ---- */
  function buildStylesTool(rows) {
    var d = ui.dx.U = {}, f;
    d.stat = dxStat(rows);
    d.list = dxList(rows);
    d.rescan = chip("Прегледай отново", guard("стилове", function () {
      DG.styles = dtry("стилове", collectStyles, null);
      refreshInfo(true);
      renderStyles();
      statusSoon();
    }));
    d.copy = copyChip("Копирай", function () { return sectionText("styles"); });
    dxBtns(rows, [d.rescan, d.copy]);
    f = dxFold(rows, "Листове със стилове на страницата");
    d.tbl = dxTable(f.box, ["вид", "източник", "правила", "бележка"], "cyb-ui-tbl-l");
    dxKv(rows, "Шрифтове на темата");
    d.fonts = dxList(rows);
    onShown("U", function () {
      if (!DG.styles) { DG.styles = dtry("стилове", collectStyles, null); refreshInfo(); }
      renderStyles();
    });
    renderStyles();
  }

  /* ---- V: environment and support ---- */
  function buildEnvTool(rows) {
    var d = ui.dx.V = {}, f;
    d.stat = dxStat(rows);
    dxKv(rows, "Discord и мод");
    d.app = dxDl(rows);
    dxKv(rows, "Компютър и прозорец");
    d.sys = dxDl(rows);
    f = dxFold(rows, "Настройки на системата, които темата уважава");
    d.prefs = dxDl(f.box);
    dxKv(rows, "Какво поддържа този Discord");
    d.feat = dxList(rows);
    dxKv(rows, "Графика и екран");
    dxSmall(rows, "Софтуерна графика (без видеокарта) сама обяснява бавните кадри. Честотата на екрана показва колко кадъра в секунда са възможни най-много.");
    d.gpu = dxStat(rows);
    d.hz = dxStat(rows);
    d.gpuBtn = chip("Провери графиката", guard("графика", function () {
      DG.gpu = dtry("графика", probeGpu, null);
      if (DG.gpu) dlog(DG.gpu.ok && !DG.gpu.soft ? "info" : "warn", "графика", DG.gpu.ok ? DG.gpu.renderer + (DG.gpu.soft ? " (софтуерна)" : "") : "не се чете (" + DG.gpu.why + ")");
      renderEnv(); statusSoon();
    }));
    d.hzBtn = chip("Измери честотата на екрана (1 с)", guard("екран", runHz));
    d.refresh = chip("Прочети отново", guard("среда", function () {
      DG.env = dtry("среда", collectEnv, null);
      refreshInfo(true);
      renderEnv(); statusSoon();
    }));
    d.copy = copyChip("Копирай", function () { return sectionText("env") + "\n\n" + sectionText("support"); });
    dxBtns(rows, [d.gpuBtn, d.hzBtn, d.refresh, d.copy]);
    onShown("V", function () {
      if (!DG.env) DG.env = dtry("среда", collectEnv, null);
      renderEnv();
    });
    renderEnv();
  }

  /* ---- W: the connection ---- */
  function buildNetTool(rows) {
    var d = ui.dx.W = { rows: {} }, ul = dxList(rows, "cyb-ui-nl");
    ul.setAttribute("aria-live", "polite");
    Object.keys(NET_NAMES).forEach(function (k) {
      var li = el("li", "cyb-ui-ln lv-na"), mark = el("span", "cyb-ui-sm", "–"), body = el("span", "cyb-ui-lt"), text = el("span", "cyb-ui-ld", "Още не е проверявано."),
          b = chip("Провери", guard("връзка", function () { netRun([k]); }));
      mark.setAttribute("aria-hidden", "true");
      body.appendChild(el("b", "", NET_NAMES[k] + " "));
      body.appendChild(text);
      li.appendChild(mark); li.appendChild(body); li.appendChild(b);
      ul.appendChild(li);
      d.rows[k] = { li: li, mark: mark, text: text, btn: b };
    });
    d.all = chip("Провери всичко", guard("връзка", function () { netRun(["theme", "core", "fonts"]); }));
    d.copy = copyChip("Копирай", function () { return sectionText("net"); });
    dxBtns(rows, [d.all, d.copy]);
    d.addr = dxSmall(rows, "");
    renderNet();
  }

  /* ---- X: settings and storage ---- */
  function buildStoreTool(rows) {
    var d = ui.dx.X = {};
    d.stat = dxStat(rows);
    dxKv(rows, "Запазено на диска");
    d.dl = dxDl(rows);
    dxKv(rows, "Ядро на плъгина");
    d.core = dxDl(rows);
    d.read = chip("Прочети отново", guard("съхранение", function () { DG.store = dtry("съхранение", collectStore, null); renderStore(); statusSoon(); }));
    d.copy = copyChip("Копирай", function () { return sectionText("store") + "\n\n" + sectionText("plugin"); });
    dxBtns(rows, [d.read, d.copy]);
    onShown("X", function () { DG.store = dtry("съхранение", collectStore, null); renderStore(); });
    renderStore();
  }

  /* ---- Y: the self-test ---- */
  function buildSelfTool(rows) {
    var d = ui.dx.Y = {};
    d.run = chip("Пусни проверките", guard("самопроверка", function () {
      DG.self = dtry("самопроверка", runSelfTest, null);
      if (DG.self) dlog(DG.self.fail ? "warn" : "info", "самопроверка", DG.self.fail ? DG.self.fail + " от " + (DG.self.pass + DG.self.fail) + " проверки не минаха" : "всички " + DG.self.pass + " проверки минаха (" + Math.round(DG.self.ms) + " мс)");
      renderSelf(); statusSoon();
    }));
    d.copy = copyChip("Копирай", function () { return sectionText("self"); });
    dxBtns(rows, [d.run, d.copy]);
    d.stat = dxStat(rows);
    d.list = dxList(rows);
    d.sig = dxSmall(rows, "");
    onShown("Y", function () { renderSelf(); });
    renderSelf();
  }

  /* ---- Z: the log, and the report to send ---- */
  function buildLogTool(rows) {
    var d = ui.dx.Z = { filter: "all" }, fr = el("div", "cyb-ui-btns");
    d.cnt = dxStat(rows);
    fr.setAttribute("role", "group"); fr.setAttribute("aria-label", "Какво показва дневникът");
    d.fAll = el("button", "cyb-ui-chip", "Всичко"); d.fWarn = el("button", "cyb-ui-chip", "Само предупреждения и грешки");
    [[d.fAll, "all"], [d.fWarn, "warn"]].forEach(function (p) {
      p[0].type = "button";
      p[0].addEventListener("click", guard("дневник", function () { d.filter = p[1]; renderLog(); }));
      fr.appendChild(p[0]);
    });
    rows.appendChild(fr);
    d.list = el("ol", "cyb-ui-log");
    rows.appendChild(d.list);
    d.clear = chip("Изчисти дневника", guard("дневник", function () { dlogBuf = []; dlogLast = {}; dlog("info", "дневник", "Дневникът е изчистен"); renderLog(); statusSoon(); }));
    d.copy = copyChip("Копирай дневника", function () { return logText(); });
    dxBtns(rows, [d.clear, d.copy]);
    dxSmall(rows, "Дневникът е само в паметта и изчезва при рестарт. В него има какво е правил плъгинът, не и какво пишеш в Discord.");

    rows.appendChild(el("hr", "cyb-ui-hr"));
    dxKv(rows, "Доклад за изпращане");
    dxSmall(rows, "Събира всичко от тази категория в един текст: състояние, плъгин, тема, среда, стилове, връзка, настройки, самопроверка, дневник и иконата в заглавната лента. Без съобщения, имена на хора, сървъри и канали, снимки и номера от Discord. Адресите са съкратени.");
    d.area = readArea("Диагностичен доклад", 12);
    d.area.hidden = true;
    d.make = chip("Направи доклада", guard("доклад", function () {
      d.area.value = buildReport();
      d.area.hidden = false;
      setStatus(d.rep, "Готово: " + d.area.value.split("\n").length + " реда. Копирай го или го запази като файл.", "ok");
    }));
    d.repCopy = copyChip("Копирай доклада", function () { return d.area.value || dtry("доклад", buildReport, "докладът не се получи"); }, d.area);
    d.save = chip("Запази като файл", guard("доклад", function () {
      var name = saveReport(d.area.value || buildReport());
      setStatus(d.rep, name ? "Подадох файла „" + name + "“ за запис. Ако не го намериш (папка „Изтегляния“), ползвай „Копирай доклада“." : "Този Discord не позволи запис на файл. Ползвай „Копирай доклада“.", name ? "ok" : "bad");
    }));
    dxBtns(rows, [d.make, d.repCopy, d.save]);
    d.rep = dxStat(rows);
    rows.appendChild(d.area);
    onShown("Z", function () { renderLog(); });
    renderLog();
  }

  /* a card of the diagnostics that does not build says so in the card and in the log; the panel and the other cards go on */
  function safeCard(key, rows, fn) {
    try { fn(rows); } catch (e) {
      var m = String((e && e.message) || e);
      if (ui && ui.dx) delete ui.dx[key];
      dlog("error", "карта", "Картата " + key + " не се построи: " + m, "build:" + key);
      rows.appendChild(el("div", "cyb-ui-small", "Тази част не се построи (" + clip(m, 90) + "). Останалото в панела работи; причината е записана в дневника."));
    }
  }
  /* the tools of the new groups S to Z; a name that is not one of theirs is not their business */
  function buildDiagTool(tool, rows) {
    if (tool === "dstatus") safeCard("S", rows, buildStatusTool);
    else if (tool === "dperf") { buildFpsPart(rows); safeCard("T", rows, buildLiveTool); }
    else if (tool === "dstyles") safeCard("U", rows, buildStylesTool);
    else if (tool === "denv") safeCard("V", rows, buildEnvTool);
    else if (tool === "dnet") safeCard("W", rows, buildNetTool);
    else if (tool === "dstore") safeCard("X", rows, buildStoreTool);
    else if (tool === "dself") safeCard("Y", rows, buildSelfTool);
    else if (tool === "dlog") safeCard("Z", rows, buildLogTool);
  }

  /* ---------------------------------------------------------------------------------------------------------------
     What the cards show: each function brings one card up to date from DG (the state the collectors and the tests left). They do nothing when the card
     is not built, and they change the DOM only where the text changed, so a button that has the focus keeps it.
     --------------------------------------------------------------------------------------------------------------- */
  function renderStatus() {
    var d = ui && ui.dx && ui.dx.S, rows = DG.status, bad = 0, warn = 0, parts = [], sig;
    if (!d) return;
    d.run.disabled = !!DG.run;
    setText(d.run, DG.run ? "Проверявам…" : "Провери всичко");
    if (!rows) {
      setStatus(d.sum, DG.run ? "Проверявам…" : "Още не е броено. Натисни „Провери всичко“.", "");
      return;
    }
    rows.forEach(function (r) { if (r.lv === "bad") bad++; else if (r.lv === "warn") warn++; });
    if (bad) parts.push(plural(bad, "проблем", "проблема"));
    if (warn) parts.push(plural(warn, "предупреждение", "предупреждения"));
    setStatus(d.sum, parts.length ? parts.join(" и ") + ": виж редовете с ✕ и !." : "Всичко е наред.", parts.length ? "bad" : "ok");
    sig = rows.map(function (r) { return r.id + "|" + r.lv + "|" + r.text + "|" + r.go; }).join("\n");
    if (sig === d.sig) return;
    d.sig = sig;
    d.list.textContent = "";
    rows.forEach(function (r) {
      var li = el("li", "cyb-ui-sr lv-" + r.lv), m = el("span", "cyb-ui-sm", MARKS[r.lv] || "–"), b = el("span", "cyb-ui-sb"), go;
      m.setAttribute("aria-hidden", "true");
      b.appendChild(el("span", "cyb-ui-vh", (LV_WORD[r.lv] || "") + ": "));
      b.appendChild(el("b", "cyb-ui-sn", r.label + " "));
      b.appendChild(doc.createTextNode(r.text));
      li.appendChild(m); li.appendChild(b);
      if (r.go && ui.groups[r.go]) {
        go = chip("Виж", guard("преход", function () { goGroup(r.go); }));
        go.className += " cyb-ui-go";
        go.setAttribute("aria-label", "Виж: " + r.label);
        li.appendChild(go);
      }
      d.list.appendChild(li);
    });
  }

  function sparkY(v, top) { return (52 - Math.min(Math.max(v, 0), top) / top * 50).toFixed(1); }
  function renderLive() {
    var d = ui && ui.dx && ui.dx.T, m = DG.mon, last = DG.monLast, src = m || last, a = (m && m.anim) || DG.anim, hist = src ? src.hist : [], top = 60, hi = 0, lo = 0, pts = [], i;
    if (!d) return;
    d.start.hidden = !!m;
    d.stop.hidden = !m;
    if (m) setStatus(d.stat, m.avg ? "Върви: " + fmt1(m.fps) + " к/с сега, " + fmt1(m.avg) + " средно за последните 10 с." : "Върви. Събирам кадри…", "");
    else if (last) setStatus(d.stat, last.avg ? "Спряно (" + (MON_STOP[last.why] || last.why) + ", " + updAgo(Date.now() - last.at) + "). Средно " + fmt1(last.avg) + " к/с за последните 10 с." : "Спряно (" + (MON_STOP[last.why] || last.why) + ") преди да събере кадри.", "");
    else setStatus(d.stat, "Още не е пускано.", "");
    dxFill(d.dl, src && src.avg ? [
      ["Кадри сега / средно (10 с)", fmt1(src.fps) + " / " + fmt1(src.avg) + " к/с"],
      ["Най-слабите 5% от кадрите", fmt1(src.low) + " к/с"],
      ["Най-дълъг кадър", fmt1(src.worst) + " мс (при 60 к/с кадърът е 16.7 мс)"],
      ["Дълги задачи за последната минута", ltOk() ? src.long + (src.long ? " (общо " + Math.round(src.longMs) + " мс)" : " — нищо не е блокирало страницата") : "този Discord не ги отчита"],
      ["Памет на скриптовете", src.heap ? mbText(src.heap.used) + " от " + mbText(src.heap.limit) : "този Discord не я дава"],
      ["Елементи в страницата", src.dom ? String(src.dom) : ""]
    ] : []);
    for (i = 0; i < hist.length; i++) { if (hist[i] > hi) hi = hist[i]; if (!i || hist[i] < lo) lo = hist[i]; }
    if (hi > 60) top = Math.ceil(hi / 30) * 30;
    for (i = 0; i < hist.length; i++) pts.push((i * 240 / 59).toFixed(1) + "," + sparkY(hist[i], top));
    d.line.setAttribute("points", hist.length > 1 ? pts.join(" ") : "");
    d.g60.setAttribute("y1", sparkY(60, top)); d.g60.setAttribute("y2", sparkY(60, top));
    d.g30.setAttribute("y1", sparkY(30, top)); d.g30.setAttribute("y2", sparkY(30, top));
    d.svg.setAttribute("aria-label", hist.length > 1 ? "Кадри в секунда за последните " + hist.length + " секунди: от " + fmt1(lo) + " до " + fmt1(hi) : "Още няма данни за кадрите");
    if (hist.length) d.svg.removeAttribute("hidden"); else d.svg.setAttribute("hidden", "");        /* an SVG element has no .hidden: the attribute is what the panel's rule reads */
    d.cap.hidden = !hist.length;

    if (!a) setStatus(d.animStat, "Още не е броено: натисни „Преброй сега“.", "");
    else if (!a.ok) setStatus(d.animStat, "Този Discord не дава списък на анимациите.", "bad");
    else setStatus(d.animStat, a.total + " анимации на страницата: вървят " + a.running + ", на пауза " + a.paused + ". На темата: вървят " + a.themeRun + " (безкрайни: " + a.themeInfRun + "), на пауза " + a.themePaused + ". Преходи: " + a.trans + ", други: " + a.other + ".", "");
    d.animTbl.body.textContent = "";
    (a && a.ok ? a.by : []).slice(0, 16).forEach(function (r) {
      var tr = el("tr"), th = el("th", "", r.name);
      th.scope = "row";
      tr.appendChild(th);
      tr.appendChild(el("td", "", String(r.n)));
      tr.appendChild(el("td", "", String(r.run)));
      tr.appendChild(el("td", "", String(r.paused)));
      tr.appendChild(el("td", "", r.inf ? "∞" : ""));
      d.animTbl.body.appendChild(tr);
    });
    d.animTbl.table.hidden = !(a && a.ok && a.by.length);
  }

  function renderStyles() {
    var d = ui && ui.dx && ui.dx.U, s = DG.styles, info, q = DG.qcss, links, finds = [], probs = 0;
    if (!d) return;
    d.list.textContent = "";
    d.tbl.body.textContent = "";
    d.fonts.textContent = "";
    if (!s) { setStatus(d.stat, "Още не е прегледано. Натисни „Прегледай отново“.", ""); return; }
    info = DG.info || (health && health.info);
    links = themeLinks(info);
    setStatus(d.stat, s.sheets + " листа със стилове · " + (!s.themeSheets && s.blocked && themeOn() ? "листът на темата не се чете" : "темата е заредена " + s.themeSheets + (s.themeSheets === 1 ? " път" : " пъти")) + " · прегледано за " + msText(s.ms), s.themeSheets > 1 ? "bad" : "");
    if (s.themeSheets > 1) finds.push(["bad", "Темата е заредена " + s.themeSheets + " пъти: с файл и с линк, или два файла. Остави само един източник."]);
    if (themeOn() && s.themeSheets === 0) finds.push(["warn", s.blocked ? "Темата работи, но не мога да прочета листа ѝ (" + plural(s.blocked, "лист е непрочетим", "листа са непрочетими") + "): не мога да проверя дали нещо ѝ пречи." : "Темата работи, но не намирам листа ѝ."]);
    s.foreign.forEach(function (f) {
      finds.push(["warn", "„" + f.src + "“ (" + (KIND_NAMES[f.kind] || f.kind) + ") сменя променливи на темата или на панела: " + f.vars.join(", ") + (f.n > f.vars.length ? " и още " + (f.n - f.vars.length) : "") + (f.important ? " (" + f.important + " с !important)" : "") + ". Настройките на панела може да не го надвият."]);
    });
    if (s.inline.length) finds.push(["warn", "Върху самата страница има сложени променливи на темата (" + s.inline.join(", ") + "): плъгинът не го прави, значи е друг плъгин или скрипт."]);
    if (info && info.file) finds.push([info.enabled ? "ok" : "warn", "Файл на темата: " + info.file + (info.version ? " " + info.version : "") + (info.enabled ? " (включен)" : " (има го в папката, но не е включен)")]);
    links.forEach(function (u) { finds.push([pageLink(u) ? "bad" : "ok", "Линк в Online Themes: " + shortLink(u) + (pageLink(u) ? " — това е страница в GitHub, не самият файл (трябва „Raw“)" : "")]); });
    if (info && info.file && info.enabled && links.length) finds.push(["bad", "Темата е включена два пъти: като файл и като линк. Остави само единия."]);
    if (q) finds.push([q.mine ? "warn" : "ok", "Quick CSS: " + plural(q.lines, "ред", "реда") + (q.mine ? ", пипа " + plural(q.mine, "променлива на темата", "променливи на темата") + " (" + q.names.join(", ") + ")" : ", не пипа променливите на темата")]);
    if (s.blocked) finds.push(["na", plural(s.blocked, "лист не може да се чете", "листа не могат да се четат") + " (чужд адрес без разрешение): не виждам какво правят."]);
    if (s.partial) finds.push(["na", "Прегледът е частичен: има твърде много правила."]);
    finds.forEach(function (f) { if (f[0] === "warn" || f[0] === "bad") probs++; });
    if (!probs) dxLine(d.list, "ok", "Нищо не пречи на темата.");
    finds.forEach(function (f) { dxLine(d.list, f[0], f[1]); });

    s.list.forEach(function (r) {
      var tr = el("tr"), notes = [];
      if (r.theme) notes.push("ТЕМАТА");
      if (r.off) notes.push("изключен");
      if (r.blocked) notes.push("непрочетим");
      if (r.imp) notes.push("от @import");
      tr.appendChild(el("td", "", KIND_NAMES[r.kind] || r.kind));
      tr.appendChild(el("td", "", r.id ? "#" + r.id : r.href || "—"));
      tr.appendChild(el("td", "", r.blocked ? "—" : String(r.rules)));
      tr.appendChild(el("td", "", notes.join(", ")));
      d.tbl.body.appendChild(tr);
    });
    if (!s.fontsOk) dxLine(d.fonts, "na", "Този Discord не дава списък на шрифтовете.");
    else s.fonts.forEach(function (f) {
      var tot = f.loaded + f.unloaded + f.loading + f.error;
      if (!tot) dxLine(d.fonts, "na", f.fam + ": няма заявен шрифт (още не е нужен или не е стигнал до страницата)");
      else if (f.error) dxLine(d.fonts, "bad", f.fam + ": " + f.error + " от " + tot + " не се заредиха (няма връзка с Google Fonts или са блокирани). Темата ползва шрифт на системата.");
      else if (f.loading) dxLine(d.fonts, "warn", f.fam + ": още се зарежда (" + f.loading + " от " + tot + ")");
      else if (f.loaded) dxLine(d.fonts, "ok", f.fam + ": заредени " + f.loaded + " от " + tot + " (останалите още не са нужни)");
      else dxLine(d.fonts, "na", f.fam + ": заявен, но още не е нужен на този екран");
    });
  }

  function hzWhyText(w) { return w === "background" ? "прозорецът е на заден план" : w === "few" ? "кадрите бяха твърде малко (прозорецът на заден план ли е?)" : w === "cancel" ? "прекъснато" : String(w || "?"); }
  function renderEnv() {
    var d = ui && ui.dx && ui.dx.V, e = DG.env, g = DG.gpu;
    if (!d) return;
    if (e) {
      dxFill(d.app, e.app); dxFill(d.sys, e.sys); dxFill(d.prefs, e.prefs);
      setStatus(d.stat, "Прочетено " + updAgo(Date.now() - e.at) + ".", "");
    } else {
      d.app.textContent = ""; d.sys.textContent = ""; d.prefs.textContent = "";
      setStatus(d.stat, "Още не е прочетено. Натисни „Прочети отново“.", "");
    }
    d.feat.textContent = "";
    featRows().forEach(function (x) { dxLine(d.feat, x.ok ? "ok" : x.crit ? "bad" : "warn", x.label + " — " + x.use + (x.ok ? "" : " (липсва)")); });
    if (!g) setStatus(d.gpu, "Графика: още не е проверена.", "");
    else if (g.ok) setStatus(d.gpu, "Графика: " + g.renderer + (g.soft ? " — СОФТУЕРНА: няма видеокарта, ще е бавно." : " — хардуерна."), g.soft ? "bad" : "ok");
    else setStatus(d.gpu, "Графика: не се чете (" + (g.why || "?") + ").", "bad");
    if (DG.hzBusy) setStatus(d.hz, "Честота на екрана: мери се…", "");
    else if (DG.hz) setStatus(d.hz, "Честота на екрана: ≈ " + DG.hz.hz + " Гц (измерено " + updAgo(Date.now() - DG.hz.at) + ").", "");
    else if (DG.hzWhy) setStatus(d.hz, "Честота на екрана: не се измери — " + hzWhyText(DG.hzWhy) + ".", "bad");
    else setStatus(d.hz, "Честота на екрана: още не е измерена.", "");
    d.hzBtn.disabled = !!DG.hzBusy;
  }

  function renderNet() {
    var d = ui && ui.dx && ui.dx.W, busyAny = false;
    if (!d) return;
    Object.keys(NET_NAMES).forEach(function (k) {
      var row = d.rows[k], r = DG.net[k], busy = !!(DG.net.busy && DG.net.busy[k]), lv = busy || !r ? "na" : r.ok === true ? "ok" : r.ok === false ? "bad" : "na", cn = "cyb-ui-ln lv-" + lv;
      if (busy) busyAny = true;
      if (row.li.className !== cn) row.li.className = cn;
      setText(row.mark, busy ? "…" : MARKS[lv]);
      setText(row.text, busy ? "Проверявам…" : !r ? "Още не е проверявано." : r.text + (r.ms ? " (" + msText(r.ms) + ")" : ""));
      row.btn.disabled = busy;
    });
    d.all.disabled = busyAny;
    setText(d.addr, "Адрес на обновяването: " + (upd.u ? shortLink(upd.u) : "не е зададен") + " · ядро: " + shortLink(PLUG_URL) + (DG.net.at ? " · последна проверка " + updAgo(Date.now() - DG.net.at) : ""));
  }

  function renderStore() {
    var d = ui && ui.dx && ui.dx.X, c = DG.store, i = plugInfo();
    if (!d) return;
    if (!c) { setStatus(d.stat, "Още не е прочетено.", ""); d.dl.textContent = ""; }
    else {
      if (!c.has && c.why) setStatus(d.stat, "Не мога да прочета запазеното (" + c.why + ").", "bad");
      else if (!c.has) setStatus(d.stat, "Още нищо не е запазено: всичко е по подразбиране.", "ok");
      else if (c.same === false) setStatus(d.stat, "Запазеното на диска не съвпада с това, което плъгинът държи в паметта.", "bad");
      else if (c.badValues) setStatus(d.stat, c.badValues + " запазени стойности не са валидни и се пропускат.", "bad");
      else setStatus(d.stat, "Запазеното е в ред.", "ok");
      dxFill(d.dl, c.has ? [
        ["Запазено", plural(c.keys, "ключ", "ключа") + ", ≈ " + kbText(c.bytes)],
        ["Избрани настройки", c.items + (c.badValues ? " (невалидни: " + c.badValues + ")" : "")],
        ["Непознати ключове", c.unknownN ? c.unknownN + (c.unknown.length ? " (" + c.unknown.join(", ") + ")" : "") : "няма"],
        ["Профили", c.profiles >= 0 ? String(c.profiles) : "още не са пипани: важат примерите"],
        ["Правила за сървъри", String(c.servers)],
        ["График", c.sched + " правила"],
        ["Адрес за обновяване", c.hasUpd ? "запазен" : "няма"],
        ["Избран панел", c.ui === "new" ? "нов" : c.ui === "classic" ? "класически" : "не е избиран"],
        ["Съвпада с паметта", c.same === null ? "има още неизписани промени" : c.same ? "да" : "НЕ"]
      ] : [["Запазено", "нищо"], ["В паметта", c.mem.items + " избрани, " + c.mem.profiles + " профила, " + c.mem.servers + " сървъра, " + c.mem.sched + " правила"]]);
    }
    dxFill(d.core, i ? [
      ["Работи ядро", i.version + (i.src === "kept" ? " (свалено от GitHub)" : " (от файла на плъгина)")],
      ["Във файла на плъгина", i.embedded],
      ["Запазено от GitHub", i.kept || "няма"],
      ["Нов код (eval)", i.canSwap ? "позволен" : "не е позволен: плъгинът се сменя на ръка"],
      ["Не тръгнали версии", i.bad && i.bad.length ? i.bad.join(", ") : "няма"],
      ["Интерфейс на ядрото", String(i.api)]
    ] : [["Управител на ядрото", "няма: плъгинът е пуснат без него"]]);
  }

  function renderSelf() {
    var d = ui && ui.dx && ui.dx.Y, t = DG.self;
    if (!d) return;
    d.list.textContent = "";
    if (!t) { setStatus(d.stat, "Още не е пускана. Натисни „Пусни проверките“ (отнема под секунда).", ""); setText(d.sig, ""); return; }
    setStatus(d.stat, t.fail ? t.fail + " от " + (t.pass + t.fail) + " проверки не минаха." : "Всички " + t.pass + " проверки минаха (" + Math.round(t.ms) + " мс).", t.fail ? "bad" : "ok");
    t.list.forEach(function (x) { dxLine(d.list, x.ok ? "ok" : "bad", x.name + (x.ok ? "" : " — " + x.detail)); });
    setText(d.sig, t.sig ? "Отпечатък на кода, който работи сега: " + t.sig.slice(0, 16) + ". При една и съща версия на ядрото трябва да е същият на всеки компютър." : "");
  }

  function renderLog() {
    var d = ui && ui.dx && ui.dx.Z, c = logCounts(), shown = 0, i, e, li;
    if (!d) return;
    setStatus(d.cnt, plural(dlogBuf.length, "събитие", "събития") + ": " + plural(c.error, "грешка", "грешки") + ", " + plural(c.warn, "предупреждение", "предупреждения") + ".", c.error || c.warn ? "bad" : "");
    d.fAll.setAttribute("aria-pressed", d.filter === "all" ? "true" : "false");
    d.fWarn.setAttribute("aria-pressed", d.filter === "warn" ? "true" : "false");
    d.list.textContent = "";
    for (i = dlogBuf.length - 1; i >= 0 && shown < 50; i--) {
      e = dlogBuf[i];
      if (d.filter === "warn" && e.l === "info") continue;
      li = el("li", "cyb-ui-lg lg-" + e.l);
      li.appendChild(el("span", "cyb-ui-lgt", clockText(e.t)));
      li.appendChild(el("span", "cyb-ui-lgg", e.g));
      li.appendChild(el("span", "cyb-ui-lgx", (e.l === "error" ? "✕ " : e.l === "warn" ? "! " : "") + e.x));
      d.list.appendChild(li);
      shown++;
    }
    if (!shown) d.list.appendChild(el("li", "cyb-ui-lg0", d.filter === "warn" ? "Няма предупреждения и грешки." : "Дневникът е празен."));
  }

  function renderAllDiag() {
    [renderStatus, renderLive, renderStyles, renderEnv, renderNet, renderStore, renderSelf, renderLog].forEach(function (fn) {
      try { fn(); } catch (e) { dlog("error", "карта", fn.name + ": " + String((e && e.message) || e), "render:" + fn.name); }
    });
  }

  /* ---------------------------------------------------------------------------------------------------------------
     How the diagnostics live with the plugin: they start with it, notice what changes by itself (the theme going away, the button moving, an error of the
     plugin's own code), and stop with it, leaving no timer and no listener behind.
     --------------------------------------------------------------------------------------------------------------- */
  function baseName(u) { return String(u || "").replace(/[?#].*$/, "").split(/[\/\\]/).pop(); }
  /* an error that the page throws counts only if it is in this plugin's code (its file or its stack says so): Discord's and the other plugins' own are not ours to log */
  function onDiagError(ev) {
    var f = "", st = "", m = "";
    try { f = String(ev.filename || ""); st = String((ev.error && ev.error.stack) || ""); m = String(ev.message || (ev.error && ev.error.message) || ""); } catch (e) { return; }
    if (!/cybernetic/i.test(f + " " + st)) return;
    dlog("error", "изключение", clip(m, 160) + (f ? " · " + baseName(f) : ""), "err:" + m);
  }
  function onDiagReject(ev) {
    var r = null, m = "", st = "";
    try { r = ev.reason; m = String((r && r.message) || r || ""); st = String((r && r.stack) || ""); } catch (e) { return; }
    if (!/cybernetic/i.test(m + " " + st)) return;
    dlog("error", "обещание", clip(m, 160), "rej:" + m);
  }
  function diagStart() {
    try {
      win.addEventListener("error", onDiagError);
      win.addEventListener("unhandledrejection", onDiagReject);
      DG.errOn = true;
    } catch (e) { DG.errOn = false; }
    DW.theme = null; DW.ver = ""; DW.via = null;
    dlog("info", "старт", "Плъгин " + VERSION + " · " + hostKind() + " · панел: " + uiPref);
  }
  /* once a second, from ensure(): what changed by itself since the last look */
  function diagWatch() {
    var on = !!themeOn(), ver = on ? String(themeVersion() || "") : "", where = btn && btn.isConnected ? via + (floating ? " (плаващ)" : "") : "липсва";
    if (DW.theme === null) dlog(on ? "info" : "warn", "тема", on ? "Темата е заредена" + (ver ? " (" + ver + ")" : "") : "Темата не е заредена");
    else if (on !== DW.theme) dlog(on ? "info" : "warn", "тема", on ? "Темата се зареди" + (ver ? " (" + ver + ")" : "") : "Темата изчезна от страницата");
    else if (on && ver !== DW.ver) dlog("info", "тема", "Версията на темата е " + (ver || "без маркер") + " (беше " + (DW.ver || "без маркер") + ")");
    DW.theme = on; DW.ver = ver;
    if (where === "липсва" && Date.now() - startedAt < 4000) return;       /* the first seconds: the title bar may still be building */
    if (DW.via !== where) {
      dlog(where === "липсва" ? "warn" : "info", "бутон", "Бутонът: " + (where === "липсва" ? "няма го в заглавната лента" : "на място (" + where + ")"));
      DW.via = where;
    }
  }
  function diagOnOpen() {
    if (!ui) return;
    later(350, refreshStatus);                 /* after the panel is on the screen: the rows of "Състояние" and the dot on the tab */
    refreshInfo();
  }
  function diagOnClose() { if (DG.mon) monStop("close"); }
  function diagStop() {
    DG.gen++;
    if (DG.mon) monStop("gone");
    if (DG.hzCancel) { try { DG.hzCancel(); } catch (e) { /* gone already */ } }
    if (DG.netProbe) { try { DG.netProbe(); } catch (e2) { /* gone already */ } }
    clearLater();
    win.clearTimeout(statusTimer); statusTimer = 0;
    win.clearTimeout(dlogTimer); dlogTimer = 0;
    try {
      win.removeEventListener("error", onDiagError);
      win.removeEventListener("unhandledrejection", onDiagReject);
    } catch (e3) { /* gone already */ }
    DG.errOn = false;
    DG.run = 0; DG.status = null; DG.statusAt = 0; DG.issues = 0; DG.hzBusy = false; DG.hzWhy = ""; DG.infoAt = 0;
    DG.env = null; DG.gpu = null; DG.hz = null; DG.styles = null; DG.store = null; DG.self = null; DG.info = null; DG.qcss = null; DG.anim = null;
    DG.net.theme = null; DG.net.core = null; DG.net.fonts = null; DG.net.at = 0; DG.net.busy = {};
    DW.theme = null; DW.ver = ""; DW.via = null;
    dlog("info", "стоп", "Плъгинът спря");
  }

  /* ---------------------------------------------------------------------------------------------------------------
     The look of the cards of "Диагностика" (both panels, so under #panel only). A state is said by a mark (✓ ! ✕ –) and a word for screen readers, not
     by colour alone; nothing moves.
     --------------------------------------------------------------------------------------------------------------- */
  function cssDiag(out, P, MONO) {
    var OK = "var(--cyb-online,#B6FF3C)", BAD = "var(--cyb-danger,#FF3B5C)";
    function r(sel, body) { out.push(sel + "{" + body + "}"); }
    r(P + " .cyb-ui-ls", "display:grid;gap:4px;margin:6px 0;padding:0;list-style:none");
    r(P + " .cyb-ui-sr," + P + " .cyb-ui-ln", "display:grid;grid-template-columns:18px minmax(0,1fr) auto;align-items:start;gap:2px 8px;padding:6px 8px;border:1px solid var(--c-line);border-radius:3px;font-size:13px;line-height:1.35");
    r(P + " .cyb-ui-sr.lv-ok," + P + " .cyb-ui-ln.lv-ok", "border-color:color-mix(in srgb," + OK + " 45%,transparent)");
    r(P + " .cyb-ui-sr.lv-warn," + P + " .cyb-ui-ln.lv-warn", "border-color:var(--c-warn);background:color-mix(in srgb,var(--c-warn) 10%,var(--c-panel))");
    r(P + " .cyb-ui-sr.lv-bad," + P + " .cyb-ui-ln.lv-bad", "border-color:" + BAD + ";background:color-mix(in srgb," + BAD + " 11%,var(--c-panel))");
    r(P + " .cyb-ui-sm", "font:700 14px/1.25 " + MONO + ";text-align:center");
    r(P + " .lv-ok>.cyb-ui-sm", "color:" + OK);
    r(P + " .lv-warn>.cyb-ui-sm", "color:var(--c-warn)");
    r(P + " .lv-bad>.cyb-ui-sm", "color:" + BAD);
    r(P + " .lv-na>.cyb-ui-sm", "color:var(--c-dim)");
    r(P + " .cyb-ui-sb," + P + " .cyb-ui-lt", "min-width:0;overflow-wrap:anywhere");
    r(P + " .cyb-ui-sn", "color:var(--c-strong)");
    r(P + " .cyb-ui-ld", "color:var(--c-dim)");
    r(P + " .cyb-ui-go," + P + " .cyb-ui-nl .cyb-ui-chip", "align-self:center;padding:2px 9px;font-size:12px");
    r(P + " .cyb-ui-vh", "position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap");
    r(P + " .cyb-ui-dl", "display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:3px 12px;margin:6px 0;font-size:13px;line-height:1.35");
    r(P + " .cyb-ui-dl dt", "margin:0;color:var(--c-dim)");
    r(P + " .cyb-ui-dl dd", "margin:0;overflow-wrap:anywhere;color:var(--c-text)");
    r(P + " .cyb-ui-spark", "display:block;width:100%;height:54px;margin:8px 0 2px;border:1px solid var(--c-line);border-radius:3px;background:var(--c-void)");
    r(P + " .cyb-ui-sp", "fill:none;stroke:var(--c-cyan);stroke-width:1.6;stroke-linejoin:round;vector-effect:non-scaling-stroke");
    r(P + " .cyb-ui-sg", "stroke:var(--c-line2);stroke-width:1;stroke-dasharray:3 3;vector-effect:non-scaling-stroke");
    r(P + " .cyb-ui-tbl-l th," + P + " .cyb-ui-tbl-l td", "text-align:left;font-family:inherit;overflow-wrap:anywhere");
    r(P + " .cyb-ui-log", "display:grid;gap:2px;max-height:280px;margin:8px 0;padding:6px;overflow-y:auto;list-style:none;border:1px solid var(--c-line);border-radius:3px;background:var(--c-void);font:500 12px/1.35 " + MONO);
    r(P + " .cyb-ui-lg", "display:grid;grid-template-columns:62px 78px minmax(0,1fr);gap:0 8px;padding:2px;color:var(--c-text)");
    r(P + " .cyb-ui-lg0", "padding:4px 2px;color:var(--c-dim)");
    r(P + " .cyb-ui-lgt", "color:var(--c-dim)");
    r(P + " .cyb-ui-lgg", "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--c-cyan)");
    r(P + " .cyb-ui-lgx", "min-width:0;overflow-wrap:anywhere");
    r(P + " .lg-warn .cyb-ui-lgx", "color:var(--c-warn)");
    r(P + " .lg-error .cyb-ui-lgx", "color:" + BAD);
    r(P + ".cyb-ui-v2 .cyb-ui-dot.cyb-ui-dotw", "background:var(--c-warn)");              /* the dot on the tab of "Диагностика": something wants attention */
  }

  /* which of the groups A-Z each category holds (every group is in exactly one). cap = a caption above the category in the list. */
  var CATS = [
    { id: "home", title: "Начало", sub: "Бързи превключватели, готови комбинации, профили и какво си променил.", icon: "home", groups: [] },
    { id: "colour", cap: "Изглед", title: "Цветове", sub: "Цветова схема, нюанс и цветовете на линиите.", icon: "colour", groups: ["AB", "A", "H"] },
    { id: "lines", title: "Линии", sub: "Кои линии светят и как изглеждат: скорост, дебелина, сияние.", icon: "lines", groups: ["C", "G"] },
    { id: "type", title: "Шрифт и форма", sub: "Шрифтове, ъгли и плътност на чата.", icon: "type", groups: ["I", "J"] },
    { id: "a11y", title: "Достъпност", sub: "Висок контраст и по-силен контур при фокус.", icon: "eye", groups: ["K"] },
    { id: "fx", cap: "Ефекти и скорост", title: "Ефекти", sub: "Какво се случва, когато нещо стане: ново съобщение, говорене, банер.", icon: "fx", groups: ["D", "E"] },
    { id: "atmos", title: "Атмосфера", sub: "Твоя снимка зад чата и слоеве върху целия прозорец: растер, решетка, мъглявина, курсор.", icon: "layers", groups: ["BG", "F"] },
    { id: "perf", title: "Производителност", sub: "Автопилот, Lite режим, кадри на анимациите и автоматично пестене.", icon: "bolt", groups: ["AP", "B", "Q"] },
    { id: "profiles", cap: "Управление", title: "Профили и правила", sub: "Снимки на настройките, схема за всеки сървър и график.", icon: "user", groups: ["L", "M"] },
    { id: "extras", title: "Екстри", sub: "Режим за стрийм, мини дисплей, команден прозорец, звуци, сняг и предупреждения.", icon: "fx", groups: ["AA"] },
    { id: "diag", title: "Диагностика", sub: "Състояние, кадри, стилове, среда, връзка, самопроверка, дневник и доклад за изпращане, и инструментите: проверка на темата, покажи елемент, обиколка на екраните.", icon: "pulse", groups: ["S", "N", "T", "U", "V", "W", "X", "Y", "O", "P", "Z"] },
    { id: "update", title: "Обновяване", sub: "Нова версия на темата и на плъгина с един бутон, без ръчно теглене.", icon: "up", groups: ["R"] }
  ];
  /* a group's title inside its category, where the old title would repeat the category's name or say too little */
  var CARD_TITLES = { C: "Кои линии светят", G: "Вид на линиите", K: "Контраст и фокус", R: "Обновяване на темата и плъгина" };
  /* words that people look for and that the texts of a setting do not hold (only the search reads them) */
  var KW = {
    "cyb-scheme": "палитра цветове цвят тема схеми colour color scheme",
    "rain": "matrix матрица дъжд символи фон rain", "rain-op": "дъжд сила", "ncur": "курсор мишка стрелка неон cursor", "ncur-trail": "курсор следа опашка trail",
    "priv": "стрийм стрийминг скрий замъгли поверителност blur privacy streamer", "priv-names": "стрийм имена замъгли", "priv-avatars": "стрийм аватари снимки замъгли",
    "priv-msgs": "стрийм съобщения замъгли чат", "priv-hover": "стрийм посочване покажи", "hotkey-priv": "клавиш shortcut ctrl shift h стрийм",
    "hud": "дисплей часовник кадри памет лента hud fps ram", "hud-clock": "час часовник", "hud-fps": "кадри fps", "hud-mem": "памет ram",
    "palette": "команди търсене клавиш ctrl shift space", "snd": "звук звуци audio sound тихо", "snd-vol": "сила на звука volume",
    "snow": "сняг зима коледа декември snow", "whatsnew": "новини какво ново промени", "warn-theme": "предупреждение счупена тема discord обновяване",
    "auto-bg": "заден план фокус игра пауза фон background", "chat-size": "размер текст шрифт чат голям дребен font size",
    "cyb-hue": "цвят нюанс hue оцветяване палитра цветове плъзгач",
    "lite-mode": "лайт слаб компютър стрийм стрийминг производителност пестене fps изключи ефектите",
    "line-motion": "анимация движение неподвижно статично спри пауза",
    "fx-orbit": "комета орбита поле съобщения", "fx-brackets": "ъгли скоби рамки", "fx-scan": "сканираща линия заглавие", "fx-stream": "капка поток сървъри",
    "fx-trace": "следа канал отсечка", "fx-burst": "блясък бутон иконка hover посочване",
    "fx-focus": "писане поле комета цвят", "fx-alerts": "new споменавания mention известия", "fx-appear": "меню менюта подсказки crt примигване",
    "fx-target": "прицел hover посочване маркери", "fx-arrive": "ново съобщение пристига трепване скан", "fx-shock": "вълна пръстен клик натискане",
    "fx-redact": "спойлър спойлъри скрит засекретено цензура", "fx-holo": "снимки изображения embed холо блясък ивица",
    "fx-voice": "глас говори говорещ обаждане signal bars гласов канал", "fx-banner": "банер предупреждение лента лампа", "fx-radar": "радар гласов панел връзка",
    "fx-ring": "статус аватар пръстен онлайн неактивен", "fx-boot": "зареждане старт включване boot",
    "fx-scanlines": "растер scanlines crt", "scanline-opacity": "растер сила прозрачност scanlines", "grid-opacity": "решетка мрежа grid", "vignette": "виньетка ъгли тъмно",
    "fx-nebula": "мъглявина облаци фон", "fx-dust": "звезден прах точки частици", "fx-runner": "бегач рамка прозорец обикаля", "fx-roll": "ролка crt ивица",
    "atmos-strength": "сила атмосфера интензивност", "roll-every": "ролка време пауза интервал", "fx-cursor": "курсор мишка светлина решетка pointer",
    "line-speed": "скорост бързо бавно обиколка", "line-width": "дебелина тънко дебело широчина", "line-glow": "сияние glow блясък светене",
    "line-color-a": "цвят комета глава", "line-color-b": "цвят комета опашка", "line-color-focus-a": "цвят писане глава фокус", "line-color-focus-b": "цвят писане опашка фокус",
    "line-color-voice": "цвят глас говорещ пръстен",
    "cyb-font-ui": "шрифт font текст интерфейс rajdhani exo inter кирилица", "cyb-font-msg": "шрифт font съобщения четене inter",
    "cyb-corners": "ъгли радиус скосени заоблени прави форма", "cyb-dense": "плътност компактен разстояние чат съобщения",
    "cyb-contrast": "контраст ярък достъпност accessibility четливост", "cyb-focus": "фокус контур tab клавиатура достъпност outline",
    "auto-idle": "неактивност пауза бездействие спри украсата idle", "auto-idle-min": "минути неактивност пауза", "auto-battery": "батерия лаптоп lite зареждане",
    "auto-battery-pct": "батерия процент праг", "auto-fps": "кадри fps паднали lite автоматично", "auto-fps-min": "кадри fps праг",
    "hotkey-lite": "клавиш пряк път shortcut ctrl shift l бърз lite", "econ-orbit": "икономична орбита кадри 30 пестене",
    "anim-fps": "кадри fps анимации гладко плавно балансирано пестене видеокарта gpu натоварване херца hz 30 60 144",
    "autopilot": "автопилот автоматично адаптивно хардуер компютър слаб мощен видеокарта процесор памет настрой сам auto adaptive",
    "autopilot-level": "автопилот ниво максимум балансиран пестелив минимален качество",
    "wall-on": "фон снимка картинка тапет собствена своя изображение чат background wallpaper gif гиф",
    "wall-dim": "фон снимка притъмняване прозрачност четливост background dim",
    "wall-blur": "фон снимка размазване замъгляване background blur",
    "fx-switch": "преход смяна канал скан трепване глич glitch switch",
    "fx-idcard": "профил профила id карта досие аватар скоби popout profile card"
  };
  var TOOL_KW = {
    BG: "фон снимка картинка тапет изображение background wallpaper gif гиф избери смени махни премахни",
    AP: "автопилот хардуер видеокарта процесор памет екран батерия сканирай слаб мощен компютър адаптивно",
    L: "профили профил запази приложи презапиши изтрий пренос износ внос експорт импорт копирай друг компютър текст игра стрийм нощ спокойно",
    M: "сървър сървъри график правило час нощ схема по сървър време",
    N: "проверка тема версия части елементи здраве диагностика плъгин класове селектори",
    O: "елемент покажи избери селектор правило css рамка сянка контур скелет инспектор диагностика",
    P: "обиколка екрани снимки f8 записване структура диагностика",
    R: "обнови обновяване версия github адрес линк файл плъгин проверка raw нова стара по-стара версии връщане върни назад downgrade rollback",
    S: "състояние проверка всичко таблица диагностика проблем наред грешка предупреждение общо здраве",
    T: "кадри fps измерване тест производителност монитор анимации памет натоварване лаг бавно живо наблюдение диагностика",
    U: "стилове теми листове други теми конфликт променливи шрифтове quick css vencord betterdiscord диагностика",
    V: "среда съвместимост версии discord electron chromium windows графика gpu видеокарта честота екран hz херц поддръжка диагностика",
    W: "връзка интернет адрес github raw шрифтове google мрежа тест диагностика",
    X: "настройки съхранение запазено памет профили данни хранилище диагностика",
    Y: "самопроверка тест контролна сума sha проверки плъгин диагностика",
    Z: "дневник доклад журнал лог грешки изпрати копирай запази файл диагностика report"
  };
  var GBY = {}, GROUP_OF = {}, CAT_OF = {}, CATBY = {};
  GROUPS.forEach(function (g) { GBY[g.key] = g; g.items.forEach(function (it) { GROUP_OF[it.id] = g.key; }); });
  CATS.forEach(function (c) { CATBY[c.id] = c; c.groups.forEach(function (k) { CAT_OF[k] = c; }); });
  var QUICK = ["autopilot", "lite-mode", "line-motion"];                                  /* mirrored on the first page */
  /* small line drawings for the list of categories: "f:" in front of a path = filled */
  var ICONS = {
    home: ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M13 13h7v7h-7z"],
    colour: ["M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z", "f:M12 3a9 9 0 0 1 0 18z"],
    lines: ["M4 9V4h5", "M15 4h5v5", "M20 15v5h-5", "M9 20H4v-5"],
    type: ["M5 19L12 5l7 14", "M8 14h8"],
    eye: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "f:M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5z"],
    fx: ["M12 3v5", "M12 16v5", "M3 12h5", "M16 12h5", "M6 6l3 3", "M15 15l3 3", "M18 6l-3 3", "M9 15l-3 3"],
    layers: ["M12 4l9 5-9 5-9-5z", "M3 14l9 5 9-5"],
    bolt: ["M13 3L5 14h6l-1 7 8-11h-6z"],
    user: ["M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8z", "M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"],
    target: ["M12 5a7 7 0 1 0 0 14a7 7 0 0 0 0-14z", "M12 2v4", "M12 18v4", "M2 12h4", "M18 12h4"],
    up: ["M12 19V7", "M6 12l6-6 6 6", "M5 21h14"],
    pulse: ["M3 12h4l2-6 4 12 2-6h6"],
    search: ["M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14z", "M16.5 16.5L21 21"]
  };
  function catIcon(name) {
    var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" });
    (ICONS[name] || []).forEach(function (d) {
      var fill = d.charAt(0) === "f" && d.charAt(1) === ":";
      s.appendChild(svgEl("path", { d: fill ? d.slice(2) : d, fill: fill ? "currentColor" : "none", stroke: "currentColor", "stroke-width": "1.8" }));
    });
    return s;
  }

  /* where something is, said the way the panel that is on screen says it ("група M" in the old one, „Профили и правила“ in the new one) */
  function placeOf(key) {
    var c = uiView === "new" ? CAT_OF[key] : null;
    return c ? "„" + c.title + "“" : "група " + key;
  }
  function cardTitleOf(g) { return CARD_TITLES[g.key] || g.title; }
  function noteTextOf(g) { return String(g.note || "").replace(/в група (AA|AB|[A-Z])/g, function (m, k) { return "в " + placeOf(k); }); }
  function itemTitle(it) { return it.kind === "scheme" ? "Цветова схема" : it.title; }

  /* ---- the registry of controls, which updateUi() goes through: the same for both panels ---- */
  function newUi() {
    return { switches: {}, ranges: {}, colours: {}, rows: {}, schemes: {}, presets: {}, groups: {}, choices: {}, locks: {}, profRow: null, prof: null, rules: null, warn: null, verWarn: null, lite: null, health: null, fps: null, pick: null, skel: null, tour: null, auto: null, upd: null, updNote: null,
      shown: {}, dx: {}, diag: null, viewBtn: null, failNote: null, resetUndo: null, wall: null,
      cats: {}, tabs: {}, itemEl: {}, quick: [], search: null, clear: null, pane: null, found: null, empty: null, notices: null, counts: {}, changed: null, changedDirty: true };
  }

  /* what a group does when it comes into view (the old panel: when it is opened; the new one: when its category is shown) */
  function onShown(key, fn) {
    if (!ui) return;
    (ui.shown[key] = ui.shown[key] || []).push(fn);
  }
  function fireShown(key) {
    var list = ui && ui.shown && ui.shown[key], i;
    if (!list) return;
    for (i = 0; i < list.length; i++) { try { list[i](); } catch (e) { /* one refresh that fails must not stop the others */ } }
  }
  function groupShown(key) {
    var c, ce;
    if (!ui || !ui.groups || !ui.groups[key]) return false;
    if (uiView !== "new") return !!ui.groups[key].open;
    c = CAT_OF[key]; ce = c && ui.cats[c.id];
    return !!(ce && !ce.el.hidden && !ui.groups[key].hidden);
  }
  /* bring a group into view: unfold it (old panel) or go to its category (new panel) */
  function revealGroup(key) {
    var g = ui && ui.groups && ui.groups[key];
    if (!g) return false;
    if (uiView === "new") {
      selectCat(CAT_OF[key].id);
      try { g.scrollIntoView({ block: "nearest" }); } catch (e) { /* it is in view anyway */ }
    } else g.open = true;
    return true;
  }
  /* the old panel's way of asking a group whether it is open still works on the cards of the new one */
  function defineOpen(card, key) {
    try {
      Object.defineProperty(card, "open", { configurable: true, get: function () { return groupShown(key); }, set: function (v) { if (v) revealGroup(key); } });
    } catch (e) { /* only a courtesy to code that asks a group whether it is open */ }
  }

  /* ---- the two panels: which one is built, the switch, and the way back when the new one breaks ---- */
  function buildPanel() {
    if (uiPref === "new" && !uiFail) {
      try {
        buildPanelNew();
        return;
      } catch (e) {
        uiFail = String((e && e.message) || e).slice(0, 140);
        dlog("error", "панел", "Новият панел не се построи, показан е класическият: " + uiFail);
        try { win.console.warn("[CYBERNETIC] the new panel could not be built, the classic one is shown:", e); } catch (x) { /* ignore */ }
        if (panel) { try { panel.remove(); } catch (x2) { /* ignore */ } panel = null; }
        ui = null; uiView = "";
      }
    }
    buildPanelClassic();
  }
  function rebuildPanel(reopen) {
    try { diagOnClose(); } catch (eD) { /* the monitor goes with the panel */ }
    if (panel) { try { panel.remove(); } catch (e) { /* ignore */ } panel = null; }
    ui = null; uiView = "";
    isOpen = false;
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (reopen && started) open();
  }
  function setView(v) {
    var was = isOpen;
    if (v !== "new" && v !== "classic") return false;
    uiPref = v; uiTouched = true;
    dlog("info", "панел", "Избран е " + (v === "new" ? "новият" : "класическият") + " панел");
    if (v === "new") uiFail = "";
    scheduleSave();
    if (started) {
      rebuildPanel(was);
      if (was && ui && ui.viewBtn) { try { ui.viewBtn.focus({ preventScroll: true }); } catch (e) { /* the panel has the focus */ } }
    }
    return true;
  }
  /* something in the new panel threw while it was in use: the classic panel takes over at once, and says why */
  function newFailed(e) {
    if (uiView !== "new") return;
    uiFail = String((e && e.message) || e).slice(0, 140);
    dlog("error", "панел", "Новият панел се счупи, върнах класическия: " + uiFail);
    try { win.console.warn("[CYBERNETIC] the new panel failed, the classic one takes over:", e); } catch (x) { /* ignore */ }
    win.setTimeout(function () {
      if (!started || uiView !== "new") return;
      rebuildPanel(isOpen);
      toast("CYBERNETIC: новият панел се счупи, затова върнах класическия. Какво стана: Диагностика, „Дневник и доклад“. Бутонът „Нов вид“ го пробва пак.", null, 12000);
    }, 0);
  }
  function safe(fn) {
    return function () {
      try { return fn.apply(this, arguments); } catch (e) { newFailed(e); }
    };
  }

  /* ---- search ---- */
  function norm(s) { return String(s === undefined || s === null ? "" : s).toLowerCase().replace(/[„“"«»()\[\]:;,.!?\/\\|–—-]+/g, " ").replace(/\s+/g, " ").trim(); }
  function tokensOf(q) { var t = norm(q); return t ? t.split(" ") : []; }
  /* a word is found when it is in the text, or (for a word of five letters or more) when it is, without its last letter: "линия" finds "линии" */
  function hasTok(hay, t) { return hay.indexOf(t) !== -1 || (t.length >= 5 && hay.indexOf(t.slice(0, -1)) !== -1); }
  function hasAll(hay, toks) {
    var i;
    for (i = 0; i < toks.length; i++) if (!hasTok(hay, toks[i])) return false;
    return true;
  }
  function itemHay(it, g, c) {
    var extra = [];
    if (it.kind === "choice") it.options.forEach(function (o) { extra.push(o.label); });
    if (it.kind === "scheme") SCHEMES.forEach(function (s) { extra.push(s.name + " " + s.sub); });
    return norm([itemTitle(it) || "", it.hint || "", KW[it.id] || "", extra.join(" "), cardTitleOf(g), c.title].join(" "));
  }

  /* shows the right categories, cards and rows for the search text (all of the one category when the text is empty) */
  function applySearch() {
    var toks = tokensOf(uiQuery), searching = toks.length > 0, found = 0, counts = {};
    if (!ui || !ui.pane) return;
    ui.pane.classList.toggle("cyb-ui-searching", searching);
    CATS.forEach(function (c) {
      var ce = ui.cats[c.id], hits = 0;
      ce.cards.forEach(function (cd) {
        var n = 0;
        if (!searching) {
          cd.el.hidden = false;
          if (cd.items) cd.items.forEach(function (r) { r.el.hidden = false; });
          return;
        }
        if (!cd.searchable) { cd.el.hidden = true; return; }
        if (cd.items) {
          cd.items.forEach(function (r) { var ok = hasAll(r.hay, toks); r.el.hidden = !ok; if (ok) n++; });
          if (!n && hasAll(cd.hay, toks)) { cd.items.forEach(function (r) { r.el.hidden = false; }); n = cd.items.length; }
        } else if (hasAll(cd.hay, toks)) n = 1;
        cd.el.hidden = n === 0;
        hits += n;
      });
      counts[c.id] = hits;
      found += hits;
      ce.el.hidden = searching ? hits === 0 : c.id !== uiCat;
    });
    ui.counts = counts;
    ui.found.hidden = !searching || !found;
    setText(ui.found, searching ? "Намерени: " + found + (found ? ". Esc изчиства търсенето." : "") : "");
    ui.empty.hidden = !(searching && !found);
    setText(ui.emptyText, searching && !found ? "Няма настройка за „" + uiQuery.trim() + "“. Опитай с друга дума, например Lite, шрифт, батерия, цвят." : "");
  }
  function setQuery(text, quiet) {
    if (host.uiFail === "search" && text) throw new Error("test: the search is made to fail");
    uiQuery = String(text || "");
    if (ui.search.value !== uiQuery) ui.search.value = uiQuery;
    ui.clear.hidden = !uiQuery;
    if (quiet) return;
    applySearch();
    updateRail();
    ui.pane.scrollTop = 0;
  }

  /* ---- categories ---- */
  function selectCat(id) {
    var c = CATBY[id];
    if (!ui || !c || !ui.cats[id]) return;
    uiCat = id;
    if (uiQuery) setQuery("", true);
    applySearch();
    updateRail();
    ui.pane.scrollTop = 0;
    if (id === "home") renderChanged(true);
    c.groups.forEach(fireShown);
  }
  function onTab(id) {
    var ce = ui && ui.cats[id];
    if (!ce) return;
    if (tokensOf(uiQuery).length) {                      /* while searching, a category in the list scrolls to its results */
      if (!ce.el.hidden) { try { ce.el.scrollIntoView({ block: "start" }); } catch (e) { /* it is in view */ } }
      return;
    }
    selectCat(id);
  }
  function changedByCat() {
    var o = { home: 0 };
    ITEMS.forEach(function (it) {
      var c;
      if (state[it.id] === undefined || state[it.id] === DEFAULTS[it.id]) return;
      c = CAT_OF[GROUP_OF[it.id]];
      o[c.id] = (o[c.id] || 0) + 1;
      o.home++;
    });
    return o;
  }
  function updateRail() {
    var searching = tokensOf(uiQuery).length > 0, counts = searching ? ui.counts : changedByCat(), stop = "", news = "";
    try { news = updAny(); } catch (e) { news = ""; }
    if (ui.tabs[uiCat] && !(searching && !counts[uiCat])) stop = uiCat;
    CATS.forEach(function (c) { if (!stop && !(searching && !counts[c.id])) stop = c.id; });
    CATS.forEach(function (c) {
      var t = ui.tabs[c.id], n = counts[c.id] || 0, att = (c.id === "update" && !!news) || (c.id === "diag" && DG.issues > 0), label = c.title;
      setText(t.badge, n ? String(n) : "");
      t.badge.hidden = !n;
      t.dot.hidden = !att;
      t.btn.disabled = searching && !n;
      if (!searching && c.id === uiCat) t.btn.setAttribute("aria-current", "true"); else t.btn.removeAttribute("aria-current");
      t.btn.tabIndex = c.id === stop ? 0 : -1;
      if (n) label += searching ? ", намерени: " + n : ", променени: " + n;
      if (att) label += c.id === "diag" ? ", има неща за внимание" : ", има нова версия";
      t.btn.setAttribute("aria-label", label);
    });
  }
  function onRailKey(e) {
    var tabs = [], i, k = e.key, order, next;
    if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "ArrowRight" && k !== "ArrowLeft" && k !== "Home" && k !== "End") return;
    CATS.forEach(function (c) { if (!ui.tabs[c.id].btn.disabled) tabs.push(ui.tabs[c.id].btn); });
    i = tabs.indexOf(doc.activeElement);
    if (i < 0 || !tabs.length) return;
    e.preventDefault();
    e.stopPropagation();
    order = k === "Home" ? 0 : k === "End" ? tabs.length - 1 : (k === "ArrowDown" || k === "ArrowRight") ? Math.min(tabs.length - 1, i + 1) : Math.max(0, i - 1);
    next = tabs[order];
    next.focus();
    onTab(next.getAttribute("data-cat"));
  }

  /* ---- what you changed ---- */
  function valueText(it, v) {
    var o;
    if (it.kind === "switch") return v ? "вкл" : "изкл";
    if (it.kind === "range") return fmt(it, v);
    if (it.kind === "colour") return v === null ? "авто" : String(v);
    if (it.kind === "choice") { o = optionOf(it, v); return o ? o.label : String(v); }
    if (it.kind === "scheme") return v + " · " + (SCHEMES[v - 1] ? SCHEMES[v - 1].name : "");
    return String(v);
  }
  function gotoItem(id) {
    var e = ui && ui.itemEl[id], key = GROUP_OF[id], c = key ? CAT_OF[key] : null;
    if (!e || !c) return;
    selectCat(c.id);
    try { e.scrollIntoView({ block: "center" }); } catch (x) { /* it is in view */ }
    e.classList.add("cyb-ui-flash");
    win.setTimeout(function () { e.classList.remove("cyb-ui-flash"); }, 1600);
  }
  function chgRow(it) {
    var li = el("li", "cyb-ui-chg"), name = el("button", "cyb-ui-chgname", itemTitle(it)), back = el("button", "cyb-ui-chip cyb-ui-chgback", "↺");
    name.type = "button";
    name.appendChild(el("span", "cyb-ui-chgcat", " · " + CAT_OF[GROUP_OF[it.id]].title));
    name.setAttribute("aria-label", "Покажи: " + itemTitle(it));
    name.addEventListener("click", safe(function () { gotoItem(it.id); }));
    back.type = "button";
    back.title = "Върни началната стойност";
    back.setAttribute("aria-label", "Върни началната стойност: " + itemTitle(it));
    back.addEventListener("click", safe(function () { delete state[it.id]; pilotMine(it.id); apply(true); }));
    li.appendChild(name); li.appendChild(el("span", "cyb-ui-chgval", valueText(it, state[it.id]))); li.appendChild(back);
    return li;
  }
  /* a preset writes every effect at the value the theme has anyway: those are listed apart (folded), so "changed" means changed */
  function renderChanged(force) {
    var c = ui && ui.changed, n = 0, m = 0;
    if (!c) return;
    if (!force && !ui.changedDirty) return;
    ui.changedDirty = false;
    c.list.textContent = "";
    c.same.list.textContent = "";
    ITEMS.forEach(function (it) {
      if (state[it.id] === undefined) return;
      if (state[it.id] === DEFAULTS[it.id]) { m++; c.same.list.appendChild(chgRow(it)); }
      else { n++; c.list.appendChild(chgRow(it)); }
    });
    setText(c.count, n ? String(n) : "");
    c.empty.hidden = n > 0;
    c.list.hidden = !n;
    c.same.box.hidden = !m;
    setText(c.same.sum, "Зададени, но като в темата: " + m);
    c.reset.hidden = !(n + m);
  }

  /* ---- building the new panel ---- */
  function homeCard(title, hint) {
    var card = el("section", "cyb-ui-card"), hd = el("header", "cyb-ui-cardh"), body = el("div", "cyb-ui-rows");
    hd.appendChild(el("h3", "", title));
    card.appendChild(hd);
    if (hint) card.appendChild(el("div", "cyb-ui-cardn", hint));
    card.appendChild(body);
    return { card: card, body: body, head: hd };
  }
  /* a second switch for a setting that is also in its own category: the same state, so the two always agree */
  function quickRow(id) {
    var it = BY_ID[id], row = el("div", "cyb-ui-row"), main = el("label", "cyb-ui-main"), t = el("span", "cyb-ui-t", it.title), lock = el("span", "cyb-ui-lock"), b = el("button", "cyb-ui-sw"), bid = "cyb-q-" + id;
    t.id = "cyb-qt-" + id;
    main.setAttribute("for", bid);
    main.appendChild(t);
    if (it.hint) main.appendChild(el("span", "cyb-ui-h", it.hint));
    main.appendChild(lock);
    row.appendChild(main);
    b.type = "button"; b.id = bid; b.setAttribute("role", "switch"); b.setAttribute("aria-labelledby", t.id);
    b.appendChild(el("span", "cyb-ui-knob"));
    b.addEventListener("click", function () { state[id] = val(id) ? 0 : 1; pilotMine(id); apply(true); });
    row.appendChild(b);
    ui.quick.push({ id: id, row: row, btn: b, lock: lock });
    return row;
  }
  function buildHomeNew(sec, ce, c) {
    var q, p, f, ch, row, armed = 0, armTimer = 0;
    function add(h, searchable, words) { sec.appendChild(h.card); ce.cards.push({ el: h.card, searchable: searchable, items: null, hay: norm(h.title + " " + (words || "") + " " + c.title) }); }

    q = homeCard("Бързо", "Трите превключвателя, които се ползват най-често. Същите са и в „" + CATBY.perf.title + "“.");
    QUICK.forEach(function (id) { q.body.appendChild(quickRow(id)); });
    q.title = "Бързо";
    add(q, false);

    p = homeCard("Комбинации", "Готови набори от ефекти. Пипат само ефектите, не цветовете, шрифтовете и формата.");
    row = el("div", "cyb-ui-presets"); row.setAttribute("role", "group"); row.setAttribute("aria-label", "Готови комбинации");
    PRESETS.forEach(function (pr) {
      var b = el("button", "cyb-ui-chip", pr.name); b.type = "button"; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { applyPreset(pr); });
      row.appendChild(b); ui.presets[pr.id] = b;
    });
    p.body.appendChild(row);
    p.title = "Комбинации";
    add(p, true, "готови комбинации набори пълен спокоен lite само линиите всичко изключено атмосфера preset");

    f = homeCard("Профили", "Снимки на настройките. Запазването, презаписването и правилата за сървъри и по часове са в „" + CATBY.profiles.title + "“.");
    ui.profRow = el("div", "cyb-ui-presets"); ui.profRow.setAttribute("role", "group"); ui.profRow.setAttribute("aria-label", "Профили");
    f.body.appendChild(ui.profRow);
    row = el("div", "cyb-ui-btns");
    row.appendChild(chip("Управление на профилите", safe(function () { selectCat("profiles"); })));
    f.body.appendChild(row);
    f.title = "Профили";
    add(f, true, "профили профил игра стрийм нощ спокойно приложи");

    ch = homeCard("Променено от теб", "Само каквото се различава от темата. Натисни името, за да отидеш при настройката; ↺ връща началната стойност.");
    ch.count = el("span", "cyb-ui-cnt", "");
    ch.head.appendChild(ch.count);
    ch.empty = el("div", "cyb-ui-small", "Още не си променял нищо.");
    ch.list = el("ul", "cyb-ui-chglist");
    ch.same = { box: el("details", "cyb-ui-diag cyb-ui-chgsame"), sum: el("summary", "", ""), list: el("ul", "cyb-ui-chglist") };
    ch.same.box.appendChild(ch.same.sum); ch.same.box.appendChild(ch.same.list); ch.same.box.hidden = true;
    ch.reset = chip("Върни началните настройки", safe(function () {
      if (!armed) {
        armed = 1;
        ch.reset.textContent = "Сигурен ли си? Натисни пак";
        armTimer = win.setTimeout(function () { armed = 0; ch.reset.textContent = "Върни началните настройки"; }, 4000);
        return;
      }
      win.clearTimeout(armTimer); armed = 0;
      ch.reset.textContent = "Върни началните настройки";
      resetAll();
    }));
    row = el("div", "cyb-ui-btns"); row.appendChild(ch.reset);
    ui.resetUndo = chip("Отмени нулирането", safe(undoReset)); ui.resetUndo.hidden = true;
    row.appendChild(ui.resetUndo);
    ch.body.appendChild(ch.empty); ch.body.appendChild(ch.list); ch.body.appendChild(ch.same.box); ch.body.appendChild(row);
    ui.changed = { list: ch.list, empty: ch.empty, count: ch.count, reset: ch.reset, same: ch.same };
    ch.title = "Променено от теб";
    add(ch, false);
  }

  function buildDiagNew() {
    var card = el("section", "cyb-ui-card"), hd = el("header", "cyb-ui-cardh"), rows = el("div", "cyb-ui-rows"), dg = el("details", "cyb-ui-diag"), ta = el("textarea", "cyb-ui-ta"), cp = el("button", "cyb-ui-chip", "Копирай");
    card.setAttribute("data-group", "~D");
    hd.appendChild(el("h3", "", "Иконата в заглавната лента"));
    card.appendChild(hd);
    dg.appendChild(el("summary", "", "Текст за изпращане"));
    dg.appendChild(el("div", "cyb-ui-small", "Ако иконата не е на мястото си, натисни „Копирай“ и прати текста."));
    ta.readOnly = true; ta.rows = 8; ta.spellcheck = false; ta.setAttribute("aria-label", "Диагностичен текст");
    cp.type = "button";
    dg.addEventListener("toggle", function () { if (dg.open) ta.value = report(); });
    cp.addEventListener("click", function () {
      ta.value = report();
      copyText(ta.value).then(function (ok) {
        cp.textContent = ok ? "Копирано ✓" : "Маркирай и копирай ръчно";
        if (!ok) { ta.focus(); ta.select(); }
        setTimeout(function () { cp.textContent = "Копирай"; }, 2500);
      });
    });
    dg.appendChild(ta); dg.appendChild(cp);
    rows.appendChild(dg);
    card.appendChild(rows);
    ui.diag = { box: dg, area: ta, copy: cp };
    return card;
  }

  /* one group as a card (what a folded group was) */
  function buildCardNew(g, c) {
    var card = el("section", "cyb-ui-card"), hd = el("header", "cyb-ui-cardh"), rows = el("div", "cyb-ui-rows"), entry = { el: card, searchable: true, items: null, hay: "" }, key = g.key;
    card.setAttribute("data-group", key);
    hd.appendChild(el("h3", "", cardTitleOf(g)));
    card.appendChild(hd);
    if (g.note) card.appendChild(el("div", "cyb-ui-cardn", noteTextOf(g)));
    if (g.items.length) {
      entry.items = [];
      g.items.forEach(function (it) {
        var e = buildItem(it);
        rows.appendChild(e);
        ui.itemEl[it.id] = e;
        entry.items.push({ el: e, hay: itemHay(it, g, c) });
      });
    }
    card.appendChild(rows);
    ui.groups[key] = card;
    defineOpen(card, key);
    if (g.tool === "health") { buildHealthTool(rows); onShown("N", function () { if (!health) runHealth(); }); }
    else if (g.tool === "pick") buildPickTool(rows);
    else if (g.tool === "tour") buildTourTool(rows);
    else if (g.tool === "auto") buildAutoTool(rows);
    else if (g.tool === "profiles") buildProfilesTool(rows);
    else if (g.tool === "rules") buildRulesTool(rows);
    else if (g.tool === "update") buildUpdateTool(rows);
    else if (g.tool === "styles") buildStylesGroup(rows);
    else if (g.tool === "pilot") buildPilotTool(rows);
    else if (g.tool === "wall") buildWallTool(rows);
    else buildDiagTool(g.tool, rows);
    entry.hay = norm([cardTitleOf(g), g.note || "", TOOL_KW[key] || "", c.title].join(" "));
    return entry;
  }

  function buildPanelNew() {
    var head, mark, find, qi, q, x, split, rail, stage, pane, vb;
    uiView = "new";
    if (host.uiFail === "build") throw new Error("test: the new panel is made to fail");
    ui = newUi();
    panel = el("div", "cyb-ui-panel cyb-ui-v2");
    panel.id = PANEL_ID;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "CYBERNETIC настройки");
    panel.setAttribute("data-view", "new");
    panel.tabIndex = -1;
    panel.hidden = true;

    /* head: name, version, search, the way back to the classic panel, close */
    head = el("div", "cyb-ui-head");
    mark = el("span", "cyb-ui-mark"); mark.setAttribute("aria-hidden", "true");
    find = el("div", "cyb-ui-find");
    qi = catIcon("search"); qi.setAttribute("class", "cyb-ui-qi");
    q = el("input", "cyb-ui-q"); q.type = "search"; q.placeholder = "Търси настройка…"; q.autocomplete = "off"; q.spellcheck = false;
    q.setAttribute("aria-label", "Търси настройка"); q.setAttribute("aria-controls", "cyb-ui-pane");
    q.addEventListener("input", safe(function () { setQuery(q.value); }));
    ui.search = q;
    ui.clear = el("button", "cyb-ui-qx", "✕"); ui.clear.type = "button"; ui.clear.hidden = true; ui.clear.setAttribute("aria-label", "Изчисти търсенето");
    ui.clear.addEventListener("click", safe(function () { setQuery(""); q.focus(); }));
    find.appendChild(qi); find.appendChild(q); find.appendChild(ui.clear);
    vb = chip("Класически вид", function () { setView("classic"); });
    vb.className += " cyb-ui-viewbtn"; vb.title = "Старият панел: същите настройки, подредени по групи A–Z"; ui.viewBtn = vb;
    x = el("button", "cyb-ui-x", "✕"); x.type = "button"; x.setAttribute("aria-label", "Затвори настройките");
    x.addEventListener("click", function () { close(true); });
    head.appendChild(mark); head.appendChild(el("span", "cyb-ui-title", "CYBERNETIC")); head.appendChild(el("span", "cyb-ui-ver", "v" + VERSION));
    head.appendChild(find); head.appendChild(vb); head.appendChild(x);
    panel.appendChild(head);

    split = el("div", "cyb-ui-split");
    rail = el("nav", "cyb-ui-rail"); rail.setAttribute("aria-label", "Категории");
    rail.addEventListener("keydown", safe(onRailKey));
    stage = el("div", "cyb-ui-stage");

    /* what must be seen whatever the page: the theme is off, the versions differ, a newer theme is known, Lite is on */
    ui.notices = el("div", "cyb-ui-notices");
    ui.warn = el("div", "cyb-ui-note cyb-ui-warn", "Темата CYBERNETIC не е включена, затова промените няма да се виждат. Включи я в раздела Themes на настройките.");
    ui.warn.setAttribute("role", "status");
    ui.verWarn = el("div", "cyb-ui-note cyb-ui-warn", "");
    ui.verWarn.setAttribute("role", "status");
    ui.verWarn.hidden = true;
    ui.updNote = el("div", "cyb-ui-note cyb-ui-upd", "");
    ui.updNote.setAttribute("role", "status");
    ui.updNote.appendChild(el("span", "", ""));
    ui.updNote.appendChild(chip("Обнови", function () { updAll(!!updNewer(true)); }));
    ui.updNote.hidden = true;
    ui.lite = el("div", "cyb-ui-note", "Lite е включен: нищо не се движи, растерът и атмосферата са махнати. Бледите настройки са запазени, но сега не действат.");
    ui.lite.setAttribute("role", "status");
    cybPinBanner(ui.notices);
    [ui.warn, ui.verWarn, ui.updNote, ui.lite].forEach(function (n) { ui.notices.appendChild(n); });

    pane = el("div", "cyb-ui-pane"); pane.id = "cyb-ui-pane"; pane.setAttribute("role", "region"); pane.setAttribute("aria-label", "Настройки");
    ui.pane = pane;
    ui.found = el("div", "cyb-ui-found"); ui.found.setAttribute("role", "status"); ui.found.hidden = true;
    ui.empty = el("div", "cyb-ui-empty"); ui.empty.hidden = true; ui.empty.setAttribute("role", "status");
    ui.emptyText = el("p", "", "");
    ui.empty.appendChild(ui.emptyText);
    ui.empty.appendChild(chip("Изчисти търсенето", safe(function () { setQuery(""); q.focus(); })));
    pane.appendChild(ui.found); pane.appendChild(ui.empty);

    CATS.forEach(function (c) {
      var sec = el("section", "cyb-ui-cat"), hd = el("header", "cyb-ui-cath"), ce = { el: sec, cards: [] }, tab, ti, dot;
      sec.setAttribute("data-cat", c.id);
      sec.hidden = true;
      hd.appendChild(el("h2", "", c.title)); hd.appendChild(el("p", "", c.sub));
      sec.appendChild(hd);
      if (c.id === "home") buildHomeNew(sec, ce, c);
      else {
        c.groups.forEach(function (k) {
          var cd = buildCardNew(GBY[k], c);
          sec.appendChild(cd.el); ce.cards.push(cd);
        });
        if (c.id === "diag") {
          var dc = buildDiagNew();
          sec.appendChild(dc);
          ce.cards.push({ el: dc, searchable: true, items: null, hay: norm("Иконата в заглавната лента не е на мястото си копирай текст report диагностика " + c.title) });
        }
      }
      ui.cats[c.id] = ce;
      pane.appendChild(sec);

      if (c.cap) rail.appendChild(el("div", "cyb-ui-cap2", c.cap));
      tab = el("button", "cyb-ui-tab"); tab.type = "button"; tab.setAttribute("data-cat", c.id);
      ti = el("span", "cyb-ui-ti"); ti.appendChild(catIcon(c.icon)); ti.setAttribute("aria-hidden", "true");
      dot = el("i", "cyb-ui-dot" + (c.id === "diag" ? " cyb-ui-dotw" : "")); dot.hidden = true; ti.appendChild(dot);
      tab.appendChild(ti); tab.appendChild(el("span", "cyb-ui-tl", c.title));
      ui.tabs[c.id] = { btn: tab, badge: el("span", "cyb-ui-tb"), dot: dot };
      tab.appendChild(ui.tabs[c.id].badge);
      tab.addEventListener("click", safe(function () { onTab(c.id); }));
      rail.appendChild(tab);
    });
    renderProfiles();
    renderRules();
    onShown("L", function () { if (ui && ui.prof) ui.prof.exp.value = exportText(); });

    stage.appendChild(ui.notices); stage.appendChild(pane);
    split.appendChild(rail); split.appendChild(stage);
    panel.appendChild(split);
    doc.body.appendChild(panel);
    validateNew();
    if (!CATBY[uiCat]) uiCat = "home";
    setQuery("", true);
    applySearch();
    updateRail();
    renderChanged(true);
    CATBY[uiCat].groups.forEach(fireShown);
    ui.ready = true;
  }

  /* every control of every setting, every tool and every note that updateUi() reaches must be there: otherwise the new panel is not used */
  function validateNew() {
    var miss = [];
    ITEMS.forEach(function (it) {
      var ok = it.kind === "scheme" ? !!(ui.schemes[1] && ui.locks[it.id]) : it.kind === "switch" ? !!ui.switches[it.id] : it.kind === "range" ? !!ui.ranges[it.id] : it.kind === "colour" ? !!ui.colours[it.id] : !!ui.choices[it.id];
      if (!ok) miss.push(it.id);
    });
    GROUPS.forEach(function (g) { if (!ui.groups[g.key]) miss.push("group " + g.key); });
    SCHEMES.forEach(function (s) { if (!ui.schemes[s.n]) miss.push("scheme " + s.n); });
    PRESETS.forEach(function (p) { if (!ui.presets[p.id]) miss.push("preset " + p.id); });
    ["warn", "verWarn", "updNote", "lite", "profRow", "prof", "rules", "health", "fps", "pick", "skel", "tour", "auto", "upd", "diag", "search", "pane", "changed"].forEach(function (k) { if (!ui[k]) miss.push(k); });
    CATS.forEach(function (c) { if (!ui.cats[c.id] || !ui.tabs[c.id]) miss.push("category " + c.id); });
    if (miss.length) throw new Error("missing: " + miss.slice(0, 6).join(", "));
  }

  /* what the new panel adds to updateUi(): the second switches, the numbers in the list of categories, the strip of notices, the list of what changed */
  /* the notices strip is there only while one of its notes is */
  function syncNotices() {
    var anyNote = false, i;
    for (i = 0; i < ui.notices.children.length; i++) if (!ui.notices.children[i].hidden) anyNote = true;
    ui.notices.hidden = !anyNote;
  }
  /* what a change in the state of the update (a check that ended, an update applied) does to the new panel: the note above the settings and the dot on "Обновяване".
     renderUpdate() calls it, since a check can end while the panel is open and nothing else would tell the strip and the list of categories */
  function syncUpdateView() {
    if (!ui || !ui.ready) return;
    syncNotices();
    updateRail();
  }
  function updateViewNew(inert) {
    if (host.uiFail === "update") throw new Error("test: the new panel is made to fail while it is used");
    ui.quick.forEach(function (qk) {
      var lk = !!lockedBy(qk.id);
      qk.btn.setAttribute("aria-checked", val(qk.id) ? "true" : "false");
      qk.btn.disabled = lk;
      qk.row.classList.toggle("cyb-ui-inert", !!inert[qk.id]);
      qk.row.classList.toggle("cyb-ui-locked", lk);
      lockNote(qk.lock, qk.id);
    });
    updateRail();
    syncNotices();
    ui.changedDirty = true;
    if (!ui.cats.home.el.hidden) renderChanged(false);
  }

  /* ---- look of the new panel: everything is under #panel.cyb-ui-v2, so the old panel does not change by a single rule ---- */
  function cssNew(out, P) {
    var P2 = P + ".cyb-ui-v2", MONO = 'var(--cyb-font-mono,"JetBrains Mono",ui-monospace,Consolas,monospace)';
    function r(sel, body) { out.push(sel + "{" + body + "}"); }
    function d(suffix, body) { r(P2 + " " + suffix, body); }

    r(P + " .cyb-ui-viewbtn", "flex:none;padding:3px 8px;font-size:10.5px;white-space:nowrap");      /* the button that switches between the two panels (both have it) */

    r(P2, "width:min(780px,calc(100vw - 24px));height:min(640px,calc(100vh - 56px))");
    d(".cyb-ui-head", "flex-wrap:wrap;gap:8px 12px");
    d(".cyb-ui-title", "flex:0 0 auto");
    d(".cyb-ui-find", "position:relative;flex:1 1 200px;min-width:140px;max-width:400px;margin-left:auto");
    d(".cyb-ui-q", "-webkit-appearance:none;appearance:none;width:100%;height:30px;margin:0;padding:0 28px 0 31px;border:1px solid var(--c-line2);border-radius:3px;background:var(--c-void);color:var(--c-text);font-size:13.5px;font-weight:500;line-height:1.2");
    d(".cyb-ui-q::placeholder", "color:var(--c-dim);opacity:1");
    d(".cyb-ui-q::-webkit-search-cancel-button", "-webkit-appearance:none;display:none");
    d(".cyb-ui-q:focus", "border-color:var(--c-cyan)");
    d(".cyb-ui-qi", "position:absolute;left:9px;top:50%;width:15px;height:15px;margin-top:-7.5px;color:var(--c-dim);pointer-events:none");
    d(".cyb-ui-qx", "position:absolute;right:3px;top:50%;width:24px;height:24px;margin-top:-12px;padding:0;border:0;border-radius:3px;background:transparent;color:var(--c-dim);cursor:pointer;font-size:12px;line-height:1");
    d(".cyb-ui-qx:hover", "color:var(--c-cyan);background:color-mix(in srgb,var(--c-cyan) 12%,transparent)");

    d(".cyb-ui-split", "flex:1 1 auto;min-height:0;display:flex");
    d(".cyb-ui-rail", "flex:none;width:216px;display:flex;flex-direction:column;overflow-x:hidden;overflow-y:auto;padding:6px 0 12px;border-right:1px solid var(--c-line);background:color-mix(in srgb,var(--c-void) 62%,var(--c-panel))");
    d(".cyb-ui-cap2", "padding:16px 16px 5px;font:700 10.5px/1 " + MONO + ";letter-spacing:.2em;text-transform:uppercase;color:var(--c-dim)");
    d(".cyb-ui-tab", "position:relative;display:flex;align-items:center;gap:9px;width:100%;min-height:36px;margin:0;padding:6px 10px 6px 12px;border:0;border-left:2px solid transparent;border-radius:0;background:transparent;color:var(--c-strong);font-weight:600;font-size:13px;line-height:1.25;letter-spacing:0;text-align:left;cursor:pointer");
    d(".cyb-ui-tab:hover:not(:disabled)", "background:color-mix(in srgb,var(--c-cyan) 7%,transparent);color:var(--c-cyan)");
    d('.cyb-ui-tab[aria-current="true"]', "border-left-color:var(--c-cyan);background:color-mix(in srgb,var(--c-cyan) 13%,transparent);color:var(--c-cyan)");
    d(".cyb-ui-tab:disabled", "opacity:.38;cursor:default");
    d(".cyb-ui-tab:focus-visible", "outline-offset:-2px");
    d(".cyb-ui-ti", "position:relative;flex:none;width:17px;height:17px;color:var(--c-dim)");
    d(".cyb-ui-ti svg", "display:block;width:17px;height:17px");
    d('.cyb-ui-tab[aria-current="true"] .cyb-ui-ti,' + P2 + " .cyb-ui-tab:hover:not(:disabled) .cyb-ui-ti", "color:var(--c-cyan)");
    d(".cyb-ui-dot", "position:absolute;right:-4px;top:-3px;width:7px;height:7px;border-radius:50%;background:var(--cyb-online,#B6FF3C);box-shadow:0 0 0 2px var(--c-void)");
    d(".cyb-ui-tl", "flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap");
    d(".cyb-ui-tb", "flex:none;min-width:18px;padding:2px 4px;border:1px solid var(--c-line2);border-radius:2px;text-align:center;font:500 11px/1 " + MONO + ";color:var(--c-cyan)");

    d(".cyb-ui-stage", "flex:1 1 auto;min-width:0;display:flex;flex-direction:column");
    d(".cyb-ui-notices", "flex:none;display:grid;gap:8px;padding:12px 18px 0");
    d(".cyb-ui-pane", "flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;display:grid;gap:18px;align-content:start;padding:16px 18px 22px");
    d(".cyb-ui-cat", "display:grid;gap:12px;align-content:start;min-width:0");
    d(".cyb-ui-cath h2", "margin:0;font-weight:700;font-size:17px;line-height:1.2;letter-spacing:.16em;text-transform:uppercase;color:var(--c-strong)");
    d(".cyb-ui-cath p", "margin:4px 0 0;font-size:13px;line-height:1.4;color:var(--c-dim)");
    d(".cyb-ui-found", "font:500 12.5px/1.3 " + MONO + ";color:var(--c-dim)");
    d(".cyb-ui-empty", "display:grid;gap:12px;justify-items:center;padding:34px 12px;text-align:center;color:var(--c-dim)");
    d(".cyb-ui-empty p", "margin:0;max-width:34em;font-size:14px;line-height:1.45");

    d(".cyb-ui-card", "min-width:0;border:1px solid var(--c-line);border-radius:4px;background:color-mix(in srgb,var(--c-raised) 55%,transparent)");
    d(".cyb-ui-cardh", "display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--c-line)");
    d(".cyb-ui-cardh h3", "position:relative;margin:0;padding-left:11px;font-weight:700;font-size:12.5px;line-height:1.2;letter-spacing:.15em;text-transform:uppercase;color:var(--c-strong)");
    d(".cyb-ui-cardh h3::before", 'content:"";position:absolute;left:0;top:50%;width:3px;height:13px;margin-top:-6.5px;background:var(--c-cyan);box-shadow:0 0 8px -1px var(--c-cyan)');
    d(".cyb-ui-cnt", "margin-left:auto;font:500 11.5px/1 " + MONO + ";color:var(--c-cyan)");
    d(".cyb-ui-cardn", "padding:10px 14px 0;font-size:12.5px;line-height:1.4;color:var(--c-dim)");
    d(".cyb-ui-card>.cyb-ui-rows", "margin-top:-1px;padding:0 14px 6px");
    d(".cyb-ui-card .cyb-ui-row", "padding:11px 0;border-top:1px solid var(--c-line)");
    d(".cyb-ui-card .cyb-ui-row:first-child", "border-top:1px solid var(--c-line)");
    d(".cyb-ui-card>.cyb-ui-cardn+.cyb-ui-rows", "margin-top:8px");
    d(".cyb-ui-schemes", "grid-template-columns:repeat(auto-fill,minmax(148px,1fr));margin:12px 0 8px");
    d(".cyb-ui-presets .cyb-ui-cap", "display:none");
    d(".cyb-ui-presets", "margin:12px 0 8px");
    d(".cyb-ui-card .cyb-ui-btns", "margin:10px 0 8px");
    d(".cyb-ui-flash", "outline:2px solid var(--c-cyan);outline-offset:3px;background:color-mix(in srgb,var(--c-cyan) 9%,transparent)");
    d(".cyb-ui-chglist", "display:grid;gap:4px;margin:10px 0 4px;padding:0;list-style:none");
    d(".cyb-ui-chg", "display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:4px 10px;padding:5px 6px 5px 10px;border:1px solid var(--c-line);border-radius:3px;font-size:13px;line-height:1.3");
    d(".cyb-ui-chgname", "min-width:0;padding:0;border:0;background:transparent;color:var(--c-strong);font-weight:700;text-align:left;cursor:pointer");
    d(".cyb-ui-chgname:hover", "color:var(--c-cyan)");
    d(".cyb-ui-chgcat", "font-weight:500;color:var(--c-dim)");
    d(".cyb-ui-chgval", "font:500 12px/1 " + MONO + ";color:var(--c-cyan)");
    d(".cyb-ui-chgback", "padding:2px 8px;font-size:13px;letter-spacing:0");
    d(".cyb-ui-card>.cyb-ui-rows>.cyb-ui-diag", "border-top:0;padding-top:10px");

    out.push("@media (max-width:760px){" + [
      P2 + "{height:calc(100vh - 56px)}",
      P2 + " .cyb-ui-split{flex-direction:column}",
      P2 + " .cyb-ui-rail{flex:none;width:auto;flex-direction:row;overflow-x:auto;overflow-y:hidden;padding:0;border-right:0;border-bottom:1px solid var(--c-line)}",
      P2 + " .cyb-ui-cap2{display:none}",
      P2 + " .cyb-ui-tab{flex:none;width:auto;min-height:40px;border-left:0;border-bottom:2px solid transparent;padding:6px 12px}",
      P2 + ' .cyb-ui-tab[aria-current="true"]{border-bottom-color:var(--c-cyan)}',
      P2 + " .cyb-ui-tl{flex:none;white-space:nowrap}",
      P2 + " .cyb-ui-find{flex:1 1 100%;max-width:none;order:5;margin-left:0}"
    ].join("") + "}");
  }

  /* ---------------------------------------------------------------------------------------------------------------
     A picture or a GIF over the whole window (2.7.1)
     --------------------------------------------------------------------------------------------------------------- */
  /* Discord's viewer covers the window with a 92 % dark backdrop. The endless decorations behind it cannot be seen there, yet
     they went on being redrawn exactly while the viewer was opening. While it is open they stand where they are and go on
     from the same place when it closes. Only their speed is set to zero, so every other way of pausing them keeps working.
     One-off effects, Discord's own animations and what is drawn over the viewer (scanlines, the runner, snow, the cursor)
     are left alone. */
  var VIEW_SEL = '[class*="carouselModal_"],[class*="mediaModal_"]';
  var VIEW = { el: null, held: [], timer: 0 };

  function viewOpened() {
    var el, app, list, i, a, t;
    if (!started || VIEW.el || !doc.getAnimations) return;
    el = doc.querySelector(VIEW_SEL);
    if (!el) return;
    VIEW.el = el;
    VIEW.timer = win.setInterval(viewWatch, 200);
    app = doc.getElementById("app-mount");
    if (!app) return;
    list = doc.getAnimations();
    for (i = 0; i < list.length; i++) {
      a = list[i];
      try {
        t = a.effect && a.effect.target;
        if (!t || !a.animationName || a.animationName.indexOf("cyb-") !== 0 || !app.contains(t) || el.contains(t)) continue;
        if (!(a.effect.getTiming().iterations > 1000)) continue;
        a.updatePlaybackRate(0);
        VIEW.held.push(a);
      } catch (e) { /* this one goes on moving */ }
    }
  }
  /* closed: the viewer is gone from the page (it can also be drawn anew while it stays open) */
  function viewWatch() {
    if (VIEW.el && !VIEW.el.isConnected) VIEW.el = doc.querySelector(VIEW_SEL);
    if (!VIEW.el) viewDone();
  }
  function viewDone() {
    var i;
    win.clearInterval(VIEW.timer); VIEW.timer = 0; VIEW.el = null;
    if (!VIEW.held.length) return;
    for (i = 0; i < VIEW.held.length; i++) { try { VIEW.held[i].updatePlaybackRate(1); } catch (e) { /* gone with its element */ } }
    VIEW.held = [];
    cadSync();
  }
  /* every way of opening it ends in a click (the keyboard's Enter too), and Discord draws the viewer just after */
  function viewOnClick() {
    if (VIEW.el) return;
    win.requestAnimationFrame(viewOpened);
    win.setTimeout(viewOpened, 100);
    win.setTimeout(viewOpened, 400);
    win.setTimeout(viewOpened, 1000);                            /* the first time Discord may still be loading it */
  }
  function viewStart() { doc.addEventListener("click", viewOnClick, true); }
  function viewStop() { doc.removeEventListener("click", viewOnClick, true); viewDone(); }

  /* ---------------------------------------------------------------------------------------------------------------
     A picture of your own behind the chat (2.8.0)
     --------------------------------------------------------------------------------------------------------------- */
  /* The picture stays in this computer's IndexedDB: not in the saved settings (those are written often and would grow by
     megabytes) and nowhere else. A still photo is kept no larger than the screen needs, so it does not sit in memory at the
     camera's size, and a blurred one is drawn small once and stretched, which looks the same and costs next to nothing
     afterwards. A GIF stays as it is and stands on its first frame while Discord is not in front, while you are away, with
     the movement off and in Lite. */
  var WP_ID = "cybernetic-wallpaper", WP_ATTR = "data-cyb-wall", WP_DB = "cybernetic-wallpaper", WP_STORE = "picture", WP_KEY = "current";
  var WP_MAX_FILE = 30, WP_MAX_ANIM = 15, WP_MAX_SIDE = 2560, WP_THUMB = 320;                   /* megabytes, megabytes, pixels, pixels */
  var WP = { rec: null, loaded: false, loading: false, box: null, urls: { main: "", still: "", blur: "", thumb: "" }, blurKey: "", job: 0, timer: 0, msg: "", bad: false, busy: false, gone: null, seq: 0, mo: null, watched: null };

  function wpCss() {
    return '[class*="chatContent_"][' + WP_ATTR + "]{position:relative;isolation:isolate}" +
      "#" + WP_ID + "{position:absolute;inset:0;z-index:-2;overflow:hidden;pointer-events:none;contain:strict}" +
      "#" + WP_ID + " i{position:absolute;inset:0;background-position:center;background-size:cover;background-repeat:no-repeat}";
  }

  /* the little database: one record, the picture in use */
  function wpTx(mode, run) {
    return new Promise(function (ok, no) {
      var open;
      try { open = win.indexedDB.open(WP_DB, 1); } catch (e) { no(e); return; }
      open.onupgradeneeded = function () { open.result.createObjectStore(WP_STORE); };
      open.onerror = open.onblocked = function () { no(open.error || new Error("IndexedDB")); };
      open.onsuccess = function () {
        var db = open.result, tx, req;
        try { tx = db.transaction(WP_STORE, mode); req = run(tx.objectStore(WP_STORE)); } catch (e) { db.close(); no(e); return; }
        tx.oncomplete = function () { var v = req.result; db.close(); ok(v); };
        tx.onerror = tx.onabort = function () { var err = tx.error; db.close(); no(err || new Error("IndexedDB")); };
      };
    });
  }
  function wpLoad() {
    var seq = WP.seq;
    if (WP.loaded || WP.loading) return;
    WP.loading = true;
    wpTx("readonly", function (s) { return s.get(WP_KEY); }).then(function (rec) {
      if (seq !== WP.seq || !started) return;
      WP.loading = false; WP.loaded = true;
      if (rec && rec.blob && rec.w > 0 && rec.h > 0) { WP.rec = rec; wpUrls(); }
      wpSync(); renderWall();
    }, function (e) {
      if (seq !== WP.seq || !started) return;
      WP.loading = false; WP.loaded = true;
      dlog("warn", "фон", "Запазената снимка не можа да се прочете (" + ((e && e.name) || "грешка") + ").");
      renderWall();
    });
  }

  function wpRevoke(url) { if (url) { try { win.URL.revokeObjectURL(url); } catch (e) { /* gone already */ } } }
  function wpDropUrls() {
    wpRevoke(WP.urls.main); wpRevoke(WP.urls.still); wpRevoke(WP.urls.blur); wpRevoke(WP.urls.thumb);
    WP.urls.main = WP.urls.still = WP.urls.blur = WP.urls.thumb = "";
    WP.blurKey = ""; WP.job++;
    win.clearTimeout(WP.timer); WP.timer = 0;
  }
  function wpUrls() {
    wpDropUrls();
    WP.urls.main = win.URL.createObjectURL(WP.rec.blob);
    if (WP.rec.still) WP.urls.still = win.URL.createObjectURL(WP.rec.still);
    if (WP.rec.thumb) WP.urls.thumb = win.URL.createObjectURL(WP.rec.thumb);
  }

  /* a canvas of w × h with the picture on it, blurred by so many pixels of the canvas; drawn a little over the edges, so
     that the blur does not fade them */
  function wpDraw(src, w, h, blur) {
    var c = doc.createElement("canvas"), g, m = blur > 0 ? Math.ceil(blur * 3) : 0;
    c.width = w; c.height = h;
    g = c.getContext("2d");
    g.imageSmoothingQuality = "high";
    if (blur > 0) g.filter = "blur(" + blur.toFixed(2) + "px)";
    g.drawImage(src, -m, -m, w + 2 * m, h + 2 * m);
    return c;
  }
  function wpEncode(c) {
    return new Promise(function (ok, no) {
      c.toBlob(function (b) { c.width = c.height = 0; if (b) ok(b); else no(new Error("encode")); }, "image/webp", 0.9);
    });
  }
  /* a GIF, or a WebP with the animation flag in its header */
  function wpAnimated(file) {
    if (file.type === "image/gif") return Promise.resolve(true);
    if (file.type !== "image/webp") return Promise.resolve(false);
    return file.slice(0, 32).arrayBuffer().then(function (buf) {
      var a = new Uint8Array(buf);
      return a.length > 20 && a[12] === 0x56 && a[13] === 0x50 && a[14] === 0x38 && a[15] === 0x58 && (a[20] & 2) !== 0;
    });
  }

  /* the blurred picture: drawn once, at a third of the size it is shown at or less, and stretched back */
  function wpPlanBlur(blur, host, still) {
    var hw = host.clientWidth || win.innerWidth, hh = host.clientHeight || win.innerHeight;
    var key = blur + "|" + Math.round(hw / 120) + "x" + Math.round(hh / 120) + "|" + (still ? "s" : "m");
    if (key === WP.blurKey) return;
    WP.blurKey = key;
    win.clearTimeout(WP.timer);
    WP.timer = win.setTimeout(function () { WP.timer = 0; wpBake(blur, hw, hh, still ? WP.rec && WP.rec.still : WP.rec && WP.rec.blob); }, WP.urls.blur ? 150 : 0);
  }
  function wpBake(blur, hw, hh, src) {
    var job = ++WP.job;
    if (!src || !started) return;
    win.createImageBitmap(src).then(function (b) {
      var cover = Math.max(hw / b.width, hh / b.height), k = Math.min(1, cover / Math.max(1, blur / 3)), c;
      c = wpDraw(b, Math.max(1, Math.round(b.width * k)), Math.max(1, Math.round(b.height * k)), blur * k / cover);
      b.close();
      return wpEncode(c);
    }).then(function (out) {
      var old;
      if (job !== WP.job || !started) return;
      old = WP.urls.blur; WP.urls.blur = win.URL.createObjectURL(out);
      wpSync();
      wpRevoke(old);
    }).catch(function (e) {
      var old;
      dlog("warn", "фон", "Снимката не можа да се размаже (" + ((e && e.name) || "грешка") + ").", "wp-blur");
      if (job !== WP.job || !started) return;
      old = WP.urls.blur; WP.urls.blur = win.URL.createObjectURL(src);              /* better the picture without the blur than nothing */
      wpSync();
      wpRevoke(old);
    });
  }

  function wpWanted() { return started && !!WP.rec && val("wall-on") === 1 && val("cyb-contrast") !== 1 && themeOn(); }
  function wpStill() {
    return !!(WP.rec && WP.rec.anim && WP.urls.still &&
      (liteNow() || val("line-motion") === 0 || auto.bg || auto.idle || PILOT.level >= 3 || mqOn("prefers-reduced-motion: reduce")));
  }
  function wpWatch(node) {
    if (node === WP.watched || !win.MutationObserver) return;
    if (WP.mo) WP.mo.disconnect();
    WP.watched = node;
    if (!node) return;
    WP.mo = WP.mo || new win.MutationObserver(wpSync);
    WP.mo.observe(node, { childList: true });
  }
  function wpOff() {
    var h;
    if (!WP.box) return;
    h = WP.box.parentNode;
    WP.box.remove(); WP.box = null;
    if (h && h.removeAttribute) h.removeAttribute(WP_ATTR);
  }
  /* the picture is in the chat that is on screen; another channel is often another box */
  function wpSync() {
    var host, pic, blur, still, url, filter = "", inset = "0px", op;
    if (!started) return;
    if (!WP.loaded) { if (val("wall-on") === 1) wpLoad(); return; }
    if (!wpWanted()) { wpOff(); wpWatch(null); return; }
    host = doc.querySelector('[class*="chatContent_"]');
    if (!host) { wpOff(); return; }                       /* the watch stays: the new chat is usually put in the same place */
    if (!WP.box || WP.box.parentNode !== host) {
      wpOff();
      WP.box = el("div"); WP.box.id = WP_ID; WP.box.setAttribute("aria-hidden", "true");
      WP.box.appendChild(el("i"));
      host.appendChild(WP.box);
    }
    if (!host.hasAttribute(WP_ATTR)) host.setAttribute(WP_ATTR, "");
    wpWatch(host.parentNode);
    pic = WP.box.firstChild;
    blur = val("wall-blur"); still = wpStill();
    url = still ? WP.urls.still : WP.urls.main;
    if (blur > 0) {
      if (WP.rec.anim && !still) { filter = "blur(" + blur + "px)"; inset = -2 * blur + "px"; }     /* a moving one is blurred as it moves */
      else { wpPlanBlur(blur, host, still); url = WP.urls.blur; }                                  /* nothing until the blurred one is drawn */
    }
    if (pic.getAttribute("data-u") !== url) { pic.setAttribute("data-u", url); pic.style.backgroundImage = url ? 'url("' + url + '")' : ""; }
    if (pic.getAttribute("data-f") !== filter) { pic.setAttribute("data-f", filter); pic.style.filter = filter; pic.style.inset = inset; }
    op = String((100 - val("wall-dim")) / 100);
    if (WP.box.getAttribute("data-o") !== op) { WP.box.setAttribute("data-o", op); WP.box.style.opacity = op; }
  }

  function wpSay(msg, bad) { WP.msg = msg; WP.bad = !!bad; renderWall(); }
  function wpUse(rec) { WP.rec = rec; WP.loaded = true; WP.loading = false; wpUrls(); wpSync(); renderWall(); }
  function wpKeep(rec, done) {
    var seq = WP.seq;
    wpTx("readwrite", function (s) { return s.put(rec, WP_KEY); }).then(function () { if (seq === WP.seq) wpSay(done); }, function (e) {
      dlog("warn", "фон", "Снимката не можа да се запази на диска (" + ((e && e.name) || "грешка") + ").");
      if (seq === WP.seq) wpSay("Снимката се вижда, но не можа да се запази на диска: ще изчезне при рестарт.", true);
    });
  }
  function wpImport(file) {
    var seq, anim = false, name;
    if (WP.busy || !file || !started) return;
    if (!/^image\//.test(file.type || "")) { wpSay("Това не е снимка.", true); return; }
    if (file.size > WP_MAX_FILE * 1048576) { wpSay("Файлът е по-голям от " + WP_MAX_FILE + " MB.", true); return; }
    name = String(file.name || "снимка").slice(0, 80);
    WP.busy = true; seq = ++WP.seq; wpSay("Подготвям снимката…");
    wpAnimated(file).then(function (a) {
      anim = a;
      if (a && file.size > WP_MAX_ANIM * 1048576) throw new Error("size");
      return win.createImageBitmap(file);
    }).then(function (b) {
      var k = Math.min(1, WP_MAX_SIDE / Math.max(b.width, b.height)), w = Math.max(1, Math.round(b.width * k)), h = Math.max(1, Math.round(b.height * k)), out;
      var tk = Math.min(1, WP_THUMB / Math.max(b.width, b.height)), thumb;
      thumb = wpEncode(wpDraw(b, Math.max(1, Math.round(b.width * tk)), Math.max(1, Math.round(b.height * tk)), 0));
      if (anim) out = wpEncode(wpDraw(b, w, h, 0)).then(function (first) { return { blob: file, still: first, w: b.width, h: b.height }; });
      else if (k === 1 && /^image\/(jpeg|webp)$/.test(file.type) && file.size <= 1572864) out = Promise.resolve({ blob: file, still: null, w: w, h: h });
      else out = wpEncode(wpDraw(b, w, h, 0)).then(function (small) { return { blob: small, still: null, w: w, h: h }; });
      return Promise.all([out, thumb]).then(function (r) { r[0].thumb = r[1]; if (b.close) b.close(); return r[0]; });
    }).then(function (r) {
      var rec;
      if (seq !== WP.seq || !started) return;
      rec = { v: 1, name: name, anim: anim, w: r.w, h: r.h, size: r.blob.size, blob: r.blob, still: r.still, thumb: r.thumb };
      WP.gone = null; WP.busy = false;
      wpUse(rec);
      state["wall-on"] = 1; pilotMine("wall-on"); apply(true);
      wpKeep(rec, "Готово: снимката е зад чата.");
    }).catch(function (e) {
      if (seq !== WP.seq) return;
      WP.busy = false;
      wpSay(e && e.message === "size" ? "Анимираната снимка е по-голяма от " + WP_MAX_ANIM + " MB." : "Снимката не можа да се отвори.", true);
      dlog("warn", "фон", "Избраният файл не можа да се отвори (" + ((e && e.name) || "грешка") + ").");
    });
  }
  function wpRemove() {
    if (!WP.rec) return;
    WP.gone = { rec: WP.rec, on: state["wall-on"] };
    WP.seq++; WP.busy = false; WP.rec = null; WP.loaded = true; WP.loading = false;
    wpDropUrls(); wpOff(); wpWatch(null);
    delete state["wall-on"]; apply(true);
    wpTx("readwrite", function (s) { return s["delete"](WP_KEY); }).catch(function (e) { dlog("warn", "фон", "Снимката не можа да се изтрие от диска (" + ((e && e.name) || "грешка") + ")."); });
    wpSay("Снимката е махната.");
    toast("CYBERNETIC: снимката зад чата е махната.", [{ label: "Отмени", run: wpUndo }], 20000);
  }
  function wpUndo() {
    var g = WP.gone;
    if (!g || !started) return;
    WP.gone = null; WP.seq++;
    wpUse(g.rec);
    if (g.on !== undefined) state["wall-on"] = g.on;
    apply(true);
    wpKeep(g.rec, "Снимката е върната.");
  }
  function wpStop() {
    wpOff(); wpWatch(null); wpDropUrls();
    WP.seq++; WP.rec = null; WP.loaded = false; WP.loading = false; WP.busy = false; WP.gone = null; WP.msg = ""; WP.bad = false; WP.mo = null;
  }

  /* the panel: a small preview, the buttons, and what happened */
  function wpSize(n) { return n >= 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
  function buildWallTool(rows) {
    var w = {}, box = el("div", "cyb-ui-wall"), head = el("div", "cyb-ui-wallrow"), btns = el("div", "cyb-ui-btns"), pick = el("input");
    box.appendChild(el("div", "cyb-ui-small", "Снимка или GIF зад съобщенията. Остава само на този компютър. Размазването на GIF товари повече."));
    w.pic = el("img", "cyb-ui-wallpic"); w.pic.alt = "Избраната снимка";
    w.info = el("div", "cyb-ui-small");
    head.appendChild(w.pic); head.appendChild(w.info);
    pick.type = "file"; pick.accept = "image/*"; pick.hidden = true; pick.className = "cyb-ui-wallfile";
    pick.setAttribute("aria-label", "Снимка или GIF за фона");
    pick.addEventListener("change", function () { var f = pick.files && pick.files[0]; if (f) wpImport(f); pick.value = ""; });
    w.choose = chip("Избери снимка…", function () { pick.click(); });
    w.remove = chip("Премахни", wpRemove);
    w.undo = chip("Отмени махането", wpUndo);
    btns.appendChild(w.choose); btns.appendChild(w.remove); btns.appendChild(w.undo); btns.appendChild(pick);
    w.stat = el("div", "cyb-ui-status cyb-ui-wallstat"); w.stat.setAttribute("role", "status");
    box.appendChild(head); box.appendChild(btns); box.appendChild(w.stat);
    rows.insertBefore(box, rows.firstChild);
    ui.wall = w;
    wpLoad();
    renderWall();
  }
  function renderWall() {
    var w = ui && ui.wall, r = WP.rec, u;
    if (!w) return;
    u = r ? WP.urls.thumb || WP.urls.still || WP.urls.main : "";
    if ((w.pic.getAttribute("src") || "") !== u) { if (u) w.pic.setAttribute("src", u); else w.pic.removeAttribute("src"); }
    w.pic.hidden = !r;
    setText(w.info, r ? r.name + " · " + r.w + " × " + r.h + " · " + wpSize(r.size) + (r.anim ? " · анимирана" : "") : WP.loaded ? "Още няма избрана снимка." : "Зареждам…");
    w.remove.hidden = !r;
    w.undo.hidden = !(WP.gone && !r);
    w.choose.disabled = w.remove.disabled = WP.busy;
    setText(w.choose, r ? "Смени снимката…" : "Избери снимка…");
    setText(w.stat, WP.msg);
    w.stat.hidden = !WP.msg;
    w.stat.classList.toggle("bad", WP.bad);
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Another channel: a scan goes down the chat and the channel's name glitches once (2.8.0)
     --------------------------------------------------------------------------------------------------------------- */
  /* Discord gives no event for it, so the address is read where a switch can come from: the window's title changes with the
     channel, and a click or a key may start one. Nothing runs between switches, and one switch costs two short animations. */
  var SW_ID = "cybernetic-switch";
  var SW = { key: "", obs: null, timers: [], box: null, fall: 0, runs: 0, raf: 0 };

  function swCss() {
    return "#" + SW_ID + "{position:fixed;z-index:100;overflow:hidden;pointer-events:none;contain:strict}" +
      "#" + SW_ID + " i{position:absolute;inset:0;transform:translate3d(0,-100%,0);background:linear-gradient(to bottom,transparent calc(100% - 96px)," +
      "color-mix(in srgb,var(--cyb-cyan,#00F0FF) 13%,transparent) calc(100% - 2px),var(--cyb-cyan,#00F0FF) calc(100% - 2px))}";
  }
  /* the server and the channel of the address; a link to a message in the same channel is not a switch */
  function swKey() {
    var m = /^\/channels\/([^\/]+)(?:\/([^\/]+))?/.exec(String((win.location && win.location.pathname) || ""));
    return m ? m[1] + "/" + (m[2] || "") : "";
  }
  function swWanted() {
    return started && val("fx-switch") === 1 && !liteNow() && val("line-motion") !== 0 && val("cyb-contrast") !== 1 &&
      !auto.bg && !auto.idle && !VIEW.el && themeOn() && !mqOn("prefers-reduced-motion: reduce");
  }
  function swCheck() {
    var k = swKey(), was = SW.key;
    if (!k || k === was) return;
    SW.key = k;
    wpSync();                                                    /* the picture behind the chat moves to the new box */
    if (was && !SW.raf && swWanted()) SW.raf = win.requestAnimationFrame(function () { SW.raf = 0; swRun(); });
  }
  function swClear() { win.clearTimeout(SW.fall); SW.fall = 0; if (SW.box) { SW.box.remove(); SW.box = null; } }
  /* the name in the chat's header (the mock and the versions of Discord differ a little in how they mark it) */
  function swName() {
    var head = doc.querySelector('[class*="chat"] [class*="upperContainer_"]') || doc.querySelector('[class*="upperContainer_"]');
    return head && (head.querySelector("h1") || head.querySelector('[class*="titleWrapper_"]') || head.querySelector(":scope > span"));
  }
  function swRun() {
    var chat, r, box, line, a, name, c, m;
    if (!swWanted()) return;
    swClear();
    chat = doc.querySelector('[class*="chatContent_"]');
    r = chat && chat.getBoundingClientRect();
    if (r && r.width > 40 && r.height > 40 && doc.body.animate) {
      box = el("div"); box.id = SW_ID; box.setAttribute("aria-hidden", "true");
      box.style.left = r.left + "px"; box.style.top = r.top + "px"; box.style.width = r.width + "px"; box.style.height = r.height + "px";
      line = el("i"); box.appendChild(line); doc.body.appendChild(box); SW.box = box;
      a = line.animate([
        { transform: "translate3d(0,-100%,0)", opacity: 0 }, { opacity: 1, offset: 0.15 },
        { opacity: 1, offset: 0.75 }, { transform: "translate3d(0,0,0)", opacity: 0 }
      ], { duration: 480, easing: "cubic-bezier(.3,.1,.3,1)" });
      a.onfinish = a.oncancel = function () { box.remove(); if (SW.box === box) SW.box = null; };
      SW.fall = win.setTimeout(swClear, 900);                                                                  /* if the events never come */
    }
    name = swName();
    if (name && name.animate) {
      c = themeColour("--cyb-cyan", "#00F0FF"); m = themeColour("--cyb-magenta", "#FF2BD6");
      name.animate([
        { transform: "translateX(0)", textShadow: "none" },
        { transform: "translateX(-3px)", textShadow: "3px 0 " + m + ", -3px 0 " + c, offset: 0.1 },
        { transform: "translateX(3px)", textShadow: "-3px 0 " + m + ", 3px 0 " + c, offset: 0.28 },
        { transform: "translateX(-1px)", textShadow: "2px 0 " + c, offset: 0.48 },
        { transform: "translateX(2px)", textShadow: "-1px 0 " + m, offset: 0.68 },
        { transform: "translateX(0)", textShadow: "none" }
      ], { duration: 420, easing: "steps(12, end)" });
    }
    SW.runs++;
  }
  function swDrop() { var i; for (i = 0; i < SW.timers.length; i++) win.clearTimeout(SW.timers[i]); SW.timers = []; }
  function swKick() {
    var i;
    for (i = 0; i < SW.timers.length; i++) win.clearTimeout(SW.timers[i]);
    SW.timers = [win.setTimeout(swCheck, 30), win.setTimeout(swCheck, 180), win.setTimeout(swCheck, 600)];
  }
  function swOnKey(e) { if (e.key === "Enter" || e.altKey || e.ctrlKey || e.metaKey) swKick(); }
  function swStart() {
    var t = doc.querySelector("title");
    SW.key = swKey();
    doc.addEventListener("click", swKick, true);
    doc.addEventListener("keyup", swOnKey, true);
    win.addEventListener("popstate", swKick);
    if (t && win.MutationObserver) { SW.obs = new win.MutationObserver(swCheck); SW.obs.observe(t, { childList: true, characterData: true, subtree: true }); }
  }
  function swStop() {
    doc.removeEventListener("click", swKick, true);
    doc.removeEventListener("keyup", swOnKey, true);
    win.removeEventListener("popstate", swKick);
    if (SW.obs) { SW.obs.disconnect(); SW.obs = null; }
    swDrop(); swClear();
    if (SW.raf) { win.cancelAnimationFrame(SW.raf); SW.raf = 0; }
    SW.key = "";
  }

  /* ---------------------------------------------------------------------------------------------------------------
     A profile as an ID card: corner marks, a tag, a ring round the avatar and one scan over it (2.8.0)
     --------------------------------------------------------------------------------------------------------------- */
  /* A layer of its own is put on the card, so that nothing of Discord's (a Nitro theme among it) is drawn over or replaced.
     A card opens from a click or a key; nothing watches the page in between, and the scan plays when the card opens. */
  var ID_CLS = "cyb-idcard", ID_SEL = ".user-profile-popout,.user-profile-modal-v2";
  var IDC = { timers: [] };

  function idCss() {
    var c = "var(--cyb-cyan,#00F0FF)", g = "linear-gradient(" + c + "," + c + ")", corner = [];
    ["0 0", "100% 0", "0 100%", "100% 100%"].forEach(function (p) { corner.push(g + " " + p + "/18px 2px no-repeat", g + " " + p + "/2px 18px no-repeat"); });
    return ":where(.user-profile-popout,.user-profile-modal-v2){position:relative}" +
      "." + ID_CLS + "{position:absolute;inset:0;z-index:9;overflow:hidden;pointer-events:none;border-radius:inherit}" +
      "." + ID_CLS + ">b{position:absolute;inset:3px;background:" + corner.join(",") + ";animation:cyb-id-snap .25s ease-out both}" +
      ".cyb-id-tag{position:absolute;left:10px;top:10px;display:flex;align-items:center;gap:6px;padding:3px 7px;font:700 10px/1.2 var(--cyb-font-mono,\"JetBrains Mono\",monospace);" +
      "letter-spacing:.14em;color:" + c + ";background:color-mix(in srgb,var(--cyb-void,#07090D) 80%,transparent);border:1px solid color-mix(in srgb," + c + " 45%,transparent)}" +
      ".cyb-id-tag::after{content:\"\";width:30px;height:9px;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 3px,currentColor 3px 5px,transparent 5px 6px)}" +
      ".cyb-id-av{position:absolute;overflow:hidden;border-radius:50%;border:1px dashed color-mix(in srgb," + c + " 75%,transparent)}" +
      ".cyb-id-av[hidden]{display:none}" +
      ".cyb-id-av>i{position:absolute;inset:0;transform:translateY(-100%);background:linear-gradient(to bottom,transparent calc(100% - 22px)," +
      "color-mix(in srgb," + c + " 40%,transparent) calc(100% - 2px)," + c + " calc(100% - 2px))}" +
      ".cyb-id-av>i.run{animation:cyb-id-scan .9s cubic-bezier(.4,0,.6,1) .15s 2}" +
      "." + ID_CLS + ".still>b,." + ID_CLS + ".still i{animation:none}" +
      "@keyframes cyb-id-scan{0%{transform:translateY(-100%);opacity:1}85%{opacity:1}100%{transform:translateY(0);opacity:0}}" +
      "@keyframes cyb-id-snap{from{transform:scale(1.04);opacity:0}to{transform:scale(1);opacity:1}}" +
      "@media (prefers-reduced-motion:reduce){." + ID_CLS + ">b,." + ID_CLS + " i{animation:none}}";
  }
  function idWanted() { return started && val("fx-idcard") === 1 && !liteNow() && val("cyb-contrast") !== 1 && themeOn(); }
  /* the big round picture of the card (the small ones of friends in common are not it) */
  function idAvatar(pop) {
    var list = pop.querySelectorAll('[class*="avatarWrapper_"] [role="img"],[class*="avatar"][role="img"],[class*="avatarWrapper_"],[role="img"][aria-label],img[class*="avatar_"]'), i, w;
    for (i = 0; i < list.length; i++) {
      w = list[i].getBoundingClientRect().width;
      if (w >= 48 && w <= 220) return list[i];
    }
    return null;
  }
  function idPlace(pop, ov) {
    var ring = ov.lastChild, av = idAvatar(pop), p, r, k, size, css;
    if (!av || !pop.offsetWidth) return;
    p = pop.getBoundingClientRect(); r = av.getBoundingClientRect(); k = p.width / pop.offsetWidth || 1;       /* a card that is still growing in is scaled */
    size = Math.round(r.width / k) + 10;
    css = "left:" + Math.round((r.left - p.left) / k - 5 - pop.clientLeft) + "px;top:" + Math.round((r.top - p.top) / k - 5 - pop.clientTop + pop.scrollTop) +
      "px;width:" + size + "px;height:" + size + "px";
    if (ring.getAttribute("data-at") !== css) { ring.setAttribute("data-at", css); ring.style.cssText = css; }
    if (ring.hidden) { ring.hidden = false; ring.firstChild.className = "run"; }
  }
  function idDress(pop) {
    var ov = null, k, ring;
    for (k = pop.firstElementChild; k; k = k.nextElementSibling) if (k.classList.contains(ID_CLS)) { ov = k; break; }
    if (!ov) {
      ov = el("div", ID_CLS); ov.setAttribute("aria-hidden", "true");
      ov.appendChild(el("b"));
      ov.appendChild(el("span", "cyb-id-tag", "// ДОСИЕ"));
      ring = el("span", "cyb-id-av"); ring.hidden = true; ring.appendChild(el("i")); ov.appendChild(ring);
      pop.appendChild(ov);
    }
    ov.classList.toggle("still", val("line-motion") === 0);
    idPlace(pop, ov);
  }
  function idClear() { var l = doc.querySelectorAll("." + ID_CLS), i; for (i = 0; i < l.length; i++) l[i].remove(); }
  function idAll() {
    var list, i;
    if (!started) return;
    if (!idWanted()) { idClear(); return; }
    list = doc.querySelectorAll(ID_SEL);
    for (i = 0; i < list.length; i++) idDress(list[i]);
  }
  function idDrop() { var i; for (i = 0; i < IDC.timers.length; i++) win.clearTimeout(IDC.timers[i]); IDC.timers = []; }
  /* after a click or Enter a card may appear, at once or a little later, and fill itself in */
  function idKick() {
    idDrop();
    IDC.timers = [16, 90, 260, 650, 1500].map(function (ms) { return win.setTimeout(idAll, ms); });
  }
  function idOnKey(e) { if (e.key === "Enter" || e.key === " ") idKick(); }
  function idStart() {
    doc.addEventListener("click", idKick, true);
    doc.addEventListener("keyup", idOnKey, true);
  }
  function idStop() {
    doc.removeEventListener("click", idKick, true);
    doc.removeEventListener("keyup", idOnKey, true);
    idDrop(); idClear();
  }

  /* ---------------------------------------------------------------------------------------------------------------
     Start / stop
     --------------------------------------------------------------------------------------------------------------- */
  function start() {
    if (started) return;
    started = true;
    startedAt = Date.now();
    via = "";
    floating = false;
    floatTold = false;
    loadSaved();
    uiView = ""; uiFail = ""; uiCat = "home"; uiQuery = "";
    ovl = {}; ovlWhy = {}; ovlSched = null; ovlServer = null; curGuild = ""; lastUndo = null;
    styleEl = doc.createElement("style"); styleEl.id = STYLE_ID; doc.head.appendChild(styleEl);
    uiStyleEl = doc.createElement("style"); uiStyleEl.id = UI_STYLE_ID; uiStyleEl.textContent = css(); doc.head.appendChild(uiStyleEl);
    refreshLayers(true);                      /* the layers of the server and of the schedule are on the page from the first moment */
    styleEl.textContent = cssText();
    ensure();
    timer = win.setInterval(ensure, RECHECK_MS);
    win.addEventListener("resize", onResize);
    doc.addEventListener("keydown", onKeydown, true);
    startAuto();
    startUpd();
    try { xtraStart(); } catch (eX) { dlog("error", "екстри", "Не тръгнаха: " + String((eX && eX.message) || eX)); }
    try { diagStart(); } catch (eD) { /* the diagnostics must not stop the plugin from starting */ }
    cadLife();
    pilotLife();
    viewStart();
    swStart();
    idStart();
  }

  function stop(opts) {
    if (!started) return;
    flushSave();
    started = false;
    stopCursor();
    stopUpd(!!(opts && opts.swap));
    stopAuto();
    viewStop();
    swStop();
    idStop();
    wpStop();
    resetUndo = null; delStack = [];
    cadStop();
    pilotStop();
    PILOT.set = {}; PILOT.level = 0;
    win.clearTimeout(panelSweep); panelSweep = 0;
    try { xtraStop(); } catch (eX) { /* the extras must not stop the plugin from stopping */ }
    stopPick(true);
    stopTour();
    try { diagStop(); } catch (eD) { /* the diagnostics must not stop the plugin from stopping */ }
    win.clearInterval(timer); timer = 0;
    win.removeEventListener("resize", onResize);
    doc.removeEventListener("keydown", onKeydown, true);
    isOpen = false;
    uiView = ""; uiQuery = "";
    synced = false;
    rootStyle = null;
    curStyle = null; curStyleEl = null;
    via = "";
    floating = false;
    hideToast();
    closeConfirm();
    if (panel) { panel.remove(); panel = null; }
    ui = null;
    ovl = {}; ovlWhy = {}; ovlSched = null; ovlServer = null; curGuild = ""; lastUndo = null;
    if (btn) { btn.remove(); btn = null; }
    if (styleEl) { styleEl.remove(); styleEl = null; }
    if (uiStyleEl) { uiStyleEl.remove(); uiStyleEl = null; }
  }

  return {
    start: start, stop: stop, open: open, close: close, toggle: toggle, isOpen: function () { return isOpen; }, reset: resetAll, overrides: overrides, report: report, version: VERSION,
    health: runHealth, skeleton: skeleton, measure: measureFrames, inspect: function (t, x, y) { return inspectText(t, x, y, collectRules(themeTextCache)); }, autoState: function () { return { idle: auto.idle, battery: auto.battery, fps: auto.fps, test: !!testRun }; },
    profiles: function () { return copy(profiles); }, servers: function () { return copy(servers); }, schedule: function () { return copy(sched); },
    layers: function () { return { values: copy(ovl), why: copy(ovlWhy), guild: curGuild, schedule: ovlSched ? ovlSched.profile.id : "", server: !!ovlServer }; },
    cursorOn: function () { return !!cur; },
    wall: function () { return { loaded: WP.loaded, has: !!WP.rec, on: !!WP.box, anim: !!(WP.rec && WP.rec.anim), still: wpStill(), busy: WP.busy, msg: WP.msg }; }, wallFile: wpImport, wallRemove: wpRemove,
    switches: function () { return SW.runs; },
    view: function () { return uiView; }, setView: setView, uiFail: function () { return uiFail; },
    cat: function (id) { if (id && ui) selectCat(id); return uiCat; }, search: function (t) { if (t !== undefined && ui && ui.search) setQuery(t); return uiQuery; },
    upd: function () { return { saved: copy(upd), result: updRes ? copy(updRes) : null, live: updLive ? { url: updLive.url, ver: updLive.ver, off: updLive.off.length } : null, busy: updRun, mode: updMode(), newer: updNewer(), pluginNewer: updPluginNewer(), bak: updBak, pluginOffer: plugOffer() }; },
    plug: function () { return { res: plugRes ? copy(plugRes) : null, info: plugInfo(), offer: plugOffer(), url: PLUG_URL, status: plugStatusText() }; },
    plugApply: function () { return plugApply(""); }, plugBack: plugBack, updAll: function (withTheme) { return updAll(!!withTheme); }, sha256: function (bytes) { return sha256Hex(bytes); },
    updCheck: function (url) { return updCheck(false, url); }, updApply: function (force) { return updApply(!!force); }, updBack: updBack, updConnect: updConnect, updFile: updFromFile, updPlugin: updPluginUrl,
    updUrl: function (u) { var c = updCleanUrl(u); if (!c.url) return false; upd.u = c.url; updTouched = true; scheduleSave(); return true; },
    exportText: exportText, importText: importText, refresh: function () { refreshLayers(); }, applyProfile: function (id) { var p = profileById(id); if (p) applyProfile(p); return !!p; },
    diagStatus: function () { return computeStatus(); }, diagReport: buildReport, diagCheck: checkAll, diagSelf: runSelfTest, diagLog: function () { return dlogBuf.slice(); },
    diagAnim: snapAnims, diagStyles: collectStyles, diagEnv: collectEnv, diagStore: collectStore, diagHz: measureHz, diagNet: function (k) { return netRun(k ? [k] : ["theme", "core", "fonts"]); },
    diagState: function () { return { issues: DG.issues, run: DG.run, mon: !!DG.mon, monLast: DG.monLast ? copy(DG.monLast) : null, net: { theme: DG.net.theme, core: DG.net.core, fonts: DG.net.fonts, at: DG.net.at, busy: copy(DG.net.busy) }, self: DG.self ? { pass: DG.self.pass, fail: DG.self.fail } : null, timers: DG.timers.length, errOn: DG.errOn }; },
    palette: togglePalette, style: applyStyle, surprise: surprise, keep: keepSurprise, news: showNews, partCheck: partCheck, xtra: function () { return { bg: auto.bg, fps: XS.fps, hud: !!XS.hud, snow: !!XS.snow, pal: !!XS.pal, news: !!XS.news, audio: XS.audio ? XS.audio.state : "", seen: seenVer, parts: seenParts.slice(), alerted: alerted.slice() }; },
    diagMon: function (on) { if (on === false) monStop("stop"); else monStart(); return !!DG.mon; }
  };
}
/*CYBERNETIC-CORE-END*/

/* ---------------------------------------------------------------------------------------------------------------
   The runner (2.1.0)
   This is the part of the plugin file that is meant to stay as it is. It starts the newest good core. The core (createCyberneticSettings, above)
   is the panel and everything else the plugin does; this file brings one, and the panel can fetch a newer one from the repository of CYBERNETIC
   (a file in plugin/ that is a style sheet in form and holds the code), check it and hand it to the runner, which keeps it and starts it in place of
   the old one: no build, no new file, no restart of Discord.
   The rules, so that this can never leave you with no panel:
     - a core newer than the one in this file, that has not failed, is the one that runs; otherwise the core of this file;
     - a core that throws while it is built or started is never started again: its version is written down as bad and the core of this file runs;
     - the core of this file runs when no newer good one is kept (going back to an older release is "По-стари версии" in the panel);
     - a new core is taken only if this runner is new enough for it (a core says which API of the runner it needs);
     - nothing here fetches anything: the core downloads and checks the code (size, check sum, version) and only hands over the text.
   What is kept between two runs (in the same place as the settings, under the key "kept"): the code of the newer core, its sum (a damaged copy is
   not run) and the versions that did not start.
   env = { core: the core of this file, version: its version, host: the adapters of the wrapper, load(): the kept object, save(object) }
   --------------------------------------------------------------------------------------------------------------- */
function createCyberneticRunner(env) {
  "use strict";
  var API = 1;                              /* what the cores may ask of this runner (host.core) */
  var KEEP_MIN = 20000, KEEP_MAX = 3000000, BAD_MAX = 12;
  var embedded = { factory: env.core, version: String(env.version), src: "embedded" };
  var cur = null;                           /* the core that runs: { factory, version, src, inst } */
  var started = false, busy = false;
  var note = null;                          /* what the core that starts next tells the person: { ok, from, to, why, back } */
  var gift = null;                          /* what the core that is being stopped leaves for the next one: { open, say, live } */
  var stored = { v: "", t: "", h: 0, bad: [] };
  var evalOk = null;

  function parts(v) {
    var m = /^(\d{1,4})\.(\d{1,4})\.(\d{1,4})$/.exec(String(v === undefined || v === null ? "" : v));
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  /* -1, 0 or 1; 2 when one of them is not a version */
  function cmp(a, b) {
    var x = parts(a), y = parts(b), i;
    if (!x || !y) return 2;
    for (i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
    return 0;
  }
  function msg(e) { return String((e && e.message) || e || "").replace(/[\u0000-\u001f]+/g, " ").slice(0, 160); }
  /* a sum of the text (FNV-1a over its UTF-16 units): it only has to tell a damaged copy from a whole one */
  function sum(t) {
    var h = 0x811c9dc5, i;
    for (i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  /* may this page run code that was fetched (Discord's rule about scripts allows eval in Vencord and BetterDiscord)? */
  function canEval() {
    if (evalOk === null) { try { evalOk = (0, eval)("1+1") === 2; } catch (e) { evalOk = false; } }
    return evalOk;
  }
  function compile(text, version) {
    var f, x;
    if (!canEval()) { x = new Error("this page does not allow new code"); x.name = "EvalError"; throw x; }
    f = (0, eval)("(function () {\n" + text + "\n;return createCyberneticSettings;\n})()\n//# sourceURL=cybernetic-core-" + version + ".js");
    if (typeof f !== "function") throw new Error("the code is not a core");
    return f;
  }

  /* ---- what is kept ---- */
  function readStore() {
    var s = null, o = { v: "", t: "", h: 0, bad: [] }, i, b;
    try { s = env.load(); } catch (e) { s = null; }
    if (!s || typeof s !== "object") return o;
    try {
      if (s.bad && typeof s.bad.length === "number") {
        for (i = 0; i < s.bad.length && o.bad.length < BAD_MAX; i++) { b = String(s.bad[i]); if (parts(b) && o.bad.indexOf(b) === -1) o.bad.push(b); }
      }
      if (typeof s.t === "string" && parts(s.v) && s.t.length >= KEEP_MIN && s.t.length <= KEEP_MAX && typeof s.h === "number" && sum(s.t) === s.h) { o.v = String(s.v); o.t = s.t; o.h = s.h; }
    } catch (e2) { /* what cannot be read is not kept */ }
    return o;
  }
  function writeStore() {
    try { env.save({ v: stored.v, t: stored.t, h: stored.h, bad: stored.bad.slice() }); } catch (e) { /* it is kept for this run only */ }
  }
  function dropKept() { stored.v = ""; stored.t = ""; stored.h = 0; }
  /* a version that did not start: it is not offered and not started again (a newer one is) */
  function addBad(v) {
    v = String(v);
    if (!parts(v)) return;
    if (stored.bad.indexOf(v) === -1) stored.bad.push(v);
    while (stored.bad.length > BAD_MAX) stored.bad.shift();
    if (stored.v === v) dropKept();
  }

  /* ---- what a core is given ---- */
  function info() {
    return { api: API, src: cur ? cur.src : "", version: cur ? cur.version : "", embedded: embedded.version, kept: stored.t ? stored.v : "", bad: stored.bad.slice(), canSwap: canEval() };
  }
  function give(o) {
    var k;
    if (!o || typeof o !== "object") return;
    gift = gift || {};
    for (k in o) if (Object.prototype.hasOwnProperty.call(o, k)) gift[k] = o[k];
  }
  function take() { var g = gift; gift = null; return g; }
  function takeNote() { var n = note; note = null; return n; }
  function hostFor(entry) {
    var h = Object.create(env.host || {});    /* the adapters of the wrapper stay where they are (a getter on them keeps working) */
    h.core = { api: API, src: entry.src, version: entry.version, embedded: embedded.version, canSwap: canEval(), info: info, swap: swap, forget: forget, give: give, take: take, takeNote: takeNote };
    return h;
  }

  /* builds and starts a core; when that fails, what was started of it is stopped and the error goes up */
  function run(entry) {
    var inst = null;
    try {
      inst = entry.factory(hostFor(entry));
      if (!inst || typeof inst.start !== "function" || typeof inst.stop !== "function") throw new Error("the core has no start and stop");
      if (entry.src !== "embedded" && String(inst.version) !== entry.version) throw new Error("the core says " + inst.version + ", not " + entry.version);
      inst.start();
    } catch (e) {
      try { if (inst && typeof inst.stop === "function") inst.stop({ swap: true }); } catch (e2) { /* it never started */ }      /* as in a swap: what it took over is left for the next core, not thrown away */
      throw e;
    }
    cur = { factory: entry.factory, version: entry.version, src: entry.src, inst: inst };
  }

  /* ---- the replacement ---- */
  /* The core that runs is stopped (it leaves its gift: the theme file it switched on, whether the panel was open) and the new one is built and
     started in its place. If that fails, the old one is built and started again and the version that failed is written down as bad. */
  function doSwap(cand) {
    var old = cur, wasOpen = false, say = cand.say ? String(cand.say).slice(0, 300) : "", left = null;
    if (!cand.closed) { try { wasOpen = !!(old && old.inst.isOpen && old.inst.isOpen()); } catch (e) { wasOpen = false; } }
    gift = { open: wasOpen, say: say };
    note = cand.why ? { ok: false, from: cand.version, to: old ? old.version : "", why: String(cand.why), at: Date.now() }     /* a kept core was given up: "to" is the one that failed, "from" the one that runs now */
                    : { ok: true, from: old ? old.version : "", to: cand.version, back: cand.src === "embedded", at: Date.now() };
    try { if (old) old.inst.stop({ swap: true }); } catch (e1) { /* it is going away anyway */ }
    cur = null;
    left = gift && gift.live ? gift.live : null;                       /* the theme file the old core switched on: it goes to whatever core runs next */
    try {
      run(cand);
      if (cand.src === "embedded") { dropKept(); if (cand.bad) addBad(cand.bad); }
      else { stored.v = cand.version; stored.t = cand.text; stored.h = sum(cand.text); }
      writeStore();
      return { ok: true };
    } catch (e2) {
      if (cand.src !== "embedded") addBad(cand.version);
      note = { ok: false, from: old ? old.version : "", to: cand.version, why: msg(e2), at: Date.now() };
      gift = { open: wasOpen, say: say };
      if (left) gift.live = left;
      try { run(old || embedded); }
      catch (e3) { try { run(embedded); } catch (e4) { /* nothing runs: there is nothing more to do here */ } }
      writeStore();
      return { ok: false, why: "start", text: msg(e2) };
    }
  }
  /* cand = { version, text, say }: the code a core has fetched and checked. Resolves { ok } or { ok: false, why: "off" | "busy" | "format" | "bad" | "same" | "eval" | "compile" | "start", text } */
  function swap(cand) {
    return new Promise(function (resolve) {
      var v = cand && cand.version, t = cand && cand.text, f;
      if (!started || !cur) { resolve({ ok: false, why: "off" }); return; }
      if (busy) { resolve({ ok: false, why: "busy" }); return; }
      if (!parts(v) || typeof t !== "string" || t.length < KEEP_MIN || t.length > KEEP_MAX) { resolve({ ok: false, why: "format" }); return; }
      v = String(v);
      if (stored.bad.indexOf(v) !== -1) { resolve({ ok: false, why: "bad" }); return; }
      if (cmp(v, cur.version) === 0) { resolve({ ok: false, why: "same" }); return; }
      try { f = compile(t, v); }
      catch (e) {
        if (e && e.name === "EvalError") { resolve({ ok: false, why: "eval", text: msg(e) }); return; }            /* the page does not allow new code: nothing is wrong with the code */
        addBad(v); writeStore();                                          /* a text that does not compile will not compile the next time either */
        resolve({ ok: false, why: "compile", text: msg(e) });
        return;
      }
      busy = true;
      setTimeout(function () {                    /* after the call that asked has come back */
        var r;
        if (!started || !cur) { busy = false; resolve({ ok: false, why: "off" }); return; }       /* the plugin was stopped in the meantime */
        try { r = doSwap({ factory: f, version: v, src: "kept", text: t, say: cand.say }); } catch (e5) { r = { ok: false, why: "start", text: msg(e5) }; }
        busy = false;
        resolve(r);
      }, 40);
    });
  }
  /* back to the core of this file; the version that was running is written down as bad, so it is not offered again until a newer one comes */
  function forget() {
    return new Promise(function (resolve) {
      var gone;
      if (!started || !cur || busy) { resolve({ ok: false, why: busy ? "busy" : "off" }); return; }
      if (cur.src === "embedded") { if (stored.t) { dropKept(); writeStore(); } resolve({ ok: true, same: true }); return; }
      gone = cur.version;
      busy = true;
      setTimeout(function () {
        var r;
        if (!started || !cur) { busy = false; resolve({ ok: false, why: "off" }); return; }
        try { r = doSwap({ factory: embedded.factory, version: embedded.version, src: "embedded", text: "", bad: gone }); } catch (e) { r = { ok: false, why: "start", text: msg(e) }; }
        busy = false;
        resolve(r);
      }, 40);
    });
  }
  /* the wrapper called the core and it threw: a kept core is given up at once for the one of this file */
  function recover(e) {
    var gone;
    if (!cur || cur.src === "embedded" || busy) return;
    gone = cur.version;
    busy = true;
    try { doSwap({ factory: embedded.factory, version: embedded.version, src: "embedded", text: "", bad: gone, why: msg(e) || "error", closed: true }); } catch (e2) { /* nothing more to do */ }
    busy = false;
  }
  /* what the wrapper asks of the core (open, close, toggle); when the core throws, the one of this file takes over and, for open and toggle, the click is not lost */
  function call(name) {
    var c = cur, e1 = null;
    if (!c) return undefined;
    try { return c.inst[name](); } catch (e) { e1 = e; }
    recover(e1);
    if (cur && cur !== c && (name === "open" || name === "toggle")) {
      try { return cur.inst[name](); } catch (e3) { /* the core of the file failed as well: there is nothing more to try */ }
    }
    return undefined;
  }

  /* ---- start and stop ---- */
  function start() {
    var pick = embedded, kv;
    if (started) return;
    started = true;
    stored = readStore();
    if (stored.t && cmp(stored.v, embedded.version) !== 1) { dropKept(); writeStore(); }        /* this file is newer than the kept core (or the same): the kept one is of no use */
    if (stored.t && stored.bad.indexOf(stored.v) === -1) {
      kv = stored.v;                                                   /* (writing a version down as bad drops the kept copy, so it is read first) */
      try { pick = { factory: compile(stored.t, kv), version: kv, src: "kept" }; }
      catch (e) {
        pick = embedded;
        if (!(e && e.name === "EvalError")) { addBad(kv); note = { ok: false, from: embedded.version, to: kv, why: msg(e), at: Date.now() }; writeStore(); }     /* a page that does not allow new code says nothing about the code: it stays kept, for a page that does */
      }
    }
    try { run(pick); }
    catch (e2) {
      if (pick === embedded) { started = false; throw e2; }              /* nothing runs: the error goes up as it would without a runner, and a new start is a new try */
      addBad(pick.version);
      note = { ok: false, from: embedded.version, to: pick.version, why: msg(e2), at: Date.now() };
      writeStore();
      try { run(embedded); } catch (e3) { started = false; throw e3; }
    }
  }
  function stop() {
    var c = cur;
    started = false; busy = false; cur = null; gift = null; note = null;
    if (c) { try { c.inst.stop(); } catch (e) { /* it is gone either way */ } }
  }

  return {
    start: start, stop: stop,
    toggle: function () { return call("toggle"); },
    open: function () { return call("open"); },
    close: function () { return call("close"); },
    isOpen: function () { try { return !!(cur && cur.inst.isOpen && cur.inst.isOpen()); } catch (e) { return false; } },
    core: function () { return cur ? cur.inst : null; },
    info: info
  };
}

const CYB_NAME = "CyberneticSettings";

function cybLoad() {
  try {
    if (typeof BdApi !== "undefined" && BdApi.Data && BdApi.Data.load) return BdApi.Data.load(CYB_NAME, "overrides");
    if (typeof BdApi !== "undefined" && BdApi.loadData) return BdApi.loadData(CYB_NAME, "overrides");
  } catch (e) { /* start with the defaults */ }
  return null;
}

function cybSave(overrides) {
  try {
    if (BdApi.Data && BdApi.Data.save) BdApi.Data.save(CYB_NAME, "overrides", overrides);
    else if (BdApi.saveData) BdApi.saveData(CYB_NAME, "overrides", overrides);
  } catch (e) { /* the settings still work for this session */ }
}

/* the theme BetterDiscord knows about: header version and whether it is enabled (its CSS is a readable <style>, no text needed) */
function cybThemeInfo() {
  try {
    const T = BdApi.Themes;
    if (!T) return null;
    const all = T.getAll ? T.getAll() : [];
    const t = all.find(x => /cybernetic/i.test((x.id || "") + " " + (x.name || "") + " " + (x.filename || "")));
    if (!t) return null;
    const key = t.id || t.name;
    return { file: t.filename || t.name || key, name: t.name || key, version: t.version || "", enabled: T.isEnabled ? !!T.isEnabled(key) : true };
  } catch (e) { return null; }
}

/* ---- the update of the theme (group R): the host fetches a text and writes the theme file ---- */
function cybThemesDir() {
  try {
    if (BdApi.Themes && typeof BdApi.Themes.folder === "string" && BdApi.Themes.folder) return BdApi.Themes.folder;
  } catch (e) { /* try the next way */ }
  try {
    const path = require("path");
    if (BdApi.Plugins && typeof BdApi.Plugins.folder === "string" && BdApi.Plugins.folder) return path.join(path.dirname(BdApi.Plugins.folder), "themes");
  } catch (e) { /* no folder */ }
  return "";
}

/* the text of a file: BetterDiscord's own request (it does not go through the page, so no CORS) or, without it, Node's https. Rejects on any error. */
async function cybFetchText(url) {
  const MAX = 3000000;
  if (typeof BdApi !== "undefined" && BdApi.Net && typeof BdApi.Net.fetch === "function") {
    let r = null;
    try { r = await BdApi.Net.fetch(url, { method: "GET", headers: { "Cache-Control": "no-cache" } }); } catch (e) { r = null; }
    if (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      const t = await r.text();
      if (t.length > MAX) throw new Error("too big");
      return t;
    }
  }
  return await new Promise((resolve, reject) => {
    const https = require("https");
    const get = (u, hops) => {
      const req = https.get(u, { headers: { "Cache-Control": "no-cache" }, timeout: 15000 }, res => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && hops < 3) {
          res.resume();
          const next = new URL(res.headers.location, u);
          if (next.protocol !== "https:") { reject(new Error("redirect to a non-https address")); return; }
          get(next.href, hops + 1);
          return;
        }
        if (res.statusCode !== 200) { res.resume(); reject(new Error("HTTP " + res.statusCode)); return; }
        const chunks = [];
        let n = 0;
        res.on("data", c => { n += c.length; if (n > MAX) { req.destroy(new Error("too big")); return; } chunks.push(c); });
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
        res.on("error", reject);
      });
      req.on("timeout", () => req.destroy(new Error("timeout")));
      req.on("error", reject);
    };
    get(url, 0);
  });
}

/* the file of the CYBERNETIC theme in BetterDiscord's themes folder (the one the theme list reports, else CYBERNETIC.theme.css) */
function cybThemeFile() {
  const dir = cybThemesDir();
  if (!dir) return null;
  const path = require("path");
  const info = cybThemeInfo();
  const name = info && info.file ? String(info.file) : "CYBERNETIC.theme.css";
  if (!/^[\w .\-]+\.theme\.css$/i.test(name)) return null;
  return { name, file: path.join(dir, name) };
}

/* writes the new theme over the old file (the old one stays next to it as .bak); BetterDiscord loads a changed theme file by itself */
function cybWriteTheme(text) {
  try {
    const fs = require("fs");
    const t = cybThemeFile();
    if (!t) return { ok: false, why: "the themes folder was not found" };
    let backup = false;
    if (fs.existsSync(t.file)) { fs.copyFileSync(t.file, t.file + ".bak"); backup = true; }
    fs.writeFileSync(t.file, text, "utf8");
    return { ok: true, file: t.name, backup };
  } catch (e) { return { ok: false, why: String((e && e.message) || e) }; }
}

function cybRestoreTheme() {
  try {
    const fs = require("fs");
    const t = cybThemeFile();
    if (!t || !fs.existsSync(t.file + ".bak")) return { ok: false, why: "there is no .bak file" };
    fs.copyFileSync(t.file + ".bak", t.file);
    return { ok: true, file: t.name };
  } catch (e) { return { ok: false, why: String((e && e.message) || e) }; }
}

/* what the runner keeps between runs: the code of a newer core of the plugin (see the runner above) */
function cybLoadKept() {
  try {
    if (typeof BdApi !== "undefined" && BdApi.Data && BdApi.Data.load) return BdApi.Data.load(CYB_NAME, "kept");
    if (typeof BdApi !== "undefined" && BdApi.loadData) return BdApi.loadData(CYB_NAME, "kept");
  } catch (e) { /* nothing kept */ }
  return null;
}

function cybSaveKept(kept) {
  try {
    if (BdApi.Data && BdApi.Data.save) BdApi.Data.save(CYB_NAME, "kept", kept);
    else if (BdApi.saveData) BdApi.saveData(CYB_NAME, "kept", kept);
  } catch (e) { /* it is kept for this session only */ }
}

module.exports = class CyberneticSettings {
  start() {
    this.runner = createCyberneticRunner({
      core: createCyberneticSettings, version: "2.8.0", load: cybLoadKept, save: cybSaveKept,
      host: { load: cybLoad, save: cybSave, themeInfo: cybThemeInfo, fetchText: cybFetchText, writeTheme: cybWriteTheme, restoreTheme: cybRestoreTheme, pluginFile: "CyberneticSettings.plugin.js" },
    });
    this.runner.start();
  }

  stop() {
    if (this.runner) this.runner.stop();
    this.runner = null;
  }

  /* BetterDiscord's own plugin settings page: one button that opens the same panel */
  getSettingsPanel() {
    const b = document.createElement("button");
    b.textContent = "Отвори настройките на CYBERNETIC";
    b.style.cssText = "padding:8px 14px;cursor:pointer";
    b.addEventListener("click", () => { if (this.runner) this.runner.open(); });
    return b;
  }
};

/**
 * @name CyberneticSettings
 * @author CYBERNETIC
 * @version 2.1.1
 * @description A settings panel for the CYBERNETIC theme: a button next to the inbox icon opens it. Seven colour schemes (one hue slider colours the whole palette), fonts, corners, contrast and focus, Lite mode and a switch for every effect (and four optional atmosphere effects: a nebula behind the chat, stardust behind the server icons, a runner on the window edge, a CRT roll; four that move only when something happens: the newest message arrives with a shake and a scan, a shock ring on press, classified hidden spoilers, a holo sheen and corner marks on pictures; and three HUD details: a radar in the call panel, a status ring on avatars, and a light with a fine grid that follows the mouse pointer), applied at once and remembered. Profiles you can export as text, a scheme per server, a schedule. Tools: theme check and frame measurement, show element, screen tour, automatic saving, update of the theme from an address you give. A new panel (categories on the left, a search box, a page of what you changed) with the old one kept as „Класически вид“. Since 2.1.0 the plugin updates itself together with the theme (one button, no restart).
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
  var VERSION = "2.1.1";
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
  var HOOKS_THEME = /*HOOKS-VERSION*/"2.1.0"/*END-HOOKS-VERSION*/;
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
    { v: "system", label: "Системен", fam: "system-ui", css: FONT_TAIL }
  ];
  var MSG_FONTS = [
    { v: "same", label: "Като интерфейса", css: "var(--cyb-font-ui)" },
    { v: "exo2", label: "Exo 2", fam: "exo 2", css: '"Exo 2", ' + FONT_TAIL },
    { v: "inter", label: "Inter", fam: "inter", css: "Inter, " + FONT_TAIL },
    { v: "system", label: "Системен", fam: "system-ui", css: FONT_TAIL }
  ];
  function famOf(raw) { return String(raw || "").split(",")[0].replace(/["'\s]+/g, " ").trim().toLowerCase(); }

  var GROUPS = [
    { key: "A", title: "Цветова схема", open: true, items: [
      { kind: "scheme", id: "cyb-scheme", def: 1 },
      /* moving the slider is asking for scheme 5, so it also selects it */
      Object.assign(rg("cyb-hue", "Нюанс", "Един нюанс оцветява цялата палитра: 20 червено, 60 оранжево, 90 жълто, 135 зелено, 200 циан, 265 синьо, 300 виолетово, 340 розово. Преместиш ли го, схемата става 5.", 0, 360, 1, 200, "", 0, "°"), { selects: 5, cls: "cyb-ui-hue" })
    ] },
    { key: "B", title: "Режим", open: true, items: [
      sw("lite-mode", "Lite режим", "За слаби компютри и стрийминг: нищо не се движи, няма растер, сиянието е по-слабо. Видът остава.", 0),
      sw("line-motion", "Движение на линиите", "Изключено: линиите остават неподвижни, но светят.")
    ] },
    { key: "C", title: "Линии", open: true, items: [
      sw("fx-orbit", "Орбита", "Кометата около полето за съобщения и твоя панел."),
      sw("fx-brackets", "Скоби", "Пулсиращите ъглови скоби на чата и списъка с канали."),
      sw("fx-scan", "Линия", "Сканиращата линия под заглавието на канала."),
      sw("fx-stream", "Поток", "Светещата капка по ръба на списъка със сървъри."),
      sw("fx-trace", "Следа", "Отсечката по дъното на избрания канал."),
      sw("fx-burst", "Блясък при посочване", "Бърз блясък по бутон или иконка на сървър.")
    ] },
    { key: "D", title: "Реагиращи ефекти", note: "Последните четири (от „Съобщението пристига“ надолу) се движат само в миг на събитие и в покой не струват нищо, затова са включени. Lite режим и изключеното движение махат „пристига“ и ударната вълна и спират блясъка по снимките; ивиците на спойлърите и скобите на снимките остават.", items: [
      sw("fx-focus", "Фокус при писане", "Кометата светва и сменя цвета си, докато пишеш."),
      sw("fx-alerts", "NEW и споменавания", "Блясък по линията NEW; споменаванията „дишат“."),
      sw("fx-appear", "Включване на менюта", "Кратко CRT примигване при менюта и подсказки."),
      sw("fx-target", "Прицел при посочване", "Ъглови маркери на съобщението, приплъзване на канала."),
      sw("fx-arrive", "Съобщението „пристига“", "Най-новото съобщение трепва, през него минава скан и отляво светва линия."),
      sw("fx-shock", "Ударна вълна", "Пръстен се разширява от сървър, канал или бутон, когато го натиснеш."),
      sw("fx-redact", "Засекретени спойлъри", "Скритият спойлър е с диагонални ивици, скритата снимка носи печат „ЗАСЕКРЕТЕНО“."),
      sw("fx-holo", "Холо-блясък на снимки", "Ъглови скоби на снимките и embed-ите; при посочване през тях минава светла ивица.")
    ] },
    { key: "E", title: "Ефекти при активност", note: "Радарът и статус-пръстенът са нови в 1.8.0 и са включени. Радарът го има само докато си в гласов канал; без движение остава неподвижна картина. Пръстенът е неподвижен, затова Lite не го маха.", items: [
      sw("fx-voice", "Глас", "Пръстен около говорещия и „signal bars“ в обаждане."),
      sw("fx-banner", "Банери", "Предупредителни ленти и мигаща лампа по банерите."),
      sw("fx-radar", "Радар в панела", "Докато си в гласов канал, зад текста на гласовия панел се върти радар. Цветът му следва връзката (зелено, жълто, червено)."),
      sw("fx-ring", "Статус-пръстен", "Пръстен от сегменти по ръба на всеки аватар със статус. Цветът е статусът; „неактивен“ е три четвърти от пръстена, „не безпокой“ е почти затворен."),
      sw("fx-boot", "Стартово зареждане", "Панелите се включват един по един при прерисуване (смяна на сървър или ЛС).", 0)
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
      pl(sw("auto-battery", "Lite при ниска батерия", "Само на лаптоп, който не зарежда. Връща се сам, щом се зареди.")),
      pl(rg("auto-battery-pct", "Праг на батерията", "Под колко процента се включва Lite.", 10, 50, 5, 20, "%", 0)),
      pl(sw("auto-fps", "Lite при паднали кадри", "На всеки ~90 с гледа 3 секунди; при два лоши замера подред включва Lite.")),
      pl(rg("auto-fps-min", "Праг на кадрите", "Под колко кадъра в секунда се смята за лошо. Мерното (Проверка на темата) показва какво е нормално за твоя компютър.", 12, 40, 1, 24, " к/с", 0)),
      pl(sw("hotkey-lite", "Клавиш Ctrl+Shift+L за Lite", "Включва и изключва Lite отвсякъде в Discord.")),
      pl(sw("econ-orbit", "Икономична орбита", "Кометата около полето за съобщения се прерисува около 30 пъти в секунда вместо на всеки кадър.", 0))
    ] },
    { key: "R", title: "Обновяване", tool: "update", items: [] }
  ];

  var ITEMS = [], BY_ID = {};
  GROUPS.forEach(function (g) { g.items.forEach(function (it) { ITEMS.push(it); BY_ID[it.id] = it; }); });
  var DEFAULTS = {};
  ITEMS.forEach(function (it) { DEFAULTS[it.id] = it.kind === "colour" ? null : it.def; });

  /* presets touch only the effects (modes + switches), never the scheme, the look or the colours */
  var EFFECT_KEYS = ["lite-mode", "line-motion", "fx-orbit", "fx-brackets", "fx-scan", "fx-stream", "fx-trace", "fx-burst", "fx-focus", "fx-alerts", "fx-appear", "fx-target", "fx-arrive", "fx-shock", "fx-redact", "fx-holo", "fx-voice", "fx-banner", "fx-radar", "fx-ring", "fx-boot", "fx-scanlines", "fx-nebula", "fx-dust", "fx-runner", "fx-roll", "fx-cursor"];
  var PRESETS = [
    { id: "full", name: "Пълен", set: {} },
    { id: "calm", name: "Спокоен", set: { "line-motion": 0 } },
    { id: "lite", name: "Lite", set: { "lite-mode": 1 } },
    { id: "core", name: "Само линиите", set: { "fx-burst": 0, "fx-focus": 0, "fx-alerts": 0, "fx-appear": 0, "fx-target": 0, "fx-arrive": 0, "fx-shock": 0, "fx-redact": 0, "fx-holo": 0, "fx-voice": 0, "fx-banner": 0, "fx-radar": 0, "fx-ring": 0 } },
    { id: "none", name: "Всичко изключено", set: { "fx-orbit": 0, "fx-brackets": 0, "fx-scan": 0, "fx-stream": 0, "fx-trace": 0, "fx-burst": 0, "fx-focus": 0, "fx-alerts": 0, "fx-appear": 0, "fx-target": 0, "fx-arrive": 0, "fx-shock": 0, "fx-redact": 0, "fx-holo": 0, "fx-voice": 0, "fx-banner": 0, "fx-radar": 0, "fx-ring": 0, "fx-boot": 0, "fx-scanlines": 0, "fx-nebula": 0, "fx-dust": 0, "fx-runner": 0, "fx-roll": 0, "fx-cursor": 0 } },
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
  var auto = { idle: false, battery: false, fps: false };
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
  var LOOK_KEYS = ["cyb-scheme", "cyb-hue", "line-color-a", "line-color-b", "line-color-focus-a", "line-color-focus-b", "line-color-voice", "cyb-font-ui", "cyb-font-msg", "cyb-corners", "cyb-dense", "cyb-contrast", "cyb-focus"];

  function loadSaved() {
    var saved = null;
    try { saved = host.load ? host.load() : null; } catch (e) { saved = null; }
    if (typeof saved === "string") { try { saved = JSON.parse(saved); } catch (e2) { saved = null; } }
    state = {};
    helloSeen = false;
    profiles = copy(SEEDS); profilesTouched = false; servers = {}; sched = [];
    upd = cleanUpd(null); updTouched = false;
    uiPref = "new"; uiTouched = false;
    if (saved && typeof saved === "object") {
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
  function beforeForce() { if (!forcing()) liteBase = effective(BY_ID["lite-mode"]); }
  function liteNow() { return val("lite-mode") === 1 || auto.battery || auto.fps; }
  /* what is on screen: the layer of a server or of the schedule first, then the person's own choice, then whatever the page says */
  function val(id) {
    if (ovl[id] !== undefined) return ovl[id];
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
    /* the layer of a server or of the schedule goes first: a forced Lite below wins over it */
    ITEMS.forEach(function (it) { if (!it.plugin && ovl[it.id] !== undefined) d.push("--" + it.id + ":" + cssValue(it, ovl[it.id])); });
    if (testForce) {
      d.push("--lite-mode:" + (testForce.lite ? 1 : 0));
      d.push("--cyb-econ-ease:" + (testForce.econ ? econEase() : "linear"));
    } else {
      if (auto.battery || auto.fps) d.push("--lite-mode:1");
      if (val("econ-orbit")) d.push("--cyb-econ-ease:" + econEase());
      if (auto.idle) d.push("--cyb-play:paused");
    }
    return d.length ? ":root:root:root{" + d.join(";") + "}" : "";
  }
  function applyAuto() {
    if (styleEl) styleEl.textContent = cssText();
    syncCursor();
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
    return profileKeys(p).every(function (k) { return (state[k] !== undefined ? state[k] : DEFAULTS[k]) === (p.s[k] !== undefined ? p.s[k] : DEFAULTS[k]); });
  }
  function profileInfo(p) {
    var n = Object.keys(p.s).length;
    return (p.l ? "с цвят, шрифт и форма" : "само ефекти и вид") + " · " + (n ? n + (n === 1 ? " настройка" : " настройки") : "всичко по подразбиране");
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
    profileKeys(p).forEach(function (k) { if (p.s[k] !== undefined) state[k] = p.s[k]; else delete state[k]; });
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
    profiles = profiles.filter(function (p) { return p.id !== id; });
    profilesTouched = true;
    changedLists();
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
    EFFECT_KEYS.forEach(function (k) { state[k] = p.set[k] !== undefined ? p.set[k] : DEFAULTS[k]; });
    apply(true);
  }
  function presetActive(p) {
    return EFFECT_KEYS.every(function (k) { return val(k) === (p.set[k] !== undefined ? p.set[k] : DEFAULTS[k]); });
  }
  /* forget every choice made in the panel: the theme goes back to what its file and Quick CSS say */
  function resetAll() {
    state = {};
    apply(true);
  }

  function inertMap() {
    var off = {};
    var lite = liteNow(), still = lite || val("line-motion") === 0, hc = val("cyb-contrast") === 1;
    var atm = ["fx-nebula", "fx-dust", "fx-runner", "fx-roll", "atmos-strength", "roll-every"];
    if (lite) ["line-motion", "fx-scanlines", "scanline-opacity", "grid-opacity", "vignette"].concat(atm).forEach(function (k) { off[k] = 1; });
    if (hc) ["fx-scanlines", "scanline-opacity", "grid-opacity", "vignette"].concat(atm).forEach(function (k) { off[k] = 1; });
    if (still) ["line-speed", "fx-burst", "fx-appear", "fx-boot", "fx-arrive", "fx-shock", "fx-runner", "fx-roll", "roll-every"].forEach(function (k) { off[k] = 1; });
    if (lite || hc || still) off["fx-cursor"] = 1;
    if (val("cyb-scheme") !== 5) off["cyb-hue"] = 1;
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
      else inp.addEventListener("change", function () { if (inp.checked) { state[it.id] = o.v; apply(true); } });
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
      b.addEventListener("click", function () { state[it.id] = val(it.id) ? 0 : 1; apply(true); });
      row.appendChild(b); ui.switches[it.id] = b;
    } else if (it.kind === "range") {
      var o = el("output", "cyb-ui-out"); o.setAttribute("for", id);
      var r = el("input", "cyb-ui-rng" + (it.cls ? " " + it.cls : "")); r.type = "range"; r.id = id; r.min = String(it.min); r.max = String(it.max); r.step = String(it.step); r.setAttribute("aria-labelledby", t.id);
      r.addEventListener("input", function () {
        state[it.id] = parseFloat(r.value);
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
    });
    renderProfiles();
    renderRules();
    onShown("L", function () { if (ui && ui.prof) ui.prof.exp.value = exportText(); });      /* the text for another computer is made when you open its group */

    var foot = el("div", "cyb-ui-foot");
    var rs = el("button", "cyb-ui-chip", "Върни началните настройки"); rs.type = "button";
    rs.addEventListener("click", resetAll);
    foot.appendChild(rs);
    foot.appendChild(el("span", "cyb-ui-small", "Промените се прилагат веднага и се запомнят."));
    body.appendChild(foot);

    /* a text that shows where the button sits and what the title bar looks like, to send when the icon is not where it should be */
    var dg = el("details", "cyb-ui-diag");
    dg.appendChild(el("summary", "", "Диагностика"));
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
      if (ui.locks[it.id]) ui.locks[it.id].textContent = lockText(it.id);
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
    renderUpdate();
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
    if (!panel) buildPanel();
    if (!panel.isConnected) doc.body.appendChild(panel);
    panel.hidden = false;
    isOpen = true;
    if (btn) btn.setAttribute("aria-expanded", "true");
    updateUi();
    position();
    if (groupShown("N")) runHealth();
    try { panel.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function close(refocus) {
    if (!panel || !isOpen) return;
    panel.hidden = true;
    isOpen = false;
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
  function toast(text, actions, ms) {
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
      fpsResult = { reason: reason, results: results, env: envInfo(), overrides: overrides() };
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
    apply(true);
    toast("CYBERNETIC: Lite " + (on ? "е включен" : "е изключен") + " (Ctrl+Shift+L)", null, 3000);
  }

  function autoStatus() {
    var s = [];
    if (auto.idle) s.push("украсата е спряна (няма движение)");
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
    var h = {}, f = {}, det, row, head, thead, tr;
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

    rows.appendChild(el("hr", "cyb-ui-hr"));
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
    renderHealth();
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
    row = el("div", "cyb-ui-btns"); row.appendChild(f.restore);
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
    for (i = 0; i < l.length; i++) { c = updCleanUrl(l[i]); if (c.url) return c.url; }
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
    if (updRun) return { text: updRun === "check" ? "Проверявам…" : "Обновявам…", kind: "" };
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
  /* the core at the address, checked: { state: "ok", version, need, text } or { state, why? (a code, with "bad"), text? (a detail) } */
  function plugFetch() {
    return (host.fetchText ? plugLoadText(PLUG_URL) : plugLoadLink(PLUG_URL)).then(function (r) {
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
  function updAny() { return updNewer() || plugOffer(); }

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

  /* ---- at the start: what the core that was stopped before this one (a swap) left, and what the runner says about it ---- */
  function plugAdoptLive(x) {
    if (!x || !x.el || x.el.nodeType !== 1 || x.el.id !== UPD_LIVE_ID || !x.el.parentNode) return;
    updLive = { el: x.el, url: String(x.url || ""), ver: String(x.ver || ""), off: Array.isArray(x.off) ? x.off.filter(function (s) { return s && typeof s === "object"; }) : [] };
  }
  function plugStart() {
    var g = null, n = null, say = "";
    plugRes = null;
    try {
      g = host.core && typeof host.core.take === "function" ? host.core.take() : null;
      n = host.core && typeof host.core.takeNote === "function" ? host.core.takeNote() : null;
    } catch (e) { g = null; n = null; }
    if (g && g.live) plugAdoptLive(g.live);
    if (n) {
      if (n.ok && !n.back) { plugRes = { kind: "swapped", version: n.to, from: n.from, at: Date.now() }; say = "Плъгинът е обновен: " + n.from + " → " + n.to + ", без рестарт."; }
      else if (n.ok) { plugRes = { kind: "back", version: n.to, from: n.from, at: Date.now() }; say = "Върнах вграденото ядро на плъгина (" + n.to + ")."; }
      else { plugRes = { kind: "err", why: "start", version: n.to, text: n.why || "", at: Date.now() }; say = "Ядро " + n.to + " не тръгна" + (n.why ? " (" + n.why + ")" : "") + ": остава " + n.from + "."; }
      toast((g && g.say ? g.say + " " : "") + say, null, n.ok ? 9000 : 16000);
    }
    if (g && g.open) win.setTimeout(function () { if (started) updShowGroup(); }, 150);
  }

  function buildUpdateTool(rows) {
    var f = { touched: false }, row, row2, row3, rowc;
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
    f.back = chip("Върни предишната", function () { updBack(); });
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
      f.coreBack = chip("Върни вграденото", function () { plugBack(); });
      f.coreBack.title = "Връща ядрото от файла на плъгина; това, което работи сега, не се предлага пак, докато не излезе по-ново";
      rowc = el("div", "cyb-ui-btns"); rowc.appendChild(f.coreBack);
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
    rows.appendChild(f.plug); rows.appendChild(f.mode); if (f.core) { rows.appendChild(f.core); rows.appendChild(rowc); } rows.appendChild(row3);
    rows.appendChild(el("div", "cyb-ui-small", plugInfo() ? "„Обновявай сам“ слага новата версия на темата и на плъгина веднага щом я намери, без рестарт. Иначе получаваш съобщение с бутон „Обнови“." : "„Обновявай сам“ слага новата версия веднага щом я намери (само ако е за този плъгин). Иначе получаваш съобщение с бутон „Обнови“."));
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
      n.hidden = !(newer || pnew);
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
      f.coreBack.hidden = !(pinfo && pinfo.src === "kept");
      f.coreBack.disabled = busy;
      if (pinfo) setText(f.core, "Ядро на плъгина: " + (pinfo.version || VERSION) + (pinfo.src === "kept" ? " (свалено от GitHub; във файла на плъгина е " + pinfo.embedded + ")." : " (от файла на плъгина)."));
    }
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

  /* which of the groups A-R each category holds (every group is in exactly one). cap = a caption above the category in the list. */
  var CATS = [
    { id: "home", title: "Начало", sub: "Бързи превключватели, готови комбинации, профили и какво си променил.", icon: "home", groups: [] },
    { id: "colour", cap: "Изглед", title: "Цветове", sub: "Цветова схема, нюанс и цветовете на линиите.", icon: "colour", groups: ["A", "H"] },
    { id: "lines", title: "Линии", sub: "Кои линии светят и как изглеждат: скорост, дебелина, сияние.", icon: "lines", groups: ["C", "G"] },
    { id: "type", title: "Шрифт и форма", sub: "Шрифтове, ъгли и плътност на чата.", icon: "type", groups: ["I", "J"] },
    { id: "a11y", title: "Достъпност", sub: "Висок контраст и по-силен контур при фокус.", icon: "eye", groups: ["K"] },
    { id: "fx", cap: "Ефекти и скорост", title: "Ефекти", sub: "Какво се случва, когато нещо стане: ново съобщение, говорене, банер.", icon: "fx", groups: ["D", "E"] },
    { id: "atmos", title: "Атмосфера", sub: "Слоеве върху целия прозорец: растер, решетка, мъглявина, курсор.", icon: "layers", groups: ["F"] },
    { id: "perf", title: "Производителност", sub: "Lite режим, движение на линиите и автоматично пестене.", icon: "bolt", groups: ["B", "Q"] },
    { id: "profiles", cap: "Управление", title: "Профили и правила", sub: "Снимки на настройките, схема за всеки сървър и график.", icon: "user", groups: ["L", "M"] },
    { id: "tools", title: "Инструменти", sub: "Проверка на темата, покажи елемент, обиколка на екраните, диагностика.", icon: "target", groups: ["N", "O", "P"] },
    { id: "update", title: "Обновяване", sub: "Нова версия на темата и на плъгина с един бутон, без ръчно теглене.", icon: "up", groups: ["R"] }
  ];
  /* a group's title inside its category, where the old title would repeat the category's name or say too little */
  var CARD_TITLES = { C: "Кои линии светят", G: "Вид на линиите", K: "Контраст и фокус", R: "Обновяване на темата и плъгина" };
  /* words that people look for and that the texts of a setting do not hold (only the search reads them) */
  var KW = {
    "cyb-scheme": "палитра цветове цвят тема схеми colour color scheme",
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
    "hotkey-lite": "клавиш пряк път shortcut ctrl shift l бърз lite", "econ-orbit": "икономична орбита кадри 30 пестене"
  };
  var TOOL_KW = {
    L: "профили профил запази приложи презапиши изтрий пренос износ внос експорт импорт копирай друг компютър текст игра стрийм нощ спокойно",
    M: "сървър сървъри график правило час нощ схема по сървър време",
    N: "проверка тема версия кадри fps измерване тест здраве диагностика плъгин",
    O: "елемент покажи избери селектор правило css рамка сянка контур скелет инспектор",
    P: "обиколка екрани снимки f8 записване структура",
    R: "обнови обновяване версия github адрес линк файл плъгин проверка raw нова"
  };
  var GBY = {}, GROUP_OF = {}, CAT_OF = {}, CATBY = {};
  GROUPS.forEach(function (g) { GBY[g.key] = g; g.items.forEach(function (it) { GROUP_OF[it.id] = g.key; }); });
  CATS.forEach(function (c) { CATBY[c.id] = c; c.groups.forEach(function (k) { CAT_OF[k] = c; }); });
  var QUICK = ["lite-mode", "line-motion"];                                  /* mirrored on the first page */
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
  function noteTextOf(g) { return String(g.note || "").replace(/в група ([A-R])/g, function (m, k) { return "в " + placeOf(k); }); }
  function itemTitle(it) { return it.kind === "scheme" ? "Цветова схема" : it.title; }

  /* ---- the registry of controls, which updateUi() goes through: the same for both panels ---- */
  function newUi() {
    return { switches: {}, ranges: {}, colours: {}, rows: {}, schemes: {}, presets: {}, groups: {}, choices: {}, locks: {}, profRow: null, prof: null, rules: null, warn: null, verWarn: null, lite: null, health: null, fps: null, pick: null, skel: null, tour: null, auto: null, upd: null, updNote: null,
      shown: {}, diag: null, viewBtn: null, failNote: null,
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
        try { win.console.warn("[CYBERNETIC] the new panel could not be built, the classic one is shown:", e); } catch (x) { /* ignore */ }
        if (panel) { try { panel.remove(); } catch (x2) { /* ignore */ } panel = null; }
        ui = null; uiView = "";
      }
    }
    buildPanelClassic();
  }
  function rebuildPanel(reopen) {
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
    try { win.console.warn("[CYBERNETIC] the new panel failed, the classic one takes over:", e); } catch (x) { /* ignore */ }
    win.setTimeout(function () {
      if (!started || uiView !== "new") return;
      rebuildPanel(isOpen);
      toast("CYBERNETIC: новият панел се счупи, затова върнах класическия. Какво стана: Диагностика. Бутонът „Нов вид“ го пробва пак.", null, 12000);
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
      var t = ui.tabs[c.id], n = counts[c.id] || 0, att = c.id === "update" && !!news, label = c.title;
      setText(t.badge, n ? String(n) : "");
      t.badge.hidden = !n;
      t.dot.hidden = !att;
      t.btn.disabled = searching && !n;
      if (!searching && c.id === uiCat) t.btn.setAttribute("aria-current", "true"); else t.btn.removeAttribute("aria-current");
      t.btn.tabIndex = c.id === stop ? 0 : -1;
      if (n) label += searching ? ", намерени: " + n : ", променени: " + n;
      if (att) label += ", има нова версия";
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
    back.addEventListener("click", safe(function () { delete state[it.id]; apply(true); }));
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
    b.addEventListener("click", function () { state[id] = val(id) ? 0 : 1; apply(true); });
    row.appendChild(b);
    ui.quick.push({ id: id, row: row, btn: b, lock: lock });
    return row;
  }
  function buildHomeNew(sec, ce, c) {
    var q, p, f, ch, row, armed = 0, armTimer = 0;
    function add(h, searchable, words) { sec.appendChild(h.card); ce.cards.push({ el: h.card, searchable: searchable, items: null, hay: norm(h.title + " " + (words || "") + " " + c.title) }); }

    q = homeCard("Бързо", "Двата превключвателя, които се ползват най-често. Същите са и в „" + CATBY.perf.title + "“.");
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
    ch.body.appendChild(ch.empty); ch.body.appendChild(ch.list); ch.body.appendChild(ch.same.box); ch.body.appendChild(row);
    ui.changed = { list: ch.list, empty: ch.empty, count: ch.count, reset: ch.reset, same: ch.same };
    ch.title = "Променено от теб";
    add(ch, false);
  }

  function buildDiagNew() {
    var card = el("section", "cyb-ui-card"), hd = el("header", "cyb-ui-cardh"), rows = el("div", "cyb-ui-rows"), dg = el("details", "cyb-ui-diag"), ta = el("textarea", "cyb-ui-ta"), cp = el("button", "cyb-ui-chip", "Копирай");
    card.setAttribute("data-group", "~D");
    hd.appendChild(el("h3", "", "Диагностика"));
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
    vb.className += " cyb-ui-viewbtn"; vb.title = "Старият панел: същите настройки, подредени по групи A–R"; ui.viewBtn = vb;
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
        if (c.id === "tools") {
          var dc = buildDiagNew();
          sec.appendChild(dc);
          ce.cards.push({ el: dc, searchable: true, items: null, hay: norm("Диагностика иконата не е на мястото си копирай текст report " + c.title) });
        }
      }
      ui.cats[c.id] = ce;
      pane.appendChild(sec);

      if (c.cap) rail.appendChild(el("div", "cyb-ui-cap2", c.cap));
      tab = el("button", "cyb-ui-tab"); tab.type = "button"; tab.setAttribute("data-cat", c.id);
      ti = el("span", "cyb-ui-ti"); ti.appendChild(catIcon(c.icon)); ti.setAttribute("aria-hidden", "true");
      dot = el("i", "cyb-ui-dot"); dot.hidden = true; ti.appendChild(dot);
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
      setText(qk.lock, lockText(qk.id));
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
  }

  function stop(opts) {
    if (!started) return;
    flushSave();
    started = false;
    stopCursor();
    stopUpd(!!(opts && opts.swap));
    stopAuto();
    stopPick(true);
    stopTour();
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
    view: function () { return uiView; }, setView: setView, uiFail: function () { return uiFail; },
    cat: function (id) { if (id && ui) selectCat(id); return uiCat; }, search: function (t) { if (t !== undefined && ui && ui.search) setQuery(t); return uiQuery; },
    upd: function () { return { saved: copy(upd), result: updRes ? copy(updRes) : null, live: updLive ? { url: updLive.url, ver: updLive.ver, off: updLive.off.length } : null, busy: updRun, mode: updMode(), newer: updNewer(), pluginNewer: updPluginNewer(), bak: updBak, pluginOffer: plugOffer() }; },
    plug: function () { return { res: plugRes ? copy(plugRes) : null, info: plugInfo(), offer: plugOffer(), url: PLUG_URL, status: plugStatusText() }; },
    plugApply: function () { return plugApply(""); }, plugBack: plugBack, updAll: function (withTheme) { return updAll(!!withTheme); }, sha256: function (bytes) { return sha256Hex(bytes); },
    updCheck: function (url) { return updCheck(false, url); }, updApply: function (force) { return updApply(!!force); }, updBack: updBack, updConnect: updConnect, updFile: updFromFile, updPlugin: updPluginUrl,
    updUrl: function (u) { var c = updCleanUrl(u); if (!c.url) return false; upd.u = c.url; updTouched = true; scheduleSave(); return true; },
    exportText: exportText, importText: importText, refresh: function () { refreshLayers(); }, applyProfile: function (id) { var p = profileById(id); if (p) applyProfile(p); return !!p; }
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
     - the core of this file can always be brought back by hand ("Върни вграденото" in the panel);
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
      core: createCyberneticSettings, version: "2.1.1", load: cybLoadKept, save: cybSaveKept,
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

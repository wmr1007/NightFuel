// Native Mac shell for the planner (JavaScript for Automation, compiled by build-mac-app.sh).
// It opens planner.html in its own window and saves data to
// ~/Library/Application Support/<App Name>/planner-data.json.

ObjC.import("Cocoa");
ObjC.import("WebKit");

// Globals keep native objects alive for the life of the app.
var win, web, messageHandler, windowDelegate, dataFile;

function readText(path) {
  const s = $.NSString.stringWithContentsOfFileEncodingError(path, $.NSUTF8StringEncoding, null);
  return s.isNil() ? null : ObjC.unwrap(s);
}

function writeText(path, text) {
  return $(text).writeToFileAtomicallyEncodingError(path, true, $.NSUTF8StringEncoding, null);
}

function handleMessage(msg) {
  if (msg.action === "save") {
    writeText(dataFile, msg.data);
  } else if (msg.action === "export") {
    const panel = $.NSSavePanel.savePanel;
    panel.nameFieldStringValue = msg.filename || "planner-backup.json";
    if (panel.runModal === 1) writeText(ObjC.unwrap(panel.URL.path), msg.data);
  } else if (msg.action === "import") {
    const panel = $.NSOpenPanel.openPanel;
    panel.allowedFileTypes = $(["json"]);
    panel.canChooseDirectories = false;
    panel.allowsMultipleSelection = false;
    if (panel.runModal === 1) {
      const text = readText(ObjC.unwrap(panel.URL.path)) || "";
      web.evaluateJavaScriptCompletionHandler("window.plannerImport(" + JSON.stringify(text) + ")", $());
    }
  } else if (msg.action === "pickSyllabi") {
    const panel = $.NSOpenPanel.openPanel;
    panel.allowedFileTypes = $(["pdf", "docx", "doc", "pages", "txt", "md", "html", "htm"]);
    panel.canChooseDirectories = false;
    panel.allowsMultipleSelection = true;
    panel.message = "Choose one or more syllabus files";
    if (panel.runModal === 1) {
      const files = [];
      for (let i = 0; i < panel.URLs.count; i++) {
        const url = panel.URLs.objectAtIndex(i);
        const data = $.NSData.dataWithContentsOfFile(url.path);
        files.push({ name: ObjC.unwrap(url.lastPathComponent), base64: data.isNil() ? "" : ObjC.unwrap(data.base64EncodedStringWithOptions(0)) });
      }
      web.evaluateJavaScriptCompletionHandler("window.plannerReceiveFiles(" + JSON.stringify(files) + ")", $());
    }
  }
}

ObjC.registerSubclass({
  name: "PlannerMessageHandler",
  methods: {
    "userContentController:didReceiveScriptMessage:": {
      types: ["void", ["id", "id"]],
      implementation: function (controller, message) {
        try { handleMessage(JSON.parse(ObjC.unwrap(message.body))); }
        catch (e) { $.NSLog("Planner: " + e); }
      },
    },
  },
});

ObjC.registerSubclass({
  name: "PlannerWindowDelegate",
  methods: {
    "windowWillClose:": {
      types: ["void", ["id"]],
      implementation: function (notification) { $.NSApp.terminate(null); },
    },
  },
});

function menuItem(title, action, key) {
  return $.NSMenuItem.alloc.initWithTitleActionKeyEquivalent(title, action, key || "");
}

// Without an Edit menu, Cmd+C / Cmd+V don't reach the page.
function buildMenu(appName) {
  const bar = $.NSMenu.alloc.init;
  const sections = [
    [appName, [["Hide " + appName, "hide:", "h"], null, ["Quit " + appName, "terminate:", "q"]]],
    ["Edit", [["Undo", "undo:", "z"], ["Redo", "redo:", "Z"], null, ["Cut", "cut:", "x"],
              ["Copy", "copy:", "c"], ["Paste", "paste:", "v"], ["Select All", "selectAll:", "a"]]],
    ["View", [["Reload", "reload:", "r"]]],
    ["Window", [["Minimize", "performMiniaturize:", "m"], ["Close", "performClose:", "w"]]],
  ];
  for (const [title, entries] of sections) {
    const top = menuItem(title, null, "");
    const menu = $.NSMenu.alloc.initWithTitle(title);
    for (const e of entries) menu.addItem(e ? menuItem(e[0], e[1], e[2]) : $.NSMenuItem.separatorItem);
    top.submenu = menu;
    bar.addItem(top);
  }
  $.NSApp.mainMenu = bar;
}

function run() {
  const bundle = $.NSBundle.mainBundle;
  const appName = ObjC.unwrap(bundle.objectForInfoDictionaryKey("CFBundleName")) || "My Planner";
  const resources = ObjC.unwrap(bundle.resourcePath);

  // Data lives outside the app, so rebuilding or replacing the app never erases it.
  const dataDir = ObjC.unwrap($("~/Library/Application Support/" + appName).stringByExpandingTildeInPath);
  $.NSFileManager.defaultManager.createDirectoryAtPathWithIntermediateDirectoriesAttributesError(dataDir, true, $(), null);
  dataFile = dataDir + "/planner-data.json";
  const dataText = readText(dataFile);
  if (dataText) writeText(dataDir + "/planner-data.backup.json", dataText); // copy from the last launch, just in case

  const config = $.WKWebViewConfiguration.alloc.init;
  const ucc = config.userContentController;
  messageHandler = $.PlannerMessageHandler.alloc.init;
  ucc.addScriptMessageHandlerName(messageHandler, "planner");
  const boot = "window.__PLANNER_DATA_TEXT__ = " + JSON.stringify(dataText) + ";" +
               "window.__PLANNER_DATA_PATH__ = " + JSON.stringify(dataFile) + ";";
  ucc.addUserScript($.WKUserScript.alloc.initWithSourceInjectionTimeForMainFrameOnly(boot, 0 /* document start */, true));

  // 15 = titled | closable | miniaturizable | resizable; 2 = buffered backing store.
  win = $.NSWindow.alloc.initWithContentRectStyleMaskBackingDefer($.NSMakeRect(0, 0, 1240, 860), 15, 2, false);
  win.title = appName;
  win.minSize = $.NSMakeSize(420, 480);
  win.center;
  win.setFrameAutosaveName("PlannerMainWindow");
  windowDelegate = $.PlannerWindowDelegate.alloc.init;
  win.delegate = windowDelegate;

  web = $.WKWebView.alloc.initWithFrameConfiguration(win.contentView.bounds, config);
  web.autoresizingMask = 18; // flexible width + height
  win.contentView = web;
  web.loadFileURLAllowingReadAccessToURL(
    $.NSURL.fileURLWithPath(resources + "/planner.html"),
    $.NSURL.fileURLWithPath(resources));

  buildMenu(appName);
  win.makeKeyAndOrderFront(null);
  $.NSApp.activateIgnoringOtherApps(true);
}

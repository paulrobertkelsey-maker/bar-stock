import Cocoa
import WebKit

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate {
  private var window: NSWindow!
  private var webView: WKWebView!
  private var indexURL: URL!

  func applicationDidFinishLaunching(_ notification: Notification) {
    let configuration = WKWebViewConfiguration()
    configuration.websiteDataStore = .default()
    webView = WKWebView(frame: .zero, configuration: configuration)
    webView.navigationDelegate = self
    webView.uiDelegate = self
    webView.autoresizingMask = [.width, .height]
    window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1320, height: 880),
      styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
    window.minSize = NSSize(width: 640, height: 560)
    window.center()
    window.title = "Bar Stock App"
    window.contentView = webView
    window.makeKeyAndOrderFront(nil)
    guard let webDirectory = Bundle.main.resourceURL?.appendingPathComponent("web", isDirectory: true),
      let bundledIndex = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") else {
      showError("Could not find bundled web files."); return
    }
    indexURL = bundledIndex
    webView.loadFileURL(indexURL, allowingReadAccessTo: webDirectory)
    NSApp.activate(ignoringOtherApps: true)
  }

  func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

  func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
    decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
    guard let url = navigationAction.request.url else { decisionHandler(.cancel); return }
    if url == indexURL || url.absoluteString == "about:blank" { decisionHandler(.allow); return }
    decisionHandler(.cancel)
    if ["https", "tel"].contains(url.scheme ?? "") { NSWorkspace.shared.open(url) }
  }

  func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
    for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
    if let url = navigationAction.request.url, ["https", "tel"].contains(url.scheme ?? "") { NSWorkspace.shared.open(url) }
    return nil
  }

  func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
    showError("The app view stopped. Close and reopen Bar Stock. Your saved data remains on this device.")
  }

  private func showError(_ message: String) {
    let alert = NSAlert()
    alert.messageText = "Bar Stock App"
    alert.informativeText = message
    alert.addButton(withTitle: "OK")
    alert.beginSheetModal(for: window)
  }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()

import Cocoa
import WebKit

final class AppDelegate: NSObject, NSApplicationDelegate {
  private var window: NSWindow!
  private var webView: WKWebView!

  func applicationDidFinishLaunching(_ notification: Notification) {
    let configuration = WKWebViewConfiguration()
    configuration.websiteDataStore = .default()

    webView = WKWebView(frame: .zero, configuration: configuration)
    webView.autoresizingMask = [.width, .height]

    window = NSWindow(
      contentRect: NSRect(x: 0, y: 0, width: 1320, height: 880),
      styleMask: [.titled, .closable, .miniaturizable, .resizable],
      backing: .buffered,
      defer: false
    )
    window.center()
    window.title = "Bar Stock App"
    window.contentView = webView
    window.makeKeyAndOrderFront(nil)

    guard
      let webDirectory = Bundle.main.resourceURL?.appendingPathComponent("web", isDirectory: true),
      let indexURL = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web")
    else {
      showFatalError("Could not find bundled web files.")
      return
    }

    webView.loadFileURL(indexURL, allowingReadAccessTo: webDirectory)
    NSApp.activate(ignoringOtherApps: true)
  }

  func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
    return true
  }

  private func showFatalError(_ message: String) {
    let alert = NSAlert()
    alert.messageText = "Bar Stock App Error"
    alert.informativeText = message
    alert.addButton(withTitle: "Quit")
    alert.runModal()
    NSApp.terminate(nil)
  }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()

import QtQuick
import qs.Commons
import qs.Commons as Commons
import qs.Ui

BarWidget {
  id: root
  moduleName: "dizziee.notification-history"

  // First-party notification daemon, same service the
  // SUPER + SHIFT + ALT + comma binding drives over IPC
  // ({ ipc = "notifications.showHistory" }).
  readonly property var notificationService: bar?.shell?.firstPartyServiceFor("omarchy.notifications")

  Commons.Translations {
    id: strings
    directory: Qt.resolvedUrl("i18n")
  }

  function showHistory() {
    if (root.notificationService && typeof root.notificationService.replayHistory === "function") {
      root.notificationService.replayHistory()
    } else if (root.bar) {
      // Fallback: same IPC route the keybinding uses.
      root.bar.run("omarchy-shell notifications showHistory")
    }
  }

  function dismissAll() {
    if (root.notificationService && typeof root.notificationService.clearAll === "function") {
      root.notificationService.clearAll("dismissed", true)
    } else if (root.bar) {
      // Fallback: same IPC route as SUPER + SHIFT + comma.
      root.bar.run("omarchy-shell notifications dismissAll")
    }
  }

  implicitWidth: button.implicitWidth
  implicitHeight: button.implicitHeight

  WidgetButton {
    id: button
    anchors.fill: parent
    bar: root.bar
    text: "󰂜"
    tooltipText: strings.t("tooltip")
    onPressed: function(mouseButton) {
      if (mouseButton === Qt.LeftButton) root.showHistory()
      else if (mouseButton === Qt.RightButton) root.dismissAll()
    }
  }
}

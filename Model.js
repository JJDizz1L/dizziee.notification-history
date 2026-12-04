// Command routing for dizziee.notification-history.
// The bar widget calls the live notification service directly
// (service.replayHistory), which is what the IPC handler for
// `notifications.showHistory` invokes. The shell command below is the
// fallback path used when the service object is unavailable, and matches
// the SUPER + SHIFT + ALT + comma binding exactly.
var HISTORY_TARGET = "notifications"
var HISTORY_METHOD = "showHistory"

function historyCommand() {
  return "omarchy-shell " + HISTORY_TARGET + " " + HISTORY_METHOD
}

// Fallback path for right-click. Matches the SUPER + SHIFT + comma
// binding ({ ipc = "notifications.dismissAll" }).
var DISMISS_ALL_TARGET = "notifications"
var DISMISS_ALL_METHOD = "dismissAll"

function dismissAllCommand() {
  return "omarchy-shell " + DISMISS_ALL_TARGET + " " + DISMISS_ALL_METHOD
}

if (typeof module !== "undefined") {
  module.exports = {
    historyCommand: historyCommand,
    HISTORY_TARGET: HISTORY_TARGET,
    HISTORY_METHOD: HISTORY_METHOD,
    dismissAllCommand: dismissAllCommand,
    DISMISS_ALL_TARGET: DISMISS_ALL_TARGET,
    DISMISS_ALL_METHOD: DISMISS_ALL_METHOD
  }
}

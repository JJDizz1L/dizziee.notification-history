// Run with: node --test tests/
const test = require("node:test")
const assert = require("node:assert/strict")
const Model = require("../Model.js")

test("history command matches the SUPER+SHIFT+ALT+comma binding", () => {
  assert.equal(Model.historyCommand(), "omarchy-shell notifications showHistory")
})

test("history target and method stay in sync with the binding", () => {
  assert.equal(Model.HISTORY_TARGET, "notifications")
  assert.equal(Model.HISTORY_METHOD, "showHistory")
})

test("dismiss-all command matches the SUPER+SHIFT+comma binding", () => {
  assert.equal(Model.dismissAllCommand(), "omarchy-shell notifications dismissAll")
})

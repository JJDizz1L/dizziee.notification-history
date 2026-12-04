# dizziee.notification-history

Bar icon for the Omarchy bar that opens notification history on left-click — the same as the `SUPER + SHIFT + ALT + comma` binding (`{ ipc = "notifications.showHistory" }`).

No popup, no panel, no settings. Left-click shows history, nothing else.

## Installation

```sh
omarchy plugin add https://github.com/JJDizz1L/dizziee.notification-history.git --enable
```

### Then place it in your bar layout with
`omarchy bar plugin add dizziee.notification-history [--section <left|center|right>]`</br>

Suggested placement:
```
omarchy bar plugin add dizziee.notification-history --section right
```

You can validate the plugin at any time with:

```sh
omarchy plugin validate ~/.config/omarchy/plugins/dizziee.notification-history
```

## Updating

To pull the latest version of the plugin:

```sh
omarchy plugin update dizziee.notification-history --yes
```

## Configuration

Configuration lives in `~/.config/omarchy/shell.json`.

No configurable options.

## Behavior

- Left-click: opens notification history (direct service call to `replayHistory()`, falling back to `omarchy-shell notifications showHistory`).
- Right-click: dismisses all notifications (direct service call to `clearAll()`, falling back to `omarchy-shell notifications dismissAll`).
- Middle-click: ignored.

## Preview

![preview](preview.png)

## Uninstall

```sh
omarchy plugin remove dizziee.notification-history
```

## License

MIT

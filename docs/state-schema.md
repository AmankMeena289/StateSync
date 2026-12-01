# State schema and event format

StateSync treats the user's working session as one state object. Every change to it
goes through a single function and produces an event.

## State

```js
state = {
  route: "designer",
  workflowStep: 1,            // 1 Data source, 2 Arrange, 3 Publish
  dataSource: null,           // e.g. "sales"
  widgets: [],                // [{ id, type, title, note }], type: chart | table | note
  selectedId: null,           // id of the selected widget
  drafts: {},                 // unsaved text: { [widgetId]: { title?, note? } }
  computed: { totalWidgets: 0, estLoad: 0 },
  role: "editor",             // editor | viewer
  pendingAction: null,        // e.g. { type: "publish", checked: ["data", "layout"], checksDone: 2, total: 3 }
  meta: { version: 0, deviceId: "", updatedAt: 0 }
}
```

| Key | Notes |
| --- | --- |
| `drafts` | Text the user has typed but not saved. It is part of the state, so it survives a refresh. |
| `computed` | Worked out from `widgets`. It is never edited directly and never has its own event. |
| `pendingAction` | An unfinished workflow. `checked` lists the ticked checks; `null` means nothing is in progress. |
| `meta.version` | Goes up by 1 for every change. |
| `meta.deviceId` | The device that made the latest change. Generated once per browser. |
| `meta.updatedAt` | Time of the latest change, in milliseconds since 1970. |

## Event

```js
event = { id, field, value, ts, deviceId, version }
```

| Key | Meaning |
| --- | --- |
| `id` | Unique id of the event. |
| `field` | What changed, written as a dot path (see below). |
| `value` | The new value. `null` removes a widget or a draft. |
| `ts` | When it happened, in milliseconds since 1970. |
| `deviceId` | Which device made the change. |
| `version` | State version after the change. |

### Field paths

| Path | Value |
| --- | --- |
| `workflowStep`, `dataSource`, `selectedId`, `role`, `pendingAction` | The new value |
| `widgets.<id>` | A whole widget to add it, or `null` to remove it |
| `widgets.<id>.title`, `widgets.<id>.note` | Saved text |
| `drafts.<id>.title`, `drafts.<id>.note` | Unsaved text |
| `drafts.<id>` | `null` to clear both drafts of a widget |

Paths point at one widget and one property, so changes to different things stay
separate. Conflict resolution will rely on this.

## Rules

- A change that does not alter anything creates no event and keeps the same version.
- A viewer can only change `role`, `workflowStep` and `selectedId`.

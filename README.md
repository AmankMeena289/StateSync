# StateSync

> Websites that resume themselves.

Users lose their context when they change devices, go offline, close the browser or hit a crash. StateSync rebuilds their exact working state, including unsaved work, workflow step, selections and UI position, not just saved data.

## Features (planned)

- [ ] State capture
- [ ] Real-time cross-device sync
- [ ] Offline/online transition with a change queue
- [ ] Conflict resolution
- [ ] Cross-device recovery ("Resume where you left off")
- [ ] Restoration of unfinished workflows

## Tech Stack (planned)

- React (Vite)
- Zustand
- Tailwind CSS
- Node.js
- Express
- Socket.io
- MongoDB
- JWT

## Project Status

Build started 1 December 2026 for SNH'26.

## Architecture

The whole working session is one state object. Every change goes through a single
`applyChange(field, value)` function, which updates the state, raises the version and
records an event.

```js
state = {
  route: "designer",
  workflowStep: 1,            // 1 Data source, 2 Arrange, 3 Publish
  dataSource: null,
  widgets: [],                // [{ id, type, title, note }]
  selectedId: null,
  drafts: {},                 // unsaved text being typed
  computed: { totalWidgets: 0, estLoad: 0 },
  role: "editor",             // editor | viewer
  pendingAction: null,        // e.g. { type: "publish", checked: ["data"], checksDone: 1, total: 3 }
  meta: { version: 0, deviceId: "", updatedAt: 0 }
}

event = { id, field, value, ts, deviceId, version }
```

Field paths and rules are described in [docs/state-schema.md](docs/state-schema.md).

## Setup

## Demo

# Design

**Subject:** a receipt for money that is held until it arrives. **Audience:** integrators, senders and support staff, mostly on phones. **One job of the main screen:** say where a transfer's money is.

The pages should read like a clear bank slip: plain text, one column, no decoration that competes with the amount or the status.

## Colours

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `paper` | `#f7f8f6` | `#101614` | Page background |
| `ink` | `#16201d` | `#e8eeeb` | Text |
| `muted` | `#52605b` | `#9fb0a9` | Secondary text |
| `held` | `#0b6b57` | `#5fd0b3` | Links, focus, status |
| `rule` | `#d5ddd9` | `#2a3632` | Dividers |

## Type

System fonts only, so nothing is downloaded before the text shows: the system sans-serif for text, the system monospace for ids, addresses and amounts.

## Layout

One column, at most 40rem wide, 16px side padding on phones. Touch targets at least 44px. Radius 6px.

## References

A paper bank deposit slip, a parcel tracking page, a shop receipt.

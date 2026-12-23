var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * What must wait for the pointer to come up: a change of layout a press causes.
 *
 * A browser sends the click to what the press and the release have in common. A layout that moves between the
 * two (the search folding as the press takes its focus) puts something else under the pointer, and the click is
 * lost. So such a change runs as the click arrives, its target settled and its handlers still to run; without a
 * press it runs at once, which is the keyboard's path.
 *
 * On a touch screen the focus moves, and the click is aimed, after the finger has left: the release alone does
 * not end a press, its click does.
 *
 * Copied from theme_dimensions' filterline/press.ts, over this plugin's own hold; nothing is shared.
 *
 * @module     enrol_apply/datareport/press
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { hold } from "./pending";
const CLICK_WAIT = 400;
const followPress = /* @__PURE__ */ __name((key) => {
  let pressed = false;
  let timer = 0;
  let waiting = null;
  let release = null;
  const forget = /* @__PURE__ */ __name(() => {
    waiting = null;
    release?.();
    release = null;
  }, "forget");
  const stop = /* @__PURE__ */ __name(() => {
    window.clearTimeout(timer);
    pressed = false;
    forget();
  }, "stop");
  const end = /* @__PURE__ */ __name(() => {
    const change = waiting;
    window.clearTimeout(timer);
    pressed = false;
    try {
      change?.();
    } finally {
      forget();
    }
  }, "end");
  const afterPress = /* @__PURE__ */ __name((change) => {
    if (!pressed) {
      change();
      return;
    }
    waiting = change;
    release = release ?? hold(key);
  }, "afterPress");
  return {
    listeners: [
      ["pointerdown", () => {
        window.clearTimeout(timer);
        pressed = true;
      }],
      // The pointer is up: its click is still to come, or never will.
      ["pointerup", () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(end, CLICK_WAIT);
      }],
      ["click", end],
      ["contextmenu", end],
      ["pointercancel", end],
      // The Tab key is about to move the focus: nothing it causes waits for a pointer.
      ["keydown", (event) => {
        if (event.key === "Tab") {
          end();
        }
      }]
    ],
    afterPress,
    forget,
    stop
  };
}, "followPress");
export {
  followPress
};
//# sourceMappingURL=press.dev.js.map

import{hold as a}from"./pending";/**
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
 */const c=400,w=l=>{let r=!1,t=0,s=null,n=null;const i=()=>{s=null,n?.(),n=null},d=()=>{window.clearTimeout(t),r=!1,i()},o=()=>{const e=s;window.clearTimeout(t),r=!1;try{e?.()}finally{i()}};return{listeners:[["pointerdown",()=>{window.clearTimeout(t),r=!0}],["pointerup",()=>{window.clearTimeout(t),t=window.setTimeout(o,c)}],["click",o],["contextmenu",o],["pointercancel",o],["keydown",e=>{e.key==="Tab"&&o()}]],afterPress:e=>{if(!r){e();return}s=e,n=n??a(l)},forget:i,stop:d}};export{w as followPress};

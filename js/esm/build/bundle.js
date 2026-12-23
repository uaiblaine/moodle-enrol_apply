import{useCallback as Vt,useEffect as _t,useRef as te,useState as we}from"react";import{useEffect as No,useLayoutEffect as ko,useState as zn}from"react";var So=576,Kt=e=>{let[t,n]=zn(!1);return No(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let o=new ResizeObserver(a=>{let l=a[0]?.contentRect.width??r.clientWidth;n(l>0&&l<So)});return o.observe(r),()=>o.disconnect()},[e]),t},jn=(e,t)=>{let[n,r]=zn(!1);return ko(()=>{let o=e.current;if(!o)return;let a=()=>r(o.scrollWidth>o.clientWidth+1);if(a(),typeof ResizeObserver>"u")return;let l=new ResizeObserver(a);return l.observe(o),t.current&&l.observe(t.current),()=>l.disconnect()},[e,t]),n},Gt=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},zt=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Eo}from"react";var R=(e,t)=>(e||"").split("{$a}").join(t),ae=(e,t)=>Object.entries(t).reduce((n,[r,o])=>n.split(`{$a->${r}}`).join(o),e||""),Yn=(e,t,n,r)=>R(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r),v=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}},He=(e,t)=>{let n=Math.max(0,t);if(n<3600)return R(e.waitminutes,v(Math.max(1,Math.round(n/60))));if(n<86400)return R(e.waithours,v(Math.round(n/3600)));let r=Math.floor(n/86400),o=Math.round((n-r*86400)/3600);return o===24&&(r++,o=0),o>0&&r<10?ae(e.waitdayshours,{days:v(r),hours:v(o)}):R(e.waitdays,v(r))},jt=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as Oe,jsxs as _n}from"react/jsx-runtime";var Co=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),wt=({labels:e,page:t,perpage:n,perpages:r,total:o,shown:a,narrow:l,onPage:u,onPerpage:i})=>{let s=Eo(),w=Math.max(1,Math.ceil(o/n)),b=t+1,p=o>0?t*n+1:0,_=o>0?p+a-1:0,c=[];if(l)c=[Oe("span",{className:"enrol_apply-rview-pager-gap",children:ae(e.pageof,{page:v(b),pages:v(w)})},"of")];else{let k=Co(b,w);k.forEach((P,y)=>{y>0&&P-k[y-1]>1&&c.push(Oe("span",{className:"enrol_apply-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${P}`)),c.push(Oe("button",{type:"button","aria-current":P===b?"page":void 0,onClick:()=>u(P-1),children:v(P)},P))})}return _n("div",{className:"enrol_apply-rview-foot",children:[Oe("span",{className:"enrol_apply-rview-num","data-region":"enrol_apply-range",children:ae(e.range,{from:v(p),to:v(_),total:v(o)})}),w>1?_n("nav",{className:"enrol_apply-rview-pager","aria-label":e.pages,children:[Oe("button",{type:"button",disabled:b===1,onClick:()=>u(t-1),children:e.previous}),c,Oe("button",{type:"button",disabled:b===w,onClick:()=>u(t+1),children:e.next})]}):null,_n("span",{className:"enrol_apply-rview-perpage",children:[Oe("label",{htmlFor:s,children:e.perpage}),Oe("select",{id:s,className:"form-select form-select-sm",value:n,onChange:k=>i(Number(k.target.value)),children:r.map(k=>Oe("option",{value:k,children:v(k)},k))})]})]})};var ne=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as Ao}from"react";import{useEffect as Mo,useRef as Zt}from"react";var gt=(e,t,n,r,o)=>({defaultWidth:a=>e[a]??t,minimumWidth:a=>n[a]??r,maximum:o}),Ee=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{Fragment as Do,jsx as L,jsxs as Te}from"react/jsx-runtime";var Yt=16,xo={ascending:"\u25B2",descending:"\u25BC",none:""},Po=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Zn=(e,t,n)=>t===e.length-1?void 0:{width:`${n}px`},Lo=({selection:e,rows:t})=>{let n=Zt(null),r=t.filter(l=>!e.locked.has(l.id)),o=r.filter(l=>e.selected.has(l.id)).length,a=r.length>0&&o===r.length;return Mo(()=>{n.current&&(n.current.indeterminate=o>0&&!a)},[o,a]),Te("label",{className:"enrol_apply-rview-pickwrap",children:[L("input",{ref:n,type:"checkbox",className:"enrol_apply-rview-pick",checked:a,disabled:r.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),L("span",{className:"visually-hidden",children:e.pagelabel})]})},Nn=({selection:e,row:t})=>e.locked.has(t.id)?L("span",{className:"enrol_apply-rview-pickwrap enrol_apply-rview-pick--none"}):Te("label",{className:"enrol_apply-rview-pickwrap",children:[L("input",{type:"checkbox",className:"enrol_apply-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),L("span",{className:"visually-hidden",children:e.label(t)})]}),ht=({labels:e,columns:t,lead:n,rows:r,widths:o,sizing:a,sort:l,direction:u,selection:i,renderLead:s,renderCell:w,onSort:b,onWidth:p,onWidthCommit:_})=>{let c=Zt(null),k=Zt(null),P=Zt(null),y=jn(c,k),H=t.reduce((g,h)=>g+Ee(a,o,h.key),0),Z=t[t.length-1]?.key,G=g=>{g.currentTarget.classList.toggle("is-scrolled",g.currentTarget.scrollLeft>0)},I=(g,h)=>{let T=k.current?.querySelector(`col[data-col="${CSS.escape(g)}"]`);!T||!k.current||(g!==Z&&(T.style.width=`${h}px`),k.current.style.width=`${H-Ee(a,o,g)+h}px`)},ue=(g,h)=>Math.round(Math.min(a.maximum,Math.max(a.minimumWidth(g),h))),z=g=>g===Z&&c.current?Math.max(0,c.current.clientWidth-H):0,X=(g,h,T,O)=>T>0&&(O<0||h+T>=a.maximum)||O===0?h:ue(g,h+T+O),de=(g,h)=>{if(g.button!==0)return;g.preventDefault(),g.currentTarget.setPointerCapture(g.pointerId),g.currentTarget.classList.add("is-active");let T=Ee(a,o,h);P.current={key:h,x:g.clientX,width:T,now:T,spare:z(h)}},f=g=>{let h=P.current;if(!h)return;let T=document.documentElement.dir==="rtl",O=(g.clientX-h.x)*(T?-1:1),U=X(h.key,h.width,h.spare,O);U!==h.now&&(I(h.key,U),h.now=U)},V=g=>{let h=P.current;P.current=null,g.currentTarget.classList.remove("is-active"),h&&h.now!==h.width&&p(h.key,h.now)},Q=(g,h)=>{let T=document.documentElement.dir==="rtl",O=0;if(g.key==="ArrowRight")O=T?-Yt:Yt;else if(g.key==="ArrowLeft")O=T?Yt:-Yt;else if(g.key==="Home"){g.preventDefault(),p(h,null,!0);return}if(O===0)return;g.preventDefault();let U=X(h,Ee(a,o,h),z(h),O);U!==Ee(a,o,h)&&p(h,U,!0)};return Te(Do,{children:[L("div",{className:"enrol_apply-rview-gridframe",ref:c,tabIndex:0,role:"region","aria-label":y?e.grid:e.caption,onScroll:G,children:Te("table",{className:"enrol_apply-rview-grid",ref:k,style:{width:`${H}px`},children:[L("caption",{className:"visually-hidden",children:e.caption}),L("colgroup",{children:t.map((g,h)=>L("col",{"data-col":g.key,style:Zn(t,h,Ee(a,o,g.key))},g.key))}),L("thead",{children:L("tr",{children:t.map(g=>{let h=Po(l===g.key,u),T=L("span",{className:"enrol_apply-rview-th-title",children:g.title}),O=g.sortable?Te("button",{type:"button",className:"enrol_apply-rview-sortbtn",onClick:()=>b(g.key),children:[T,L("span",{className:"enrol_apply-rview-arrow","aria-hidden":"true",children:xo[h]})]}):L("span",{className:"enrol_apply-rview-plain",children:T});return Te("th",{scope:"col",className:g.key===n?"enrol_apply-rview-fixed":void 0,"aria-sort":g.sortable?h:void 0,title:g.title,"data-column":g.key,children:[i&&g.key===n?Te("div",{className:"enrol_apply-rview-lead",children:[L(Lo,{selection:i,rows:r}),O]}):O,L("span",{className:"enrol_apply-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":R(e.resize,g.title),"aria-valuemin":a.minimumWidth(g.key),"aria-valuemax":a.maximum,"aria-valuenow":Ee(a,o,g.key),tabIndex:0,onPointerDown:U=>de(U,g.key),onPointerMove:f,onPointerUp:V,onPointerCancel:V,onDoubleClick:()=>{Ee(a,o,g.key)!==a.defaultWidth(g.key)&&p(g.key,null)},onKeyDown:U=>Q(U,g.key),onBlur:_})]},g.key)})})}),L("tbody",{children:r.map(g=>L("tr",{"data-record":g.id,className:i?.selected.has(g.id)?"enrol_apply-rview-row--selected":void 0,children:t.map(h=>h.key===n?L("th",{scope:"row",className:"enrol_apply-rview-fixed",children:i?Te("div",{className:"enrol_apply-rview-lead",children:[L(Nn,{selection:i,row:g}),s(g,h)]}):s(g,h)},h.key):L("td",{children:w(g,h)},h.key))},g.id))})]})}),Te("p",{className:"enrol_apply-rview-hint",children:[y?`${e.scrollhint} `:null,e.resizehint]})]})},Xn=({columns:e,lead:t,widths:n,sizing:r})=>{let o=e.reduce((l,u)=>l+Ee(r,n,u.key),0),a=["enrol_apply-rview-skb--w80","enrol_apply-rview-skb--w60","enrol_apply-rview-skb--w40"];return L("div",{className:"enrol_apply-rview-gridframe","aria-hidden":"true",children:Te("table",{className:"enrol_apply-rview-grid",style:{width:`${o}px`},children:[L("colgroup",{children:e.map((l,u)=>L("col",{style:Zn(e,u,Ee(r,n,l.key))},l.key))}),L("thead",{children:L("tr",{children:e.map(l=>L("th",{className:l.key===t?"enrol_apply-rview-fixed":void 0,children:L("span",{className:"enrol_apply-rview-plain",children:L("span",{className:"enrol_apply-rview-th-title",children:l.title})})},l.key))})}),L("tbody",{children:Array.from({length:8},(l,u)=>L("tr",{className:"enrol_apply-rview-sk",children:e.map((i,s)=>L("td",{className:i.key===t?"enrol_apply-rview-fixed":void 0,children:L("span",{className:"enrol_apply-rview-skb "+a[(u+s)%3]})},i.key))},u))})]})})};import{jsx as be,jsxs as Et}from"react/jsx-runtime";var To=({labels:e,row:t,single:n,selection:r,renderCard:o})=>{let[a,l]=Ao(!1),u=o(t),i=!n||a,s=r?.selected.has(t.id)??!1;return Et("article",{className:"enrol_apply-rview-card"+(s?" enrol_apply-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Et("div",{className:"enrol_apply-rview-card-l1",children:[r?be(Nn,{selection:r,row:t}):null,u.head]}),u.lines,u.fields.length>0?Et("div",{className:"enrol_apply-rview-card-more",children:[n?be("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":a,onClick:()=>l(!a),children:a?e.less:e.more}):null,i?be("dl",{className:"enrol_apply-rview-card-list",children:u.fields.map(w=>Et("div",{className:"enrol_apply-rview-card-item",children:[be("dt",{children:w.title}),be("dd",{children:w.content})]},w.key))}):null]}):null]})},ft=({labels:e,rows:t,single:n,selection:r,renderCard:o})=>be("div",{className:"enrol_apply-rview-cards"+(n?" enrol_apply-rview-cards--single":""),role:"list",children:t.map(a=>be(To,{labels:e,row:a,single:n,selection:r,renderCard:o},a.id))}),Jn=({single:e})=>be("div",{className:"enrol_apply-rview-cards"+(e?" enrol_apply-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Et("div",{className:"enrol_apply-rview-card enrol_apply-rview-sk",children:[be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"}),be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"})]},n))});import{Fragment as er,jsx as We,jsxs as vt}from"react/jsx-runtime";var Ct=({labels:e,onRetry:t})=>vt("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",We("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:t,children:e.retry})]}),Vo=({labels:e,loaded:t,error:n,total:r,filtered:o,cards:a,narrow:l,skeleton:u,children:i,onRetry:s})=>{let w=We(Ct,{labels:e,onRetry:s});return n&&(!t||r===0)?w:t?r===0?vt("div",{className:"enrol_apply-rview-empty",children:[We("p",{className:"enrol_apply-rview-empty-title",children:o?e.nomatch:e.empty}),o?We("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]}):vt("div",{className:"enrol_apply-rview-dim",children:[n?w:null,i]}):vt(er,{children:[a?We(Jn,{single:l}):We(Xn,{...u}),We("span",{className:"visually-hidden",role:"status",children:e.loading})]})},yt=e=>vt(er,{children:[vt("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?We("div",{className:"enrol_apply-rview-progress"}):null,We(Vo,{...e})]}),e.dock??null]});var Io="table",Ce="methods",kn="enrolApplyQueue",Fo=e=>e.sort===""?!0:e.show===Ce?e.sort==="awaiting"&&e.direction==="desc":e.sort==="wait"&&e.direction==="asc",Ho=(e,t,n)=>{let r=[];return t.scope!=="all"&&r.push(["status",String(t.scope==="pending"?e.statuses.pending:e.statuses.deferred)]),t.search!==""&&r.push(["search",t.search]),Object.keys(t.filters).sort().forEach(o=>{t.filters[o]!==""&&r.push([o,t.filters[o]])}),n?(t.show===Ce&&r.push(["show",Ce]),Fo(t)||r.push(["sort",t.sort],["dir",t.direction]),t.page>0&&r.push(["page",String(t.page)]),t.perpage!==e.perpage&&r.push(["perpage",String(t.perpage)])):r.push(["view",Io]),r},Mt=(e,t,n)=>{let r=new URL(e.pageurl,window.location.href);return Ho(e,t,n).forEach(([o,a])=>r.searchParams.set(o,a)),r.toString()},tr=e=>({scope:e.initial.scope,search:e.initial.search,filters:Object.fromEntries(e.initial.filters.map(t=>[t.name,t.value])),sort:e.initial.sort,direction:e.initial.direction,page:e.initial.page,perpage:e.initial.perpage,show:e.methods!==null?e.initial.show:""}),Xt=(e,t,n)=>{let r=Mt(e,t,!0),o={[kn]:t};try{n&&r!==window.location.href?window.history.pushState(o,"",r):window.history.replaceState(o,"",r)}catch{}document.querySelectorAll('[data-enrol-apply-queue="tablelink"]').forEach(a=>{a.href=Mt(e,t,!1)})},nr=e=>{if(e===null||typeof e!="object"||!(kn in e))return null;let t=e[kn];return{...t,show:t.show??""}};import{useEffect as Pt,useId as zo,useRef as Lt,useState as Cn}from"react";import{useId as Wo,useState as or}from"react";import{jsx as rr}from"react/jsx-runtime";var Oo={filter:"M2 3h12l-4.5 5.5V13l-3 1.5V8.5L2 3z",columns:"M2 3h12v10H2zM6.5 3v10M10 3v10",table:"M2 3h12v10H2zM2 6.5h12M2 10h12M6 6.5V13",cards:"M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z",auto:"M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z",download:"M8 2v8M4.5 7 8 10.5 11.5 7M3 13h10",search:"M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5 14 14",close:"M4 4l8 8M12 4l-8 8",eraser:"M9.5 2 14 6.5 7.5 13 3 8.5zM5.6 5.9l4.5 4.5M7.5 13H14",tick:"M3 8.5 6.5 12 13 4.5",chevron:"M4 6l4 4 4-4",reset:"M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5",queue:"M3 4h10M3 8h10M3 12h6"},q=({name:e,className:t})=>rr("svg",{className:"enrol_apply-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:rr("path",{d:Oo[e]??""})});import{Fragment as Ko,jsx as $,jsxs as Me}from"react/jsx-runtime";var Bo=8,Sn=50,qo=(e,t)=>t===null?e.show:R(e.showcount,v(t)),ar=({option:e})=>e.count>=0?$("small",{className:"enrol_apply-rview-optcount",children:v(e.count)}):null,$o=(e,t)=>e.options.filter(n=>n.count!==0||n.value===t),Qo=({labels:e,facet:t,shown:n,value:r,headid:o,onChange:a})=>{let[l,u]=or(""),[i,s]=or(""),w=l.trim().toLocaleLowerCase(),b=t.groupings.length>1?t.groupings:[],p=b.find(y=>String(y.id)===i)?.groups.map(String)??null,_=n.filter(y=>y.value===r),c=n.filter(y=>y.value!==r&&(w===""||y.label.toLocaleLowerCase().includes(w))&&(p===null||p.includes(y.value))),k=R(t.find.label,v(t.total??t.options.length)),P=b.length>0?e.moregroupsgrouping:e.moregroups;return Me(Ko,{children:[Me("div",{className:"enrol_apply-rview-find",children:[$("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:k,"aria-label":k,value:l,onChange:y=>u(y.target.value)}),b.length>0?Me("select",{className:"form-select form-select-sm enrol_apply-rview-grouping","aria-label":e.grouping,value:i,onChange:y=>s(y.target.value),children:[$("option",{value:"",children:e.allgroupings}),b.map(y=>$("option",{value:String(y.id),children:y.name},y.id))]}):null]}),Me("div",{className:"enrol_apply-rview-optlist",role:"group","aria-labelledby":o,children:[[..._,...c.slice(0,Sn)].map(y=>Me("button",{type:"button",className:"enrol_apply-rview-optrow","aria-pressed":y.value===r,onClick:()=>a(t.name,y.value===r?"":y.value),children:[$("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:$(q,{name:"tick"})}),$("span",{className:"enrol_apply-rview-optrow-label",children:y.label})," ",$(ar,{option:y})]},y.value)),c.length>Sn?$("p",{className:"enrol_apply-rview-note",children:R(P,v(c.length-Sn))}):null,_.length===0&&c.length===0?$("p",{className:"enrol_apply-rview-note",children:t.find.nomatch}):null]})]})},lr=({note:e})=>e?$("p",{className:"enrol_apply-rview-note",children:e}):null,Uo=({labels:e,facet:t,value:n,onChange:r})=>{let o=Wo(),a=$o(t,n),l=[{value:"",label:e.any,count:-1},...a];if(t.options.length>Bo)return Me("div",{className:"enrol_apply-rview-fgroup",children:[$("span",{className:"enrol_apply-rview-fpanel-head",id:o,children:t.title}),$(Qo,{labels:e,facet:t,shown:a,value:n,headid:o,onChange:r}),$(lr,{note:t.note})]});let u=i=>{let s=l.findIndex(b=>b.value===n),w=-1;i.key==="ArrowRight"||i.key==="ArrowDown"?w=(s+1)%l.length:i.key==="ArrowLeft"||i.key==="ArrowUp"?w=(s-1+l.length)%l.length:i.key==="Home"?w=0:i.key==="End"&&(w=l.length-1),!(w<0)&&(i.preventDefault(),r(t.name,l[w].value),i.currentTarget.querySelectorAll('[role="radio"]')[w]?.focus())};return Me("div",{className:"enrol_apply-rview-fgroup",children:[$("span",{className:"enrol_apply-rview-fpanel-head",id:o,children:t.title}),$("div",{className:"enrol_apply-rview-fpanel-opts",role:"radiogroup","aria-labelledby":o,onKeyDown:u,children:l.map(i=>Me("button",{type:"button",className:"enrol_apply-rview-fpanel-opt",role:"radio","aria-checked":i.value===n,tabIndex:i.value===n?0:-1,onClick:()=>r(t.name,i.value),children:[i.label," ",$(ar,{option:i})]},i.value))}),$(lr,{note:t.note})]})},sr=({labels:e,id:t,hidden:n,facets:r,values:o,total:a,note:l,onChange:u,onClear:i,onShow:s})=>Me("div",{className:"enrol_apply-rview-fpanel",id:t,role:"dialog","aria-label":e.filters,hidden:n,children:[Me("div",{className:"enrol_apply-rview-fpanel-body",children:[r.map(w=>$(Uo,{labels:e,facet:w,value:o[w.name]??"",onChange:u},w.name)),l??null]}),Me("div",{className:"enrol_apply-rview-fpanel-foot",children:[$("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:i,children:e.clearfilters}),$("button",{type:"button",className:"btn btn-sm btn-primary",onClick:s,children:qo(e,a)})]})]});import{Fragment as En,jsx as le,jsxs as Ue}from"react/jsx-runtime";var Jt=e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]'));if(t.length===0)return;e.preventDefault();let n=t.indexOf(document.activeElement),r=0;e.key==="End"?r=t.length-1:e.key==="ArrowDown"?r=(n+1)%t.length:e.key==="ArrowUp"&&(r=(n-1+t.length)%t.length),t[r].focus()},ir=({heading:e,sets:t,onSet:n})=>t.length===0?null:Ue(En,{children:[le("div",{className:"enrol_apply-rview-menu-head",role:"presentation",children:e}),t.map(r=>Ue("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":r.active,tabIndex:-1,"data-preset":r.name,onClick:()=>{r.active||n(r.name)},children:[le("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:le(q,{name:"tick"})}),le("span",{className:"enrol_apply-rview-menu-label",children:r.label})]},r.name)),le("div",{className:"enrol_apply-rview-menu-sep",role:"separator"})]}),cr=(e,t=[])=>t.find(n=>n.value===e)?.icon??{auto:"auto",table:"table",cards:"cards"}[e],ur=e=>{let{labels:t}=e,n=e.extraViews??[],r=[["auto",t.viewauto,t.viewautohint],["table",t.table,""],["cards",t.cards,""]].filter(([o])=>e.views.includes(o));return Ue("div",{className:"enrol_apply-rview-menu",id:e.id,role:"menu","aria-label":t.view,hidden:e.hidden,onKeyDown:Jt,children:[r.map(([o,a,l])=>Ue("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemradio","aria-checked":e.view===o,tabIndex:-1,onClick:()=>e.onChoose(o),children:[le(q,{name:o}),le("span",{className:"enrol_apply-rview-menu-label",children:a}),l!==""?le("span",{className:"enrol_apply-rview-menu-hint",children:l}):null,le(q,{name:"tick",className:"enrol_apply-rview-tick"})]},o)),n.length>0?Ue(En,{children:[le("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),n.map(o=>Ue("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemradio","aria-checked":e.view===o.value,tabIndex:-1,onClick:()=>e.onChoose(o.value),children:[le(q,{name:o.icon}),le("span",{className:"enrol_apply-rview-menu-label",children:o.label}),le(q,{name:"tick",className:"enrol_apply-rview-tick"})]},o.value))]}):null,e.tableurl!==""?Ue(En,{children:[le("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),Ue("a",{className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,href:e.tableurl,children:[le(q,{name:"table"}),le("span",{className:"enrol_apply-rview-menu-label",children:t.coretable})]})]}):null]})};var Go=400,dr=e=>{let t=!1,n=0,r=null,o=null,a=()=>{r=null,o?.(),o=null},l=()=>{window.clearTimeout(n),t=!1,a()},u=()=>{let s=r;window.clearTimeout(n),t=!1;try{s?.()}finally{a()}};return{listeners:[["pointerdown",()=>{window.clearTimeout(n),t=!0}],["pointerup",()=>{window.clearTimeout(n),n=window.setTimeout(u,Go)}],["click",u],["contextmenu",u],["pointercancel",u],["keydown",s=>{s.key==="Tab"&&u()}]],afterPress:s=>{if(!t){s();return}r=s,o=o??ne(e)},forget:a,stop:l}};import{jsx as pr}from"react/jsx-runtime";var xt=({label:e,value:t,options:n,small:r,onChange:o})=>{let a=l=>{let u=n.findIndex(w=>w.value===t),i=-1;if(l.key==="ArrowRight"||l.key==="ArrowDown"?i=(u+1)%n.length:l.key==="ArrowLeft"||l.key==="ArrowUp"?i=(u-1+n.length)%n.length:l.key==="Home"?i=0:l.key==="End"&&(i=n.length-1),i<0)return;l.preventDefault(),o(n[i].value),l.currentTarget.querySelectorAll('[role="radio"]')[i]?.focus()};return pr("div",{className:"enrol_apply-rview-seg"+(r?" enrol_apply-rview-seg--small":""),role:"radiogroup","aria-label":e,onKeyDown:a,children:n.map(l=>pr("button",{type:"button",className:"enrol_apply-rview-seg-cell",role:"radio","aria-checked":l.value===t,tabIndex:l.value===t?0:-1,onClick:()=>o(l.value),children:l.label},l.value))})};import{Fragment as Zo,jsx as C,jsxs as Y}from"react/jsx-runtime";var jo=(e,t)=>"enrol_apply-rview-bar"+(e?" enrol_apply-rview-bar--narrow":"")+(t?" enrol_apply-rview-bar--searching":""),Yo=({labels:e,countkey:t="count",total:n,counted:r,narrow:o})=>{let a=r===void 0?n:r,l=a===null?"\u2026":Yn(e,t,a,v(a));return C("span",{className:"enrol_apply-rview-bar-count","data-region":"enrol_apply-total","aria-live":"polite",children:a!==null&&o?Y(Zo,{children:[C("span",{"aria-hidden":"true",children:v(a)}),C("span",{className:"visually-hidden",children:l})]}):l})},en=e=>{let{labels:t,chips:n,columns:r}=e,o=zo(),a=Lt(null),l=Lt(null),u=Lt(null),i=Lt(!1),[s,w]=Cn(null),[b,p]=Cn(e.search!==""),_=Lt({}),[c]=Cn(()=>dr("enrol_apply/datareport:fold"));Pt(()=>(c.listeners.forEach(([f,V])=>document.addEventListener(f,V,!0)),()=>{c.listeners.forEach(([f,V])=>document.removeEventListener(f,V,!0)),c.stop()}),[c]),Pt(()=>{if(s===null)return;let f=V=>{a.current&&!a.current.contains(V.target)&&w(null)};return document.addEventListener("mousedown",f),()=>document.removeEventListener("mousedown",f)},[s]),Pt(()=>{if(s===null||s==="filters")return;let f=a.current?.querySelector(`#${CSS.escape(o+s)}`);(f?.querySelector('[aria-checked="true"]:not([aria-disabled="true"])')??f?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])'))?.focus()},[s,o]),Pt(()=>{b?l.current?.focus():i.current&&(i.current=!1,u.current?.focus())},[b]),Pt(()=>{let f=V=>{if(V.key!=="/"||V.ctrlKey||V.metaKey||V.altKey||V.defaultPrevented)return;let Q=document.activeElement;if(Q&&(Q.isContentEditable||Q.closest("input, textarea, select")))return;let g=a.current?.getBoundingClientRect();!g||g.width===0||g.bottom<=0||g.top>=window.innerHeight||(V.preventDefault(),b?l.current?.focus():(w(null),p(!0)))};return document.addEventListener("keydown",f),()=>document.removeEventListener("keydown",f)},[b]);let k=f=>w(s===f?null:f),P=f=>{i.current=f,p(!1)},y=f=>{if(!(f.key!=="Escape"||f.defaultPrevented))if(s!==null){f.preventDefault();let V=_.current[s];w(null),V?.focus()}else b&&(f.preventDefault(),P(!0))},H=e.search.trim().length>=e.searchmin,Z=H&&!b,G=n.length+(Z?1:0),I=(f,V,Q,g)=>Y("button",{type:"button",className:"enrol_apply-rview-iconbtn","aria-label":Q,"data-enrol-apply-tip":Q,"aria-haspopup":f==="filters"?"dialog":"menu","aria-expanded":s===f,"aria-controls":o+f,ref:h=>{_.current[f??""]=h},onClick:()=>k(f),children:[C(q,{name:V}),g]}),ue=cr(e.view,e.extraViews),z=C(q,{name:"chevron",className:"enrol_apply-rview-chevron"}),X=n.length>0?R(t.filterson,v(n.length)):t.filters,de=n.length>0?C("span",{className:"enrol_apply-rview-badge","aria-hidden":"true",children:v(n.length)}):null;return Y("div",{className:jo(e.narrow,b),"data-region":"enrol_apply-bar",ref:a,onKeyDown:y,children:[C(xt,{label:t.scope,value:e.scope,options:e.scopes,onChange:e.onScope}),C("span",{className:"enrol_apply-rview-bar-spacer"}),Y("div",{className:"enrol_apply-rview-bar-controls",children:[Y("div",{className:"enrol_apply-rview-bar-cluster",children:[C(Yo,{labels:t,countkey:e.countkey,total:e.total,counted:e.counted,narrow:e.narrow}),Y("div",{className:"enrol_apply-rview-capsule",children:[I("filters","filter",X,de),Y("div",{className:"enrol_apply-rview-anchor",hidden:e.hidecolumns,children:[I("columns","columns",t.columns,z),Y("div",{className:"enrol_apply-rview-menu",id:o+"columns",role:"menu","aria-label":t.columns,hidden:s!=="columns",onKeyDown:Jt,children:[C(ir,{heading:t.presets,sets:e.sets,onSet:e.onSet}),r.map(f=>f.fixed?Y("div",{className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":"true","aria-disabled":"true",tabIndex:-1,children:[C("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:C(q,{name:"tick"})}),C("span",{className:"enrol_apply-rview-menu-label",children:f.title}),C("span",{className:"enrol_apply-rview-menu-hint",children:t.always})]},f.key):Y("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":f.active,tabIndex:-1,onClick:()=>e.onColumn(f.key,!f.active),children:[C("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:C(q,{name:"tick"})}),C("span",{className:"enrol_apply-rview-menu-label",children:f.title})]},f.key)),C("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),Y("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":e.usedefault,onClick:()=>{e.usedefault||e.onDefaultColumns()},children:[C(q,{name:"columns"}),C("span",{className:"enrol_apply-rview-menu-label",children:t.defaultcolumns})]}),Y("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":!e.haswidths,onClick:()=>{e.haswidths&&e.onResetWidths()},children:[C(q,{name:"reset"}),C("span",{className:"enrol_apply-rview-menu-label",children:t.resetwidths})]})]})]}),Y("div",{className:"enrol_apply-rview-anchor",children:[I("view",ue,t.view,z),C(ur,{id:o+"view",labels:t,hidden:s!=="view",view:e.view,views:e.views,extraViews:e.extraViews,tableurl:e.tableurl,onChoose:f=>{e.onView(f),w(null),_.current.view?.focus()}})]}),e.downloads.length>0?Y("div",{className:"enrol_apply-rview-anchor",children:[I("download","download",t.download,z),C("div",{className:"enrol_apply-rview-menu",id:o+"download",role:"menu","aria-label":t.download,hidden:s!=="download",onKeyDown:Jt,children:e.downloads.map(f=>Y("a",{className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,href:f.href,children:[C(q,{name:"download"}),C("span",{className:"enrol_apply-rview-menu-label",children:f.label})]},f.key))})]}):null]})]}),C("div",{className:"enrol_apply-rview-capsule enrol_apply-rview-searchcap",children:b?Y("span",{className:"enrol_apply-rview-search",children:[e.searching&&H?C("span",{className:"enrol_apply-rview-spin","aria-hidden":"true"}):C(q,{name:"search"}),C("input",{ref:l,type:"search","aria-label":t.search,placeholder:t.search,autoComplete:"off",value:e.search,onChange:f=>e.onSearch(f.target.value),onKeyDown:f=>{f.key==="Escape"&&(f.preventDefault(),P(!0))},onFocus:c.forget,onBlur:()=>{e.search===""&&c.afterPress(()=>P(!1))}}),e.search!==""?C("button",{type:"button",className:"enrol_apply-rview-eraser","aria-label":t.cleartext,"data-enrol-apply-tip":t.cleartext,onMouseDown:f=>f.preventDefault(),onClick:()=>{e.onSearch(""),l.current?.focus()},children:C(q,{name:"eraser"})}):null]}):C("button",{ref:u,type:"button",className:"enrol_apply-rview-iconbtn","aria-label":t.search,"data-enrol-apply-tip":t.search,onClick:()=>{w(null),p(!0)},children:C(q,{name:"search"})})}),C(sr,{labels:t,id:o+"filters",hidden:s!=="filters",facets:e.facets,values:e.values,total:e.total,note:e.panelnote,onChange:e.onFacet,onClear:e.onClearFilters,onShow:()=>{w(null),_.current.filters?.focus()}})]}),Y("div",{className:"enrol_apply-rview-chips","data-region":"enrol_apply-chips",hidden:G===0&&!e.aside,children:[n.map(f=>Y("button",{type:"button",className:"enrol_apply-rview-chip","aria-label":R(t.removefilter,f.text),onClick:()=>e.onRemoveChip(f.key),children:[C("span",{children:f.text}),C(q,{name:"close"})]},f.key)),Z?Y("button",{type:"button",className:"enrol_apply-rview-chip","aria-label":R(t.removefilter,R(t.searchchip,e.search.trim())),onClick:()=>e.onSearch(""),children:[C("span",{children:R(t.searchchip,e.search.trim())}),C(q,{name:"close"})]}):null,G>1?C("button",{type:"button",className:"enrol_apply-rview-clearall",onClick:()=>{e.onClearAll(),p(!1)},children:t.clearall}):null,e.aside??null]})]})};import{jsx as Mn,jsxs as rl}from"react/jsx-runtime";var Dt="all",bt="group",Xo=["auto","table","cards"],Jo=(e,t)=>{switch(t){case"everything":return e.preseteverything;case"glance":return e.presetglance;case"answers":return e.presetanswers;default:return t}},mr=(e,t)=>{switch(t){case"course":return{label:e.searchcourses,nomatch:e.nocoursematch};case"category":return{label:e.searchcategories,nomatch:e.nocategorymatch};default:return{label:e.searchgroups,nomatch:e.nogroupmatch}}},el=(e,t)=>t.omitted<=0?"":R(t.name==="category"?e.omittedcategories:e.omittedcourses,v(t.omitted)),tl=(e,t)=>{let n=t.facets.map(a=>({name:a.name,title:a.title,options:a.options,groupings:[],find:mr(e,a.name),note:el(e,a),total:a.options.length+Math.max(0,a.omitted)})),r=mr(e,""),o=t.fieldfilters.filter(a=>a.control==="select").map(a=>({name:a.name,title:a.title,options:a.options.map(l=>({...l,count:-1})),groupings:[],find:r}));return[...n,...o]},nl=(e,t,n,r)=>{let o=n,a=r,l=t.facets.find(i=>i.name===n),u=t.fieldfilters.find(i=>i.name===n);return l?(o=l.title,a=l.options.find(i=>i.value===r)?.label??r):u?(o=u.title,a=u.options.find(i=>i.value===r)?.label??r):n==="appliedfrom"?o=e.appliedfrom:n==="appliedto"&&(o=e.appliedto),{key:n,text:ae(e.filterchip,{title:o,value:a})}},wr=e=>{let{labels:t,rows:n,query:r}=e,o=e.methods!==void 0,a=e.presets.map(i=>({name:i.name,label:Jo(t,i.name),active:i.active})),l=Object.fromEntries(Object.entries(r.filters).map(([i,s])=>[i,i===bt&&s===Dt?"":s])),u=n===null?[]:n.filters.map(i=>nl(t,n,i.name,i.value));return Mn(en,{labels:t,narrow:e.narrow,scopes:[{value:"all",label:t.all},{value:"pending",label:t.pending},{value:"deferred",label:t.deferred}],scope:r.scope,total:n===null?null:n.total,facets:n===null?[]:tl(t,n),values:l,panelnote:rl("p",{className:"enrol_apply-rview-note",children:[t.morefiltershelp," ",Mn("a",{href:e.tableurl,children:t.morefilters})]}),chips:u,aside:e.reporturl!==""?Mn("a",{className:"enrol_apply-qview-tolink",href:e.reporturl,children:t.openreport}):null,columns:e.columns,sets:a,usedefault:e.usedefault,haswidths:e.haswidths,view:o?r.show:e.view,views:Xo,extraViews:e.extraViews,hidecolumns:o,countkey:o?"methods":"count",counted:e.methods,tableurl:e.tableurl,downloads:[],search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:i=>e.onScope(i),onSearch:e.onSearch,onFacet:e.onFilter,onRemoveChip:i=>e.onFilter(i,""),onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:i=>{let s=e.presets.find(w=>w.name===i);s&&e.onPreset(s)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{Fragment as ol,jsx as gr}from"react/jsx-runtime";var hr=(e,t)=>t?e.split(`
`).map(n=>n.trim()).filter(n=>n!==""):[e],tn=({parts:e})=>gr(ol,{children:e.map((t,n)=>gr("span",{className:n===0?"enrol_apply-rview-c":"enrol_apply-rview-sub",title:jt(t),dangerouslySetInnerHTML:{__html:t}},n))});import{Fragment as gl,jsx as W,jsxs as Rt}from"react/jsx-runtime";var ll={applicant:320,course:240,wait:150,group:180,comment:260,details:260,history:130},al=180,sl={applicant:200},il=80,cl=800,nn=gt(ll,al,sl,il,cl),ul={deferred:"enrol_apply-status--warning",key:"enrol_apply-status--info",appliedbefore:"enrol_apply-status--neutral",own:"enrol_apply-status--neutral",deciding:"enrol_apply-status--warning",full:"enrol_apply-status--neutral"},ot=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",xn=({html:e})=>W(tn,{parts:[e]}),fr=({tag:e})=>{let t=ul[e.kind]??"enrol_apply-status--neutral",n=e.title!==""&&e.title!==e.text;return Rt("span",{className:"enrol_apply-status "+t,title:n?e.title:void 0,children:[e.text,n?W("span",{className:"visually-hidden",children:" "+e.title}):null]})},dl=({row:e})=>e.applicant.profileurl===""?W("span",{className:"enrol_apply-qview-name",children:e.applicant.fullname}):W("a",{className:"enrol_apply-qview-name",href:e.applicant.profileurl,children:e.applicant.fullname}),pl=({labels:e,row:t})=>W("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,"aria-label":R(e.reviewapplicant,t.applicant.fullname),children:e.review}),ml=({row:e})=>Rt(gl,{children:[W("span",{className:"enrol_apply-qview-picture","aria-hidden":"true",dangerouslySetInnerHTML:{__html:e.applicant.picture}}),Rt("div",{className:"enrol_apply-qview-whotext",children:[W("span",{className:"enrol_apply-rview-c",children:W(dl,{row:e})}),e.applicant.identity.map(t=>W("span",{className:"enrol_apply-rview-sub",title:t.value,children:t.value},t.name)),e.applicant.tags.length>0?W("span",{className:"enrol_apply-qview-tags",children:e.applicant.tags.map(t=>W(fr,{tag:t},t.kind))}):null]})]}),Pn=({labels:e,row:t})=>Rt("div",{className:"enrol_apply-qview-who",children:[W(ml,{row:t}),W(pl,{labels:e,row:t})]}),Ln=({labels:e,row:t})=>{let n=[];return t.method.deciding&&n.push({kind:"deciding",text:e.grantsdeciding,title:""}),t.method.full&&n.push({kind:"full",text:e.methodfull,title:e.methodfullwarn}),n.length===0?null:W("span",{className:"enrol_apply-qview-tags",children:n.map(r=>W(fr,{tag:r},r.kind))})},wl=({row:e})=>e.method.queueurl===""?W("span",{children:e.method.name}):W("a",{href:e.method.queueurl,children:e.method.name}),At=({labels:e,row:t})=>Rt("div",{className:"enrol_apply-qview-course",children:[W("span",{className:"enrol_apply-rview-c",title:t.course.name,children:t.course.url===""?W("span",{className:"enrol_apply-qview-coursename",children:t.course.name}):W("a",{className:"enrol_apply-qview-coursename",href:t.course.url,children:t.course.name})}),Rt("div",{className:"enrol_apply-qview-methodline",children:[W("span",{className:"enrol_apply-rview-sub",title:t.method.name,children:W(wl,{row:t})}),W(Ln,{labels:e,row:t})]})]});var Ke=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},vr=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Ke(t,"sesskey",e.sesskey),Ke(t,"formaction",e.decision),e.userenrolments.forEach(n=>Ke(t,"userenrolments[]",String(n))),Ke(t,"outcomemessage",e.messages===null?e.message:""),Object.entries(e.messages??{}).forEach(([n,r])=>Ke(t,`outcomemessages[${n}]`,r)),Ke(t,"decisionnote",e.note),e.decision==="confirm"&&e.messages===null&&(e.groups?.forEach(n=>Ke(t,"groups[]",String(n))),e.roleid!==null&&Ke(t,"roleid",String(e.roleid))),document.body.appendChild(t),t.submit()};var yr=(e,t)=>{let n=t.decision!==null&&e!==null&&e.candecide;return{decides:n,notingroup:!!e?.notingroup,narrowed:!!e?.narrowed,viewonly:e!==null&&!n,groupdefault:e?.groupdefault??"",allcolumns:e?.columns??[],usedefault:e?.preference.usedefault??!0,presets:e?.presets??[],total:e?.total??0,list:(e?.rows??[]).map(r=>({...r,id:r.userenrolmentid}))}},br=(e,t,n,r)=>{let{list:o,decides:a}=n,l=new Set(o.filter(p=>!p.selectable).map(p=>p.id)),u=o.filter(p=>e.has(p.id)),i=(p,_)=>t(c=>{let k=new Set(c);return _&&!l.has(p)?k.add(p):k.delete(p),k}),s=p=>t(()=>p?new Set(o.filter(_=>!l.has(_.id)).map(_=>_.id)):new Set),b=a?{selected:e,locked:l,label:p=>R(r.selectapplicant,p.applicant.fullname),pagelabel:r.selectpage,onSelect:i,onSelectPage:s}:void 0;return{locked:l,chosen:u,selection:b}};import{useCallback as yl,useEffect as bl,useRef as An,useState as on}from"react";import{fetchOne as rn}from"@moodle/lms/core/ajax";var Rr=(e,t)=>rn({methodname:"enrol_apply_queue_rows",args:{enrolid:e,scope:t.scope,search:t.search,filters:Object.entries(t.filters).map(([n,r])=>({name:n,value:r})),page:t.page,perpage:t.perpage,sort:t.sort,direction:t.direction}}),_r=e=>rn({methodname:"enrol_apply_queue_methods",args:{scope:e.scope,search:e.search,filters:Object.entries(e.filters).map(([t,n])=>({name:t,value:n})),page:e.page,perpage:e.perpage,sort:e.sort,direction:e.direction}}),Nr=e=>rn({methodname:"enrol_apply_queue_summary",args:{enrolid:e}}),kr=(e,t)=>rn({methodname:"enrol_apply_set_queue_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}});import{Fragment as Cr,jsx as K,jsxs as at}from"react/jsx-runtime";var hl={method:4,site:4,mentees:2},Tt=(e,t)=>Math.min(100,Math.max(0,Math.round(e*100/t))),lt=({label:e,value:t,sub:n,meter:r,warn:o})=>at("div",{className:"enrol_apply-rview-tile"+(o?" enrol_apply-rview-tile--warn":""),role:"listitem",children:[K("div",{className:"enrol_apply-rview-tile-label",children:e}),K("div",{className:"enrol_apply-rview-tile-value",children:t}),r!==null?K("span",{className:"enrol_apply-qview-meter"+(o?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:K("span",{style:{width:`${r}%`}})}):null,n!==""?K("div",{className:"enrol_apply-rview-tile-sub",children:n}):null]}),Dn=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.DateTimeFormat(t,{dateStyle:"short"}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleDateString()}},Sr=({labels:e,summary:t})=>{let n=t.awaiting>0?R(e.oldest,He(e,t.oldestwait)):"",r=t.late>0?R(e.late,v(t.late)):"";return K(lt,{label:e.awaiting,value:v(t.awaiting),sub:[n,r].filter(o=>o!=="").join(" \xB7 "),meter:null,warn:t.late>0})},fl=({labels:e,summary:t})=>at("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[K(Sr,{labels:e,summary:t}),K(lt,{label:e.deferred,value:v(t.deferred),sub:t.awaiting>0?R(e.deferredshare,v(Tt(t.deferred,t.awaiting))):"",meter:null,warn:!1}),t.sitefigures?at(Cr,{children:[K(lt,{label:e.courses,value:v(t.courses),sub:t.methods===1?e.methods_one:R(e.methods,v(t.methods)),meter:null,warn:!1}),K(lt,{label:e.methodsfull,value:v(t.methodsfull),sub:e.methodsfullsub,meter:null,warn:t.methodsfull>0})]}):null]}),vl=({labels:e,summary:t})=>{let n=t.narrowed?e.methodnote:"";return at("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[t.places>0?K(lt,{label:e.placestaken,value:ae(e.ofmany,{taken:v(t.placestaken),total:v(t.places)}),sub:n,meter:Tt(t.placestaken,t.places),warn:t.placestaken>=t.places}):null,t.applicantlimit>0?K(lt,{label:e.held,value:ae(e.ofmany,{taken:v(t.applicants),total:v(t.applicantlimit)}),sub:n,meter:Tt(t.applicants,t.applicantlimit),warn:t.applicants*5>=t.applicantlimit*4}):null,K(Sr,{labels:e,summary:t}),K(lt,{label:e.status,value:t.open?e.open:e.closed,sub:t.open&&t.closes>0?R(e.closes,Dn(t.closes)):"",meter:null,warn:!1})]})},Er=({labels:e,kind:t,summary:n,error:r,onRetry:o})=>{let a=r?K(Ct,{labels:e,onRetry:o}):null;return n===null&&a?a:n===null?at("div",{className:"enrol_apply-rview-band","aria-busy":"true",children:[Array.from({length:hl[t]},(l,u)=>at("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[K("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),K("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"})]},u)),K("span",{className:"visually-hidden",role:"status",children:e.loadsummary})]}):at(Cr,{children:[a,t==="method"?K(vl,{labels:e,summary:n}):K(fl,{labels:e,summary:n})]})};import{Fragment as Tn,jsx as D,jsxs as Ge}from"react/jsx-runtime";var Rl={course:300,awaiting:170,deferred:120,oldest:150,places:220,status:190,queue:170},Mr=gt(Rl,150,{course:160},80,800),xr={course:"asc",awaiting:"desc",oldest:"asc"},_l=e=>[["course",e.coursemethod],["awaiting",e.awaiting],["deferred",e.deferred],["oldest",e.oldestwait],["places",e.placestaken],["status",e.status],["queue",e.queue]].map(([t,n])=>({key:t,title:n,sortable:t in xr,default:!0,active:!0,fixed:t==="course"})),Pr=e=>{let[t,n]=on(null),[r,o]=on(!1),[a,l]=on(!1),u=An(0),i=An(null),s=An(e);s.current=e;let w=yl(b=>{let p=++u.current;i.current||(i.current=ne("enrol_apply/queue:methods")),o(!0),_r(b).then(_=>{p===u.current&&(_.page!==b.page&&s.current(_.page),n(_),l(!1),o(!1))}).catch(()=>{p===u.current&&(l(!0),o(!1))})},[]);return bl(()=>{!r&&i.current&&(i.current(),i.current=null)},[r,t,a]),{answer:t,loading:r,error:a,load:w}},Lr=(e,t)=>e!==null&&e.sort===t?e.direction==="asc"?"desc":"asc":xr[t]??"asc",Nl=({labels:e,row:t})=>t.capacityknown?t.places<=0?D("span",{className:"enrol_apply-rview-c",children:R(e.takennolimit,v(t.placestaken))}):Ge(Tn,{children:[D("span",{className:"enrol_apply-rview-c",children:ae(e.ofmany,{taken:v(t.placestaken),total:v(t.places)})}),D("span",{className:"enrol_apply-qview-meter"+(t.placesfull?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:D("span",{style:{width:`${Tt(t.placestaken,t.places)}%`}})})]}):Ge("span",{className:"enrol_apply-rview-c",children:[D("span",{"aria-hidden":"true",children:"\u2013"}),D("span",{className:"visually-hidden",children:e.capacityhidden})]}),kl=({labels:e,row:t})=>t.capacityknown?t.placesfull||t.limitreached?Ge("span",{className:"enrol_apply-status enrol_apply-status--neutral",title:e.methodfullwarn,children:[e.methodfull,D("span",{className:"visually-hidden",children:" "+e.methodfullwarn})]}):t.open?Ge(Tn,{children:[D("span",{className:"enrol_apply-rview-c",children:e.open}),t.closes>0?D("span",{className:"enrol_apply-rview-sub",children:R(e.closes,Dn(t.closes))}):null]}):D("span",{className:"enrol_apply-rview-c",children:e.closed}):D("span",{className:"visually-hidden",children:e.capacityhidden}),Dr=({labels:e,row:t})=>t.method.queueurl===""?null:Ge("a",{className:"btn btn-sm btn-outline-secondary",href:t.method.queueurl,children:[e.openqueue,D("span",{className:"visually-hidden",children:" "+t.method.name})]}),Ar=({labels:e,row:t})=>D(At,{labels:e,row:{course:t.course,method:{...t.method,full:!1}}}),Tr=({labels:e,row:t,column:n})=>{switch(n){case"awaiting":return D("span",{className:"enrol_apply-qview-figure","data-figure":"awaiting",children:v(t.awaiting)});case"deferred":return D("span",{className:"enrol_apply-qview-figure","data-figure":"deferred",children:v(t.deferred)});case"oldest":return D("span",{className:"enrol_apply-rview-c",children:He(e,t.oldestwait)});case"places":return D(Nl,{labels:e,row:t});case"status":return D(kl,{labels:e,row:t});default:return D(Dr,{labels:e,row:t})}},Sl=({labels:e,columns:t,rows:n,single:r})=>D(ft,{labels:e,rows:n,single:r,renderCard:o=>({head:Ge("div",{className:"enrol_apply-qview-methodhead",children:[D(Ar,{labels:e,row:o}),D(Dr,{labels:e,row:o})]}),lines:D("dl",{className:"enrol_apply-rview-card-list",children:t.filter(a=>!["course","queue"].includes(a.key)).map(a=>Ge("div",{className:"enrol_apply-rview-card-item",children:[D("dt",{children:a.title}),D("dd",{children:D(Tr,{labels:e,row:o,column:a.key})})]},a.key))}),fields:[]})}),Vr=e=>{let{labels:t,answer:n,narrow:r}=e,[o,a]=on({}),l=_l(t),u=n===null?[]:n.rows.map(s=>({...s,id:s.method.id})),i=(s,w)=>{let b={...o};w===null?delete b[s]:b[s]=w,a(b)};return Ge(Tn,{children:[D(yt,{labels:t,loading:e.loading,loaded:n!==null,error:e.error,total:n===null?0:n.total,filtered:e.filtered,cards:r,narrow:r,skeleton:{columns:l,lead:"course",widths:o,sizing:Mr},onRetry:e.onRetry,children:r?D(Sl,{labels:t,columns:l,rows:u,single:r}):D(ht,{labels:t,columns:l,lead:"course",rows:u,widths:o,sizing:Mr,sort:n?.sort??"",direction:n?.direction??"desc",renderLead:s=>D(Ar,{labels:t,row:s}),renderCell:(s,w)=>D(Tr,{labels:t,row:s,column:w.key}),onSort:e.onSort,onWidth:i,onWidthCommit:()=>{}})}),n!==null&&n.total>0?D(wt,{labels:t,page:n.page,perpage:n.perpage,perpages:e.perpages,total:n.total,shown:n.rows.length,narrow:r,onPage:e.onPage,onPerpage:e.onPerpage}):null]})};import{useLayoutEffect as El,useRef as Cl}from"react";import{jsx as ln,jsxs as Ir}from"react/jsx-runtime";var Ml=4,xl=e=>{El(()=>{let t=e.current;if(!t)return;let n=document.documentElement.style,r=n.scrollPaddingBottom,o=()=>{let u=parseFloat(window.getComputedStyle(t).bottom)||0;n.scrollPaddingBottom=`${Math.ceil(t.offsetHeight+u)+Ml}px`};o();let a=document.activeElement;a&&a!==document.body&&a.getBoundingClientRect().bottom>t.getBoundingClientRect().top&&a.scrollIntoView({block:"nearest",inline:"nearest"});let l=typeof ResizeObserver>"u"?null:new ResizeObserver(o);return l?.observe(t),()=>{l?.disconnect(),n.scrollPaddingBottom=r}},[e])},Fr=({labels:e,count:t,methods:n})=>ln("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?R(e.selected,v(t))+(n>1?" "+R(e.dockmethods,v(n)):""):""}),Hr=({labels:e,count:t,methods:n,actions:r,onDecide:o})=>{let a=Cl(null);return xl(a),Ir("div",{className:"enrol_apply-qview-dock",ref:a,role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[Ir("span",{className:"enrol_apply-qview-dockcount",children:[R(e.selected,v(t)),n>1?ln("span",{className:"enrol_apply-qview-dockmethods",children:" "+R(e.dockmethods,v(n))}):null]}),ln("div",{className:"enrol_apply-qview-dockactions",children:r.map(l=>ln("button",{type:"button",className:"btn "+l.classes,onClick:u=>o(l.value,u.currentTarget),children:l.label},l.value))})]})};import{useEffect as Ll,useId as Dl,useRef as $r,useState as it}from"react";import{Fragment as qr,jsx as se,jsxs as st}from"react/jsx-runtime";var Or=5,Wr=e=>{let t=[];return e.forEach(n=>{let r=t.find(o=>o.id===n.method.id);r?r.rows.push(n):t.push({id:n.method.id,rows:[n]})}),t},Vn=({labels:e,rows:t})=>{let n=t.length-Or;return st("ul",{className:"enrol_apply-qview-sheetwho",children:[t.slice(0,Or).map(r=>st("li",{children:[se("span",{className:"enrol_apply-qview-picture","aria-hidden":"true",dangerouslySetInnerHTML:{__html:r.applicant.picture}}),se("span",{children:r.applicant.fullname})]},r.id)),n>0?se("li",{className:"enrol_apply-qview-sheetmore",children:R(e.andmore,v(n))}):null]})},Pl=({labels:e,id:t,group:n,approval:r,message:o,onMessage:a})=>{let l=n.rows[0],u=n.rows.length;return st("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${t}-head`,children:[st("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${t}-head`,children:[se("strong",{children:l.course.name}),se("span",{children:" \xB7 "+l.method.name})," ",se(Ln,{labels:e,row:l})]}),se("div",{className:"enrol_apply-qview-sheetline",children:u===1?e.count_one:R(e.count,v(u))}),r&&l.method.full?se("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,se(Vn,{labels:e,rows:n.rows}),se("label",{className:"form-label",htmlFor:`${t}-message`,children:e.sheetmessage}),se("textarea",{className:"form-control",id:`${t}-message`,rows:2,value:o,"aria-describedby":`${t}-head`,onChange:i=>a(n.id,i.target.value)}),l.method.queueurl!==""?st("p",{className:"enrol_apply-qview-sheetopen",children:[se("a",{href:l.method.queueurl,children:e.openmethod}),r?st(qr,{children:[" ",se("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},Br=({labels:e,id:t,groups:n,approval:r,messages:o,onMessage:a})=>st(qr,{children:[se("div",{className:"alert alert-info",children:R(e.spans,v(n.length))}),n.map((l,u)=>se(Pl,{labels:e,id:`${t}-method${u}`,group:l,approval:r,message:o[l.id]??"",onMessage:a},l.id))]});import{Fragment as an,jsx as A,jsxs as ie}from"react/jsx-runtime";var Al="button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]",Tl=(e,t,n)=>{let r=v(n);return t==="cancel"?[R(n===1?e.sheetcancelone:e.sheetcancel,r),R(e.sheetcancelcommit,r)]:t==="wait"?[R(n===1?e.sheetwaitone:e.sheetwait,r),R(e.sheetwaitcommit,r)]:[R(n===1?e.sheetconfirmone:e.sheetconfirm,r),R(e.sheetconfirmcommit,r)]},In=({id:e,text:t})=>A("div",{className:"form-text",id:e,children:t}),Qr=({id:e,label:t,help:n,value:r,last:o,onChange:a})=>ie("div",{className:o?"mb-0":"mb-3",children:[A("label",{className:"form-label",htmlFor:e,children:t}),A("textarea",{className:"form-control",id:e,rows:3,value:r,"aria-describedby":`${e}help`,onChange:l=>a(l.target.value)}),A(In,{id:`${e}help`,text:n})]}),Vl=({labels:e,decision:t,offer:n})=>ie(an,{children:[t==="cancel"?A("div",{className:"alert alert-danger",children:e.sheetcanceldanger}):null,t==="wait"?A("p",{className:"enrol_apply-qview-sheetline",children:e.sheetwaitline}):null,t==="confirm"&&n.placesfull!==""?A("div",{className:"alert alert-warning",children:n.placesfull}):null]}),Il=({id:e,offer:t,groups:n,setGroups:r,roleid:o,setRoleid:a})=>ie(an,{children:[t.summary?ie("div",{className:"enrol_apply-qview-sheetsummary",children:[ie("dl",{className:"row mb-0",children:[A("dt",{className:"col-sm-4",children:t.summary.groupslabel}),A("dd",{className:"col-sm-8",children:t.summary.groups}),A("dt",{className:"col-sm-4",children:t.summary.rolelabel}),A("dd",{className:"col-sm-8",children:t.summary.role})]}),ie("div",{className:"form-text",children:[t.summary.help,t.summary.note!==""?" "+t.summary.note:""]})]}):null,t.groups?ie("div",{className:"mb-3",children:[A("label",{className:"form-label",htmlFor:`${e}-groups`,children:t.groups.label}),A("select",{className:"form-select",id:`${e}-groups`,multiple:!0,value:n,"aria-describedby":`${e}-groupshelp`,onChange:l=>r(Array.from(l.target.selectedOptions,u=>u.value)),children:t.groups.options.map(l=>A("option",{value:String(l.id),children:l.name},l.id))}),A(In,{id:`${e}-groupshelp`,text:t.groups.help})]}):null,t.roles?ie("div",{className:"mb-3",children:[A("label",{className:"form-label",htmlFor:`${e}-role`,children:t.roles.label}),ie("select",{className:"form-select",id:`${e}-role`,value:o,"aria-describedby":`${e}-rolehelp`,onChange:l=>a(l.target.value),children:[A("option",{value:"0",children:t.roles.default}),t.roles.options.map(l=>A("option",{value:String(l.id),children:l.name},l.id))]}),A(In,{id:`${e}-rolehelp`,text:t.roles.help})]}):null]}),Fl=(e,t,n,r)=>e.some(o=>o!=="")||t!=="0"||n.length!==r.length||n.some(o=>!r.includes(o)),Hl=(e,t,n)=>{if(!t)return;let r=Array.from(t.querySelectorAll(Al));if(r.length===0){e.preventDefault();return}let o=r[0],a=r[r.length-1],l=document.activeElement;e.shiftKey&&(l===o||l===n)?(e.preventDefault(),a.focus()):!e.shiftKey&&(l===a||l===n)&&(e.preventDefault(),o.focus())},Ur=({labels:e,decision:t,rows:n,offer:r,onClose:o,onCommit:a})=>{let l=Dl(),u=$r(null),i=$r(null),[s,w]=it(""),[b,p]=it({}),[_,c]=it(""),[k]=it(()=>(r.groups?.options??[]).filter(h=>h.selected).map(h=>String(h.id))),[P,y]=it(k),[H,Z]=it("0"),[G,I]=it(!1),[ue,z]=Tl(e,t,n.length),X=t==="confirm",de=Wr(n),f=de.length>1;Ll(()=>(i.current?.focus(),document.body.classList.add("modal-open"),()=>document.body.classList.remove("modal-open")),[]);let V=h=>{if(h.key==="Escape"){h.preventDefault(),h.stopPropagation(),G||o();return}h.key==="Tab"&&Hl(h,u.current,i.current)},Q=()=>{if(G)return;I(!0);let h=X&&!f;a({message:f?"":s,note:_,messages:f?Object.fromEntries(de.map(T=>[T.id,b[T.id]??""])):null,groups:h&&r.groups?P.map(Number):null,roleid:h&&r.roles?Number(H):null})},g=Fl([s,_,...Object.values(b)],H,P,k);return ie(an,{children:[A("div",{className:"modal-backdrop show"}),A("div",{className:"modal show d-block enrol_apply-qview-sheet",role:"presentation",onMouseDown:h=>{h.target===h.currentTarget&&!G&&!g&&o()},children:A("div",{className:"modal-dialog modal-lg modal-dialog-scrollable",children:ie("div",{className:"modal-content",role:"dialog","aria-modal":"true","aria-labelledby":`${l}-title`,tabIndex:-1,ref:u,onKeyDown:V,"data-region":"enrol_apply-sheet",children:[ie("div",{className:"modal-header",children:[A("h5",{className:"modal-title",id:`${l}-title`,tabIndex:-1,ref:i,children:ue}),A("button",{type:"button",className:"btn-close","aria-label":e.close,onClick:o,disabled:G})]}),ie("div",{className:"modal-body",children:[A(Vl,{labels:e,decision:t,offer:r}),f?A(Br,{labels:e,id:l,groups:de,approval:X,messages:b,onMessage:(h,T)=>p(O=>({...O,[h]:T}))}):ie(an,{children:[A(Vn,{labels:e,rows:n}),X?A(Il,{id:l,offer:r,groups:P,setGroups:y,roleid:H,setRoleid:Z}):null,A(Qr,{id:`${l}-message`,label:r.message.label,help:r.message.help,value:s,last:!1,onChange:w})]}),A(Qr,{id:`${l}-note`,label:r.note.label,help:r.note.help,value:_,last:!0,onChange:c})]}),ie("div",{className:"modal-footer",children:[A("button",{type:"button",className:"btn btn-secondary",onClick:o,disabled:G,children:e.back}),A("button",{type:"button",className:"btn "+(t==="cancel"?"btn-danger":"btn-primary"),onClick:Q,disabled:G,children:z})]})]})})})]})};import{Fragment as Fn,jsx as ee,jsxs as Hn}from"react/jsx-runtime";var Ol=["applicant","course","wait","group"],Wl=(e,t)=>e.filter(n=>!Ol.includes(n.key)&&ot(t,n.key).trim()!=="").map(n=>({key:n.key,title:n.title,content:ee(xn,{html:ot(t,n.key)})})),Kr=({labels:e,narrowed:t,viewonly:n})=>Hn(Fn,{children:[t?ee("p",{className:"enrol_apply-rview-narrowed",children:e.narrowed}):null,n?ee("div",{className:"alert alert-info",role:"status",children:e.viewonly}):null]}),Bl=({labels:e,row:t,column:n})=>n==="course"?ee(At,{labels:e,row:t}):ee(xn,{html:ot(t,n)}),ql=({labels:e,row:t,shown:n})=>{let r=o=>n.some(a=>a.key===o);return Hn(Fn,{children:[r("course")?ee("div",{className:"enrol_apply-rview-card-line",children:ee(At,{labels:e,row:t})}):null,r("wait")?ee("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--open",dangerouslySetInnerHTML:{__html:ot(t,"wait")}}):null,r("group")&&ot(t,"group")!==""?ee("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",dangerouslySetInnerHTML:{__html:ot(t,"group")}}):null]})},Gr=e=>{let{labels:t,list:n,shown:r,cards:o,narrow:a,selection:l}=e;return o?ee(ft,{labels:t,rows:n,single:a,selection:l,renderCard:u=>({head:ee(Pn,{labels:t,row:u}),lines:ee(ql,{labels:t,row:u,shown:r}),fields:Wl(r,u)})}):ee(ht,{labels:t,columns:r,lead:"applicant",rows:n,widths:e.widths,sizing:nn,sort:e.sort,direction:e.direction,selection:l,renderLead:u=>ee(Pn,{labels:t,row:u}),renderCell:(u,i)=>ee(Bl,{labels:t,row:u,column:i.key}),onSort:e.onSort,onWidth:e.onWidth,onWidthCommit:e.onWidthCommit})},zr=(e,t,n,r,o)=>{if(t===null||!n)return null;let a=new Set(r.map(l=>l.method.id)).size;return Hn(Fn,{children:[ee(Fr,{labels:e,count:r.length,methods:a}),r.length>0?ee(Hr,{labels:e,count:r.length,methods:a,actions:t.actions,onDecide:o}):null]})},jr=(e,t,n,r,o,a)=>t!==null&&n!==null&&r.length>0?ee(Ur,{labels:e,decision:n,rows:r,offer:t,onClose:o,onCommit:a}):null;import{Fragment as Xr,jsx as ze,jsxs as On}from"react/jsx-runtime";var $l=300,Ql=500,Yr="enrol_apply_queue_view",Ul={method:["applicant","wait","group","comment"],site:["applicant","course","wait","details"],mentees:["applicant","course","wait","comment"]},Kl="method",Gl="course",zl=(e,t)=>e.show===Ce?{...e,sort:"",direction:"asc",page:0,perpage:t[0]}:e,Zr=e=>e.scope!=="all"||e.search!==""||Object.entries(e.filters).some(([t,n])=>n!==""&&!(t===bt&&n===Dt)),jl=e=>{let t=te(e).current,{labels:n,enrolid:r}=t,o=te(null),a=Kt(o),[l,u]=we(()=>Gt(Yr)),[i]=we(()=>tr(t)),s=te(i),[w,b]=we(i),[p,_]=we(i.search),[c,k]=we(null),[P,y]=we(!0),[H,Z]=we(!1),[G,I]=we(null),[ue,z]=we(!0),[X,de]=we(!1),[f,V]=we({}),Q=te(0),g=te(0),h=te(0),T=te(Promise.resolve()),O=te(0),U=te(null),Be=te(null),ge=te(null),pe=te(null),qe=te(!1),he=te(null),fe=te(null),Ze=te(null),$e=te(()=>{}),[wn,Xe]=we(()=>new Set),[Pe,Je]=we(null),_e=te(null),Le=Vt(d=>{s.current={...s.current,page:d},b(s.current),Xt(t,s.current,!1)},[t]),oe=Pr(Le),ve=Vt(d=>{if(g.current>0)return;let S=++Q.current;U.current||(U.current=ne("enrol_apply/queue:rows")),y(!0),Rr(r,zl(d,t.perpages)).then(x=>{S===Q.current&&(qe.current||(qe.current=!0,V(Object.fromEntries(x.preference.widths.map(j=>[j.key,j.width])))),d.show!==Ce&&x.page!==s.current.page&&Le(x.page),k(x),Xe(j=>{let Rn=new Set(x.rows.filter(St=>St.selectable).map(St=>St.userenrolmentid)),Ut=Array.from(j).filter(St=>Rn.has(St));return Ut.length===j.size?j:new Set(Ut)}),Z(!1),y(!1))}).catch(()=>{S===Q.current&&(Z(!0),y(!1))})},[r,t,Le]),ct=oe.load,me=Vt(d=>{ve(d),d.show===Ce&&ct(d)},[ve,ct]),Qe=Vt(()=>{let d=++O.current;Be.current||(Be.current=ne("enrol_apply/queue:summary")),z(!0),Nr(r).then(S=>{d===O.current&&(I(S),de(!1),z(!1))}).catch(()=>{d===O.current&&(de(!0),z(!1))})},[r]),J=Vt((d,S)=>{s.current={...s.current,...d},b(s.current),Xe(new Set),Xt(t,s.current,S),me(s.current)},[me,t]);_t(()=>{!P&&U.current&&(U.current(),U.current=null)},[P,c,H]),_t(()=>{!ue&&Be.current&&(Be.current(),Be.current=null)},[ue,G,X]),_t(()=>{Xt(t,s.current,!1),me(s.current),Qe()},[me,Qe,t]),_t(()=>{let d=S=>{let x=nr(S.state);x!==null&&(s.current=x,b(x),_(x.search),Xe(new Set),me(x))};return window.addEventListener("popstate",d),()=>window.removeEventListener("popstate",d)},[me]),_t(()=>()=>{ge.current!==null&&window.clearTimeout(ge.current),pe.current?.(),$e.current()},[]);let ut=d=>{u(d),zt(Yr,d)},et=w.show===Ce,Ve=d=>{if(d===Ce){et||J({show:Ce,sort:"",direction:"asc",page:0},!0);return}ut(d),et&&J({show:"",sort:"",direction:"asc",page:0},!0)},De=()=>{ge.current!==null&&(window.clearTimeout(ge.current),ge.current=null),pe.current?.(),pe.current=null},Ne=d=>{_(d);let S=d.trim(),x=S.length>=t.searchmin?S:"";if(x===s.current.search){De();return}if(d===""){De(),J({search:"",page:0},!1);return}ge.current!==null&&window.clearTimeout(ge.current),pe.current||(pe.current=ne("enrol_apply/queue:search")),ge.current=window.setTimeout(()=>{ge.current=null,J({search:x,page:0},!1),pe.current?.(),pe.current=null},$l)},Ie=yr(c,t),{groupdefault:dt,allcolumns:Nt,usedefault:ke,list:Bt,decides:pt}=Ie,tt=(d,S)=>{let x={...s.current.filters};S!==""?x[d]=S:d===bt&&dt!==""?x[bt]=Dt:delete x[d],d===Gl&&delete x[Kl],J({filters:x,page:0},!0)},nt=()=>dt!==""?{[bt]:Dt}:{},Se=(d,S)=>{let x=ne("enrol_apply/queue:preference"),j=S?++h.current:0;S&&(g.current+=1,Q.current+=1);let Rn=T.current.then(()=>kr(r,d)).then(()=>!0,()=>!1);T.current=Rn.then(Ut=>{g.current-=S?1:0,S&&j===h.current&&(Ut?ve(s.current):(Z(!0),y(!1))),x()})},Ae=Nt.filter(d=>!d.fixed&&d.active).map(d=>d.key),Fe=d=>Object.entries(d).map(([S,x])=>({key:S,width:x})),gn=(d,S)=>{let x=S?[...Ae,d]:Ae.filter(j=>j!==d);c&&k({...c,columns:c.columns.map(j=>j.key===d?{...j,active:S}:j),preference:{...c.preference,usedefault:!1,columns:x}}),Se({usedefault:!1,columns:x,widths:Fe(f)},!0)},qt=d=>{let S=new Set(d.columns);c&&k({...c,columns:c.columns.map(x=>x.fixed?x:{...x,active:S.has(x.key)||S.has("answers")&&x.key.startsWith("answer:")}),presets:c.presets.map(x=>({...x,active:x.name===d.name})),preference:{...c.preference,usedefault:!1,columns:d.columns}}),Se({usedefault:!1,columns:d.columns,widths:Fe(f)},!0)},$t=()=>{he.current!==null&&(window.clearTimeout(he.current),he.current=null);let d=Ze.current;Ze.current=null,d!==null&&Se({usedefault:ke,columns:ke?[]:Ae,widths:Fe(d)},!1),fe.current?.(),fe.current=null};$e.current=$t;let hn=(d,S,x=!1)=>{let j={...f};if(S===null?delete j[d]:j[d]=S,V(j),Ze.current=j,!x){$t();return}he.current!==null&&window.clearTimeout(he.current),fe.current||(fe.current=ne("enrol_apply/queue:width")),he.current=window.setTimeout(()=>$e.current(),Ql)},fn=d=>{let S=c!==null&&c.sort===d&&c.direction==="asc"?"desc":"asc";J({sort:d,direction:S,page:0},!0)},vn=Nt.filter(d=>d.active),yn=t.methods===null?[]:[{value:Ce,label:t.methods.label,icon:"queue"}],Qt={...n,...t.methods??{}},kt=l==="cards"||l==="auto"&&a;_t(()=>{Pe===null&&_e.current&&(_e.current.focus(),_e.current=null)},[Pe]);let rt=t.decision,{chosen:mt,selection:bn}=br(wn,Xe,Ie,n),m=(d,S)=>{_e.current=S,Je(d)},E=d=>{rt===null||Pe===null||vr({action:Mt(t,s.current,!0),sesskey:rt.sesskey,decision:Pe,userenrolments:mt.map(S=>S.id),...d})},M=c===null?null:ze(Gr,{labels:n,list:Bt,shown:vn,cards:kt,narrow:a,widths:f,sort:c.sort,direction:c.direction,selection:bn,onSort:fn,onWidth:hn,onWidthCommit:()=>$e.current()}),B=Ul[t.kind].map(d=>({key:d,title:d==="applicant"?n.applicant:"",sortable:!1,default:!0,active:!0,fixed:d==="applicant"})),ye=On(Xr,{children:[ze(yt,{labels:n,loading:P,loaded:c!==null,error:H,total:Ie.total,filtered:Zr(w),cards:kt,narrow:a,skeleton:{columns:B,lead:"applicant",widths:f,sizing:nn},dock:zr(n,rt,pt,mt,m),onRetry:()=>ve(s.current),children:M}),c!==null&&c.total>0?ze(wt,{labels:n,page:w.page,perpage:w.perpage,perpages:t.perpages,total:c.total,shown:c.rows.length,narrow:a,onPage:d=>J({page:d},!0),onPerpage:d=>J({perpage:d,page:0},!0)}):null]});return On("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-queueview",children:[ze(Er,{labels:n,kind:t.kind,summary:G,error:X,onRetry:Qe}),Ie.notingroup?ze("p",{className:"enrol_apply-rview-narrowed",children:n.notingroup}):On(Xr,{children:[ze(Kr,{labels:n,narrowed:Ie.narrowed,viewonly:Ie.viewonly}),ze(wr,{labels:n,narrow:a,query:w,rows:c,columns:Nt,presets:Ie.presets,usedefault:ke,haswidths:Object.keys(f).length>0,view:l,extraViews:yn,methods:et?oe.answer?.total??null:void 0,search:p,searchmin:t.searchmin,searching:P,tableurl:Mt(t,w,!1),reporturl:t.reporturl,onScope:d=>J({scope:d,page:0},!0),onSearch:Ne,onFilter:tt,onClearFilters:()=>J({filters:nt(),page:0},!0),onClearAll:()=>{_(""),De(),J({filters:nt(),search:"",page:0},!0)},onColumn:gn,onPreset:qt,onDefaultColumns:()=>{c&&k({...c,preference:{...c.preference,usedefault:!0,columns:[]}}),Se({usedefault:!0,columns:[],widths:Fe(f)},!0)},onResetWidths:()=>{V({}),Se({usedefault:ke,columns:ke?[]:Ae,widths:[]},!1)},onView:Ve}),et?ze(Vr,{labels:Qt,answer:oe.answer,loading:oe.loading,error:oe.error,filtered:Zr(w),narrow:a,perpages:t.perpages,onSort:d=>J({sort:d,direction:Lr(oe.answer,d),page:0},!0),onPage:d=>J({page:d},!0),onPerpage:d=>J({perpage:d,page:0},!0),onRetry:()=>ct(s.current)}):ye]}),jr(n,rt,Pe,mt,()=>Je(null),E)]})},Jr=jl;import{useCallback as Kn,useEffect as mn,useRef as F,useState as Re}from"react";import{useState as Wn}from"react";import{Fragment as qn,jsx as N,jsxs as re}from"react/jsx-runtime";var Bn=8,eo=7,It=({label:e,value:t,sub:n,warn:r,link:o})=>re("div",{className:"enrol_apply-rview-tile"+(r?" enrol_apply-rview-tile--warn":""),children:[N("div",{className:"enrol_apply-rview-tile-label",children:e}),N("div",{className:"enrol_apply-rview-tile-value",children:t}),N("div",{className:"enrol_apply-rview-tile-sub",children:n}),o??null]}),Yl=({labels:e,ended:t})=>t>0?N(It,{label:e.ended,value:v(t),sub:e.endedsub}):null,to=({label:e,share:t,figure:n,warn:r})=>re("div",{className:"enrol_apply-rview-hrow",role:"listitem",children:[N("span",{className:"enrol_apply-rview-hrow-label",title:e,children:e}),N("span",{className:"enrol_apply-rview-track","aria-hidden":"true",children:N("span",{className:"enrol_apply-rview-fill"+(r?" enrol_apply-rview-fill--late":""),style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),N("span",{className:"enrol_apply-rview-hrow-n",children:n})]}),Zl=({compact:e})=>re("div",{"aria-hidden":"true",children:[N("div",{className:"enrol_apply-rview-band",children:Array.from({length:e?3:4},(t,n)=>re("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"}),N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"})]},n))}),e?null:N("div",{className:"enrol_apply-rview-dist",children:[0,1].map(t=>re("div",{className:"enrol_apply-rview-panel enrol_apply-rview-sk",children:[N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"}),N("span",{className:"enrol_apply-rview-skb"}),N("span",{className:"enrol_apply-rview-skb"}),N("span",{className:"enrol_apply-rview-skb"})]},t))})]}),Xl=({labels:e,bymethod:t,bygroup:n,methods:r})=>{let[o,a]=Wn(r>1?"method":"group"),[l,u]=Wn(!1),[i,s]=Wn(""),w=o==="method"?t:n,b=Math.max(86400,...w.map(y=>y.median??0)),p=y=>N(to,{label:y.name,share:(y.median??0)/b,figure:`${y.median===null?"\u2013":He(e,y.median)} (${v(y.count)})`,warn:(y.median??0)>eo*86400},y.id),_=[...w].sort((y,H)=>H.count-y.count),c=o==="group"&&w.length>Bn,k=i.trim().toLocaleLowerCase(),P=[...w].filter(y=>k===""||y.name.toLocaleLowerCase().includes(k)).sort((y,H)=>(H.median??0)-(y.median??0));return re("div",{className:"enrol_apply-rview-panel",children:[re("div",{className:"enrol_apply-rview-panel-title",children:[N("span",{children:e.medianby}),r>1?N(xt,{label:e.breakdown,small:!0,value:o,options:[{value:"method",label:e.bymethod},{value:"group",label:e.bygroup}],onChange:y=>a(y)}):N("span",{children:e.bygroup})]}),c?re(qn,{children:[N("div",{className:"enrol_apply-rview-note",children:R(e.topgroups,v(Bn))}),N("div",{role:"list",children:_.slice(0,Bn).map(p)}),N("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":l,onClick:()=>u(!l),children:l?e.hide:R(e.allgroups,v(w.length))}),l?re(qn,{children:[N("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:e.searchgroup,"aria-label":e.searchgroup,value:i,onChange:y=>s(y.target.value)}),N("div",{className:"enrol_apply-rview-scrolllist",role:"list",children:P.length?P.map(p):N("p",{className:"enrol_apply-rview-note",children:e.nogroupmatch})})]}):null]}):N("div",{role:"list",children:_.map(p)})]})},no=({labels:e,summary:t,loading:n,error:r,compactHint:o,measure:a,methods:l,queueurl:u,pendingstatus:i,onMeasure:s,onRetry:w})=>{let b=re("div",{className:"enrol_apply-rview-bandhead",children:[N("span",{className:"enrol_apply-rview-bandtitle",children:e.turnaround}),N(xt,{label:e.measure,small:!0,value:a,options:[{value:"first",label:e.measurefirst},{value:"resolution",label:e.measureresolution}],onChange:c=>s(c)})]}),p=r?N(Ct,{labels:e,onRetry:w}):null,_;if(t===null&&p)_=p;else if(t===null)_=re(qn,{children:[N(Zl,{compact:o}),N("span",{className:"visually-hidden",role:"status",children:e.loadband})]});else{let c=t.measure==="resolution",k=t.median??null,P=t.p90??null,y=t.oldest??null,H=e.nothingopen;y!==null&&(H=R(e.oldest,He(e,y))+(t.late>0?" \xB7 "+R(e.late,v(t.late)):""));let Z=u===""?null:N("a",{className:"enrol_apply-rview-tile-link",href:c?u:`${u}&status=${i}`,children:e.openqueue}),G=Math.max(1,...t.buckets.map(I=>I.count));_=re("div",{className:"enrol_apply-rview-dim",children:[p,re("div",{className:"enrol_apply-rview-band",children:[N(It,{label:c?e.medianresolution:e.medianfirst,value:k===null?"\u2013":He(e,k),sub:R(e.mediansub,v(t.decided))}),t.compact?null:N(It,{label:e.p90,value:P===null?"\u2013":He(e,P),sub:e.p90sub}),N(It,{label:e.open,value:v(t.open),sub:H,warn:t.late>0,link:Z}),N(It,{label:e.withoutperson,value:v(t.withoutperson),sub:e.withoutpersonsub}),N(Yl,{labels:e,ended:t.ended})]}),t.compact?null:re("div",{className:"enrol_apply-rview-dist",children:[re("div",{className:"enrol_apply-rview-panel",children:[re("div",{className:"enrol_apply-rview-panel-title",children:[N("span",{children:c?e.distresolution:e.distfirst}),N("span",{className:"enrol_apply-rview-note",children:R(e.decisions,v(t.decided))})]}),N("div",{role:"list",children:t.buckets.map((I,ue)=>{let z=v(I.todays??0),X=ae(e.bucket,{from:v(I.fromdays),to:z});return ue===0?X=R(e.bucketfirst,v(I.todays??0)):(I.todays??null)===null&&(X=R(e.bucketlast,v(I.fromdays))),N(to,{label:X,share:I.count/G,figure:v(I.count),warn:I.fromdays>=eo},I.fromdays)})})]}),N(Xl,{labels:e,bymethod:t.bymethod,bygroup:t.bygroup,methods:l})]})]})}return re("section",{className:"enrol_apply-rview-region enrol_apply-rview-bandregion","aria-label":e.turnaround,"aria-busy":n,"data-region":"enrol_apply-band",children:[n&&t!==null?N("div",{className:"enrol_apply-rview-progress"}):null,b,_]})};var ro=e=>e.facet!==""&&e.options.length>0,oo=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},lo=e=>e.reduce((t,n)=>({...t,...oo(n)}),{}),$n=e=>{if(!e.applied)return"";let t=oo(e),n=t[`${e.name}_value`];if(n==null)return"";let r=Number(t[`${e.name}_operator`]??0);if(e.facet==="waited"){let o=Number(n)*Number(t[`${e.name}_unit`]??0)/86400;return r===2&&Number.isFinite(o)?String(o):""}return e.facet==="decider"?r===3?String(n):"":String(n)},ao=(e,t,n)=>{let r=Qn(e,t);return t.facet==="waited"?(r[`${t.name}_operator`]=n===""?0:2,r[`${t.name}_value`]=n===""?0:Number(n),r[`${t.name}_unit`]=86400):t.facet==="decider"?(r[`${t.name}_operator`]=n===""?0:3,r[`${t.name}_value`]=n):(r[`${t.name}_operator`]=n===""?0:1,r[`${t.name}_value`]=n),r},Qn=(e,t)=>{let n={...e};for(let r of Object.keys(n))r.startsWith(`${t.name}_`)&&delete n[r];return n},so=e=>{let t=$n(e);return e.facet===""||t===""?"":e.options.find(n=>n.value===t)?.label??(e.facet==="decider"?t:"")};import{jsx as io,jsxs as oa}from"react/jsx-runtime";var Jl=["auto","table","cards"],co=(e,t)=>t.facet==="waited"?e.waitedmore:t.facet==="decider"?e.decidedby:t.title,ea=(e,t)=>{switch(t){case"decisions":return e.presetdecisions;case"answers":return e.presetanswers;case"groups":return e.presetgroups;default:return t}},ta=(e,t,n)=>{let r={measure:e};return t!=="all"&&(r.scope=t),n!==""&&(r.search=n),encodeURIComponent(JSON.stringify(r))},na=(e,t)=>({name:t.name,title:co(e,t),options:t.options,groupings:t.groupings,find:t.facet==="decider"?{label:e.searchdeciders,nomatch:e.nodecidermatch}:{label:e.searchgroups,nomatch:e.nogroupmatch}}),ra=(e,t)=>{let n=so(t),r=n!==""?co(e,t):t.title;return{key:t.name,text:n===""?r:ae(e.filterchip,{title:r,value:n})}},uo=e=>{let{labels:t,filters:n}=e,r=e.measure==="resolution"?"submission:resolutiontime":"submission:waittime",o=p=>ro(p)&&(p.facet!=="waited"||p.name===r),a=n.filter(o),l=n.filter(p=>!o(p)),u=p=>n.find(_=>_.name===p),i=e.downloadurl!==""&&e.formats.length>0,s=ta(e.measure,e.scope,e.appliedsearch),w=i?e.formats.map(p=>({key:p.value,label:p.label,href:`${e.downloadurl}&parameters=${s}&download=${encodeURIComponent(p.value)}`})):[],b=e.presets.map(p=>({name:p.name,label:ea(t,p.name),active:p.active}));return io(en,{labels:t,narrow:e.narrow,scopes:[{value:"all",label:t.all},{value:"awaiting",label:t.awaiting},{value:"decided",label:t.decided}],scope:e.scope,total:e.total,facets:a.map(p=>na(t,p)),values:Object.fromEntries(a.map(p=>[p.name,$n(p)])),panelnote:l.length>0?oa("p",{className:"enrol_apply-rview-note",children:[t.morefiltershelp," ",io("a",{href:e.tableurl,children:t.morefilters})]}):null,chips:n.filter(p=>p.applied).map(p=>ra(t,p)),columns:e.columns,sets:b,usedefault:e.usedefault,haswidths:e.haswidths,view:e.view,views:Jl,tableurl:e.tableurl,downloads:w,search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:p=>e.onScope(p),onSearch:e.onSearch,onFacet:(p,_)=>{let c=u(p);c&&e.onFilter(c,_)},onRemoveChip:p=>{let _=u(p);_&&e.onRemoveFilter(_)},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:p=>{let _=e.presets.find(c=>c.name===p);_&&e.onPreset(_)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{Fragment as da,jsx as sn}from"react/jsx-runtime";var la=["outcome","wait","decided","group"],aa={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},sa=180,ia={applicant:200,submitted:104,decided:104},ca=80,ua=800,cn=gt(aa,sa,ia,ca,ua),xe=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",un=(e,t)=>hr(t,la.includes(e)),Ft=({column:e,html:t})=>sn(tn,{parts:un(e,t)}),dn=({row:e,label:t})=>e.reviewurl===""?null:sn("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:e.reviewurl,children:t}),pn=({row:e,identity:t})=>sn(da,{children:t.map(n=>{let r=xe(e,n.key);return r===""?null:sn("span",{className:"enrol_apply-rview-sub",title:jt(r),dangerouslySetInnerHTML:{__html:r}},n.key)})});import{Fragment as po,jsx as ce,jsxs as Ot}from"react/jsx-runtime";var pa=["applicant","outcome","submitted","wait","decided","group","method"],Ht=({row:e,column:t})=>{let n=un(t,xe(e,t))[0]??"";return n===""?null:ce("span",{className:"enrol_apply-rview-inline",dangerouslySetInnerHTML:{__html:n}})},ma=(e,t,n,r)=>{let o=l=>t.some(u=>u.key===l),a=t.filter(l=>!pa.includes(l.key)&&xe(r,l.key).trim()!=="");return{head:Ot(po,{children:[Ot("div",{className:"enrol_apply-rview-card-who",children:[ce("span",{className:"enrol_apply-rview-card-name",dangerouslySetInnerHTML:{__html:xe(r,"applicant")}}),o("outcome")?ce(Ht,{row:r,column:"outcome"}):null,ce(pn,{row:r,identity:n})]}),ce(dn,{row:r,label:e.review})]}),lines:Ot(po,{children:[Ot("div",{className:"enrol_apply-rview-card-line"+(r.open?" enrol_apply-rview-card-line--open":""),children:[o("wait")?ce(Ht,{row:r,column:"wait"}):null,o("wait")&&o("submitted")?ce("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("submitted")?ce(Ht,{row:r,column:"submitted"}):null]}),o("decided")?ce("div",{className:"enrol_apply-rview-card-line",children:un("decided",xe(r,"decided")).map((l,u)=>ce("span",{className:"enrol_apply-rview-inline",dangerouslySetInnerHTML:{__html:l}},u))}):null,o("group")||o("method")?Ot("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",children:[o("group")?ce(Ht,{row:r,column:"group"}):null,o("group")&&o("method")&&xe(r,"group")!==""?ce("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("method")?ce(Ht,{row:r,column:"method"}):null]}):null]}),fields:a.map(l=>({key:l.key,title:l.title,content:ce(Ft,{column:l.key,html:xe(r,l.key)})}))}},mo=({labels:e,columns:t,identity:n,rows:r,single:o})=>ce(ft,{labels:e,rows:r,single:o,renderCard:a=>ma(e,t,n,a)});import{Fragment as ga,jsx as je,jsxs as Un}from"react/jsx-runtime";var wa=({row:e,longest:t})=>!e.open&&!e.decidedbyperson?null:je("span",{className:"enrol_apply-rview-waitbar"+(e.open?" enrol_apply-rview-waitbar--open":""),"aria-hidden":"true",children:je("span",{style:{width:`${Math.min(100,Math.round(e.wait/t*100))}%`}})}),wo=({labels:e,columns:t,identity:n,rows:r,widths:o,sort:a,direction:l,onSort:u,onWidth:i,onWidthCommit:s})=>{let w=Math.max(86400,...r.filter(b=>b.open||b.decidedbyperson).map(b=>b.wait));return je(ht,{labels:e,columns:t,lead:"applicant",rows:r,widths:o,sizing:cn,sort:a,direction:l,renderLead:(b,p)=>Un("div",{className:"enrol_apply-rview-applicant",children:[Un("div",{className:"enrol_apply-rview-applicant-text",children:[je(Ft,{column:p.key,html:xe(b,p.key)}),je(pn,{row:b,identity:n})]}),je(dn,{row:b,label:e.review})]}),renderCell:(b,p)=>Un(ga,{children:[je(Ft,{column:p.key,html:xe(b,p.key)}),p.key==="wait"?je(wa,{row:b,longest:w}):null]}),onSort:u,onWidth:i,onWidthCommit:s})};import{fetchOne as Wt}from"@moodle/lms/core/ajax";var go=(e,t,n)=>Wt({methodname:"enrol_apply_report_rows",args:{enrolid:e,...t,facets:n}}),ho=(e,t,n,r)=>Wt({methodname:"enrol_apply_report_summary",args:{enrolid:e,measure:t,scope:n,search:r}}),fo=(e,t)=>Wt({methodname:"enrol_apply_set_report_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}}),vo=(e,t,n)=>Wt({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:JSON.stringify({measure:t}),values:JSON.stringify(n)}}),yo=(e,t)=>Wt({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:JSON.stringify({measure:t})}});import{Fragment as ba,jsx as Ye,jsxs as Gn}from"react/jsx-runtime";var ha=300,fa=500,bo="enrol_apply_report_view",va=["applicant","outcome","submitted","wait","decided","group"],ya=e=>{let{labels:t,enrolid:n,reportid:r}=e,o=F(null),a=Kt(o),[l,u]=Re(()=>Gt(bo)),i={measure:e.measure,scope:"all",search:"",page:0,perpage:e.perpage,sort:"",direction:"desc"},s=F(i),[w,b]=Re(i),[p,_]=Re(""),[c,k]=Re(null),[P,y]=Re(!0),[H,Z]=Re(!1),[G,I]=Re(null),[ue,z]=Re(!0),[X,de]=Re(!1),[f,V]=Re(!1),Q=F(0),g=F(0),h=F(Promise.resolve()),T=F(null),O=F(!1),U=F(0),Be=F(0),ge=F(Promise.resolve()),pe=F(!1),qe=F(!1),he=F(!1),[fe,Ze]=Re({}),[$e,wn]=Re({}),Xe=m=>m||f,Pe=F(0),Je=F(0),_e=F(null),Le=F(null),oe=F(null),ve=F(null),ct=F(!1),me=F(null),Qe=F(null),J=F(null),ut=F(()=>{}),et=()=>{Pe.current+=1,pe.current=pe.current||_e.current!==null},Ve=Kn((m,E,M=!1)=>{if(pe.current=pe.current||E,Q.current>0||U.current>0){qe.current=!0;return}qe.current=!1;let B=pe.current,ye=++Pe.current;_e.current||(_e.current=ne("enrol_apply/report:rows")),y(!0),go(n,m,B).then(d=>{ye===Pe.current&&(pe.current=!1,M||(T.current=null,O.current=!1),d.counted&&wn(Object.fromEntries(d.filters.map(S=>[S.name,S]))),ct.current||(ct.current=!0,Ze(Object.fromEntries(d.preference.widths.map(S=>[S.key,S.width])))),d.page!==s.current.page&&(s.current={...s.current,page:d.page},b(s.current)),k(d),Z(M),y(!1))}).catch(()=>{ye===Pe.current&&(Z(!0),y(!1))})},[n]),De=Kn(m=>{if(Q.current>0){he.current=!0;return}he.current=!1;let E=++Je.current;Le.current||(Le.current=ne("enrol_apply/report:band")),z(!0),ho(n,m.measure,m.scope,m.search).then(M=>{E===Je.current&&(I(M),de(!1),z(!1))}).catch(()=>{E===Je.current&&(de(!0),z(!1))})},[n]),Ne=Kn((m,E,M)=>{s.current={...s.current,...m},b(s.current),E&&Ve(s.current,M),M&&De(s.current)},[Ve,De]);mn(()=>{!P&&_e.current&&(_e.current(),_e.current=null)},[P,c,H]),mn(()=>{!ue&&Le.current&&(Le.current(),Le.current=null)},[ue,G,X]),mn(()=>{Ve(s.current,!0),De(s.current)},[Ve,De]),mn(()=>()=>{oe.current!==null&&window.clearTimeout(oe.current),ve.current?.(),ut.current()},[]);let Ie=m=>{u(m),zt(bo,m)},dt=()=>{oe.current!==null&&(window.clearTimeout(oe.current),oe.current=null),ve.current?.(),ve.current=null},Nt=m=>{_(m);let E=m.trim(),M=E.length>=e.searchmin?E:"";if(M===s.current.search){dt();return}if(m===""){dt(),Ne({search:"",page:0},!0,!0);return}oe.current!==null&&window.clearTimeout(oe.current),ve.current||(ve.current=ne("enrol_apply/report:search")),oe.current=window.setTimeout(()=>{oe.current=null,Ne({search:M,page:0},!0,!0),ve.current?.(),ve.current=null},ha)},ke=m=>{let E=m(T.current??lo(pt)),M=ne("enrol_apply/report:filters"),B=++g.current;T.current=E,Q.current+=1,V(!0),et(),Je.current+=1,he.current=he.current||Le.current!==null,h.current=h.current.then(()=>{if(B!==g.current)return!0;let ye=s.current.measure;return Object.keys(E).length>0?vo(r,ye,E):yo(r,ye)}).then(()=>!0,()=>!1).then(ye=>{Q.current-=1,B===g.current&&(O.current=!ye,V(!1),ye?Ne({page:0},!0,!0):(Z(!0),y(!1),de(d=>d||he.current),z(!1),qe.current&&(s.current={...s.current,page:0},b(s.current),Ve(s.current,!0,!0),De(s.current)))),M()})},Bt=m=>{O.current?ke(E=>E):m()},pt=(c?.filters??[]).map(m=>$e[m.name]?{...m,options:$e[m.name].options,groupings:$e[m.name].groupings}:m),tt=c?.columns??[],nt=tt.filter(m=>!m.fixed&&m.active).map(m=>m.key),Se=c?.preference.usedefault??!0,Ae=(m,E)=>{let M=ne("enrol_apply/report:preference"),B=E?++Be.current:0;E&&(U.current+=1,et());let ye=ge.current.then(()=>fo(n,m)).then(()=>!0,()=>!1);ge.current=ye.then(d=>{U.current-=E?1:0,E&&B===Be.current&&(d?Ve(s.current,!1):(Z(!0),y(!1))),M()})},Fe=m=>Object.entries(m).map(([E,M])=>({key:E,width:M})),gn=(m,E)=>{let M=E?[...nt,m]:nt.filter(B=>B!==m);c&&k({...c,columns:c.columns.map(B=>B.key===m?{...B,active:E}:B),preference:{...c.preference,usedefault:!1,columns:M}}),Ae({usedefault:!1,columns:M,widths:Fe(fe)},!0)},qt=()=>{me.current!==null&&(window.clearTimeout(me.current),me.current=null);let m=J.current;J.current=null,m!==null&&Ae({usedefault:Se,columns:Se?[]:nt,widths:Fe(m)},!1),Qe.current?.(),Qe.current=null};ut.current=qt;let $t=(m,E,M=!1)=>{let B={...fe};if(E===null?delete B[m]:B[m]=E,Ze(B),J.current=B,!M){qt();return}me.current!==null&&window.clearTimeout(me.current),Qe.current||(Qe.current=ne("enrol_apply/report:width")),me.current=window.setTimeout(()=>ut.current(),fa)},hn=m=>{let E=new Set(m.columns);c&&k({...c,columns:c.columns.map(M=>M.fixed?M:{...M,active:E.has(M.key)||E.has("answers")&&M.key.startsWith("answer:")}),presets:c.presets.map(M=>({...M,active:M.name===m.name})),preference:{...c.preference,usedefault:!1,columns:m.columns}}),Ae({usedefault:!1,columns:m.columns,widths:Fe(fe)},!0)},fn=m=>{let M=(c?.sort??"")===m&&c?.direction==="asc"?"desc":"asc";Ne({sort:m,direction:M,page:0},!0,!1)},vn=m=>{let E=s.current,M=tt.some(B=>B.key==="wait"&&B.active);Ne({measure:m},E.scope!=="all"||E.sort==="wait"||M,!0)},yn=pt.some(m=>m.applied)||w.search!==""||w.scope!=="all",Qt=tt.filter(m=>m.key.startsWith("identity:")),kt=tt.filter(m=>m.key==="applicant"||!m.fixed&&m.active),rt=l==="cards"||l==="auto"&&a,mt=null;c!==null&&(mt=rt?Ye(mo,{labels:t,columns:kt,identity:Qt,rows:c.rows,single:a}):Ye(wo,{labels:t,columns:kt,identity:Qt,rows:c.rows,widths:fe,sort:c.sort,direction:c.direction,onSort:fn,onWidth:$t,onWidthCommit:()=>ut.current()}));let bn=va.map(m=>({key:m,title:m==="applicant"?t.applicant:"",sortable:!1,default:!0,active:!0,fixed:m==="applicant"}));return Gn("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-reportview",children:[c?.narrowed?Ye("p",{className:"enrol_apply-rview-narrowed",children:t.narrowed}):null,Ye(no,{labels:t,summary:G,loading:Xe(ue),error:X,compactHint:c?.narrowed??!1,measure:w.measure,methods:e.methods,queueurl:e.queueurl,pendingstatus:e.pendingstatus,onMeasure:vn,onRetry:()=>Bt(()=>De(s.current))}),Ye(uo,{labels:t,narrow:a,scope:w.scope,total:c===null?null:c.total,filters:pt,columns:tt.filter(m=>!m.key.startsWith("identity:")||m.active),presets:c?.presets??[],usedefault:Se,haswidths:Object.keys(fe).length>0,view:l,measure:w.measure,search:p,appliedsearch:w.search,searchmin:e.searchmin,searching:P,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,onScope:m=>Ne({scope:m,page:0},!0,!0),onSearch:Nt,onFilter:(m,E)=>ke(M=>ao(M,m,E)),onRemoveFilter:m=>ke(E=>Qn(E,m)),onClearFilters:()=>ke(()=>({})),onClearAll:()=>{_(""),dt(),qe.current=qe.current||s.current.search!=="",s.current={...s.current,search:""},T.current!==null||pt.some(m=>m.applied)?ke(()=>({})):Ne({page:0},!0,!0)},onColumn:gn,onPreset:hn,onDefaultColumns:()=>{c&&k({...c,preference:{...c.preference,usedefault:!0,columns:[]}}),Ae({usedefault:!0,columns:[],widths:Fe(fe)},!0)},onResetWidths:()=>{Ze({}),Ae({usedefault:Se,columns:Se?[]:nt,widths:[]},!1)},onView:Ie}),Ye(yt,{labels:t,loading:Xe(P),loaded:c!==null,error:H,total:c?.total??0,filtered:yn,cards:rt,narrow:a,skeleton:{columns:bn,lead:"applicant",widths:fe,sizing:cn},onRetry:()=>Bt(()=>Ve(s.current,!0)),children:mt}),c!==null&&c.total>0?Ye(wt,{labels:t,page:w.page,perpage:w.perpage,perpages:e.perpages,total:c.total,shown:c.rows.length,narrow:a,onPage:m=>Ne({page:m},!0,!1),onPerpage:m=>Ne({perpage:m,page:0},!0,!1)}):null,e.retention!==""?Gn("p",{className:"enrol_apply-rview-retention","data-region":"enrol_apply-retention",children:[e.retention,e.retentionurl!==""?Gn(ba,{children:[" ",Ye("a",{href:e.retentionurl,children:t.retentionchange})]}):null]}):null]})},Ro=ya;import{jsx as _o}from"react/jsx-runtime";var Ra=e=>e.mount===void 0||e.mount==="report"?_o(Ro,{...e}):e.mount==="queue"?_o(Jr,{...e}):null,bc=Ra;export{bc as default};
/**
 * The narrow step, the grid's sideways overflow and the reader's view choice, shared by every view of the data report.
 *
 * The narrow step is read from an element's own width, never the window's: the view sits in a page
 * whose drawers and blocks take a width the window does not show (AR-D9; stylelint refuses a
 * container query, which would otherwise say this in CSS).
 *
 * @module     enrol_apply/datareport/layout
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Words and numbers: filling the strings the props carry, and the wait as the report words it.
 *
 * There is no core/str for an ES module, so the strings arrive translated with their placeholders
 * ("{$a} applications"), and only the client knows the value.
 *
 * @module     enrol_apply/datareport/str
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The foot of the rows: which rows these are, the pages and the page size (AR-D14: 30, 50 or 100).
 *
 * The server pages (one data query and one count whatever the size); the client never holds more
 * than one page. Narrow, the pages read "Page 2 of 9" between Previous and Next.
 *
 * @module     enrol_apply/datareport/Pager
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A synchronous hold on Moodle's pending-JavaScript counter, the one Behat waits on.
 *
 * core/ajax holds the counter only while a request is in flight; between its answer and the render
 * that draws it, and across a filter write followed by the reads it causes, nothing would be
 * pending and Behat would read the page as settled before the rows exist. M.util.js_pending, which
 * core/pending itself calls, is on every page and takes effect at once. block_compass's pending.ts
 * is the fleet's precedent.
 *
 * @module     enrol_apply/datareport/pending
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Column widths: a view's policy built from its tables, and the width a column is drawn at.
 *
 * @module     enrol_apply/datareport/sizing
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bounded grid (section 5b of the study): a real table in a frame that scrolls both ways.
 *
 * table-layout fixed with a col per column, so the widths are exact and the browser does not measure
 * every cell; the heading row sticks to the top of the frame and the lead column (the view's first,
 * named by `lead`) to its left, with a shadow on its edge once the frame has scrolled sideways.
 * Sortable headings are buttons, the order in aria-sort. Each heading's right edge is a separator that
 * resizes its column: a drag changes the col element alone and is saved once, on release, in the
 * reader's preference (AR-D13); the arrow keys move it by 16 px, saved once too, after the last key or
 * when the handle loses the focus; a double click restores the default.
 *
 * The table is never narrower than its frame: the last column's col states no width, so table-layout
 * gives it what the others leave, at least its own width since the table's width counts it. The line
 * under the frame says to scroll sideways only while the table is wider than the frame.
 *
 * What a cell holds is the view's: `renderLead` draws the lead column's cell, `renderCell` every other.
 * A view that selects rows passes a selection, whose boxes lead the lead column's heading and cells,
 * each in a label of its own (visually hidden text) so it is named the way a form control is; a view
 * without one draws none.
 *
 * Strings read from the view's labels: grid (the frame's name while it scrolls sideways), caption (its
 * name otherwise, and the table's), resize, scrollhint, resizehint.
 *
 * @module     enrol_apply/datareport/Grid
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The card view (AR-D9): the same rows, page and order as the grid, one article each.
 *
 * A card is a first line (who, and the row's action), the view's fixed lines, then the other chosen
 * fields in a list, at once on a wide screen (a grid of 17.5rem cards) and behind "More" on a narrow
 * one (one column). What each part holds is the view's (`renderCard`); a view that selects rows passes
 * a selection, whose box leads the first line.
 *
 * Strings read from the view's labels: more, less.
 *
 * @module     enrol_apply/datareport/Cards
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The rows' region: what it holds while the rows load, fail, are none, or are there.
 *
 * The first load draws a skeleton of the grid or of the cards, with aria-busy and a status for
 * assistive technology; later loads keep the old rows, dimmed, under a 2 px progress line. A failed
 * read says so with a retry, above the old rows when there are some and in place of the empty state, which
 * would answer for criteria nobody read. No rows is the empty state, worded
 * for a filtered view or an empty one. The rows themselves (the view's grid or cards) are the children;
 * a dock the view keeps under them (a queue's decision bar) follows the region.
 *
 * Strings read from the view's labels: caption, loading, loaderror, retry, empty, nomatch, nomatchhelp.
 *
 * @module     enrol_apply/datareport/Rows
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The queue's filters live in the page's address (CQ-D6), not in a preference.
 *
 * The names are the ones manage.php reads for its table: `status` (the enrolment status, which is the
 * scope), `search`, `group`, the identity fields' tokens, `appliedfrom` and `appliedto`. What the
 * table has no control for keeps names of its own: `named`, `waited`, `appliedbefore`, `sort`, `dir`,
 * `page` (from 0) and `perpage`. A value at its default is left out. The server reads the address for
 * the first paint (enrol_apply\output\queue_view::initial()), so a link the table page or the course
 * report builds lands filtered; this module writes it back, and the browser's history carries the
 * query for the back and forward buttons. The grid is the method queue's page (CQ-D5), so its address
 * carries no view parameter; the table's carries `view=table`. A decision posts to the grid's address
 * (queue/decide.ts), which manage.php cleans again for the page it lands on.
 *
 * The site-wide queue's "By course" view (SQ-D9) is `show=methods`, a parameter of its own so that it is
 * never read as `view`; there `sort`, `dir`, `page` and `perpage` are that view's, written as the list's
 * are, and its default sort (what awaits, most first) is left out. The table's address never carries it.
 *
 * @module     enrol_apply/queue/address
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The data report's icons, drawn in currentColor and always decorative.
 *
 * A component cannot render core's pix icons ({{#pix}} is Mustache), so the few glyphs the bar,
 * the menus and the chips need are inline SVG here, each beside a word or inside a named control.
 *
 * @module     enrol_apply/datareport/icons
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter panel (the Design System's filter-panel.md and counter.md): one group per facet.
 *
 * The panel knows facets, not where their values live: it is handed the definitions, the value each is
 * set to ('' for none) and a callback that a view turns into its own write (the course report rewrites
 * core's stored filters; a queue keeps its filters in the page's address). Each option carries the rows
 * it would list under every other filter in force; an option no row would list is hidden unless chosen.
 * A facet with more than eight options is a search over a list capped at fifty, the chosen one pinned
 * on top, with a grouping select when the facet has groupings (section 5b). A facet may carry a note of
 * its caller's, drawn under its options.
 *
 * Strings read from the view's labels: any, filters, clearfilters, show, showcount, grouping,
 * allgroupings, moregroups, moregroupsgrouping.
 *
 * @module     enrol_apply/datareport/FilterPanel
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar's menus (the Design System's menu.md): the keys that move between items, and the Columns
 * menu's sets.
 *
 * @module     enrol_apply/datareport/menus
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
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
/**
 * A segmented control (the Design System's segmented-control.md): one of two to four visible values.
 *
 * A radiogroup with one tab stop, the chosen cell; the arrow keys, Home and End move to another cell
 * and choose it.
 *
 * @module     enrol_apply/datareport/Segmented
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter bar above the rows (the Design System's filter-bar.md, chip.md, menu.md, filter-panel.md).
 *
 * The scope, the count, a capsule of icon buttons - Filters with its loud counter, Columns, View and,
 * where a view offers one, Download - and the search by name in a capsule of its own, folded to its
 * button until pressed or `/` is typed; the chips of what is in force on a row of their own, then
 * "Clear all". One layer is open at a time; Escape or a press outside closes it and gives the focus
 * back to its button. Each menu hangs under its own button, the panel under the row of controls (never
 * under the chips); at the narrow step (the view's container under 576 px) the menus hang from the
 * controls' end, the scope takes a line of its own after them, and the open search takes the line.
 *
 * The open search: Escape closes it whatever it holds, the text staying in force, and gives the focus
 * back to its button; leaving it empty closes it too, under a press only as the click arrives
 * ({@see ./press}): the capsule beside it moves; the eraser clears the text and keeps it open. The text in
 * force shows as a chip only while the field is closed, so it is never said twice.
 *
 * What differs between views arrives as props: the scope's values, the facets and their values with
 * the callback that writes a change where the view keeps its filters, the chips of the filters in
 * force, the column catalogue and its sets, the View choices and the link to the view's server table,
 * and the Download links (none: no Download button). Columns starts with the sets, each handed to the
 * view as the reader's choice, then lists the catalogue, a fixed column always shown, and ends with
 * the default columns and "Reset column widths". A view may put a link of its own at the end of the
 * chips' row (`aside`: the queue's "Open the report"), which then shows with no chip in force too.
 * A view drawing a body of its own (an extra view) may hide Columns (`hidecolumns`) and have the count
 * state another number in another string (`counted`, `countkey`: the queue's "N enrolment methods"); the
 * panel's "Show" still states `total`, the rows the filters list.
 *
 * Strings read from the view's labels: scope, count (and count_one), filters, filterson, columns,
 * presets, always, defaultcolumns, resetwidths, view, viewauto, viewautohint, table, cards, coretable,
 * download, search, cleartext, removefilter, searchchip, clearall, and FilterPanel's.
 *
 * @module     enrol_apply/datareport/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The queue's filter bar: the shared bar (datareport/Bar) with the queue's vocabulary.
 *
 * The scope is All, Pending or Deferred. Filters draws the facets the rows answer counts (group, how
 * the group was named, waited more than, applied before; on the site-wide queue the course and the
 * category, each searched and capped with a note of what was left out, the method once a course with two
 * is chosen, and with or without a group) and the identity fields the reader may filter
 * by from a list, which the service does not count; the text fields and the dates are set in the
 * table view, which the panel's note links, and show here as chips that remove them. Columns starts
 * with the three sets (CQ-D7). View is Automatic, Table or Cards, and the table view; the site-wide queue
 * adds "By course" (SQ-D9), whose body the queue view draws itself: while it is shown Columns is left out and
 * the count states the enrolment methods, while the panel's "Show" still states the applications the filters
 * list. No Download (CQ-D11): "Open the report" ends the chips' row for a reader the report admits.
 *
 * @module     enrol_apply/queue/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A cell drawn from the server's formatted HTML, one fact per line.
 *
 * A data report's cells are formatted on the server, where the masking and the escaping ran, so a cell
 * is inserted as HTML and never built here. A cell that holds several facts has them joined by a
 * newline; the first line is the cell's line and the others its sub-lines. Every line ends in an
 * ellipsis, its whole text in its title.
 *
 * @module     enrol_apply/datareport/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The queue's cells as the grid and the cards draw them, and the columns' widths.
 *
 * Two kinds of value arrive, and they are drawn differently on purpose. The cells (`cells[].html`) and
 * the picture are the server's formatted HTML, the masking and the escaping already applied there
 * (queueengine::row()), so they are inserted as HTML. Everything the service documents as plain - the
 * applicant's name, the identity values, the tags' words and titles, the course's and the method's names
 * on the queues that span courses - is drawn as text, never as HTML.
 *
 * @module     enrol_apply/queue/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A decision is a real form posted to manage.php (CQ-D4), never a web service.
 *
 * The form carries the table form's own fields under the table form's own names - `sesskey`,
 * `formaction`, one `userenrolments[]` per selected row, `outcomemessage`, `decisionnote`, and for an
 * approval offered the choosers, `groups[]` and `roleid` - so manage.php reads it as it reads the
 * table's (decision::posted()), requires the sesskey and a POST, and decision::apply() runs every guard
 * it has, row by row; what the client selected or offered decides nothing on the server. The form posts
 * to the view's own address (queue/address.ts), which carries the scope, the filters, the search, the
 * sort and the page as the table form's action carries the table's filters; manage.php cleans them
 * again (queue_view::return_url()) and redirects there with its notifications, so the browser lands
 * on the grid it decided from.
 *
 * A selection on the site-wide queue that spans methods posts what the site-wide table's sheet posts
 * (amd/src/manage.js, commit()): the page's own `outcomemessage` empty, and one
 * `outcomemessages[<enrolid>]` per method, keyed by the method id the rows service gave the rows, which
 * decision::groups() uses only to look up a message for the rows the database says belong to that method;
 * and never a chooser, which that sheet does not offer (SQ-D10).
 *
 * @module     enrol_apply/queue/decide
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What the queue view reads off the newest rows answer, and the selection it builds over the page's rows.
 *
 * Both are plain functions of the answer and the props: the view keeps the state, this keeps the reading,
 * so the component stays small enough to follow.
 *
 * @module     enrol_apply/queue/derive
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The only module of the queue's view that talks to the server.
 *
 * Every call goes through core's ES module @moodle/lms/core/ajax and is ONE request of its own
 * (fetchOne), as the report's are: a rows read must never ride in a batch behind the preference write
 * it depends on. Core's ajax holds Behat's pending counter while each request is in flight; the view
 * holds it across the render that follows (datareport/pending.ts). None of these decides anything.
 *
 * @module     enrol_apply/queue/repository
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The queue's top tiles (CQ-D10): the method's capacity and the reader's queue, from enrol_apply_queue_summary.
 *
 * Places taken against the places, and applications held against the applicant limit, each only where
 * the method sets one, with a meter, as the table page's capacity panel shows them (and "on this method"
 * for a reader narrowed by separate groups, whose queue is not the method's); the applications awaiting
 * a decision, with the oldest wait and how many have waited longer than a week, in the warning tone when
 * any has; open or closed, with the closing date while open. The summary does not move with a filter,
 * so the tiles load once.
 *
 * The queues that span courses draw their own tiles (SQ-D7, {@link WideTiles}): what awaits, what is deferred
 * and its share of what awaits, and for a site-wide reader the courses (and methods) holding an application
 * and the methods at their limit; the mentee queue draws the first two alone (SQ-D13).
 *
 * @module     enrol_apply/queue/Tiles
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The site-wide queue's "By course" view (stage W4 of docs/design/site-queue-as-report-plan.md, SQ-D9): one
 * row per enrolment method of what the list holds under the scope, the search and the filters, with what
 * awaits, what is deferred, the oldest wait, the places taken and whether the method is open, and a link to
 * that method's queue.
 *
 * The rows come from enrol_apply_queue_methods (queue_methods.php), which reads the list's own table, so the
 * bar's scope, filters and search narrow this view as they narrow the list. No selection, no dock and no
 * column choice: the grid is the data report's frame (datareport/Grid) with a fixed set of columns, sortable
 * by the course, what awaits and the oldest application; its widths are this page's alone, never stored. At
 * the narrow step the methods are cards, the same facts stacked. Every name is text; nothing here is HTML.
 *
 * {@link useMethods} reads the answers: the newest request wins, and each wait holds Behat's pending counter
 * until the answer is drawn.
 *
 * @module     enrol_apply/queue/Methods
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The dock under the rows: how many applications are selected and the three decisions.
 *
 * The decisions are the table's (renderer::queue_actions(), which the props carry): the same labels,
 * in the same order and the same styles, Cancel applications, Defer, Confirm. Each opens the decision
 * sheet; nothing posts from here. The count is worded "on this page", because that is what a selection
 * is: it is cleared
 * whenever the page, the scope, a filter, the search or the sort changes. On the queues that span
 * methods it adds how many methods the selection spans, when more than one, because the sheet then asks a
 * message per method. Drawn only while something is selected; the view keeps it out otherwise, so what
 * announces the count is {@link SelectionStatus}, which is on the page before there is anything to say.
 *
 * It sticks to the window's bottom edge over the rows still to scroll by, so while it is drawn the page
 * keeps what it scrolls into view clear of it (WCAG 2.4.11), as core does for its own sticky footer.
 *
 * @module     enrol_apply/queue/Dock
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The decision sheet's lists of who is decided: the whole selection's, and, when a selection on the
 * site-wide queue spans enrolment methods, one section per method (SQ-D10, the table's sheet in
 * amd/src/manage.js, methodSection()).
 *
 * A section names the course and the method (text), the method's labels (it grants a deciding role, it is
 * at its limit, with the warning for an approval there), how many of the selection are its and who, and a
 * message box for them, posted as outcomemessages[<the method's id>]; the id is the one the rows service
 * gave the row, and the server groups the posted rows by the method the database names whatever the key
 * says. Each section links to the method's own queue where the reader may open it, the one place groups
 * and a role are chosen; a mentor may open none (the rows service sends them no address), so their
 * sections carry neither the link nor the sentence about choosing there.
 *
 * @module     enrol_apply/queue/SheetMethods
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The decision sheet: what the table's sheet (amd/src/manage.js, MQ-D5, MQ-D6) says and asks, as a
 * modal dialog of the view's own.
 *
 * Its title names the decision and the count, its list the first five applicants and how many more;
 * a cancellation says what cancelling removes, a deferral where the application stays, an approval
 * that every place is taken when the table page says so. A selection on the site-wide queue that spans
 * enrolment methods is listed method by method instead, each with its own message box
 * (queue/SheetMethods, SQ-D10), and no group or role chooser is offered there. Then the fields of the table's decision
 * controls, with their labels and help: for an approval the groups and the role where the props offer
 * them (a holder of enrol/apply:choosedecision) or the summary of what an approval gives, then the
 * message to the applicant and the note for the record, which every decision posts. The sheet's commit
 * button is the confirmation, worded as the table's ("Cancel 2"); Back, the close button and Escape close
 * it without posting anything, and so does a press outside while no field holds typed text or a
 * non-default choice (core's modal does not hide a dialogue that holds a form either).
 *
 * Bootstrap's modal markup, drawn by React rather than by Bootstrap's script, so Moodle's dialogue
 * locator finds it by its title. The focus moves to the title when the dialog opens and stays inside it
 * (Tab and Shift+Tab wrap); the view gives it back to the dock button that opened it.
 *
 * @module     enrol_apply/queue/Sheet
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The parts of the queue view that only choose what to draw: the notices over the bar, the rows as the
 * grid or the cards, the dock and the decision sheet. Each takes what the view already holds and keeps
 * no state of its own.
 *
 * @module     enrol_apply/queue/Parts
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The approval queue as a data report: the method queue's page (stages 3 and 4 of
 * docs/design/confirm-queue-as-report-plan.md, CQ-D5), the site-wide queue's (stage W3 of
 * docs/design/site-queue-as-report-plan.md, SQ-D12) and the mentee queue's (stage W5, SQ-D13).
 *
 * One view for both, branching on the listing's kind (the props for the first paint, the rows answer
 * after): the site-wide queue draws its own tiles (SQ-D7), a "Course · method" column (SQ-D2), the course,
 * category, method and grouped facets the service returns (choosing another course releases the method),
 * and a decision sheet that splits a selection spanning methods by method (SQ-D10). The site-wide queue's
 * View menu adds "By course" (stage W4, SQ-D9, queue/Methods): one row per enrolment method of what the
 * list holds, read from enrol_apply_queue_methods under the same scope, filters and search, with no
 * selection, no dock and no Columns; the address says `show=methods`, and its sort and page are that view's.
 * The rows are still read while it is shown, at their first page, for the panel's facets and the chips.
 *
 * The mentee queue is the site-wide queue's grid with less (SQ-D13), and nothing here decides what less:
 * the rows service sends a mentor its catalogue (applicant, course and method, wait, comment), its one
 * facet, no identity value, no "Full" and no method queue's address; the summary sends no site figures;
 * the props offer no "By course" view and no report. Each part draws what it is given, so a mentor's page
 * falls on the reduced side wherever a part branches on what the answer holds.
 *
 * manage.php?id=<method>, and manage.php for a site-wide reader or a mentor, render the shell
 * (enrol_apply\output\queue_view) with configuration and strings, unless view=table asks for today's
 * table; the rows and the tiles come from the plugin's web
 * services, which read the queue's own table (classes/local/queueengine.php), so access, the
 * separate-groups narrowing, the masking of the answers and the filters are the table page's. Two
 * regions load on their own:
 *
 * - the rows (enrol_apply_queue_rows): the scope, a filter, the search, a sort or a page reloads them,
 *   and they come with the panel's counts each time;
 * - the tiles (enrol_apply_queue_summary): the method's capacity and the reader's queue before any
 *   filter, so they load once.
 *
 * The scope, the filters, the search, the sort, the page and the page size live in the page's address
 * (queue/address.ts, CQ-D6), never in a preference; the columns and their widths are the reader's
 * preference (enrol_apply_set_queue_preference, CQ-D7), and a column change reads the rows again only
 * once the write has landed, because the server builds the columns from it. One request is in flight
 * per region: core's ajax cannot abort, so each region numbers its requests and drops any answer but the
 * newest. Every wait holds Behat's pending counter until the answer it waited for is drawn.
 *
 * Deciding (stage 4): a reader who may decide selects rows of the page - only the rows the rows service
 * marks selectable, never their own application - with a box per row and one for the page; the
 * selection is cleared whenever the page, the scope, a filter, the search or the sort changes, so no row
 * out of sight stays selected, and the dock's count says "on this page". The dock under the rows holds
 * the table's three decisions; each opens the decision sheet (queue/Sheet), whose commit submits a real
 * form to manage.php with the table form's fields (queue/decide, CQ-D4). The server decides nothing on
 * the strength of what this view selected or offered: decision::apply() checks every row again. A
 * viewer gets no box, no dock and no sheet. Each row links to its review page.
 *
 * @module     enrol_apply/queue/QueueView
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The summary band: how long applications waited, over the rows the reader's table lists.
 *
 * Tiles (median, 90th percentile, still open, decided without a person and, when there are any, ended
 * without a decision), the wait's distribution and
 * the median by method or by group (AR-D5, AR-D7: no breakdown by decider). A reader the separate
 * groups rule narrows gets the compact band, which the summary itself says (compact): the median, what
 * is still open and the decisions without a person (AR-D17). The measure switch (AR-D4) reloads this
 * region alone. "Still open" leads to the queue for a reader the queue admits (AR-D18), which the
 * props say by carrying its url.
 *
 * Every number is the server's (reportengine::summary()), over the same SQL as the rows.
 *
 * @module     enrol_apply/report/Band
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The report's filters as core stores them, read and rewritten for the panel and the chips.
 *
 * Core keeps every filter value of a report for a user in one store, keyed "<filter>_<field>", and
 * core_reportbuilder_set_filters REPLACES that whole set. So a change to one filter is written as
 * every stored value, with that filter's own keys changed, and a removal as every other filter's
 * keys. The panel draws the filters the rows answer names a facet for: the ones that pick one option
 * of a list (core's select filter and this plugin's group filter), the wait as "waited more than" a
 * few days (core's duration filter: at least that many days) and the decider's name (core's text
 * filter: is equal to one decider's name). Each writes its filter class's own keys. The others
 * (dates, free text, the other duration) are set in core's table view and appear here as chips that
 * remove them.
 *
 * @module     enrol_apply/report/filters
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The course report's filter bar: the shared bar (datareport/Bar) with the report's vocabulary.
 *
 * The scope is all, awaiting or decided. Filters draws the report's facets, which live in core's store
 * (core_reportbuilder_set_filters, filters.ts): the filters that pick one option of a list, "Waited more
 * than" for the wait the band measures and "Decided by", each option with the rows it would list under
 * every other filter in force, the scope and the search (the rows answer counts them). The other
 * filters are set in core's table view, which the panel's note links, and appear as chips that remove
 * them. Columns starts with three sets (Decisions, Answers, Groups). View is Automatic, Table or Cards,
 * and core's own table view. Download links core's download of the report with the measure, the scope
 * and the search in force, which the report applies itself.
 *
 * @module     enrol_apply/report/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The report's cells as the grid and the cards draw them, and the columns' widths.
 *
 * A cell is the report's own formatted HTML (format_row(): the masking and the escaping already ran
 * on the server, as on core's table), so it is inserted as HTML and never built here. A few cells hold
 * several facts, one per line (the formatters join them with a newline: the outcome and what the
 * record says, the wait and how it ended, the date and who decided, the group and the groups joined);
 * the first line is the cell's line and the others its sub-lines. Every line ends in an ellipsis, its
 * whole text in its title.
 *
 * @module     enrol_apply/report/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The course report's cards: the shared card view (datareport/Cards) with the report's four lines.
 *
 * Four fixed lines answer who, what happened, how long and who decided: the applicant with the outcome
 * and the Review action; the wait and the submission date; the decision; the group and the method. The
 * other chosen fields follow in the card's list, a field with nothing in it left out.
 *
 * @module     enrol_apply/report/Cards
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The course report's grid: the shared bounded grid (datareport/Grid) with the report's cells.
 *
 * The lead column is the applicant: their name as the report formats it, the identity fields the
 * reader's report shows under it, and the Review action on an open application. Every other cell is
 * the report's formatted HTML, one fact per line, and the wait's carries a bar of the row's wait against
 * the longest on the page. The report selects nothing.
 *
 * @module     enrol_apply/report/Grid
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The only module of the report's view that talks to the server.
 *
 * Every call goes through core's ES module @moodle/lms/core/ajax (a component cannot import an AMD
 * module), and every call is ONE request of its own (fetchOne), never a batch: core keeps one
 * instance of a report per user for the whole request, so a rows call batched with a summary of
 * another measure, or after a filter write, would read the first call's report
 * (classes/local/reportengine.php says why). Core's ajax holds Behat's pending counter while each
 * request is in flight; the view holds it across the render that follows (pending.ts).
 *
 * @module     enrol_apply/report/repository
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The course report of applications, drawn in React (stage R4 of docs/design/audit-report-study.md).
 *
 * report.php renders the shell (enrol_apply\output\report_view) with configuration and strings; the
 * rows and the summary come from the plugin's web services, which read the system report headlessly,
 * so access, the separate-groups narrowing, the masking, the reader's stored filters and their chosen
 * columns are the report's, as on core's table. Three regions load on their own:
 *
 * - the rows (enrol_apply_report_rows): a sort or a page reloads them alone;
 * - the band (enrol_apply_report_summary): the measure reloads it, and the rows where they show it;
 * - the grid (enrol_apply_set_report_preference): a column change is written, and the rows are read
 *   again only once the write has landed, because the report reads the columns in initialise().
 *
 * A filter, the scope or the search reloads both, and the rows then come with the filter panel's counts,
 * which a sort or a page turn cannot move and so does not ask for: the panel keeps the last counted
 * answer's options. A width set from the keyboard is saved once, 500 ms after the last key or when the
 * handle loses the focus, as a drag is saved once, on release. One request is in flight per region: core's ajax
 * cannot abort, so each region numbers its requests and drops any answer but the newest. The first
 * load draws skeletons with aria-busy; later ones keep the old rows, dimmed, under a 2 px line.
 *
 * The filters and the columns are each stored whole, so a choice builds on what the reader last asked
 * for, the writes go one at a time in the order of the presses, and nothing is read until the newest has
 * landed: a second choice made while the first loads keeps the first.
 *
 * The bar, the grid, the cards, the rows' region and the pager are the data report's shared parts
 * (js/esm/src/datareport), which Bar, Grid and Cards here give the report's vocabulary; the band, the
 * queries and the writes are the report's own.
 *
 * @module     enrol_apply/report/ReportView
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bundle's entry: every React view of the plugin, one chosen per mount by its props.
 *
 * Core's react_autoinit mounts the DEFAULT export of the module a mount names, and the fleet's bundle
 * step builds one entry into one file (js/esm/bundle.json), so every view of the plugin is reached
 * through this one component: each template names @moodle/lms/enrol_apply/bundle, and its props name
 * the view in `mount`. A mount that names none is the course report's, whose props (report_view)
 * predate the key; `queue` is the approval queue, of one method or site-wide (queue_view, mounted by
 * manage.php unless view=table asks for the table). Another view is one more branch here and a template
 * whose props name it; the views share the data report's parts, so the bundle carries them once.
 *
 * @module     enrol_apply/views
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
//# sourceMappingURL=bundle.js.map

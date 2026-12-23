import{useCallback as At,useEffect as Rt,useRef as j,useState as we}from"react";import{useEffect as yo,useState as bo}from"react";var Ro=576,Gt=e=>{let[t,n]=bo(!1);return yo(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let o=new ResizeObserver(a=>{let l=a[0]?.contentRect.width??r.clientWidth;n(l>0&&l<Ro)});return o.observe(r),()=>o.disconnect()},[e]),t},zt=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},Yt=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as _o}from"react";var b=(e,t)=>(e||"").split("{$a}").join(t),oe=(e,t)=>Object.entries(t).reduce((n,[r,o])=>n.split(`{$a->${r}}`).join(o),e||""),zn=(e,t,n,r)=>b(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r),h=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}},He=(e,t)=>{let n=Math.max(0,t);if(n<3600)return b(e.waitminutes,h(Math.max(1,Math.round(n/60))));if(n<86400)return b(e.waithours,h(Math.round(n/3600)));let r=Math.floor(n/86400),o=Math.round((n-r*86400)/3600);return o===24&&(r++,o=0),o>0&&r<10?oe(e.waitdayshours,{days:h(r),hours:h(o)}):b(e.waitdays,h(r))},jt=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as Oe,jsxs as _n}from"react/jsx-runtime";var No=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),wt=({labels:e,page:t,perpage:n,perpages:r,total:o,shown:a,narrow:l,onPage:m,onPerpage:c})=>{let i=_o(),g=Math.max(1,Math.ceil(o/n)),y=t+1,d=o>0?t*n+1:0,R=o>0?d+a-1:0,u=[];if(l)u=[Oe("span",{className:"enrol_apply-rview-pager-gap",children:oe(e.pageof,{page:h(y),pages:h(g)})},"of")];else{let N=No(y,g);N.forEach((x,v)=>{v>0&&x-N[v-1]>1&&u.push(Oe("span",{className:"enrol_apply-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${x}`)),u.push(Oe("button",{type:"button","aria-current":x===y?"page":void 0,onClick:()=>m(x-1),children:h(x)},x))})}return _n("div",{className:"enrol_apply-rview-foot",children:[Oe("span",{className:"enrol_apply-rview-num","data-region":"enrol_apply-range",children:oe(e.range,{from:h(d),to:h(R),total:h(o)})}),g>1?_n("nav",{className:"enrol_apply-rview-pager","aria-label":e.pages,children:[Oe("button",{type:"button",disabled:y===1,onClick:()=>m(t-1),children:e.previous}),u,Oe("button",{type:"button",disabled:y===g,onClick:()=>m(t+1),children:e.next})]}):null,_n("span",{className:"enrol_apply-rview-perpage",children:[Oe("label",{htmlFor:i,children:e.perpage}),Oe("select",{id:i,className:"form-select form-select-sm",value:n,onChange:N=>c(Number(N.target.value)),children:r.map(N=>Oe("option",{value:N,children:h(N)},N))})]})]})};var le=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as Mo}from"react";import{useEffect as ko,useRef as Xt}from"react";var gt=(e,t,n,r,o)=>({defaultWidth:a=>e[a]??t,minimumWidth:a=>n[a]??r,maximum:o}),Se=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{jsx as P,jsxs as Ue}from"react/jsx-runtime";var Zt=16,So={ascending:"\u25B2",descending:"\u25BC",none:""},Eo=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Co=({selection:e,rows:t})=>{let n=Xt(null),r=t.filter(l=>!e.locked.has(l.id)),o=r.filter(l=>e.selected.has(l.id)).length,a=r.length>0&&o===r.length;return ko(()=>{n.current&&(n.current.indeterminate=o>0&&!a)},[o,a]),Ue("label",{className:"enrol_apply-rview-pickwrap",children:[P("input",{ref:n,type:"checkbox",className:"enrol_apply-rview-pick",checked:a,disabled:r.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),P("span",{className:"visually-hidden",children:e.pagelabel})]})},Nn=({selection:e,row:t})=>e.locked.has(t.id)?P("span",{className:"enrol_apply-rview-pickwrap enrol_apply-rview-pick--none"}):Ue("label",{className:"enrol_apply-rview-pickwrap",children:[P("input",{type:"checkbox",className:"enrol_apply-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),P("span",{className:"visually-hidden",children:e.label(t)})]}),ht=({labels:e,columns:t,lead:n,rows:r,widths:o,sizing:a,sort:l,direction:m,selection:c,renderLead:i,renderCell:g,onSort:y,onWidth:d,onWidthCommit:R})=>{let u=Xt(null),N=Xt(null),x=Xt(null),v=t.reduce((s,f)=>s+Se(a,o,f.key),0),B=s=>{s.currentTarget.classList.toggle("is-scrolled",s.currentTarget.scrollLeft>0)},Z=(s,f)=>{let A=N.current?.querySelector(`col[data-col="${CSS.escape(s)}"]`);!A||!N.current||(A.style.width=`${f}px`,N.current.style.width=`${v-Se(a,o,s)+f}px`)},O=(s,f)=>Math.round(Math.min(a.maximum,Math.max(a.minimumWidth(s),f))),$=(s,f)=>{if(s.button!==0)return;s.preventDefault(),s.currentTarget.setPointerCapture(s.pointerId),s.currentTarget.classList.add("is-active");let A=Se(a,o,f);x.current={key:f,x:s.clientX,width:A,now:A}},te=s=>{let f=x.current;if(!f)return;let A=document.documentElement.dir==="rtl",T=(s.clientX-f.x)*(A?-1:1),q=O(f.key,f.width+T);q!==f.now&&(Z(f.key,q),f.now=q)},X=s=>{let f=x.current;x.current=null,s.currentTarget.classList.remove("is-active"),f&&f.now!==f.width&&d(f.key,f.now)},J=(s,f)=>{let A=document.documentElement.dir==="rtl",T=0;if(s.key==="ArrowRight")T=A?-Zt:Zt;else if(s.key==="ArrowLeft")T=A?Zt:-Zt;else if(s.key==="Home"){s.preventDefault(),d(f,null,!0);return}if(T===0)return;s.preventDefault();let q=O(f,Se(a,o,f)+T);q!==Se(a,o,f)&&d(f,q,!0)};return P("div",{className:"enrol_apply-rview-gridframe",ref:u,tabIndex:0,role:"region","aria-label":e.grid,onScroll:B,children:Ue("table",{className:"enrol_apply-rview-grid",ref:N,style:{width:`${v}px`},children:[P("caption",{className:"visually-hidden",children:e.caption}),P("colgroup",{children:t.map(s=>P("col",{"data-col":s.key,style:{width:`${Se(a,o,s.key)}px`}},s.key))}),P("thead",{children:P("tr",{children:t.map(s=>{let f=Eo(l===s.key,m),A=P("span",{className:"enrol_apply-rview-th-title",children:s.title}),T=s.sortable?Ue("button",{type:"button",className:"enrol_apply-rview-sortbtn",onClick:()=>y(s.key),children:[A,P("span",{className:"enrol_apply-rview-arrow","aria-hidden":"true",children:So[f]})]}):P("span",{className:"enrol_apply-rview-plain",children:A});return Ue("th",{scope:"col",className:s.key===n?"enrol_apply-rview-fixed":void 0,"aria-sort":s.sortable?f:void 0,title:s.title,"data-column":s.key,children:[c&&s.key===n?Ue("div",{className:"enrol_apply-rview-lead",children:[P(Co,{selection:c,rows:r}),T]}):T,P("span",{className:"enrol_apply-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":b(e.resize,s.title),"aria-valuemin":a.minimumWidth(s.key),"aria-valuemax":a.maximum,"aria-valuenow":Se(a,o,s.key),tabIndex:0,onPointerDown:q=>$(q,s.key),onPointerMove:te,onPointerUp:X,onPointerCancel:X,onDoubleClick:()=>{Se(a,o,s.key)!==a.defaultWidth(s.key)&&d(s.key,null)},onKeyDown:q=>J(q,s.key),onBlur:R})]},s.key)})})}),P("tbody",{children:r.map(s=>P("tr",{"data-record":s.id,className:c?.selected.has(s.id)?"enrol_apply-rview-row--selected":void 0,children:t.map(f=>f.key===n?P("th",{scope:"row",className:"enrol_apply-rview-fixed",children:c?Ue("div",{className:"enrol_apply-rview-lead",children:[P(Nn,{selection:c,row:s}),i(s,f)]}):i(s,f)},f.key):P("td",{children:g(s,f)},f.key))},s.id))})]})})},Yn=({columns:e,lead:t,widths:n,sizing:r})=>{let o=e.reduce((l,m)=>l+Se(r,n,m.key),0),a=["enrol_apply-rview-skb--w80","enrol_apply-rview-skb--w60","enrol_apply-rview-skb--w40"];return P("div",{className:"enrol_apply-rview-gridframe","aria-hidden":"true",children:Ue("table",{className:"enrol_apply-rview-grid",style:{width:`${o}px`},children:[P("colgroup",{children:e.map(l=>P("col",{style:{width:`${Se(r,n,l.key)}px`}},l.key))}),P("thead",{children:P("tr",{children:e.map(l=>P("th",{className:l.key===t?"enrol_apply-rview-fixed":void 0,children:P("span",{className:"enrol_apply-rview-plain",children:P("span",{className:"enrol_apply-rview-th-title",children:l.title})})},l.key))})}),P("tbody",{children:Array.from({length:8},(l,m)=>P("tr",{className:"enrol_apply-rview-sk",children:e.map((c,i)=>P("td",{className:c.key===t?"enrol_apply-rview-fixed":void 0,children:P("span",{className:"enrol_apply-rview-skb "+a[(m+i)%3]})},c.key))},m))})]})})};import{jsx as fe,jsxs as St}from"react/jsx-runtime";var xo=({labels:e,row:t,single:n,selection:r,renderCard:o})=>{let[a,l]=Mo(!1),m=o(t),c=!n||a,i=r?.selected.has(t.id)??!1;return St("article",{className:"enrol_apply-rview-card"+(i?" enrol_apply-rview-card--selected":""),role:"listitem","data-record":t.id,children:[St("div",{className:"enrol_apply-rview-card-l1",children:[r?fe(Nn,{selection:r,row:t}):null,m.head]}),m.lines,m.fields.length>0?St("div",{className:"enrol_apply-rview-card-more",children:[n?fe("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":a,onClick:()=>l(!a),children:a?e.less:e.more}):null,c?fe("dl",{className:"enrol_apply-rview-card-list",children:m.fields.map(g=>St("div",{className:"enrol_apply-rview-card-item",children:[fe("dt",{children:g.title}),fe("dd",{children:g.content})]},g.key))}):null]}):null]})},ft=({labels:e,rows:t,single:n,selection:r,renderCard:o})=>fe("div",{className:"enrol_apply-rview-cards"+(n?" enrol_apply-rview-cards--single":""),role:"list",children:t.map(a=>fe(xo,{labels:e,row:a,single:n,selection:r,renderCard:o},a.id))}),jn=({single:e})=>fe("div",{className:"enrol_apply-rview-cards"+(e?" enrol_apply-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>St("div",{className:"enrol_apply-rview-card enrol_apply-rview-sk",children:[fe("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),fe("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"}),fe("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),fe("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"})]},n))});import{Fragment as kn,jsx as Le,jsxs as ot}from"react/jsx-runtime";var Et=({labels:e,onRetry:t})=>ot("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",Le("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:t,children:e.retry})]}),Po=({labels:e,loaded:t,error:n,total:r,filtered:o,cards:a,narrow:l,skeleton:m,children:c,onRetry:i})=>{let g=Le(Et,{labels:e,onRetry:i});return!t&&n?g:t?r===0?ot(kn,{children:[n?g:null,ot("div",{className:"enrol_apply-rview-empty",children:[Le("p",{className:"enrol_apply-rview-empty-title",children:o?e.nomatch:e.empty}),o?Le("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]})]}):ot("div",{className:"enrol_apply-rview-dim",children:[n?g:null,c,a?null:Le("p",{className:"enrol_apply-rview-hint",children:e.scrollhint})]}):ot(kn,{children:[a?Le(jn,{single:l}):Le(Yn,{...m}),Le("span",{className:"visually-hidden",role:"status",children:e.loading})]})},vt=e=>ot(kn,{children:[ot("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?Le("div",{className:"enrol_apply-rview-progress"}):null,Le(Po,{...e})]}),e.dock??null]});var Lo="table",Ee="methods",Sn="enrolApplyQueue",Do=e=>e.sort===""?!0:e.show===Ee?e.sort==="awaiting"&&e.direction==="desc":e.sort==="wait"&&e.direction==="asc",Ao=(e,t,n)=>{let r=[];return t.scope!=="all"&&r.push(["status",String(t.scope==="pending"?e.statuses.pending:e.statuses.deferred)]),t.search!==""&&r.push(["search",t.search]),Object.keys(t.filters).sort().forEach(o=>{t.filters[o]!==""&&r.push([o,t.filters[o]])}),n?(t.show===Ee&&r.push(["show",Ee]),Do(t)||r.push(["sort",t.sort],["dir",t.direction]),t.page>0&&r.push(["page",String(t.page)]),t.perpage!==e.perpage&&r.push(["perpage",String(t.perpage)])):r.push(["view",Lo]),r},Ct=(e,t,n)=>{let r=new URL(e.pageurl,window.location.href);return Ao(e,t,n).forEach(([o,a])=>r.searchParams.set(o,a)),r.toString()},Zn=e=>({scope:e.initial.scope,search:e.initial.search,filters:Object.fromEntries(e.initial.filters.map(t=>[t.name,t.value])),sort:e.initial.sort,direction:e.initial.direction,page:e.initial.page,perpage:e.initial.perpage,show:e.methods!==null?e.initial.show:""}),Jt=(e,t,n)=>{let r=Ct(e,t,!0),o={[Sn]:t};try{n&&r!==window.location.href?window.history.pushState(o,"",r):window.history.replaceState(o,"",r)}catch{}document.querySelectorAll('[data-enrol-apply-queue="tablelink"]').forEach(a=>{a.href=Ct(e,t,!1)})},Xn=e=>{if(e===null||typeof e!="object"||!(Sn in e))return null;let t=e[Sn];return{...t,show:t.show??""}};import{useEffect as tn,useId as Bo,useRef as xt,useState as ir}from"react";import{useId as Vo,useState as er}from"react";import{jsx as Jn}from"react/jsx-runtime";var To={filter:"M2 3h12l-4.5 5.5V13l-3 1.5V8.5L2 3z",columns:"M2 3h12v10H2zM6.5 3v10M10 3v10",table:"M2 3h12v10H2zM2 6.5h12M2 10h12M6 6.5V13",cards:"M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z",auto:"M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z",download:"M8 2v8M4.5 7 8 10.5 11.5 7M3 13h10",search:"M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5 14 14",close:"M4 4l8 8M12 4l-8 8",eraser:"M9.5 2 14 6.5 7.5 13 3 8.5zM5.6 5.9l4.5 4.5M7.5 13H14",tick:"M3 8.5 6.5 12 13 4.5",chevron:"M4 6l4 4 4-4",reset:"M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5",queue:"M3 4h10M3 8h10M3 12h6"},W=({name:e,className:t})=>Jn("svg",{className:"enrol_apply-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Jn("path",{d:To[e]??""})});import{Fragment as Wo,jsx as Q,jsxs as Ce}from"react/jsx-runtime";var Io=8,En=50,Fo=(e,t)=>t===null?e.show:b(e.showcount,h(t)),nr=({option:e})=>e.count>=0?Q("small",{className:"enrol_apply-rview-optcount",children:h(e.count)}):null,Ho=(e,t)=>e.options.filter(n=>n.count!==0||n.value===t),Oo=({labels:e,facet:t,shown:n,value:r,headid:o,onChange:a})=>{let[l,m]=er(""),[c,i]=er(""),g=l.trim().toLocaleLowerCase(),y=t.groupings.length>1?t.groupings:[],d=y.find(v=>String(v.id)===c)?.groups.map(String)??null,R=n.filter(v=>v.value===r),u=n.filter(v=>v.value!==r&&(g===""||v.label.toLocaleLowerCase().includes(g))&&(d===null||d.includes(v.value))),N=b(t.find.label,h(t.total??t.options.length)),x=y.length>0?e.moregroupsgrouping:e.moregroups;return Ce(Wo,{children:[Ce("div",{className:"enrol_apply-rview-find",children:[Q("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:N,"aria-label":N,value:l,onChange:v=>m(v.target.value)}),y.length>0?Ce("select",{className:"form-select form-select-sm enrol_apply-rview-grouping","aria-label":e.grouping,value:c,onChange:v=>i(v.target.value),children:[Q("option",{value:"",children:e.allgroupings}),y.map(v=>Q("option",{value:String(v.id),children:v.name},v.id))]}):null]}),Ce("div",{className:"enrol_apply-rview-optlist",role:"group","aria-labelledby":o,children:[[...R,...u.slice(0,En)].map(v=>Ce("button",{type:"button",className:"enrol_apply-rview-optrow","aria-pressed":v.value===r,onClick:()=>a(t.name,v.value===r?"":v.value),children:[Q("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:Q(W,{name:"tick"})}),Q("span",{className:"enrol_apply-rview-optrow-label",children:v.label})," ",Q(nr,{option:v})]},v.value)),u.length>En?Q("p",{className:"enrol_apply-rview-note",children:b(x,h(u.length-En))}):null,R.length===0&&u.length===0?Q("p",{className:"enrol_apply-rview-note",children:t.find.nomatch}):null]})]})},tr=({note:e})=>e?Q("p",{className:"enrol_apply-rview-note",children:e}):null,qo=({labels:e,facet:t,value:n,onChange:r})=>{let o=Vo(),a=Ho(t,n),l=[{value:"",label:e.any,count:-1},...a];if(t.options.length>Io)return Ce("div",{className:"enrol_apply-rview-fgroup",children:[Q("span",{className:"enrol_apply-rview-fpanel-head",id:o,children:t.title}),Q(Oo,{labels:e,facet:t,shown:a,value:n,headid:o,onChange:r}),Q(tr,{note:t.note})]});let m=c=>{let i=l.findIndex(y=>y.value===n),g=-1;c.key==="ArrowRight"||c.key==="ArrowDown"?g=(i+1)%l.length:c.key==="ArrowLeft"||c.key==="ArrowUp"?g=(i-1+l.length)%l.length:c.key==="Home"?g=0:c.key==="End"&&(g=l.length-1),!(g<0)&&(c.preventDefault(),r(t.name,l[g].value),c.currentTarget.querySelectorAll('[role="radio"]')[g]?.focus())};return Ce("div",{className:"enrol_apply-rview-fgroup",children:[Q("span",{className:"enrol_apply-rview-fpanel-head",id:o,children:t.title}),Q("div",{className:"enrol_apply-rview-fpanel-opts",role:"radiogroup","aria-labelledby":o,onKeyDown:m,children:l.map(c=>Ce("button",{type:"button",className:"enrol_apply-rview-fpanel-opt",role:"radio","aria-checked":c.value===n,tabIndex:c.value===n?0:-1,onClick:()=>r(t.name,c.value),children:[c.label," ",Q(nr,{option:c})]},c.value))}),Q(tr,{note:t.note})]})},rr=({labels:e,id:t,hidden:n,facets:r,values:o,total:a,note:l,onChange:m,onClear:c,onShow:i})=>Ce("div",{className:"enrol_apply-rview-fpanel",id:t,role:"dialog","aria-label":e.filters,hidden:n,children:[Ce("div",{className:"enrol_apply-rview-fpanel-body",children:[r.map(g=>Q(qo,{labels:e,facet:g,value:o[g.name]??"",onChange:m},g.name)),l??null]}),Ce("div",{className:"enrol_apply-rview-fpanel-foot",children:[Q("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:c,children:e.clearfilters}),Q("button",{type:"button",className:"btn btn-sm btn-primary",onClick:i,children:Fo(e,a)})]})]});import{Fragment as Cn,jsx as re,jsxs as Ke}from"react/jsx-runtime";var en=e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]'));if(t.length===0)return;e.preventDefault();let n=t.indexOf(document.activeElement),r=0;e.key==="End"?r=t.length-1:e.key==="ArrowDown"?r=(n+1)%t.length:e.key==="ArrowUp"&&(r=(n-1+t.length)%t.length),t[r].focus()},or=({heading:e,sets:t,onSet:n})=>t.length===0?null:Ke(Cn,{children:[re("div",{className:"enrol_apply-rview-menu-head",role:"presentation",children:e}),t.map(r=>Ke("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":r.active,tabIndex:-1,"data-preset":r.name,onClick:()=>{r.active||n(r.name)},children:[re("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:re(W,{name:"tick"})}),re("span",{className:"enrol_apply-rview-menu-label",children:r.label})]},r.name)),re("div",{className:"enrol_apply-rview-menu-sep",role:"separator"})]}),lr=(e,t=[])=>t.find(n=>n.value===e)?.icon??{auto:"auto",table:"table",cards:"cards"}[e],ar=e=>{let{labels:t}=e,n=e.extraViews??[],r=[["auto",t.viewauto,t.viewautohint],["table",t.table,""],["cards",t.cards,""]].filter(([o])=>e.views.includes(o));return Ke("div",{className:"enrol_apply-rview-menu",id:e.id,role:"menu","aria-label":t.view,hidden:e.hidden,onKeyDown:en,children:[r.map(([o,a,l])=>Ke("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemradio","aria-checked":e.view===o,tabIndex:-1,onClick:()=>e.onChoose(o),children:[re(W,{name:o}),re("span",{className:"enrol_apply-rview-menu-label",children:a}),l!==""?re("span",{className:"enrol_apply-rview-menu-hint",children:l}):null,re(W,{name:"tick",className:"enrol_apply-rview-tick"})]},o)),n.length>0?Ke(Cn,{children:[re("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),n.map(o=>Ke("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemradio","aria-checked":e.view===o.value,tabIndex:-1,onClick:()=>e.onChoose(o.value),children:[re(W,{name:o.icon}),re("span",{className:"enrol_apply-rview-menu-label",children:o.label}),re(W,{name:"tick",className:"enrol_apply-rview-tick"})]},o.value))]}):null,e.tableurl!==""?Ke(Cn,{children:[re("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),Ke("a",{className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,href:e.tableurl,children:[re(W,{name:"table"}),re("span",{className:"enrol_apply-rview-menu-label",children:t.coretable})]})]}):null]})};import{jsx as sr}from"react/jsx-runtime";var Mt=({label:e,value:t,options:n,small:r,onChange:o})=>{let a=l=>{let m=n.findIndex(g=>g.value===t),c=-1;if(l.key==="ArrowRight"||l.key==="ArrowDown"?c=(m+1)%n.length:l.key==="ArrowLeft"||l.key==="ArrowUp"?c=(m-1+n.length)%n.length:l.key==="Home"?c=0:l.key==="End"&&(c=n.length-1),c<0)return;l.preventDefault(),o(n[c].value),l.currentTarget.querySelectorAll('[role="radio"]')[c]?.focus()};return sr("div",{className:"enrol_apply-rview-seg"+(r?" enrol_apply-rview-seg--small":""),role:"radiogroup","aria-label":e,onKeyDown:a,children:n.map(l=>sr("button",{type:"button",className:"enrol_apply-rview-seg-cell",role:"radio","aria-checked":l.value===t,tabIndex:l.value===t?0:-1,onClick:()=>o(l.value),children:l.label},l.value))})};import{Fragment as Uo,jsx as S,jsxs as z}from"react/jsx-runtime";var $o=(e,t)=>"enrol_apply-rview-bar"+(e?" enrol_apply-rview-bar--narrow":"")+(t?" enrol_apply-rview-bar--searching":""),Qo=({labels:e,countkey:t="count",total:n,counted:r,narrow:o})=>{let a=r===void 0?n:r,l=a===null?"\u2026":zn(e,t,a,h(a));return S("span",{className:"enrol_apply-rview-bar-count","data-region":"enrol_apply-total","aria-live":"polite",children:a!==null&&o?z(Uo,{children:[S("span",{"aria-hidden":"true",children:h(a)}),S("span",{className:"visually-hidden",children:l})]}):l})},nn=e=>{let{labels:t,chips:n,columns:r}=e,o=Bo(),a=xt(null),l=xt(null),m=xt(null),c=xt(!1),[i,g]=ir(null),[y,d]=ir(e.search!==""),R=xt({});tn(()=>{if(i===null)return;let s=f=>{a.current&&!a.current.contains(f.target)&&g(null)};return document.addEventListener("mousedown",s),()=>document.removeEventListener("mousedown",s)},[i]),tn(()=>{if(i===null||i==="filters")return;let s=a.current?.querySelector(`#${CSS.escape(o+i)}`);(s?.querySelector('[aria-checked="true"]:not([aria-disabled="true"])')??s?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])'))?.focus()},[i,o]),tn(()=>{y?l.current?.focus():c.current&&(c.current=!1,m.current?.focus())},[y]),tn(()=>{let s=f=>{if(f.key!=="/"||f.ctrlKey||f.metaKey||f.altKey||f.defaultPrevented)return;let A=document.activeElement;if(A&&(A.isContentEditable||A.closest("input, textarea, select")))return;let T=a.current?.getBoundingClientRect();!T||T.width===0||T.bottom<=0||T.top>=window.innerHeight||(f.preventDefault(),y?l.current?.focus():(g(null),d(!0)))};return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[y]);let u=s=>g(i===s?null:s),N=s=>{c.current=s,d(!1)},x=s=>{if(!(s.key!=="Escape"||s.defaultPrevented))if(i!==null){s.preventDefault();let f=R.current[i];g(null),f?.focus()}else y&&(s.preventDefault(),N(!0))},v=e.search.trim().length>=e.searchmin,B=v&&!y,Z=n.length+(B?1:0),O=(s,f,A,T)=>z("button",{type:"button",className:"enrol_apply-rview-iconbtn","aria-label":A,"data-enrol-apply-tip":A,"aria-haspopup":s==="filters"?"dialog":"menu","aria-expanded":i===s,"aria-controls":o+s,ref:q=>{R.current[s??""]=q},onClick:()=>u(s),children:[S(W,{name:f}),T]}),$=lr(e.view,e.extraViews),te=S(W,{name:"chevron",className:"enrol_apply-rview-chevron"}),X=n.length>0?b(t.filterson,h(n.length)):t.filters,J=n.length>0?S("span",{className:"enrol_apply-rview-badge","aria-hidden":"true",children:h(n.length)}):null;return z("div",{className:$o(e.narrow,y),"data-region":"enrol_apply-bar",ref:a,onKeyDown:x,children:[S(Mt,{label:t.scope,value:e.scope,options:e.scopes,onChange:e.onScope}),S("span",{className:"enrol_apply-rview-bar-spacer"}),z("div",{className:"enrol_apply-rview-bar-controls",children:[z("div",{className:"enrol_apply-rview-bar-cluster",children:[S(Qo,{labels:t,countkey:e.countkey,total:e.total,counted:e.counted,narrow:e.narrow}),z("div",{className:"enrol_apply-rview-capsule",children:[O("filters","filter",X,J),z("div",{className:"enrol_apply-rview-anchor",hidden:e.hidecolumns,children:[O("columns","columns",t.columns,te),z("div",{className:"enrol_apply-rview-menu",id:o+"columns",role:"menu","aria-label":t.columns,hidden:i!=="columns",onKeyDown:en,children:[S(or,{heading:t.presets,sets:e.sets,onSet:e.onSet}),r.map(s=>s.fixed?z("div",{className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":"true","aria-disabled":"true",tabIndex:-1,children:[S("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:S(W,{name:"tick"})}),S("span",{className:"enrol_apply-rview-menu-label",children:s.title}),S("span",{className:"enrol_apply-rview-menu-hint",children:t.always})]},s.key):z("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":s.active,tabIndex:-1,onClick:()=>e.onColumn(s.key,!s.active),children:[S("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:S(W,{name:"tick"})}),S("span",{className:"enrol_apply-rview-menu-label",children:s.title})]},s.key)),S("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),z("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":e.usedefault,onClick:()=>{e.usedefault||e.onDefaultColumns()},children:[S(W,{name:"columns"}),S("span",{className:"enrol_apply-rview-menu-label",children:t.defaultcolumns})]}),z("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":!e.haswidths,onClick:()=>{e.haswidths&&e.onResetWidths()},children:[S(W,{name:"reset"}),S("span",{className:"enrol_apply-rview-menu-label",children:t.resetwidths})]})]})]}),z("div",{className:"enrol_apply-rview-anchor",children:[O("view",$,t.view,te),S(ar,{id:o+"view",labels:t,hidden:i!=="view",view:e.view,views:e.views,extraViews:e.extraViews,tableurl:e.tableurl,onChoose:s=>{e.onView(s),g(null),R.current.view?.focus()}})]}),e.downloads.length>0?z("div",{className:"enrol_apply-rview-anchor",children:[O("download","download",t.download,te),S("div",{className:"enrol_apply-rview-menu",id:o+"download",role:"menu","aria-label":t.download,hidden:i!=="download",onKeyDown:en,children:e.downloads.map(s=>z("a",{className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,href:s.href,children:[S(W,{name:"download"}),S("span",{className:"enrol_apply-rview-menu-label",children:s.label})]},s.key))})]}):null]})]}),S("div",{className:"enrol_apply-rview-capsule enrol_apply-rview-searchcap",children:y?z("span",{className:"enrol_apply-rview-search",children:[e.searching&&v?S("span",{className:"enrol_apply-rview-spin","aria-hidden":"true"}):S(W,{name:"search"}),S("input",{ref:l,type:"search","aria-label":t.search,placeholder:t.search,autoComplete:"off",value:e.search,onChange:s=>e.onSearch(s.target.value),onKeyDown:s=>{s.key==="Escape"&&(s.preventDefault(),N(!0))},onBlur:()=>{e.search===""&&N(!1)}}),e.search!==""?S("button",{type:"button",className:"enrol_apply-rview-eraser","aria-label":t.cleartext,"data-enrol-apply-tip":t.cleartext,onMouseDown:s=>s.preventDefault(),onClick:()=>{e.onSearch(""),l.current?.focus()},children:S(W,{name:"eraser"})}):null]}):S("button",{ref:m,type:"button",className:"enrol_apply-rview-iconbtn","aria-label":t.search,"data-enrol-apply-tip":t.search,onClick:()=>{g(null),d(!0)},children:S(W,{name:"search"})})}),S(rr,{labels:t,id:o+"filters",hidden:i!=="filters",facets:e.facets,values:e.values,total:e.total,note:e.panelnote,onChange:e.onFacet,onClear:e.onClearFilters,onShow:()=>{g(null),R.current.filters?.focus()}})]}),z("div",{className:"enrol_apply-rview-chips","data-region":"enrol_apply-chips",hidden:Z===0&&!e.aside,children:[n.map(s=>z("button",{type:"button",className:"enrol_apply-rview-chip","aria-label":b(t.removefilter,s.text),onClick:()=>e.onRemoveChip(s.key),children:[S("span",{children:s.text}),S(W,{name:"close"})]},s.key)),B?z("button",{type:"button",className:"enrol_apply-rview-chip","aria-label":b(t.removefilter,b(t.searchchip,e.search.trim())),onClick:()=>e.onSearch(""),children:[S("span",{children:b(t.searchchip,e.search.trim())}),S(W,{name:"close"})]}):null,Z>1?S("button",{type:"button",className:"enrol_apply-rview-clearall",onClick:()=>{e.onClearAll(),d(!1)},children:t.clearall}):null,e.aside??null]})]})};import{jsx as Mn,jsxs as Zo}from"react/jsx-runtime";var Pt="all",yt="group",Ko=["auto","table","cards"],Go=(e,t)=>{switch(t){case"everything":return e.preseteverything;case"glance":return e.presetglance;case"answers":return e.presetanswers;default:return t}},cr=(e,t)=>{switch(t){case"course":return{label:e.searchcourses,nomatch:e.nocoursematch};case"category":return{label:e.searchcategories,nomatch:e.nocategorymatch};default:return{label:e.searchgroups,nomatch:e.nogroupmatch}}},zo=(e,t)=>t.omitted<=0?"":b(t.name==="category"?e.omittedcategories:e.omittedcourses,h(t.omitted)),Yo=(e,t)=>{let n=t.facets.map(a=>({name:a.name,title:a.title,options:a.options,groupings:[],find:cr(e,a.name),note:zo(e,a),total:a.options.length+Math.max(0,a.omitted)})),r=cr(e,""),o=t.fieldfilters.filter(a=>a.control==="select").map(a=>({name:a.name,title:a.title,options:a.options.map(l=>({...l,count:-1})),groupings:[],find:r}));return[...n,...o]},jo=(e,t,n,r)=>{let o=n,a=r,l=t.facets.find(c=>c.name===n),m=t.fieldfilters.find(c=>c.name===n);return l?(o=l.title,a=l.options.find(c=>c.value===r)?.label??r):m?(o=m.title,a=m.options.find(c=>c.value===r)?.label??r):n==="appliedfrom"?o=e.appliedfrom:n==="appliedto"&&(o=e.appliedto),{key:n,text:oe(e.filterchip,{title:o,value:a})}},ur=e=>{let{labels:t,rows:n,query:r}=e,o=e.methods!==void 0,a=e.presets.map(c=>({name:c.name,label:Go(t,c.name),active:c.active})),l=Object.fromEntries(Object.entries(r.filters).map(([c,i])=>[c,c===yt&&i===Pt?"":i])),m=n===null?[]:n.filters.map(c=>jo(t,n,c.name,c.value));return Mn(nn,{labels:t,narrow:e.narrow,scopes:[{value:"all",label:t.all},{value:"pending",label:t.pending},{value:"deferred",label:t.deferred}],scope:r.scope,total:n===null?null:n.total,facets:n===null?[]:Yo(t,n),values:l,panelnote:Zo("p",{className:"enrol_apply-rview-note",children:[t.morefiltershelp," ",Mn("a",{href:e.tableurl,children:t.morefilters})]}),chips:m,aside:e.reporturl!==""?Mn("a",{className:"enrol_apply-qview-tolink",href:e.reporturl,children:t.openreport}):null,columns:e.columns,sets:a,usedefault:e.usedefault,haswidths:e.haswidths,view:o?r.show:e.view,views:Ko,extraViews:e.extraViews,hidecolumns:o,countkey:o?"methods":"count",counted:e.methods,tableurl:e.tableurl,downloads:[],search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:c=>e.onScope(c),onSearch:e.onSearch,onFacet:e.onFilter,onRemoveChip:c=>e.onFilter(c,""),onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:c=>{let i=e.presets.find(g=>g.name===c);i&&e.onPreset(i)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{Fragment as Xo,jsx as dr}from"react/jsx-runtime";var pr=(e,t)=>t?e.split(`
`).map(n=>n.trim()).filter(n=>n!==""):[e],rn=({parts:e})=>dr(Xo,{children:e.map((t,n)=>dr("span",{className:n===0?"enrol_apply-rview-c":"enrol_apply-rview-sub",title:jt(t),dangerouslySetInnerHTML:{__html:t}},n))});import{Fragment as cl,jsx as F,jsxs as bt}from"react/jsx-runtime";var Jo={applicant:320,course:240,wait:150,group:180,comment:260,details:260,history:130},el=180,tl={applicant:200},nl=80,rl=800,on=gt(Jo,el,tl,nl,rl),ol={deferred:"enrol_apply-status--warning",key:"enrol_apply-status--info",appliedbefore:"enrol_apply-status--neutral",own:"enrol_apply-status--neutral",deciding:"enrol_apply-status--warning",full:"enrol_apply-status--neutral"},lt=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",xn=({html:e})=>F(rn,{parts:[e]}),mr=({tag:e})=>{let t=ol[e.kind]??"enrol_apply-status--neutral",n=e.title!==""&&e.title!==e.text;return bt("span",{className:"enrol_apply-status "+t,title:n?e.title:void 0,children:[e.text,n?F("span",{className:"visually-hidden",children:" "+e.title}):null]})},ll=({row:e})=>e.applicant.profileurl===""?F("span",{className:"enrol_apply-qview-name",children:e.applicant.fullname}):F("a",{className:"enrol_apply-qview-name",href:e.applicant.profileurl,children:e.applicant.fullname}),al=({labels:e,row:t})=>F("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,"aria-label":b(e.reviewapplicant,t.applicant.fullname),children:e.review}),sl=({row:e})=>bt(cl,{children:[F("span",{className:"enrol_apply-qview-picture","aria-hidden":"true",dangerouslySetInnerHTML:{__html:e.applicant.picture}}),bt("div",{className:"enrol_apply-qview-whotext",children:[F("span",{className:"enrol_apply-rview-c",children:F(ll,{row:e})}),e.applicant.identity.map(t=>F("span",{className:"enrol_apply-rview-sub",title:t.value,children:t.value},t.name)),e.applicant.tags.length>0?F("span",{className:"enrol_apply-qview-tags",children:e.applicant.tags.map(t=>F(mr,{tag:t},t.kind))}):null]})]}),Pn=({labels:e,row:t})=>bt("div",{className:"enrol_apply-qview-who",children:[F(sl,{row:t}),F(al,{labels:e,row:t})]}),Ln=({labels:e,row:t})=>{let n=[];return t.method.deciding&&n.push({kind:"deciding",text:e.grantsdeciding,title:""}),t.method.full&&n.push({kind:"full",text:e.methodfull,title:e.methodfullwarn}),n.length===0?null:F("span",{className:"enrol_apply-qview-tags",children:n.map(r=>F(mr,{tag:r},r.kind))})},il=({row:e})=>e.method.queueurl===""?F("span",{children:e.method.name}):F("a",{href:e.method.queueurl,children:e.method.name}),Lt=({labels:e,row:t})=>bt("div",{className:"enrol_apply-qview-course",children:[F("span",{className:"enrol_apply-rview-c",title:t.course.name,children:t.course.url===""?F("span",{className:"enrol_apply-qview-coursename",children:t.course.name}):F("a",{className:"enrol_apply-qview-coursename",href:t.course.url,children:t.course.name})}),bt("div",{className:"enrol_apply-qview-methodline",children:[F("span",{className:"enrol_apply-rview-sub",title:t.method.name,children:F(il,{row:t})}),F(Ln,{labels:e,row:t})]})]});var Ge=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},wr=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Ge(t,"sesskey",e.sesskey),Ge(t,"formaction",e.decision),e.userenrolments.forEach(n=>Ge(t,"userenrolments[]",String(n))),Ge(t,"outcomemessage",e.messages===null?e.message:""),Object.entries(e.messages??{}).forEach(([n,r])=>Ge(t,`outcomemessages[${n}]`,r)),Ge(t,"decisionnote",e.note),e.decision==="confirm"&&e.messages===null&&(e.groups?.forEach(n=>Ge(t,"groups[]",String(n))),e.roleid!==null&&Ge(t,"roleid",String(e.roleid))),document.body.appendChild(t),t.submit()};var gr=(e,t)=>{let n=t.decision!==null&&e!==null&&e.candecide;return{decides:n,notingroup:!!e?.notingroup,narrowed:!!e?.narrowed,viewonly:e!==null&&!n,groupdefault:e?.groupdefault??"",allcolumns:e?.columns??[],usedefault:e?.preference.usedefault??!0,presets:e?.presets??[],total:e?.total??0,list:(e?.rows??[]).map(r=>({...r,id:r.userenrolmentid}))}},hr=(e,t,n,r)=>{let{list:o,decides:a}=n,l=new Set(o.filter(d=>!d.selectable).map(d=>d.id)),m=o.filter(d=>e.has(d.id)),c=(d,R)=>t(u=>{let N=new Set(u);return R&&!l.has(d)?N.add(d):N.delete(d),N}),i=d=>t(()=>d?new Set(o.filter(R=>!l.has(R.id)).map(R=>R.id)):new Set),y=a?{selected:e,locked:l,label:d=>b(r.selectapplicant,d.applicant.fullname),pagelabel:r.selectpage,onSelect:c,onSelectPage:i}:void 0;return{locked:l,chosen:m,selection:y}};import{useCallback as ml,useEffect as wl,useRef as An,useState as an}from"react";import{fetchOne as ln}from"@moodle/lms/core/ajax";var fr=(e,t)=>ln({methodname:"enrol_apply_queue_rows",args:{enrolid:e,scope:t.scope,search:t.search,filters:Object.entries(t.filters).map(([n,r])=>({name:n,value:r})),page:t.page,perpage:t.perpage,sort:t.sort,direction:t.direction}}),vr=e=>ln({methodname:"enrol_apply_queue_methods",args:{scope:e.scope,search:e.search,filters:Object.entries(e.filters).map(([t,n])=>({name:t,value:n})),page:e.page,perpage:e.perpage,sort:e.sort,direction:e.direction}}),yr=e=>ln({methodname:"enrol_apply_queue_summary",args:{enrolid:e}}),br=(e,t)=>ln({methodname:"enrol_apply_set_queue_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}});import{Fragment as Nr,jsx as U,jsxs as st}from"react/jsx-runtime";var ul={method:4,site:4,mentees:2},Dt=(e,t)=>Math.min(100,Math.max(0,Math.round(e*100/t))),at=({label:e,value:t,sub:n,meter:r,warn:o})=>st("div",{className:"enrol_apply-rview-tile"+(o?" enrol_apply-rview-tile--warn":""),role:"listitem",children:[U("div",{className:"enrol_apply-rview-tile-label",children:e}),U("div",{className:"enrol_apply-rview-tile-value",children:t}),r!==null?U("span",{className:"enrol_apply-qview-meter"+(o?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:U("span",{style:{width:`${r}%`}})}):null,n!==""?U("div",{className:"enrol_apply-rview-tile-sub",children:n}):null]}),Dn=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.DateTimeFormat(t,{dateStyle:"short"}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleDateString()}},Rr=({labels:e,summary:t})=>{let n=t.awaiting>0?b(e.oldest,He(e,t.oldestwait)):"",r=t.late>0?b(e.late,h(t.late)):"";return U(at,{label:e.awaiting,value:h(t.awaiting),sub:[n,r].filter(o=>o!=="").join(" \xB7 "),meter:null,warn:t.late>0})},dl=({labels:e,summary:t})=>st("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[U(Rr,{labels:e,summary:t}),U(at,{label:e.deferred,value:h(t.deferred),sub:t.awaiting>0?b(e.deferredshare,h(Dt(t.deferred,t.awaiting))):"",meter:null,warn:!1}),t.sitefigures?st(Nr,{children:[U(at,{label:e.courses,value:h(t.courses),sub:t.methods===1?e.methods_one:b(e.methods,h(t.methods)),meter:null,warn:!1}),U(at,{label:e.methodsfull,value:h(t.methodsfull),sub:e.methodsfullsub,meter:null,warn:t.methodsfull>0})]}):null]}),pl=({labels:e,summary:t})=>{let n=t.narrowed?e.methodnote:"";return st("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[t.places>0?U(at,{label:e.placestaken,value:oe(e.ofmany,{taken:h(t.placestaken),total:h(t.places)}),sub:n,meter:Dt(t.placestaken,t.places),warn:t.placestaken>=t.places}):null,t.applicantlimit>0?U(at,{label:e.held,value:oe(e.ofmany,{taken:h(t.applicants),total:h(t.applicantlimit)}),sub:n,meter:Dt(t.applicants,t.applicantlimit),warn:t.applicants*5>=t.applicantlimit*4}):null,U(Rr,{labels:e,summary:t}),U(at,{label:e.status,value:t.open?e.open:e.closed,sub:t.open&&t.closes>0?b(e.closes,Dn(t.closes)):"",meter:null,warn:!1})]})},_r=({labels:e,kind:t,summary:n,error:r,onRetry:o})=>{let a=r?U(Et,{labels:e,onRetry:o}):null;return n===null&&a?a:n===null?st("div",{className:"enrol_apply-rview-band","aria-busy":"true",children:[Array.from({length:ul[t]},(l,m)=>st("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[U("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),U("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"})]},m)),U("span",{className:"visually-hidden",role:"status",children:e.loadsummary})]}):st(Nr,{children:[a,t==="method"?U(pl,{labels:e,summary:n}):U(dl,{labels:e,summary:n})]})};import{Fragment as Tn,jsx as L,jsxs as ze}from"react/jsx-runtime";var gl={course:300,awaiting:170,deferred:120,oldest:150,places:220,status:190,queue:170},kr=gt(gl,150,{course:160},80,800),Sr={course:"asc",awaiting:"desc",oldest:"asc"},hl=e=>[["course",e.coursemethod],["awaiting",e.awaiting],["deferred",e.deferred],["oldest",e.oldestwait],["places",e.placestaken],["status",e.status],["queue",e.queue]].map(([t,n])=>({key:t,title:n,sortable:t in Sr,default:!0,active:!0,fixed:t==="course"})),Er=e=>{let[t,n]=an(null),[r,o]=an(!1),[a,l]=an(!1),m=An(0),c=An(null),i=An(e);i.current=e;let g=ml(y=>{let d=++m.current;c.current||(c.current=le("enrol_apply/queue:methods")),o(!0),vr(y).then(R=>{d===m.current&&(R.page!==y.page&&i.current(R.page),n(R),l(!1),o(!1))}).catch(()=>{d===m.current&&(l(!0),o(!1))})},[]);return wl(()=>{!r&&c.current&&(c.current(),c.current=null)},[r,t,a]),{answer:t,loading:r,error:a,load:g}},Cr=(e,t)=>e!==null&&e.sort===t?e.direction==="asc"?"desc":"asc":Sr[t]??"asc",fl=({labels:e,row:t})=>t.capacityknown?t.places<=0?L("span",{className:"enrol_apply-rview-c",children:b(e.takennolimit,h(t.placestaken))}):ze(Tn,{children:[L("span",{className:"enrol_apply-rview-c",children:oe(e.ofmany,{taken:h(t.placestaken),total:h(t.places)})}),L("span",{className:"enrol_apply-qview-meter"+(t.placesfull?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:L("span",{style:{width:`${Dt(t.placestaken,t.places)}%`}})})]}):ze("span",{className:"enrol_apply-rview-c",children:[L("span",{"aria-hidden":"true",children:"\u2013"}),L("span",{className:"visually-hidden",children:e.capacityhidden})]}),vl=({labels:e,row:t})=>t.capacityknown?t.placesfull||t.limitreached?ze("span",{className:"enrol_apply-status enrol_apply-status--neutral",title:e.methodfullwarn,children:[e.methodfull,L("span",{className:"visually-hidden",children:" "+e.methodfullwarn})]}):t.open?ze(Tn,{children:[L("span",{className:"enrol_apply-rview-c",children:e.open}),t.closes>0?L("span",{className:"enrol_apply-rview-sub",children:b(e.closes,Dn(t.closes))}):null]}):L("span",{className:"enrol_apply-rview-c",children:e.closed}):L("span",{className:"visually-hidden",children:e.capacityhidden}),Mr=({labels:e,row:t})=>t.method.queueurl===""?null:ze("a",{className:"btn btn-sm btn-outline-secondary",href:t.method.queueurl,children:[e.openqueue,L("span",{className:"visually-hidden",children:" "+t.method.name})]}),xr=({labels:e,row:t})=>L(Lt,{labels:e,row:{course:t.course,method:{...t.method,full:!1}}}),Pr=({labels:e,row:t,column:n})=>{switch(n){case"awaiting":return L("span",{className:"enrol_apply-qview-figure","data-figure":"awaiting",children:h(t.awaiting)});case"deferred":return L("span",{className:"enrol_apply-qview-figure","data-figure":"deferred",children:h(t.deferred)});case"oldest":return L("span",{className:"enrol_apply-rview-c",children:He(e,t.oldestwait)});case"places":return L(fl,{labels:e,row:t});case"status":return L(vl,{labels:e,row:t});default:return L(Mr,{labels:e,row:t})}},yl=({labels:e,columns:t,rows:n,single:r})=>L(ft,{labels:e,rows:n,single:r,renderCard:o=>({head:ze("div",{className:"enrol_apply-qview-methodhead",children:[L(xr,{labels:e,row:o}),L(Mr,{labels:e,row:o})]}),lines:L("dl",{className:"enrol_apply-rview-card-list",children:t.filter(a=>!["course","queue"].includes(a.key)).map(a=>ze("div",{className:"enrol_apply-rview-card-item",children:[L("dt",{children:a.title}),L("dd",{children:L(Pr,{labels:e,row:o,column:a.key})})]},a.key))}),fields:[]})}),Lr=e=>{let{labels:t,answer:n,narrow:r}=e,[o,a]=an({}),l=hl(t),m=n===null?[]:n.rows.map(i=>({...i,id:i.method.id})),c=(i,g)=>{let y={...o};g===null?delete y[i]:y[i]=g,a(y)};return ze(Tn,{children:[L(vt,{labels:t,loading:e.loading,loaded:n!==null,error:e.error,total:n===null?0:n.total,filtered:e.filtered,cards:r,narrow:r,skeleton:{columns:l,lead:"course",widths:o,sizing:kr},onRetry:e.onRetry,children:r?L(yl,{labels:t,columns:l,rows:m,single:r}):L(ht,{labels:t,columns:l,lead:"course",rows:m,widths:o,sizing:kr,sort:n?.sort??"",direction:n?.direction??"desc",renderLead:i=>L(xr,{labels:t,row:i}),renderCell:(i,g)=>L(Pr,{labels:t,row:i,column:g.key}),onSort:e.onSort,onWidth:c,onWidthCommit:()=>{}})}),n!==null&&n.total>0?L(wt,{labels:t,page:n.page,perpage:n.perpage,perpages:e.perpages,total:n.total,shown:n.rows.length,narrow:r,onPage:e.onPage,onPerpage:e.onPerpage}):null]})};import{jsx as sn,jsxs as Dr}from"react/jsx-runtime";var Ar=({labels:e,count:t,methods:n})=>sn("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?b(e.selected,h(t))+(n>1?" "+b(e.dockmethods,h(n)):""):""}),Tr=({labels:e,count:t,methods:n,actions:r,onDecide:o})=>Dr("div",{className:"enrol_apply-qview-dock",role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[Dr("span",{className:"enrol_apply-qview-dockcount",children:[b(e.selected,h(t)),n>1?sn("span",{className:"enrol_apply-qview-dockmethods",children:" "+b(e.dockmethods,h(n))}):null]}),sn("div",{className:"enrol_apply-qview-dockactions",children:r.map(a=>sn("button",{type:"button",className:"btn "+a.classes,onClick:l=>o(a.value,l.currentTarget),children:a.label},a.value))})]});import{useEffect as Rl,useId as _l,useRef as Or,useState as ct}from"react";import{Fragment as Hr,jsx as ae,jsxs as it}from"react/jsx-runtime";var Vr=5,Ir=e=>{let t=[];return e.forEach(n=>{let r=t.find(o=>o.id===n.method.id);r?r.rows.push(n):t.push({id:n.method.id,rows:[n]})}),t},Vn=({labels:e,rows:t})=>{let n=t.length-Vr;return it("ul",{className:"enrol_apply-qview-sheetwho",children:[t.slice(0,Vr).map(r=>it("li",{children:[ae("span",{className:"enrol_apply-qview-picture","aria-hidden":"true",dangerouslySetInnerHTML:{__html:r.applicant.picture}}),ae("span",{children:r.applicant.fullname})]},r.id)),n>0?ae("li",{className:"enrol_apply-qview-sheetmore",children:b(e.andmore,h(n))}):null]})},bl=({labels:e,id:t,group:n,approval:r,message:o,onMessage:a})=>{let l=n.rows[0],m=n.rows.length;return it("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${t}-head`,children:[it("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${t}-head`,children:[ae("strong",{children:l.course.name}),ae("span",{children:" \xB7 "+l.method.name})," ",ae(Ln,{labels:e,row:l})]}),ae("div",{className:"enrol_apply-qview-sheetline",children:m===1?e.count_one:b(e.count,h(m))}),r&&l.method.full?ae("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,ae(Vn,{labels:e,rows:n.rows}),ae("label",{className:"form-label",htmlFor:`${t}-message`,children:e.sheetmessage}),ae("textarea",{className:"form-control",id:`${t}-message`,rows:2,value:o,"aria-describedby":`${t}-head`,onChange:c=>a(n.id,c.target.value)}),l.method.queueurl!==""?it("p",{className:"enrol_apply-qview-sheetopen",children:[ae("a",{href:l.method.queueurl,children:e.openmethod}),r?it(Hr,{children:[" ",ae("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},Fr=({labels:e,id:t,groups:n,approval:r,messages:o,onMessage:a})=>it(Hr,{children:[ae("div",{className:"alert alert-info",children:b(e.spans,h(n.length))}),n.map((l,m)=>ae(bl,{labels:e,id:`${t}-method${m}`,group:l,approval:r,message:o[l.id]??"",onMessage:a},l.id))]});import{Fragment as cn,jsx as D,jsxs as se}from"react/jsx-runtime";var Nl="button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]",kl=(e,t,n)=>{let r=h(n);return t==="cancel"?[b(n===1?e.sheetcancelone:e.sheetcancel,r),b(e.sheetcancelcommit,r)]:t==="wait"?[b(n===1?e.sheetwaitone:e.sheetwait,r),b(e.sheetwaitcommit,r)]:[b(n===1?e.sheetconfirmone:e.sheetconfirm,r),b(e.sheetconfirmcommit,r)]},In=({id:e,text:t})=>D("div",{className:"form-text",id:e,children:t}),qr=({id:e,label:t,help:n,value:r,last:o,onChange:a})=>se("div",{className:o?"mb-0":"mb-3",children:[D("label",{className:"form-label",htmlFor:e,children:t}),D("textarea",{className:"form-control",id:e,rows:3,value:r,"aria-describedby":`${e}help`,onChange:l=>a(l.target.value)}),D(In,{id:`${e}help`,text:n})]}),Sl=({labels:e,decision:t,offer:n})=>se(cn,{children:[t==="cancel"?D("div",{className:"alert alert-danger",children:e.sheetcanceldanger}):null,t==="wait"?D("p",{className:"enrol_apply-qview-sheetline",children:e.sheetwaitline}):null,t==="confirm"&&n.placesfull!==""?D("div",{className:"alert alert-warning",children:n.placesfull}):null]}),El=({id:e,offer:t,groups:n,setGroups:r,roleid:o,setRoleid:a})=>se(cn,{children:[t.summary?se("div",{className:"enrol_apply-qview-sheetsummary",children:[se("dl",{className:"row mb-0",children:[D("dt",{className:"col-sm-4",children:t.summary.groupslabel}),D("dd",{className:"col-sm-8",children:t.summary.groups}),D("dt",{className:"col-sm-4",children:t.summary.rolelabel}),D("dd",{className:"col-sm-8",children:t.summary.role})]}),se("div",{className:"form-text",children:[t.summary.help,t.summary.note!==""?" "+t.summary.note:""]})]}):null,t.groups?se("div",{className:"mb-3",children:[D("label",{className:"form-label",htmlFor:`${e}-groups`,children:t.groups.label}),D("select",{className:"form-select",id:`${e}-groups`,multiple:!0,value:n,"aria-describedby":`${e}-groupshelp`,onChange:l=>r(Array.from(l.target.selectedOptions,m=>m.value)),children:t.groups.options.map(l=>D("option",{value:String(l.id),children:l.name},l.id))}),D(In,{id:`${e}-groupshelp`,text:t.groups.help})]}):null,t.roles?se("div",{className:"mb-3",children:[D("label",{className:"form-label",htmlFor:`${e}-role`,children:t.roles.label}),se("select",{className:"form-select",id:`${e}-role`,value:o,"aria-describedby":`${e}-rolehelp`,onChange:l=>a(l.target.value),children:[D("option",{value:"0",children:t.roles.default}),t.roles.options.map(l=>D("option",{value:String(l.id),children:l.name},l.id))]}),D(In,{id:`${e}-rolehelp`,text:t.roles.help})]}):null]}),Cl=(e,t,n,r)=>e.some(o=>o!=="")||t!=="0"||n.length!==r.length||n.some(o=>!r.includes(o)),Ml=(e,t,n)=>{if(!t)return;let r=Array.from(t.querySelectorAll(Nl));if(r.length===0){e.preventDefault();return}let o=r[0],a=r[r.length-1],l=document.activeElement;e.shiftKey&&(l===o||l===n)?(e.preventDefault(),a.focus()):!e.shiftKey&&(l===a||l===n)&&(e.preventDefault(),o.focus())},Wr=({labels:e,decision:t,rows:n,offer:r,onClose:o,onCommit:a})=>{let l=_l(),m=Or(null),c=Or(null),[i,g]=ct(""),[y,d]=ct({}),[R,u]=ct(""),[N]=ct(()=>(r.groups?.options??[]).filter(V=>V.selected).map(V=>String(V.id))),[x,v]=ct(N),[B,Z]=ct("0"),[O,$]=ct(!1),[te,X]=kl(e,t,n.length),J=t==="confirm",s=Ir(n),f=s.length>1;Rl(()=>(c.current?.focus(),document.body.classList.add("modal-open"),()=>document.body.classList.remove("modal-open")),[]);let A=V=>{if(V.key==="Escape"){V.preventDefault(),V.stopPropagation(),O||o();return}V.key==="Tab"&&Ml(V,m.current,c.current)},T=()=>{if(O)return;$(!0);let V=J&&!f;a({message:f?"":i,note:R,messages:f?Object.fromEntries(s.map(ge=>[ge.id,y[ge.id]??""])):null,groups:V&&r.groups?x.map(Number):null,roleid:V&&r.roles?Number(B):null})},q=Cl([i,R,...Object.values(y)],B,x,N);return se(cn,{children:[D("div",{className:"modal-backdrop show"}),D("div",{className:"modal show d-block enrol_apply-qview-sheet",role:"presentation",onMouseDown:V=>{V.target===V.currentTarget&&!O&&!q&&o()},children:D("div",{className:"modal-dialog modal-lg modal-dialog-scrollable",children:se("div",{className:"modal-content",role:"dialog","aria-modal":"true","aria-labelledby":`${l}-title`,tabIndex:-1,ref:m,onKeyDown:A,"data-region":"enrol_apply-sheet",children:[se("div",{className:"modal-header",children:[D("h5",{className:"modal-title",id:`${l}-title`,tabIndex:-1,ref:c,children:te}),D("button",{type:"button",className:"btn-close","aria-label":e.close,onClick:o,disabled:O})]}),se("div",{className:"modal-body",children:[D(Sl,{labels:e,decision:t,offer:r}),f?D(Fr,{labels:e,id:l,groups:s,approval:J,messages:y,onMessage:(V,ge)=>d(De=>({...De,[V]:ge}))}):se(cn,{children:[D(Vn,{labels:e,rows:n}),J?D(El,{id:l,offer:r,groups:x,setGroups:v,roleid:B,setRoleid:Z}):null,D(qr,{id:`${l}-message`,label:r.message.label,help:r.message.help,value:i,last:!1,onChange:g})]}),D(qr,{id:`${l}-note`,label:r.note.label,help:r.note.help,value:R,last:!0,onChange:u})]}),se("div",{className:"modal-footer",children:[D("button",{type:"button",className:"btn btn-secondary",onClick:o,disabled:O,children:e.back}),D("button",{type:"button",className:"btn "+(t==="cancel"?"btn-danger":"btn-primary"),onClick:T,disabled:O,children:X})]})]})})})]})};import{Fragment as Fn,jsx as Y,jsxs as Hn}from"react/jsx-runtime";var xl=["applicant","course","wait","group"],Pl=(e,t)=>e.filter(n=>!xl.includes(n.key)&&lt(t,n.key).trim()!=="").map(n=>({key:n.key,title:n.title,content:Y(xn,{html:lt(t,n.key)})})),Br=({labels:e,narrowed:t,viewonly:n})=>Hn(Fn,{children:[t?Y("p",{className:"enrol_apply-rview-narrowed",children:e.narrowed}):null,n?Y("div",{className:"alert alert-info",role:"status",children:e.viewonly}):null]}),Ll=({labels:e,row:t,column:n})=>n==="course"?Y(Lt,{labels:e,row:t}):Y(xn,{html:lt(t,n)}),Dl=({labels:e,row:t,shown:n})=>{let r=o=>n.some(a=>a.key===o);return Hn(Fn,{children:[r("course")?Y("div",{className:"enrol_apply-rview-card-line",children:Y(Lt,{labels:e,row:t})}):null,r("wait")?Y("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--open",dangerouslySetInnerHTML:{__html:lt(t,"wait")}}):null,r("group")&&lt(t,"group")!==""?Y("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",dangerouslySetInnerHTML:{__html:lt(t,"group")}}):null]})},$r=e=>{let{labels:t,list:n,shown:r,cards:o,narrow:a,selection:l}=e;return o?Y(ft,{labels:t,rows:n,single:a,selection:l,renderCard:m=>({head:Y(Pn,{labels:t,row:m}),lines:Y(Dl,{labels:t,row:m,shown:r}),fields:Pl(r,m)})}):Y(ht,{labels:t,columns:r,lead:"applicant",rows:n,widths:e.widths,sizing:on,sort:e.sort,direction:e.direction,selection:l,renderLead:m=>Y(Pn,{labels:t,row:m}),renderCell:(m,c)=>Y(Ll,{labels:t,row:m,column:c.key}),onSort:e.onSort,onWidth:e.onWidth,onWidthCommit:e.onWidthCommit})},Qr=(e,t,n,r,o)=>{if(t===null||!n)return null;let a=new Set(r.map(l=>l.method.id)).size;return Hn(Fn,{children:[Y(Ar,{labels:e,count:r.length,methods:a}),r.length>0?Y(Tr,{labels:e,count:r.length,methods:a,actions:t.actions,onDecide:o}):null]})},Ur=(e,t,n,r,o,a)=>t!==null&&n!==null&&r.length>0?Y(Wr,{labels:e,decision:n,rows:r,offer:t,onClose:o,onCommit:a}):null;import{Fragment as zr,jsx as Ye,jsxs as On}from"react/jsx-runtime";var Al=300,Tl=500,Kr="enrol_apply_queue_view",Vl={method:["applicant","wait","group","comment"],site:["applicant","course","wait","details"],mentees:["applicant","course","wait","comment"]},Il="method",Fl="course",Hl=(e,t)=>e.show===Ee?{...e,sort:"",direction:"asc",page:0,perpage:t[0]}:e,Gr=e=>e.scope!=="all"||e.search!==""||Object.entries(e.filters).some(([t,n])=>n!==""&&!(t===yt&&n===Pt)),Ol=e=>{let t=j(e).current,{labels:n,enrolid:r}=t,o=j(null),a=Gt(o),[l,m]=we(()=>zt(Kr)),[c]=we(()=>Zn(t)),i=j(c),[g,y]=we(c),[d,R]=we(c.search),[u,N]=we(null),[x,v]=we(!0),[B,Z]=we(!1),[O,$]=we(null),[te,X]=we(!0),[J,s]=we(!1),[f,A]=we({}),T=j(0),q=j(0),V=j(0),ge=j(Promise.resolve()),De=j(0),Ae=j(null),qe=j(null),he=j(null),ce=j(null),We=j(!1),ue=j(null),Be=j(null),Xe=j(null),ut=j(()=>{}),[Ot,Te]=we(()=>new Set),[xe,Ve]=we(null),ye=j(null),pe=At(w=>{i.current={...i.current,page:w},y(i.current),Jt(t,i.current,!1)},[t]),de=Er(pe),Je=At(w=>{if(q.current>0)return;let M=++T.current;Ae.current||(Ae.current=le("enrol_apply/queue:rows")),v(!0),fr(r,Hl(w,t.perpages)).then(E=>{M===T.current&&(We.current||(We.current=!0,A(Object.fromEntries(E.preference.widths.map(G=>[G.key,G.width])))),w.show!==Ee&&E.page!==i.current.page&&pe(E.page),N(E),Te(G=>{let Rn=new Set(E.rows.filter(kt=>kt.selectable).map(kt=>kt.userenrolmentid)),Kt=Array.from(G).filter(kt=>Rn.has(kt));return Kt.length===G.size?G:new Set(Kt)}),Z(!1),v(!1))}).catch(()=>{M===T.current&&(Z(!0),v(!1))})},[r,t,pe]),Pe=de.load,be=At(w=>{Je(w),w.show===Ee&&Pe(w)},[Je,Pe]),et=At(()=>{let w=++De.current;qe.current||(qe.current=le("enrol_apply/queue:summary")),X(!0),yr(r).then(M=>{w===De.current&&($(M),s(!1),X(!1))}).catch(()=>{w===De.current&&(s(!0),X(!1))})},[r]),K=At((w,M)=>{i.current={...i.current,...w},y(i.current),Te(new Set),Jt(t,i.current,M),be(i.current)},[be,t]);Rt(()=>{!x&&Ae.current&&(Ae.current(),Ae.current=null)},[x,u,B]),Rt(()=>{!te&&qe.current&&(qe.current(),qe.current=null)},[te,O,J]),Rt(()=>{Jt(t,i.current,!1),be(i.current),et()},[be,et,t]),Rt(()=>{let w=M=>{let E=Xn(M.state);E!==null&&(i.current=E,y(E),R(E.search),Te(new Set),be(E))};return window.addEventListener("popstate",w),()=>window.removeEventListener("popstate",w)},[be]),Rt(()=>()=>{he.current!==null&&window.clearTimeout(he.current),ce.current?.(),ut.current()},[]);let qt=w=>{m(w),Yt(Kr,w)},Re=g.show===Ee,tt=w=>{if(w===Ee){Re||K({show:Ee,sort:"",direction:"asc",page:0},!0);return}qt(w),Re&&K({show:"",sort:"",direction:"asc",page:0},!0)},me=()=>{he.current!==null&&(window.clearTimeout(he.current),he.current=null),ce.current?.(),ce.current=null},hn=w=>{R(w);let M=w.trim(),E=M.length>=t.searchmin?M:"";if(E===i.current.search){me();return}if(w===""){me(),K({search:"",page:0},!1);return}he.current!==null&&window.clearTimeout(he.current),ce.current||(ce.current=le("enrol_apply/queue:search")),he.current=window.setTimeout(()=>{he.current=null,K({search:E,page:0},!1),ce.current?.(),ce.current=null},Al)},_e=gr(u,t),{groupdefault:Wt,allcolumns:Ie,usedefault:$e,list:dt,decides:nt}=_e,pt=(w,M)=>{let E={...i.current.filters};M!==""?E[w]=M:w===yt&&Wt!==""?E[yt]=Pt:delete E[w],w===Fl&&delete E[Il],K({filters:E,page:0},!0)},Qe=()=>Wt!==""?{[yt]:Pt}:{},Ne=(w,M)=>{let E=le("enrol_apply/queue:preference"),G=M?++V.current:0;M&&(q.current+=1,T.current+=1);let Rn=ge.current.then(()=>br(r,w)).then(()=>!0,()=>!1);ge.current=Rn.then(Kt=>{q.current-=M?1:0,M&&G===V.current&&(Kt?Je(i.current):(Z(!0),v(!1))),E()})},Fe=Ie.filter(w=>!w.fixed&&w.active).map(w=>w.key),mt=w=>Object.entries(w).map(([M,E])=>({key:M,width:E})),Bt=(w,M)=>{let E=M?[...Fe,w]:Fe.filter(G=>G!==w);u&&N({...u,columns:u.columns.map(G=>G.key===w?{...G,active:M}:G),preference:{...u.preference,usedefault:!1,columns:E}}),Ne({usedefault:!1,columns:E,widths:mt(f)},!0)},fn=w=>{let M=new Set(w.columns);u&&N({...u,columns:u.columns.map(E=>E.fixed?E:{...E,active:M.has(E.key)||M.has("answers")&&E.key.startsWith("answer:")}),presets:u.presets.map(E=>({...E,active:E.name===w.name})),preference:{...u.preference,usedefault:!1,columns:w.columns}}),Ne({usedefault:!1,columns:w.columns,widths:mt(f)},!0)},$t=()=>{ue.current!==null&&(window.clearTimeout(ue.current),ue.current=null);let w=Xe.current;Xe.current=null,w!==null&&Ne({usedefault:$e,columns:$e?[]:Fe,widths:mt(w)},!1),Be.current?.(),Be.current=null};ut.current=$t;let vn=(w,M,E=!1)=>{let G={...f};if(M===null?delete G[w]:G[w]=M,A(G),Xe.current=G,!E){$t();return}ue.current!==null&&window.clearTimeout(ue.current),Be.current||(Be.current=le("enrol_apply/queue:width")),ue.current=window.setTimeout(()=>ut.current(),Tl)},yn=w=>{let M=u!==null&&u.sort===w&&u.direction==="asc"?"desc":"asc";K({sort:w,direction:M,page:0},!0)},bn=Ie.filter(w=>w.active),Qt=t.methods===null?[]:[{value:Ee,label:t.methods.label,icon:"queue"}],Ut={...n,...t.methods??{}},_t=l==="cards"||l==="auto"&&a;Rt(()=>{xe===null&&ye.current&&(ye.current.focus(),ye.current=null)},[xe]);let rt=t.decision,{chosen:Nt,selection:p}=hr(Ot,Te,_e,n),k=(w,M)=>{ye.current=M,Ve(w)},C=w=>{rt===null||xe===null||wr({action:Ct(t,i.current,!0),sesskey:rt.sesskey,decision:xe,userenrolments:Nt.map(M=>M.id),...w})},I=u===null?null:Ye($r,{labels:n,list:dt,shown:bn,cards:_t,narrow:a,widths:f,sort:u.sort,direction:u.direction,selection:p,onSort:yn,onWidth:vn,onWidthCommit:()=>ut.current()}),ne=Vl[t.kind].map(w=>({key:w,title:w==="applicant"?n.applicant:"",sortable:!1,default:!0,active:!0,fixed:w==="applicant"})),ke=On(zr,{children:[Ye(vt,{labels:n,loading:x,loaded:u!==null,error:B,total:_e.total,filtered:Gr(g),cards:_t,narrow:a,skeleton:{columns:ne,lead:"applicant",widths:f,sizing:on},dock:Qr(n,rt,nt,Nt,k),onRetry:()=>Je(i.current),children:I}),u!==null&&u.total>0?Ye(wt,{labels:n,page:g.page,perpage:g.perpage,perpages:t.perpages,total:u.total,shown:u.rows.length,narrow:a,onPage:w=>K({page:w},!0),onPerpage:w=>K({perpage:w,page:0},!0)}):null]});return On("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-queueview",children:[Ye(_r,{labels:n,kind:t.kind,summary:O,error:J,onRetry:et}),_e.notingroup?Ye("p",{className:"enrol_apply-rview-narrowed",children:n.notingroup}):On(zr,{children:[Ye(Br,{labels:n,narrowed:_e.narrowed,viewonly:_e.viewonly}),Ye(ur,{labels:n,narrow:a,query:g,rows:u,columns:Ie,presets:_e.presets,usedefault:$e,haswidths:Object.keys(f).length>0,view:l,extraViews:Qt,methods:Re?de.answer?.total??null:void 0,search:d,searchmin:t.searchmin,searching:x,tableurl:Ct(t,g,!1),reporturl:t.reporturl,onScope:w=>K({scope:w,page:0},!0),onSearch:hn,onFilter:pt,onClearFilters:()=>K({filters:Qe(),page:0},!0),onClearAll:()=>{R(""),me(),K({filters:Qe(),search:"",page:0},!0)},onColumn:Bt,onPreset:fn,onDefaultColumns:()=>{u&&N({...u,preference:{...u.preference,usedefault:!0,columns:[]}}),Ne({usedefault:!0,columns:[],widths:mt(f)},!0)},onResetWidths:()=>{A({}),Ne({usedefault:$e,columns:$e?[]:Fe,widths:[]},!1)},onView:tt}),Re?Ye(Lr,{labels:Ut,answer:de.answer,loading:de.loading,error:de.error,filtered:Gr(g),narrow:a,perpages:t.perpages,onSort:w=>K({sort:w,direction:Cr(de.answer,w),page:0},!0),onPage:w=>K({page:w},!0),onPerpage:w=>K({perpage:w,page:0},!0),onRetry:()=>Pe(i.current)}):ke]}),Ur(n,rt,xe,Nt,()=>Ve(null),C)]})},Yr=Ol;import{useCallback as Kn,useEffect as gn,useRef as H,useState as ve}from"react";import{useState as qn}from"react";import{Fragment as Bn,jsx as _,jsxs as ee}from"react/jsx-runtime";var Wn=8,jr=7,Tt=({label:e,value:t,sub:n,warn:r,link:o})=>ee("div",{className:"enrol_apply-rview-tile"+(r?" enrol_apply-rview-tile--warn":""),children:[_("div",{className:"enrol_apply-rview-tile-label",children:e}),_("div",{className:"enrol_apply-rview-tile-value",children:t}),_("div",{className:"enrol_apply-rview-tile-sub",children:n}),o??null]}),ql=({labels:e,ended:t})=>t>0?_(Tt,{label:e.ended,value:h(t),sub:e.endedsub}):null,Zr=({label:e,share:t,figure:n,warn:r})=>ee("div",{className:"enrol_apply-rview-hrow",role:"listitem",children:[_("span",{className:"enrol_apply-rview-hrow-label",title:e,children:e}),_("span",{className:"enrol_apply-rview-track","aria-hidden":"true",children:_("span",{className:"enrol_apply-rview-fill"+(r?" enrol_apply-rview-fill--late":""),style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),_("span",{className:"enrol_apply-rview-hrow-n",children:n})]}),Wl=({compact:e})=>ee("div",{"aria-hidden":"true",children:[_("div",{className:"enrol_apply-rview-band",children:Array.from({length:e?3:4},(t,n)=>ee("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"}),_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"})]},n))}),e?null:_("div",{className:"enrol_apply-rview-dist",children:[0,1].map(t=>ee("div",{className:"enrol_apply-rview-panel enrol_apply-rview-sk",children:[_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"}),_("span",{className:"enrol_apply-rview-skb"}),_("span",{className:"enrol_apply-rview-skb"}),_("span",{className:"enrol_apply-rview-skb"})]},t))})]}),Bl=({labels:e,bymethod:t,bygroup:n,methods:r})=>{let[o,a]=qn(r>1?"method":"group"),[l,m]=qn(!1),[c,i]=qn(""),g=o==="method"?t:n,y=Math.max(86400,...g.map(v=>v.median??0)),d=v=>_(Zr,{label:v.name,share:(v.median??0)/y,figure:`${v.median===null?"\u2013":He(e,v.median)} (${h(v.count)})`,warn:(v.median??0)>jr*86400},v.id),R=[...g].sort((v,B)=>B.count-v.count),u=o==="group"&&g.length>Wn,N=c.trim().toLocaleLowerCase(),x=[...g].filter(v=>N===""||v.name.toLocaleLowerCase().includes(N)).sort((v,B)=>(B.median??0)-(v.median??0));return ee("div",{className:"enrol_apply-rview-panel",children:[ee("div",{className:"enrol_apply-rview-panel-title",children:[_("span",{children:e.medianby}),r>1?_(Mt,{label:e.breakdown,small:!0,value:o,options:[{value:"method",label:e.bymethod},{value:"group",label:e.bygroup}],onChange:v=>a(v)}):_("span",{children:e.bygroup})]}),u?ee(Bn,{children:[_("div",{className:"enrol_apply-rview-note",children:b(e.topgroups,h(Wn))}),_("div",{role:"list",children:R.slice(0,Wn).map(d)}),_("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":l,onClick:()=>m(!l),children:l?e.hide:b(e.allgroups,h(g.length))}),l?ee(Bn,{children:[_("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:e.searchgroup,"aria-label":e.searchgroup,value:c,onChange:v=>i(v.target.value)}),_("div",{className:"enrol_apply-rview-scrolllist",role:"list",children:x.length?x.map(d):_("p",{className:"enrol_apply-rview-note",children:e.nogroupmatch})})]}):null]}):_("div",{role:"list",children:R.map(d)})]})},Xr=({labels:e,summary:t,loading:n,error:r,compactHint:o,measure:a,methods:l,queueurl:m,pendingstatus:c,onMeasure:i,onRetry:g})=>{let y=ee("div",{className:"enrol_apply-rview-bandhead",children:[_("span",{className:"enrol_apply-rview-bandtitle",children:e.turnaround}),_(Mt,{label:e.measure,small:!0,value:a,options:[{value:"first",label:e.measurefirst},{value:"resolution",label:e.measureresolution}],onChange:u=>i(u)})]}),d=r?_(Et,{labels:e,onRetry:g}):null,R;if(t===null&&d)R=d;else if(t===null)R=ee(Bn,{children:[_(Wl,{compact:o}),_("span",{className:"visually-hidden",role:"status",children:e.loadband})]});else{let u=t.measure==="resolution",N=t.median??null,x=t.p90??null,v=t.oldest??null,B=e.nothingopen;v!==null&&(B=b(e.oldest,He(e,v))+(t.late>0?" \xB7 "+b(e.late,h(t.late)):""));let Z=m===""?null:_("a",{className:"enrol_apply-rview-tile-link",href:u?m:`${m}&status=${c}`,children:e.openqueue}),O=Math.max(1,...t.buckets.map($=>$.count));R=ee("div",{className:"enrol_apply-rview-dim",children:[d,ee("div",{className:"enrol_apply-rview-band",children:[_(Tt,{label:u?e.medianresolution:e.medianfirst,value:N===null?"\u2013":He(e,N),sub:b(e.mediansub,h(t.decided))}),t.compact?null:_(Tt,{label:e.p90,value:x===null?"\u2013":He(e,x),sub:e.p90sub}),_(Tt,{label:e.open,value:h(t.open),sub:B,warn:t.late>0,link:Z}),_(Tt,{label:e.withoutperson,value:h(t.withoutperson),sub:e.withoutpersonsub}),_(ql,{labels:e,ended:t.ended})]}),t.compact?null:ee("div",{className:"enrol_apply-rview-dist",children:[ee("div",{className:"enrol_apply-rview-panel",children:[ee("div",{className:"enrol_apply-rview-panel-title",children:[_("span",{children:u?e.distresolution:e.distfirst}),_("span",{className:"enrol_apply-rview-note",children:b(e.decisions,h(t.decided))})]}),_("div",{role:"list",children:t.buckets.map(($,te)=>{let X=h($.todays??0),J=oe(e.bucket,{from:h($.fromdays),to:X});return te===0?J=b(e.bucketfirst,h($.todays??0)):($.todays??null)===null&&(J=b(e.bucketlast,h($.fromdays))),_(Zr,{label:J,share:$.count/O,figure:h($.count),warn:$.fromdays>=jr},$.fromdays)})})]}),_(Bl,{labels:e,bymethod:t.bymethod,bygroup:t.bygroup,methods:l})]})]})}return ee("section",{className:"enrol_apply-rview-region enrol_apply-rview-bandregion","aria-label":e.turnaround,"aria-busy":n,"data-region":"enrol_apply-band",children:[n&&t!==null?_("div",{className:"enrol_apply-rview-progress"}):null,y,R]})};var Jr=e=>e.facet!==""&&e.options.length>0,eo=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},to=e=>e.reduce((t,n)=>({...t,...eo(n)}),{}),$n=e=>{if(!e.applied)return"";let t=eo(e),n=t[`${e.name}_value`];if(n==null)return"";let r=Number(t[`${e.name}_operator`]??0);if(e.facet==="waited"){let o=Number(n)*Number(t[`${e.name}_unit`]??0)/86400;return r===2&&Number.isFinite(o)?String(o):""}return e.facet==="decider"?r===3?String(n):"":String(n)},no=(e,t,n)=>{let r=Qn(e,t);return t.facet==="waited"?(r[`${t.name}_operator`]=n===""?0:2,r[`${t.name}_value`]=n===""?0:Number(n),r[`${t.name}_unit`]=86400):t.facet==="decider"?(r[`${t.name}_operator`]=n===""?0:3,r[`${t.name}_value`]=n):(r[`${t.name}_operator`]=n===""?0:1,r[`${t.name}_value`]=n),r},Qn=(e,t)=>{let n={...e};for(let r of Object.keys(n))r.startsWith(`${t.name}_`)&&delete n[r];return n},ro=e=>{let t=$n(e);return e.facet===""||t===""?"":e.options.find(n=>n.value===t)?.label??(e.facet==="decider"?t:"")};import{jsx as oo,jsxs as zl}from"react/jsx-runtime";var $l=["auto","table","cards"],lo=(e,t)=>t.facet==="waited"?e.waitedmore:t.facet==="decider"?e.decidedby:t.title,Ql=(e,t)=>{switch(t){case"decisions":return e.presetdecisions;case"answers":return e.presetanswers;case"groups":return e.presetgroups;default:return t}},Ul=(e,t,n)=>{let r={measure:e};return t!=="all"&&(r.scope=t),n!==""&&(r.search=n),encodeURIComponent(JSON.stringify(r))},Kl=(e,t)=>({name:t.name,title:lo(e,t),options:t.options,groupings:t.groupings,find:t.facet==="decider"?{label:e.searchdeciders,nomatch:e.nodecidermatch}:{label:e.searchgroups,nomatch:e.nogroupmatch}}),Gl=(e,t)=>{let n=ro(t),r=n!==""?lo(e,t):t.title;return{key:t.name,text:n===""?r:oe(e.filterchip,{title:r,value:n})}},ao=e=>{let{labels:t,filters:n}=e,r=e.measure==="resolution"?"submission:resolutiontime":"submission:waittime",o=d=>Jr(d)&&(d.facet!=="waited"||d.name===r),a=n.filter(o),l=n.filter(d=>!o(d)),m=d=>n.find(R=>R.name===d),c=e.downloadurl!==""&&e.formats.length>0,i=Ul(e.measure,e.scope,e.appliedsearch),g=c?e.formats.map(d=>({key:d.value,label:d.label,href:`${e.downloadurl}&parameters=${i}&download=${encodeURIComponent(d.value)}`})):[],y=e.presets.map(d=>({name:d.name,label:Ql(t,d.name),active:d.active}));return oo(nn,{labels:t,narrow:e.narrow,scopes:[{value:"all",label:t.all},{value:"awaiting",label:t.awaiting},{value:"decided",label:t.decided}],scope:e.scope,total:e.total,facets:a.map(d=>Kl(t,d)),values:Object.fromEntries(a.map(d=>[d.name,$n(d)])),panelnote:l.length>0?zl("p",{className:"enrol_apply-rview-note",children:[t.morefiltershelp," ",oo("a",{href:e.tableurl,children:t.morefilters})]}):null,chips:n.filter(d=>d.applied).map(d=>Gl(t,d)),columns:e.columns,sets:y,usedefault:e.usedefault,haswidths:e.haswidths,view:e.view,views:$l,tableurl:e.tableurl,downloads:g,search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:d=>e.onScope(d),onSearch:e.onSearch,onFacet:(d,R)=>{let u=m(d);u&&e.onFilter(u,R)},onRemoveChip:d=>{let R=m(d);R&&e.onRemoveFilter(R)},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:d=>{let R=e.presets.find(u=>u.name===d);R&&e.onPreset(R)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{Fragment as ta,jsx as un}from"react/jsx-runtime";var Yl=["outcome","wait","decided","group"],jl={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},Zl=180,Xl={applicant:200,submitted:104,decided:104},Jl=80,ea=800,dn=gt(jl,Zl,Xl,Jl,ea),Me=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",pn=(e,t)=>pr(t,Yl.includes(e)),Vt=({column:e,html:t})=>un(rn,{parts:pn(e,t)}),mn=({row:e,label:t})=>e.reviewurl===""?null:un("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:e.reviewurl,children:t}),wn=({row:e,identity:t})=>un(ta,{children:t.map(n=>{let r=Me(e,n.key);return r===""?null:un("span",{className:"enrol_apply-rview-sub",title:jt(r),dangerouslySetInnerHTML:{__html:r}},n.key)})});import{Fragment as so,jsx as ie,jsxs as Ft}from"react/jsx-runtime";var na=["applicant","outcome","submitted","wait","decided","group","method"],It=({row:e,column:t})=>{let n=pn(t,Me(e,t))[0]??"";return n===""?null:ie("span",{className:"enrol_apply-rview-inline",dangerouslySetInnerHTML:{__html:n}})},ra=(e,t,n,r)=>{let o=l=>t.some(m=>m.key===l),a=t.filter(l=>!na.includes(l.key)&&Me(r,l.key).trim()!=="");return{head:Ft(so,{children:[Ft("div",{className:"enrol_apply-rview-card-who",children:[ie("span",{className:"enrol_apply-rview-card-name",dangerouslySetInnerHTML:{__html:Me(r,"applicant")}}),o("outcome")?ie(It,{row:r,column:"outcome"}):null,ie(wn,{row:r,identity:n})]}),ie(mn,{row:r,label:e.review})]}),lines:Ft(so,{children:[Ft("div",{className:"enrol_apply-rview-card-line"+(r.open?" enrol_apply-rview-card-line--open":""),children:[o("wait")?ie(It,{row:r,column:"wait"}):null,o("wait")&&o("submitted")?ie("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("submitted")?ie(It,{row:r,column:"submitted"}):null]}),o("decided")?ie("div",{className:"enrol_apply-rview-card-line",children:pn("decided",Me(r,"decided")).map((l,m)=>ie("span",{className:"enrol_apply-rview-inline",dangerouslySetInnerHTML:{__html:l}},m))}):null,o("group")||o("method")?Ft("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",children:[o("group")?ie(It,{row:r,column:"group"}):null,o("group")&&o("method")&&Me(r,"group")!==""?ie("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("method")?ie(It,{row:r,column:"method"}):null]}):null]}),fields:a.map(l=>({key:l.key,title:l.title,content:ie(Vt,{column:l.key,html:Me(r,l.key)})}))}},io=({labels:e,columns:t,identity:n,rows:r,single:o})=>ie(ft,{labels:e,rows:r,single:o,renderCard:a=>ra(e,t,n,a)});import{Fragment as la,jsx as je,jsxs as Un}from"react/jsx-runtime";var oa=({row:e,longest:t})=>!e.open&&!e.decidedbyperson?null:je("span",{className:"enrol_apply-rview-waitbar"+(e.open?" enrol_apply-rview-waitbar--open":""),"aria-hidden":"true",children:je("span",{style:{width:`${Math.min(100,Math.round(e.wait/t*100))}%`}})}),co=({labels:e,columns:t,identity:n,rows:r,widths:o,sort:a,direction:l,onSort:m,onWidth:c,onWidthCommit:i})=>{let g=Math.max(86400,...r.filter(y=>y.open||y.decidedbyperson).map(y=>y.wait));return je(ht,{labels:e,columns:t,lead:"applicant",rows:r,widths:o,sizing:dn,sort:a,direction:l,renderLead:(y,d)=>Un("div",{className:"enrol_apply-rview-applicant",children:[Un("div",{className:"enrol_apply-rview-applicant-text",children:[je(Vt,{column:d.key,html:Me(y,d.key)}),je(wn,{row:y,identity:n})]}),je(mn,{row:y,label:e.review})]}),renderCell:(y,d)=>Un(la,{children:[je(Vt,{column:d.key,html:Me(y,d.key)}),d.key==="wait"?je(oa,{row:y,longest:g}):null]}),onSort:m,onWidth:c,onWidthCommit:i})};import{fetchOne as Ht}from"@moodle/lms/core/ajax";var uo=(e,t,n)=>Ht({methodname:"enrol_apply_report_rows",args:{enrolid:e,...t,facets:n}}),po=(e,t,n,r)=>Ht({methodname:"enrol_apply_report_summary",args:{enrolid:e,measure:t,scope:n,search:r}}),mo=(e,t)=>Ht({methodname:"enrol_apply_set_report_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}}),wo=(e,t,n)=>Ht({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:JSON.stringify({measure:t}),values:JSON.stringify(n)}}),go=(e,t)=>Ht({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:JSON.stringify({measure:t})}});import{Fragment as ua,jsx as Ze,jsxs as Gn}from"react/jsx-runtime";var aa=300,sa=500,ho="enrol_apply_report_view",ia=["applicant","outcome","submitted","wait","decided","group"],ca=e=>{let{labels:t,enrolid:n,reportid:r}=e,o=H(null),a=Gt(o),[l,m]=ve(()=>zt(ho)),c={measure:e.measure,scope:"all",search:"",page:0,perpage:e.perpage,sort:"",direction:"desc"},i=H(c),[g,y]=ve(c),[d,R]=ve(""),[u,N]=ve(null),[x,v]=ve(!0),[B,Z]=ve(!1),[O,$]=ve(null),[te,X]=ve(!0),[J,s]=ve(!1),[f,A]=ve(!1),T=H(0),q=H(0),V=H(Promise.resolve()),ge=H(null),De=H(!1),Ae=H(0),qe=H(0),he=H(Promise.resolve()),ce=H(!1),We=H(!1),[ue,Be]=ve({}),[Xe,ut]=ve({}),Ot=p=>p||f,Te=H(0),xe=H(0),Ve=H(null),ye=H(null),pe=H(null),de=H(null),Je=H(!1),Pe=H(null),be=H(null),et=H(null),K=H(()=>{}),qt=()=>{Te.current+=1,ce.current=ce.current||Ve.current!==null},Re=Kn((p,k)=>{if(ce.current=ce.current||k,T.current>0||Ae.current>0)return;let C=ce.current,I=++Te.current;Ve.current||(Ve.current=le("enrol_apply/report:rows")),v(!0),uo(n,p,C).then(ne=>{I===Te.current&&(ce.current=!1,ge.current=null,De.current=!1,ne.counted&&ut(Object.fromEntries(ne.filters.map(ke=>[ke.name,ke]))),Je.current||(Je.current=!0,Be(Object.fromEntries(ne.preference.widths.map(ke=>[ke.key,ke.width])))),ne.page!==i.current.page&&(i.current={...i.current,page:ne.page},y(i.current)),N(ne),Z(!1),v(!1))}).catch(()=>{I===Te.current&&(Z(!0),v(!1))})},[n]),tt=Kn(p=>{if(T.current>0){We.current=!0;return}We.current=!1;let k=++xe.current;ye.current||(ye.current=le("enrol_apply/report:band")),X(!0),po(n,p.measure,p.scope,p.search).then(C=>{k===xe.current&&($(C),s(!1),X(!1))}).catch(()=>{k===xe.current&&(s(!0),X(!1))})},[n]),me=Kn((p,k,C)=>{i.current={...i.current,...p},y(i.current),k&&Re(i.current,C),C&&tt(i.current)},[Re,tt]);gn(()=>{!x&&Ve.current&&(Ve.current(),Ve.current=null)},[x,u,B]),gn(()=>{!te&&ye.current&&(ye.current(),ye.current=null)},[te,O,J]),gn(()=>{Re(i.current,!0),tt(i.current)},[Re,tt]),gn(()=>()=>{pe.current!==null&&window.clearTimeout(pe.current),de.current?.(),K.current()},[]);let hn=p=>{m(p),Yt(ho,p)},_e=()=>{pe.current!==null&&(window.clearTimeout(pe.current),pe.current=null),de.current?.(),de.current=null},Wt=p=>{R(p);let k=p.trim(),C=k.length>=e.searchmin?k:"";if(C===i.current.search){_e();return}if(p===""){_e(),me({search:"",page:0},!0,!0);return}pe.current!==null&&window.clearTimeout(pe.current),de.current||(de.current=le("enrol_apply/report:search")),pe.current=window.setTimeout(()=>{pe.current=null,me({search:C,page:0},!0,!0),de.current?.(),de.current=null},aa)},Ie=p=>{let k=p(ge.current??to(dt)),C=le("enrol_apply/report:filters"),I=++q.current;ge.current=k,T.current+=1,A(!0),qt(),xe.current+=1,We.current=We.current||ye.current!==null,V.current=V.current.then(()=>{if(I!==q.current)return!0;let ne=i.current.measure;return Object.keys(k).length>0?wo(r,ne,k):go(r,ne)}).then(()=>!0,()=>!1).then(ne=>{T.current-=1,I===q.current&&(De.current=!ne,A(!1),ne?me({page:0},!0,!0):(Z(!0),v(!1),s(ke=>ke||We.current),X(!1))),C()})},$e=p=>{De.current?Ie(k=>k):p()},dt=(u?.filters??[]).map(p=>Xe[p.name]?{...p,options:Xe[p.name].options,groupings:Xe[p.name].groupings}:p),nt=u?.columns??[],pt=nt.filter(p=>!p.fixed&&p.active).map(p=>p.key),Qe=u?.preference.usedefault??!0,Ne=(p,k)=>{let C=le("enrol_apply/report:preference"),I=k?++qe.current:0;k&&(Ae.current+=1,qt());let ne=he.current.then(()=>mo(n,p)).then(()=>!0,()=>!1);he.current=ne.then(ke=>{Ae.current-=k?1:0,k&&I===qe.current&&(ke?Re(i.current,!1):(Z(!0),v(!1))),C()})},Fe=p=>Object.entries(p).map(([k,C])=>({key:k,width:C})),mt=(p,k)=>{let C=k?[...pt,p]:pt.filter(I=>I!==p);u&&N({...u,columns:u.columns.map(I=>I.key===p?{...I,active:k}:I),preference:{...u.preference,usedefault:!1,columns:C}}),Ne({usedefault:!1,columns:C,widths:Fe(ue)},!0)},Bt=()=>{Pe.current!==null&&(window.clearTimeout(Pe.current),Pe.current=null);let p=et.current;et.current=null,p!==null&&Ne({usedefault:Qe,columns:Qe?[]:pt,widths:Fe(p)},!1),be.current?.(),be.current=null};K.current=Bt;let fn=(p,k,C=!1)=>{let I={...ue};if(k===null?delete I[p]:I[p]=k,Be(I),et.current=I,!C){Bt();return}Pe.current!==null&&window.clearTimeout(Pe.current),be.current||(be.current=le("enrol_apply/report:width")),Pe.current=window.setTimeout(()=>K.current(),sa)},$t=p=>{let k=new Set(p.columns);u&&N({...u,columns:u.columns.map(C=>C.fixed?C:{...C,active:k.has(C.key)||k.has("answers")&&C.key.startsWith("answer:")}),presets:u.presets.map(C=>({...C,active:C.name===p.name})),preference:{...u.preference,usedefault:!1,columns:p.columns}}),Ne({usedefault:!1,columns:p.columns,widths:Fe(ue)},!0)},vn=p=>{let C=(u?.sort??"")===p&&u?.direction==="asc"?"desc":"asc";me({sort:p,direction:C,page:0},!0,!1)},yn=p=>{let k=i.current,C=nt.some(I=>I.key==="wait"&&I.active);me({measure:p},k.scope!=="all"||k.sort==="wait"||C,!0)},bn=dt.some(p=>p.applied)||g.search!==""||g.scope!=="all",Qt=nt.filter(p=>p.key.startsWith("identity:")),Ut=nt.filter(p=>p.key==="applicant"||!p.fixed&&p.active),_t=l==="cards"||l==="auto"&&a,rt=null;u!==null&&(rt=_t?Ze(io,{labels:t,columns:Ut,identity:Qt,rows:u.rows,single:a}):Ze(co,{labels:t,columns:Ut,identity:Qt,rows:u.rows,widths:ue,sort:u.sort,direction:u.direction,onSort:vn,onWidth:fn,onWidthCommit:()=>K.current()}));let Nt=ia.map(p=>({key:p,title:p==="applicant"?t.applicant:"",sortable:!1,default:!0,active:!0,fixed:p==="applicant"}));return Gn("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-reportview",children:[u?.narrowed?Ze("p",{className:"enrol_apply-rview-narrowed",children:t.narrowed}):null,Ze(Xr,{labels:t,summary:O,loading:Ot(te),error:J,compactHint:u?.narrowed??!1,measure:g.measure,methods:e.methods,queueurl:e.queueurl,pendingstatus:e.pendingstatus,onMeasure:yn,onRetry:()=>$e(()=>tt(i.current))}),Ze(ao,{labels:t,narrow:a,scope:g.scope,total:u===null?null:u.total,filters:dt,columns:nt.filter(p=>!p.key.startsWith("identity:")||p.active),presets:u?.presets??[],usedefault:Qe,haswidths:Object.keys(ue).length>0,view:l,measure:g.measure,search:d,appliedsearch:g.search,searchmin:e.searchmin,searching:x,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,onScope:p=>me({scope:p,page:0},!0,!0),onSearch:Wt,onFilter:(p,k)=>Ie(C=>no(C,p,k)),onRemoveFilter:p=>Ie(k=>Qn(k,p)),onClearFilters:()=>Ie(()=>({})),onClearAll:()=>{R(""),_e(),i.current={...i.current,search:""},ge.current!==null||dt.some(p=>p.applied)?Ie(()=>({})):me({page:0},!0,!0)},onColumn:mt,onPreset:$t,onDefaultColumns:()=>{u&&N({...u,preference:{...u.preference,usedefault:!0,columns:[]}}),Ne({usedefault:!0,columns:[],widths:Fe(ue)},!0)},onResetWidths:()=>{Be({}),Ne({usedefault:Qe,columns:Qe?[]:pt,widths:[]},!1)},onView:hn}),Ze(vt,{labels:t,loading:Ot(x),loaded:u!==null,error:B,total:u?.total??0,filtered:bn,cards:_t,narrow:a,skeleton:{columns:Nt,lead:"applicant",widths:ue,sizing:dn},onRetry:()=>$e(()=>Re(i.current,!0)),children:rt}),u!==null&&u.total>0?Ze(wt,{labels:t,page:g.page,perpage:g.perpage,perpages:e.perpages,total:u.total,shown:u.rows.length,narrow:a,onPage:p=>me({page:p},!0,!1),onPerpage:p=>me({perpage:p,page:0},!0,!1)}):null,e.retention!==""?Gn("p",{className:"enrol_apply-rview-retention","data-region":"enrol_apply-retention",children:[e.retention,e.retentionurl!==""?Gn(ua,{children:[" ",Ze("a",{href:e.retentionurl,children:t.retentionchange})]}):null]}):null]})},fo=ca;import{jsx as vo}from"react/jsx-runtime";var da=e=>e.mount===void 0||e.mount==="report"?vo(fo,{...e}):e.mount==="queue"?vo(Yr,{...e}):null,lc=da;export{lc as default};
/**
 * The narrow step and the reader's view choice, shared by every view of the data report.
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
 * What a cell holds is the view's: `renderLead` draws the lead column's cell, `renderCell` every other.
 * A view that selects rows passes a selection, whose boxes lead the lead column's heading and cells,
 * each in a label of its own (visually hidden text) so it is named the way a form control is; a view
 * without one draws none.
 *
 * Strings read from the view's labels: grid, caption, resize.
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
 * read says so with a retry, above the old rows when there are some. No rows is the empty state, worded
 * for a filtered view or an empty one. The rows themselves (the view's grid or cards) are the children;
 * a dock the view keeps under them (a queue's decision bar) follows the region.
 *
 * Strings read from the view's labels: caption, loading, loaderror, retry, empty, nomatch, nomatchhelp,
 * scrollhint.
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
 * back to its button; leaving it empty closes it too; the eraser clears the text and keeps it open. The
 * text in force shows as a chip only while the field is closed, so it is never said twice.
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

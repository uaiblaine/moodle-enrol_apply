import{useCallback as It,useEffect as mt,useRef as Y,useState as ye}from"react";import{useEffect as Eo,useLayoutEffect as Co,useState as Xn}from"react";var Mo=576,Yt=e=>{let[t,n]=Xn(!1);return Eo(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let o=new ResizeObserver(a=>{let l=a[0]?.contentRect.width??r.clientWidth;n(l>0&&l<Mo)});return o.observe(r),()=>o.disconnect()},[e]),t},Jn=(e,t)=>{let[n,r]=Xn(!1);return Co(()=>{let o=e.current;if(!o)return;let a=()=>r(o.scrollWidth>o.clientWidth+1);if(a(),typeof ResizeObserver>"u")return;let l=new ResizeObserver(a);return l.observe(o),t.current&&l.observe(t.current),()=>l.disconnect()},[e,t]),n},Zt=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},Xt=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as xo}from"react";var R=(e,t)=>(e||"").split("{$a}").join(t),se=(e,t)=>Object.entries(t).reduce((n,[r,o])=>n.split(`{$a->${r}}`).join(o),e||""),er=(e,t,n,r)=>R(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r),v=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}},We=(e,t)=>{let n=Math.max(0,t);if(n<3600)return R(e.waitminutes,v(Math.max(1,Math.round(n/60))));if(n<86400)return R(e.waithours,v(Math.round(n/3600)));let r=Math.floor(n/86400),o=Math.round((n-r*86400)/3600);return o===24&&(r++,o=0),o>0&&r<10?se(e.waitdayshours,{days:v(r),hours:v(o)}):R(e.waitdays,v(r))},Jt=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as qe,jsxs as kn}from"react/jsx-runtime";var Po=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),vt=({labels:e,page:t,perpage:n,perpages:r,total:o,shown:a,narrow:l,onPage:u,onPerpage:i})=>{let s=xo(),w=Math.max(1,Math.ceil(o/n)),b=t+1,p=o>0?t*n+1:0,_=o>0?p+a-1:0,c=[];if(l)c=[qe("span",{className:"enrol_apply-rview-pager-gap",children:se(e.pageof,{page:v(b),pages:v(w)})},"of")];else{let k=Po(b,w);k.forEach((M,y)=>{y>0&&M-k[y-1]>1&&c.push(qe("span",{className:"enrol_apply-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${M}`)),c.push(qe("button",{type:"button","aria-current":M===b?"page":void 0,onClick:()=>u(M-1),children:v(M)},M))})}return kn("div",{className:"enrol_apply-rview-foot",children:[qe("span",{className:"enrol_apply-rview-num","data-region":"enrol_apply-range",children:se(e.range,{from:v(p),to:v(_),total:v(o)})}),w>1?kn("nav",{className:"enrol_apply-rview-pager","aria-label":e.pages,children:[qe("button",{type:"button",disabled:b===1,onClick:()=>u(t-1),children:e.previous}),c,qe("button",{type:"button",disabled:b===w,onClick:()=>u(t+1),children:e.next})]}):null,kn("span",{className:"enrol_apply-rview-perpage",children:[qe("label",{htmlFor:s,children:e.perpage}),qe("select",{id:s,className:"form-select form-select-sm",value:n,onChange:k=>i(Number(k.target.value)),children:r.map(k=>qe("option",{value:k,children:v(k)},k))})]})]})};var ne=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as Fo}from"react";import{useEffect as Lo,useRef as tn}from"react";var yt=(e,t,n,r,o)=>({defaultWidth:a=>e[a]??t,minimumWidth:a=>n[a]??r,maximum:o}),xe=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{Fragment as Vo,jsx as D,jsxs as Ve}from"react/jsx-runtime";var en=16,Do={ascending:"\u25B2",descending:"\u25BC",none:""},Ao=(e,t)=>e?t==="asc"?"ascending":"descending":"none",tr=(e,t,n)=>t===e.length-1?void 0:{width:`${n}px`},To=({selection:e,rows:t})=>{let n=tn(null),r=t.filter(l=>!e.locked.has(l.id)),o=r.filter(l=>e.selected.has(l.id)).length,a=r.length>0&&o===r.length;return Lo(()=>{n.current&&(n.current.indeterminate=o>0&&!a)},[o,a]),Ve("label",{className:"enrol_apply-rview-pickwrap",children:[D("input",{ref:n,type:"checkbox",className:"enrol_apply-rview-pick",checked:a,disabled:r.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),D("span",{className:"visually-hidden",children:e.pagelabel})]})},Sn=({selection:e,row:t})=>e.locked.has(t.id)?D("span",{className:"enrol_apply-rview-pickwrap enrol_apply-rview-pick--none"}):Ve("label",{className:"enrol_apply-rview-pickwrap",children:[D("input",{type:"checkbox",className:"enrol_apply-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),D("span",{className:"visually-hidden",children:e.label(t)})]}),bt=({labels:e,columns:t,lead:n,rows:r,widths:o,sizing:a,sort:l,direction:u,selection:i,renderLead:s,renderCell:w,onSort:b,onWidth:p,onWidthCommit:_})=>{let c=tn(null),k=tn(null),M=tn(null),y=Jn(c,k),O=t.reduce((g,h)=>g+xe(a,o,h.key),0),Z=t[t.length-1]?.key,K=g=>{g.currentTarget.classList.toggle("is-scrolled",g.currentTarget.scrollLeft>0)},F=(g,h)=>{let L=k.current?.querySelector(`col[data-col="${CSS.escape(g)}"]`);!L||!k.current||(g!==Z&&(L.style.width=`${h}px`),k.current.style.width=`${O-xe(a,o,g)+h}px`)},de=(g,h)=>Math.round(Math.min(a.maximum,Math.max(a.minimumWidth(g),h))),G=g=>g===Z&&c.current?Math.max(0,c.current.clientWidth-O):0,X=(g,h,L,W)=>L>0&&(W<0||h+L>=a.maximum)||W===0?h:de(g,h+L+W),pe=(g,h)=>{if(g.button!==0)return;g.preventDefault(),g.currentTarget.setPointerCapture(g.pointerId),g.currentTarget.classList.add("is-active");let L=xe(a,o,h);M.current={key:h,x:g.clientX,width:L,now:L,spare:G(h)}},f=g=>{let h=M.current;if(!h)return;let L=document.documentElement.dir==="rtl",W=(g.clientX-h.x)*(L?-1:1),J=X(h.key,h.width,h.spare,W);J!==h.now&&(F(h.key,J),h.now=J)},V=g=>{let h=M.current;M.current=null,g.currentTarget.classList.remove("is-active"),h&&h.now!==h.width&&p(h.key,h.now)},Q=(g,h)=>{let L=document.documentElement.dir==="rtl",W=0;if(g.key==="ArrowRight")W=L?-en:en;else if(g.key==="ArrowLeft")W=L?en:-en;else if(g.key==="Home"){g.preventDefault(),p(h,null,!0);return}if(W===0)return;g.preventDefault();let J=X(h,xe(a,o,h),G(h),W);J!==xe(a,o,h)&&p(h,J,!0)};return Ve(Vo,{children:[D("div",{className:"enrol_apply-rview-gridframe",ref:c,tabIndex:0,role:"region","aria-label":y?e.grid:e.caption,onScroll:K,children:Ve("table",{className:"enrol_apply-rview-grid",ref:k,style:{width:`${O}px`},children:[D("caption",{className:"visually-hidden",children:e.caption}),D("colgroup",{children:t.map((g,h)=>D("col",{"data-col":g.key,style:tr(t,h,xe(a,o,g.key))},g.key))}),D("thead",{children:D("tr",{children:t.map(g=>{let h=Ao(l===g.key,u),L=D("span",{className:"enrol_apply-rview-th-title",children:g.title}),W=g.sortable?Ve("button",{type:"button",className:"enrol_apply-rview-sortbtn",onClick:()=>b(g.key),children:[L,D("span",{className:"enrol_apply-rview-arrow","aria-hidden":"true",children:Do[h]})]}):D("span",{className:"enrol_apply-rview-plain",children:L});return Ve("th",{scope:"col",className:g.key===n?"enrol_apply-rview-fixed":void 0,"aria-sort":g.sortable?h:void 0,title:g.title,"data-column":g.key,children:[i&&g.key===n?Ve("div",{className:"enrol_apply-rview-lead",children:[D(To,{selection:i,rows:r}),W]}):W,D("span",{className:"enrol_apply-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":R(e.resize,g.title),"aria-valuemin":a.minimumWidth(g.key),"aria-valuemax":a.maximum,"aria-valuenow":xe(a,o,g.key),tabIndex:0,onPointerDown:J=>pe(J,g.key),onPointerMove:f,onPointerUp:V,onPointerCancel:V,onDoubleClick:()=>{xe(a,o,g.key)!==a.defaultWidth(g.key)&&p(g.key,null)},onKeyDown:J=>Q(J,g.key),onBlur:_})]},g.key)})})}),D("tbody",{children:r.map(g=>D("tr",{"data-record":g.id,className:i?.selected.has(g.id)?"enrol_apply-rview-row--selected":void 0,children:t.map(h=>h.key===n?D("th",{scope:"row",className:"enrol_apply-rview-fixed",children:i?Ve("div",{className:"enrol_apply-rview-lead",children:[D(Sn,{selection:i,row:g}),s(g,h)]}):s(g,h)},h.key):D("td",{children:w(g,h)},h.key))},g.id))})]})}),Ve("p",{className:"enrol_apply-rview-hint",children:[y?`${e.scrollhint} `:null,e.resizehint]})]})},nr=({columns:e,lead:t,widths:n,sizing:r})=>{let o=e.reduce((l,u)=>l+xe(r,n,u.key),0),a=["enrol_apply-rview-skb--w80","enrol_apply-rview-skb--w60","enrol_apply-rview-skb--w40"];return D("div",{className:"enrol_apply-rview-gridframe","aria-hidden":"true",children:Ve("table",{className:"enrol_apply-rview-grid",style:{width:`${o}px`},children:[D("colgroup",{children:e.map((l,u)=>D("col",{style:tr(e,u,xe(r,n,l.key))},l.key))}),D("thead",{children:D("tr",{children:e.map(l=>D("th",{className:l.key===t?"enrol_apply-rview-fixed":void 0,children:D("span",{className:"enrol_apply-rview-plain",children:D("span",{className:"enrol_apply-rview-th-title",children:l.title})})},l.key))})}),D("tbody",{children:Array.from({length:8},(l,u)=>D("tr",{className:"enrol_apply-rview-sk",children:e.map((i,s)=>D("td",{className:i.key===t?"enrol_apply-rview-fixed":void 0,children:D("span",{className:"enrol_apply-rview-skb "+a[(u+s)%3]})},i.key))},u))})]})})};import{jsx as _e,jsxs as Mt}from"react/jsx-runtime";var Io=({labels:e,row:t,single:n,selection:r,renderCard:o})=>{let[a,l]=Fo(!1),u=o(t),i=!n||a,s=r?.selected.has(t.id)??!1;return Mt("article",{className:"enrol_apply-rview-card"+(s?" enrol_apply-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Mt("div",{className:"enrol_apply-rview-card-l1",children:[r?_e(Sn,{selection:r,row:t}):null,u.head]}),u.lines,u.fields.length>0?Mt("div",{className:"enrol_apply-rview-card-more",children:[n?_e("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":a,onClick:()=>l(!a),children:a?e.less:e.more}):null,i?_e("dl",{className:"enrol_apply-rview-card-list",children:u.fields.map(w=>Mt("div",{className:"enrol_apply-rview-card-item",children:[_e("dt",{children:w.title}),_e("dd",{children:w.content})]},w.key))}):null]}):null]})},Rt=({labels:e,rows:t,single:n,selection:r,renderCard:o})=>_e("div",{className:"enrol_apply-rview-cards"+(n?" enrol_apply-rview-cards--single":""),role:"list",children:t.map(a=>_e(Io,{labels:e,row:a,single:n,selection:r,renderCard:o},a.id))}),rr=({single:e})=>_e("div",{className:"enrol_apply-rview-cards"+(e?" enrol_apply-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Mt("div",{className:"enrol_apply-rview-card enrol_apply-rview-sk",children:[_e("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),_e("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"}),_e("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),_e("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"})]},n))});import{Fragment as or,jsx as Be,jsxs as _t}from"react/jsx-runtime";var xt=({labels:e,onRetry:t})=>_t("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",Be("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:t,children:e.retry})]}),Oo=({labels:e,loaded:t,error:n,total:r,filtered:o,cards:a,narrow:l,skeleton:u,children:i,onRetry:s})=>{let w=Be(xt,{labels:e,onRetry:s});return n&&(!t||r===0)?w:t?r===0?_t("div",{className:"enrol_apply-rview-empty",children:[Be("p",{className:"enrol_apply-rview-empty-title",children:o?e.nomatch:e.empty}),o?Be("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]}):_t("div",{className:"enrol_apply-rview-dim",children:[n?w:null,i]}):_t(or,{children:[a?Be(rr,{single:l}):Be(nr,{...u}),Be("span",{className:"visually-hidden",role:"status",children:e.loading})]})},Nt=e=>_t(or,{children:[_t("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?Be("div",{className:"enrol_apply-rview-progress"}):null,Be(Oo,{...e})]}),e.dock??null]});var Ho="table",Pe="methods",En="enrolApplyQueue",Wo=e=>e.sort===""?!0:e.show===Pe?e.sort==="awaiting"&&e.direction==="desc":e.sort==="wait"&&e.direction==="asc",qo=(e,t,n)=>{let r=[];return t.scope!=="all"&&r.push(["status",String(t.scope==="pending"?e.statuses.pending:e.statuses.deferred)]),t.search!==""&&r.push(["search",t.search]),Object.keys(t.filters).sort().forEach(o=>{t.filters[o]!==""&&r.push([o,t.filters[o]])}),n?(t.show===Pe&&r.push(["show",Pe]),Wo(t)||r.push(["sort",t.sort],["dir",t.direction]),t.page>0&&r.push(["page",String(t.page)]),t.perpage!==e.perpage&&r.push(["perpage",String(t.perpage)])):r.push(["view",Ho]),r},Pt=(e,t,n)=>{let r=new URL(e.pageurl,window.location.href);return qo(e,t,n).forEach(([o,a])=>r.searchParams.set(o,a)),r.toString()},lr=e=>({scope:e.initial.scope,search:e.initial.search,filters:Object.fromEntries(e.initial.filters.map(t=>[t.name,t.value])),sort:e.initial.sort,direction:e.initial.direction,page:e.initial.page,perpage:e.initial.perpage,show:e.methods!==null?e.initial.show:""}),nn=(e,t,n)=>{let r=Pt(e,t,!0),o={[En]:t};try{n&&r!==window.location.href?window.history.pushState(o,"",r):window.history.replaceState(o,"",r)}catch{}document.querySelectorAll('[data-enrol-apply-queue="tablelink"]').forEach(a=>{a.href=Pt(e,t,!1)})},ar=e=>{if(e===null||typeof e!="object"||!(En in e))return null;let t=e[En];return{...t,show:t.show??""}};import{useEffect as Dt,useId as Zo,useRef as At,useState as xn}from"react";import{useId as $o,useState as ir}from"react";import{jsx as sr}from"react/jsx-runtime";var Bo={filter:"M2 3h12l-4.5 5.5V13l-3 1.5V8.5L2 3z",columns:"M2 3h12v10H2zM6.5 3v10M10 3v10",table:"M2 3h12v10H2zM2 6.5h12M2 10h12M6 6.5V13",cards:"M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z",auto:"M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z",download:"M8 2v8M4.5 7 8 10.5 11.5 7M3 13h10",search:"M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5 14 14",close:"M4 4l8 8M12 4l-8 8",eraser:"M9.5 2 14 6.5 7.5 13 3 8.5zM5.6 5.9l4.5 4.5M7.5 13H14",tick:"M3 8.5 6.5 12 13 4.5",chevron:"M4 6l4 4 4-4",reset:"M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5",queue:"M3 4h10M3 8h10M3 12h6"},B=({name:e,className:t})=>sr("svg",{className:"enrol_apply-rview-icon"+(t?" "+t:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:sr("path",{d:Bo[e]??""})});import{Fragment as jo,jsx as $,jsxs as Le}from"react/jsx-runtime";var Qo=8,Cn=50,Uo=(e,t)=>t===null?e.show:R(e.showcount,v(t)),ur=({option:e})=>e.count>=0?$("small",{className:"enrol_apply-rview-optcount",children:v(e.count)}):null,Ko=(e,t)=>e.options.filter(n=>n.count!==0||n.value===t),Go=({labels:e,facet:t,shown:n,value:r,headid:o,onChange:a})=>{let[l,u]=ir(""),[i,s]=ir(""),w=l.trim().toLocaleLowerCase(),b=t.groupings.length>1?t.groupings:[],p=b.find(y=>String(y.id)===i)?.groups.map(String)??null,_=n.filter(y=>y.value===r),c=n.filter(y=>y.value!==r&&(w===""||y.label.toLocaleLowerCase().includes(w))&&(p===null||p.includes(y.value))),k=R(t.find.label,v(t.total??t.options.length)),M=b.length>0?e.moregroupsgrouping:e.moregroups;return Le(jo,{children:[Le("div",{className:"enrol_apply-rview-find",children:[$("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:k,"aria-label":k,value:l,onChange:y=>u(y.target.value)}),b.length>0?Le("select",{className:"form-select form-select-sm enrol_apply-rview-grouping","aria-label":e.grouping,value:i,onChange:y=>s(y.target.value),children:[$("option",{value:"",children:e.allgroupings}),b.map(y=>$("option",{value:String(y.id),children:y.name},y.id))]}):null]}),Le("div",{className:"enrol_apply-rview-optlist",role:"group","aria-labelledby":o,children:[[..._,...c.slice(0,Cn)].map(y=>Le("button",{type:"button",className:"enrol_apply-rview-optrow","aria-pressed":y.value===r,onClick:()=>a(t.name,y.value===r?"":y.value),children:[$("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:$(B,{name:"tick"})}),$("span",{className:"enrol_apply-rview-optrow-label",children:y.label})," ",$(ur,{option:y})]},y.value)),c.length>Cn?$("p",{className:"enrol_apply-rview-note",children:R(M,v(c.length-Cn))}):null,_.length===0&&c.length===0?$("p",{className:"enrol_apply-rview-note",children:t.find.nomatch}):null]})]})},cr=({note:e})=>e?$("p",{className:"enrol_apply-rview-note",children:e}):null,zo=({labels:e,facet:t,value:n,onChange:r})=>{let o=$o(),a=Ko(t,n),l=[{value:"",label:e.any,count:-1},...a];if(t.options.length>Qo)return Le("div",{className:"enrol_apply-rview-fgroup",children:[$("span",{className:"enrol_apply-rview-fpanel-head",id:o,children:t.title}),$(Go,{labels:e,facet:t,shown:a,value:n,headid:o,onChange:r}),$(cr,{note:t.note})]});let u=i=>{let s=l.findIndex(b=>b.value===n),w=-1;i.key==="ArrowRight"||i.key==="ArrowDown"?w=(s+1)%l.length:i.key==="ArrowLeft"||i.key==="ArrowUp"?w=(s-1+l.length)%l.length:i.key==="Home"?w=0:i.key==="End"&&(w=l.length-1),!(w<0)&&(i.preventDefault(),r(t.name,l[w].value),i.currentTarget.querySelectorAll('[role="radio"]')[w]?.focus())};return Le("div",{className:"enrol_apply-rview-fgroup",children:[$("span",{className:"enrol_apply-rview-fpanel-head",id:o,children:t.title}),$("div",{className:"enrol_apply-rview-fpanel-opts",role:"radiogroup","aria-labelledby":o,onKeyDown:u,children:l.map(i=>Le("button",{type:"button",className:"enrol_apply-rview-fpanel-opt",role:"radio","aria-checked":i.value===n,tabIndex:i.value===n?0:-1,onClick:()=>r(t.name,i.value),children:[i.label," ",$(ur,{option:i})]},i.value))}),$(cr,{note:t.note})]})},dr=({labels:e,id:t,hidden:n,facets:r,values:o,total:a,note:l,onChange:u,onClear:i,onShow:s})=>Le("div",{className:"enrol_apply-rview-fpanel",id:t,role:"dialog","aria-label":e.filters,hidden:n,children:[Le("div",{className:"enrol_apply-rview-fpanel-body",children:[r.map(w=>$(zo,{labels:e,facet:w,value:o[w.name]??"",onChange:u},w.name)),l??null]}),Le("div",{className:"enrol_apply-rview-fpanel-foot",children:[$("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:i,children:e.clearfilters}),$("button",{type:"button",className:"btn btn-sm btn-primary",onClick:s,children:Uo(e,a)})]})]});import{Fragment as Mn,jsx as ae,jsxs as Ze}from"react/jsx-runtime";var rn=e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]'));if(t.length===0)return;e.preventDefault();let n=t.indexOf(document.activeElement),r=0;e.key==="End"?r=t.length-1:e.key==="ArrowDown"?r=(n+1)%t.length:e.key==="ArrowUp"&&(r=(n-1+t.length)%t.length),t[r].focus()},pr=({heading:e,sets:t,onSet:n})=>t.length===0?null:Ze(Mn,{children:[ae("div",{className:"enrol_apply-rview-menu-head",role:"presentation",children:e}),t.map(r=>Ze("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":r.active,tabIndex:-1,"data-preset":r.name,onClick:()=>{r.active||n(r.name)},children:[ae("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:ae(B,{name:"tick"})}),ae("span",{className:"enrol_apply-rview-menu-label",children:r.label})]},r.name)),ae("div",{className:"enrol_apply-rview-menu-sep",role:"separator"})]}),mr=(e,t=[])=>t.find(n=>n.value===e)?.icon??{auto:"auto",table:"table",cards:"cards"}[e],wr=e=>{let{labels:t}=e,n=e.extraViews??[],r=[["auto",t.viewauto,t.viewautohint],["table",t.table,""],["cards",t.cards,""]].filter(([o])=>e.views.includes(o));return Ze("div",{className:"enrol_apply-rview-menu",id:e.id,role:"menu","aria-label":t.view,hidden:e.hidden,onKeyDown:rn,children:[r.map(([o,a,l])=>Ze("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemradio","aria-checked":e.view===o,tabIndex:-1,onClick:()=>e.onChoose(o),children:[ae(B,{name:o}),ae("span",{className:"enrol_apply-rview-menu-label",children:a}),l!==""?ae("span",{className:"enrol_apply-rview-menu-hint",children:l}):null,ae(B,{name:"tick",className:"enrol_apply-rview-tick"})]},o)),n.length>0?Ze(Mn,{children:[ae("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),n.map(o=>Ze("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemradio","aria-checked":e.view===o.value,tabIndex:-1,onClick:()=>e.onChoose(o.value),children:[ae(B,{name:o.icon}),ae("span",{className:"enrol_apply-rview-menu-label",children:o.label}),ae(B,{name:"tick",className:"enrol_apply-rview-tick"})]},o.value))]}):null,e.tableurl!==""?Ze(Mn,{children:[ae("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),Ze("a",{className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,href:e.tableurl,children:[ae(B,{name:"table"}),ae("span",{className:"enrol_apply-rview-menu-label",children:t.coretable})]})]}):null]})};var Yo=400,gr=e=>{let t=!1,n=0,r=null,o=null,a=()=>{r=null,o?.(),o=null},l=()=>{window.clearTimeout(n),t=!1,a()},u=()=>{let s=r;window.clearTimeout(n),t=!1;try{s?.()}finally{a()}};return{listeners:[["pointerdown",()=>{window.clearTimeout(n),t=!0}],["pointerup",()=>{window.clearTimeout(n),n=window.setTimeout(u,Yo)}],["click",u],["contextmenu",u],["pointercancel",u],["keydown",s=>{s.key==="Tab"&&u()}]],afterPress:s=>{if(!t){s();return}r=s,o=o??ne(e)},forget:a,stop:l}};import{jsx as hr}from"react/jsx-runtime";var Lt=({label:e,value:t,options:n,small:r,onChange:o})=>{let a=l=>{let u=n.findIndex(w=>w.value===t),i=-1;if(l.key==="ArrowRight"||l.key==="ArrowDown"?i=(u+1)%n.length:l.key==="ArrowLeft"||l.key==="ArrowUp"?i=(u-1+n.length)%n.length:l.key==="Home"?i=0:l.key==="End"&&(i=n.length-1),i<0)return;l.preventDefault(),o(n[i].value),l.currentTarget.querySelectorAll('[role="radio"]')[i]?.focus()};return hr("div",{className:"enrol_apply-rview-seg"+(r?" enrol_apply-rview-seg--small":""),role:"radiogroup","aria-label":e,onKeyDown:a,children:n.map(l=>hr("button",{type:"button",className:"enrol_apply-rview-seg-cell",role:"radio","aria-checked":l.value===t,tabIndex:l.value===t?0:-1,onClick:()=>o(l.value),children:l.label},l.value))})};import{Fragment as el,jsx as E,jsxs as j}from"react/jsx-runtime";var Xo=(e,t)=>"enrol_apply-rview-bar"+(e?" enrol_apply-rview-bar--narrow":"")+(t?" enrol_apply-rview-bar--searching":""),Jo=({labels:e,countkey:t="count",total:n,counted:r,narrow:o})=>{let a=r===void 0?n:r,l=a===null?"\u2026":er(e,t,a,v(a));return E("span",{className:"enrol_apply-rview-bar-count","data-region":"enrol_apply-total","aria-live":"polite",children:a!==null&&o?j(el,{children:[E("span",{"aria-hidden":"true",children:v(a)}),E("span",{className:"visually-hidden",children:l})]}):l})},on=e=>{let{labels:t,chips:n,columns:r}=e,o=Zo(),a=At(null),l=At(null),u=At(null),i=At(!1),[s,w]=xn(null),[b,p]=xn(e.search!==""),_=At({}),[c]=xn(()=>gr("enrol_apply/datareport:fold"));Dt(()=>(c.listeners.forEach(([f,V])=>document.addEventListener(f,V,!0)),()=>{c.listeners.forEach(([f,V])=>document.removeEventListener(f,V,!0)),c.stop()}),[c]),Dt(()=>{if(s===null)return;let f=V=>{a.current&&!a.current.contains(V.target)&&w(null)};return document.addEventListener("mousedown",f),()=>document.removeEventListener("mousedown",f)},[s]),Dt(()=>{if(s===null||s==="filters")return;let f=a.current?.querySelector(`#${CSS.escape(o+s)}`);(f?.querySelector('[aria-checked="true"]:not([aria-disabled="true"])')??f?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])'))?.focus()},[s,o]),Dt(()=>{b?l.current?.focus():i.current&&(i.current=!1,u.current?.focus())},[b]),Dt(()=>{let f=V=>{if(V.key!=="/"||V.ctrlKey||V.metaKey||V.altKey||V.defaultPrevented)return;let Q=document.activeElement;if(Q&&(Q.isContentEditable||Q.closest("input, textarea, select")))return;let g=a.current?.getBoundingClientRect();!g||g.width===0||g.bottom<=0||g.top>=window.innerHeight||(V.preventDefault(),b?l.current?.focus():(w(null),p(!0)))};return document.addEventListener("keydown",f),()=>document.removeEventListener("keydown",f)},[b]);let k=f=>w(s===f?null:f),M=f=>{i.current=f,p(!1)},y=f=>{if(!(f.key!=="Escape"||f.defaultPrevented))if(s!==null){f.preventDefault();let V=_.current[s];w(null),V?.focus()}else b&&(f.preventDefault(),M(!0))},O=e.search.trim().length>=e.searchmin,Z=O&&!b,K=n.length+(Z?1:0),F=(f,V,Q,g)=>j("button",{type:"button",className:"enrol_apply-rview-iconbtn","aria-label":Q,"data-enrol-apply-tip":Q,"aria-haspopup":f==="filters"?"dialog":"menu","aria-expanded":s===f,"aria-controls":o+f,ref:h=>{_.current[f??""]=h},onClick:()=>k(f),children:[E(B,{name:V}),g]}),de=mr(e.view,e.extraViews),G=E(B,{name:"chevron",className:"enrol_apply-rview-chevron"}),X=n.length>0?R(t.filterson,v(n.length)):t.filters,pe=n.length>0?E("span",{className:"enrol_apply-rview-badge","aria-hidden":"true",children:v(n.length)}):null;return j("div",{className:Xo(e.narrow,b),"data-region":"enrol_apply-bar",ref:a,onKeyDown:y,children:[E(Lt,{label:t.scope,value:e.scope,options:e.scopes,onChange:e.onScope}),E("span",{className:"enrol_apply-rview-bar-spacer"}),j("div",{className:"enrol_apply-rview-bar-controls",children:[j("div",{className:"enrol_apply-rview-bar-cluster",children:[E(Jo,{labels:t,countkey:e.countkey,total:e.total,counted:e.counted,narrow:e.narrow}),j("div",{className:"enrol_apply-rview-capsule",children:[F("filters","filter",X,pe),j("div",{className:"enrol_apply-rview-anchor",hidden:e.hidecolumns,children:[F("columns","columns",t.columns,G),j("div",{className:"enrol_apply-rview-menu",id:o+"columns",role:"menu","aria-label":t.columns,hidden:s!=="columns",onKeyDown:rn,children:[E(pr,{heading:t.presets,sets:e.sets,onSet:e.onSet}),r.map(f=>f.fixed?j("div",{className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":"true","aria-disabled":"true",tabIndex:-1,children:[E("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:E(B,{name:"tick"})}),E("span",{className:"enrol_apply-rview-menu-label",children:f.title}),E("span",{className:"enrol_apply-rview-menu-hint",children:t.always})]},f.key):j("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitemcheckbox","aria-checked":f.active,tabIndex:-1,onClick:()=>e.onColumn(f.key,!f.active),children:[E("span",{className:"enrol_apply-rview-box","aria-hidden":"true",children:E(B,{name:"tick"})}),E("span",{className:"enrol_apply-rview-menu-label",children:f.title})]},f.key)),E("div",{className:"enrol_apply-rview-menu-sep",role:"separator"}),j("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":e.usedefault,onClick:()=>{e.usedefault||e.onDefaultColumns()},children:[E(B,{name:"columns"}),E("span",{className:"enrol_apply-rview-menu-label",children:t.defaultcolumns})]}),j("button",{type:"button",className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,"aria-disabled":!e.haswidths,onClick:()=>{e.haswidths&&e.onResetWidths()},children:[E(B,{name:"reset"}),E("span",{className:"enrol_apply-rview-menu-label",children:t.resetwidths})]})]})]}),j("div",{className:"enrol_apply-rview-anchor",children:[F("view",de,t.view,G),E(wr,{id:o+"view",labels:t,hidden:s!=="view",view:e.view,views:e.views,extraViews:e.extraViews,tableurl:e.tableurl,onChoose:f=>{e.onView(f),w(null),_.current.view?.focus()}})]}),e.downloads.length>0?j("div",{className:"enrol_apply-rview-anchor",children:[F("download","download",t.download,G),E("div",{className:"enrol_apply-rview-menu",id:o+"download",role:"menu","aria-label":t.download,hidden:s!=="download",onKeyDown:rn,children:e.downloads.map(f=>j("a",{className:"enrol_apply-rview-menu-item",role:"menuitem",tabIndex:-1,href:f.href,children:[E(B,{name:"download"}),E("span",{className:"enrol_apply-rview-menu-label",children:f.label})]},f.key))})]}):null]})]}),E("div",{className:"enrol_apply-rview-capsule enrol_apply-rview-searchcap",children:b?j("span",{className:"enrol_apply-rview-search",children:[e.searching&&O?E("span",{className:"enrol_apply-rview-spin","aria-hidden":"true"}):E(B,{name:"search"}),E("input",{ref:l,type:"search","aria-label":t.search,placeholder:t.search,autoComplete:"off",value:e.search,onChange:f=>e.onSearch(f.target.value),onKeyDown:f=>{f.key==="Escape"&&(f.preventDefault(),M(!0))},onFocus:c.forget,onBlur:()=>{e.search===""&&c.afterPress(()=>M(!1))}}),e.search!==""?E("button",{type:"button",className:"enrol_apply-rview-eraser","aria-label":t.cleartext,"data-enrol-apply-tip":t.cleartext,onMouseDown:f=>f.preventDefault(),onClick:()=>{e.onSearch(""),l.current?.focus()},children:E(B,{name:"eraser"})}):null]}):E("button",{ref:u,type:"button",className:"enrol_apply-rview-iconbtn","aria-label":t.search,"data-enrol-apply-tip":t.search,onClick:()=>{w(null),p(!0)},children:E(B,{name:"search"})})}),E(dr,{labels:t,id:o+"filters",hidden:s!=="filters",facets:e.facets,values:e.values,total:e.total,note:e.panelnote,onChange:e.onFacet,onClear:e.onClearFilters,onShow:()=>{w(null),_.current.filters?.focus()}})]}),j("div",{className:"enrol_apply-rview-chips","data-region":"enrol_apply-chips",hidden:K===0&&!e.aside,children:[n.map(f=>j("button",{type:"button",className:"enrol_apply-rview-chip","aria-label":R(t.removefilter,f.text),onClick:()=>e.onRemoveChip(f.key),children:[E("span",{children:f.text}),E(B,{name:"close"})]},f.key)),Z?j("button",{type:"button",className:"enrol_apply-rview-chip","aria-label":R(t.removefilter,R(t.searchchip,e.search.trim())),onClick:()=>e.onSearch(""),children:[E("span",{children:R(t.searchchip,e.search.trim())}),E(B,{name:"close"})]}):null,K>1?E("button",{type:"button",className:"enrol_apply-rview-clearall",onClick:()=>{e.onClearAll(),p(!1)},children:t.clearall}):null,e.aside??null]})]})};import{jsx as Pn,jsxs as al}from"react/jsx-runtime";var Tt="all",kt="group",tl=["auto","table","cards"],nl=(e,t)=>{switch(t){case"everything":return e.preseteverything;case"glance":return e.presetglance;case"answers":return e.presetanswers;default:return t}},fr=(e,t)=>{switch(t){case"course":return{label:e.searchcourses,nomatch:e.nocoursematch};case"category":return{label:e.searchcategories,nomatch:e.nocategorymatch};default:return{label:e.searchgroups,nomatch:e.nogroupmatch}}},rl=(e,t)=>t.omitted<=0?"":R(t.name==="category"?e.omittedcategories:e.omittedcourses,v(t.omitted)),ol=(e,t)=>{let n=t.facets.map(a=>({name:a.name,title:a.title,options:a.options,groupings:[],find:fr(e,a.name),note:rl(e,a),total:a.options.length+Math.max(0,a.omitted)})),r=fr(e,""),o=t.fieldfilters.filter(a=>a.control==="select").map(a=>({name:a.name,title:a.title,options:a.options.map(l=>({...l,count:-1})),groupings:[],find:r}));return[...n,...o]},ll=(e,t,n,r)=>{let o=n,a=r,l=t.facets.find(i=>i.name===n),u=t.fieldfilters.find(i=>i.name===n);return l?(o=l.title,a=l.options.find(i=>i.value===r)?.label??r):u?(o=u.title,a=u.options.find(i=>i.value===r)?.label??r):n==="appliedfrom"?o=e.appliedfrom:n==="appliedto"&&(o=e.appliedto),{key:n,text:se(e.filterchip,{title:o,value:a})}},vr=e=>{let{labels:t,rows:n,query:r}=e,o=e.methods!==void 0,a=e.presets.map(i=>({name:i.name,label:nl(t,i.name),active:i.active})),l=Object.fromEntries(Object.entries(r.filters).map(([i,s])=>[i,i===kt&&s===Tt?"":s])),u=n===null?[]:n.filters.map(i=>ll(t,n,i.name,i.value));return Pn(on,{labels:t,narrow:e.narrow,scopes:[{value:"all",label:t.all},{value:"pending",label:t.pending},{value:"deferred",label:t.deferred}],scope:r.scope,total:n===null?null:n.total,facets:n===null?[]:ol(t,n),values:l,panelnote:al("p",{className:"enrol_apply-rview-note",children:[t.morefiltershelp," ",Pn("a",{href:e.tableurl,children:t.morefilters})]}),chips:u,aside:e.reporturl!==""?Pn("a",{className:"enrol_apply-qview-tolink",href:e.reporturl,children:t.openreport}):null,columns:e.columns,sets:a,usedefault:e.usedefault,haswidths:e.haswidths,view:o?r.show:e.view,views:tl,extraViews:e.extraViews,hidecolumns:o,countkey:o?"methods":"count",counted:e.methods,tableurl:e.tableurl,downloads:[],search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:i=>e.onScope(i),onSearch:e.onSearch,onFacet:e.onFilter,onRemoveChip:i=>e.onFilter(i,""),onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:i=>{let s=e.presets.find(w=>w.name===i);s&&e.onPreset(s)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{memo as sl}from"react";import{Fragment as cl,jsx as Ln}from"react/jsx-runtime";var yr=(e,t)=>t?e.split(`
`).map(n=>n.trim()).filter(n=>n!==""):[e],il=({html:e,name:t,title:n,decorative:r=!1,block:o=!1})=>Ln(o?"div":"span",{className:t,title:n,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:e}}),ge=sl(il),ln=({parts:e})=>Ln(cl,{children:e.map((t,n)=>Ln(ge,{name:n===0?"enrol_apply-rview-c":"enrol_apply-rview-sub",title:Jt(t),html:t},n))});import{Fragment as bl,jsx as H,jsxs as St}from"react/jsx-runtime";var ul={applicant:320,course:240,wait:150,group:180,comment:260,details:260,history:130},dl=180,pl={applicant:200},ml=80,wl=800,an=yt(ul,dl,pl,ml,wl),gl={deferred:"enrol_apply-status--warning",key:"enrol_apply-status--info",appliedbefore:"enrol_apply-status--neutral",own:"enrol_apply-status--neutral",deciding:"enrol_apply-status--warning",full:"enrol_apply-status--neutral"},it=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",Dn=({html:e})=>H(ln,{parts:[e]}),br=({tag:e})=>{let t=gl[e.kind]??"enrol_apply-status--neutral",n=e.title!==""&&e.title!==e.text;return St("span",{className:"enrol_apply-status "+t,title:n?e.title:void 0,children:[e.text,n?H("span",{className:"visually-hidden",children:" "+e.title}):null]})},hl=({row:e})=>e.applicant.profileurl===""?H("span",{className:"enrol_apply-qview-name",children:e.applicant.fullname}):H("a",{className:"enrol_apply-qview-name",href:e.applicant.profileurl,children:e.applicant.fullname}),fl=({labels:e,row:t})=>H("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,"aria-label":R(e.reviewapplicant,t.applicant.fullname),children:e.review}),vl=({row:e})=>St(bl,{children:[H(ge,{decorative:!0,name:"enrol_apply-qview-picture",html:e.applicant.picture}),St("div",{className:"enrol_apply-qview-whotext",children:[H("span",{className:"enrol_apply-rview-c",children:H(hl,{row:e})}),e.applicant.identity.map(t=>H("span",{className:"enrol_apply-rview-sub",title:t.value,children:t.value},t.name)),e.applicant.tags.length>0?H("span",{className:"enrol_apply-qview-tags",children:e.applicant.tags.map(t=>H(br,{tag:t},t.kind))}):null]})]}),An=({labels:e,row:t})=>St("div",{className:"enrol_apply-qview-who",children:[H(vl,{row:t}),H(fl,{labels:e,row:t})]}),Tn=({labels:e,row:t})=>{let n=[];return t.method.deciding&&n.push({kind:"deciding",text:e.grantsdeciding,title:""}),t.method.full&&n.push({kind:"full",text:e.methodfull,title:e.methodfullwarn}),n.length===0?null:H("span",{className:"enrol_apply-qview-tags",children:n.map(r=>H(br,{tag:r},r.kind))})},yl=({row:e})=>e.method.queueurl===""?H("span",{children:e.method.name}):H("a",{href:e.method.queueurl,children:e.method.name}),Vt=({labels:e,row:t})=>St("div",{className:"enrol_apply-qview-course",children:[H("span",{className:"enrol_apply-rview-c",title:t.course.name,children:t.course.url===""?H("span",{className:"enrol_apply-qview-coursename",children:t.course.name}):H("a",{className:"enrol_apply-qview-coursename",href:t.course.url,children:t.course.name})}),St("div",{className:"enrol_apply-qview-methodline",children:[H("span",{className:"enrol_apply-rview-sub",title:t.method.name,children:H(yl,{row:t})}),H(Tn,{labels:e,row:t})]})]});var Xe=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},Rr=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Xe(t,"sesskey",e.sesskey),Xe(t,"formaction",e.decision),e.userenrolments.forEach(n=>Xe(t,"userenrolments[]",String(n))),Xe(t,"outcomemessage",e.messages===null?e.message:""),Object.entries(e.messages??{}).forEach(([n,r])=>Xe(t,`outcomemessages[${n}]`,r)),Xe(t,"decisionnote",e.note),e.decision==="confirm"&&e.messages===null&&(e.groups?.forEach(n=>Xe(t,"groups[]",String(n))),e.roleid!==null&&Xe(t,"roleid",String(e.roleid))),document.body.appendChild(t),t.submit()};var _r=(e,t)=>{let n=t.decision!==null&&e!==null&&e.candecide;return{decides:n,notingroup:!!e?.notingroup,narrowed:!!e?.narrowed,viewonly:e!==null&&!n,groupdefault:e?.groupdefault??"",allcolumns:e?.columns??[],usedefault:e?.preference.usedefault??!0,presets:e?.presets??[],total:e?.total??0,list:(e?.rows??[]).map(r=>({...r,id:r.userenrolmentid}))}},Nr=(e,t,n,r)=>{let{list:o,decides:a}=n,l=new Set(o.filter(p=>!p.selectable).map(p=>p.id)),u=o.filter(p=>e.has(p.id)),i=(p,_)=>t(c=>{let k=new Set(c);return _&&!l.has(p)?k.add(p):k.delete(p),k}),s=p=>t(()=>p?new Set(o.filter(_=>!l.has(_.id)).map(_=>_.id)):new Set),b=a?{selected:e,locked:l,label:p=>R(r.selectapplicant,p.applicant.fullname),pagelabel:r.selectpage,onSelect:i,onSelectPage:s}:void 0;return{locked:l,chosen:u,selection:b}};import{useCallback as kl,useEffect as Sl,useRef as Fn,useState as cn}from"react";import{fetchOne as sn}from"@moodle/lms/core/ajax";var kr=(e,t)=>sn({methodname:"enrol_apply_queue_rows",args:{enrolid:e,scope:t.scope,search:t.search,filters:Object.entries(t.filters).map(([n,r])=>({name:n,value:r})),page:t.page,perpage:t.perpage,sort:t.sort,direction:t.direction}}),Sr=e=>sn({methodname:"enrol_apply_queue_methods",args:{scope:e.scope,search:e.search,filters:Object.entries(e.filters).map(([t,n])=>({name:t,value:n})),page:e.page,perpage:e.perpage,sort:e.sort,direction:e.direction}}),Er=e=>sn({methodname:"enrol_apply_queue_summary",args:{enrolid:e}}),Cr=(e,t)=>sn({methodname:"enrol_apply_set_queue_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}});import{Fragment as Pr,jsx as U,jsxs as ut}from"react/jsx-runtime";var Rl={method:4,site:4,mentees:2},Ft=(e,t)=>Math.min(100,Math.max(0,Math.round(e*100/t))),ct=({label:e,value:t,sub:n,meter:r,warn:o})=>ut("div",{className:"enrol_apply-rview-tile"+(o?" enrol_apply-rview-tile--warn":""),role:"listitem",children:[U("div",{className:"enrol_apply-rview-tile-label",children:e}),U("div",{className:"enrol_apply-rview-tile-value",children:t}),r!==null?U("span",{className:"enrol_apply-qview-meter"+(o?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:U("span",{style:{width:`${r}%`}})}):null,n!==""?U("div",{className:"enrol_apply-rview-tile-sub",children:n}):null]}),Vn=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.DateTimeFormat(t,{dateStyle:"short"}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleDateString()}},Mr=({labels:e,summary:t})=>{let n=t.awaiting>0?R(e.oldest,We(e,t.oldestwait)):"",r=t.late>0?R(e.late,v(t.late)):"";return U(ct,{label:e.awaiting,value:v(t.awaiting),sub:[n,r].filter(o=>o!=="").join(" \xB7 "),meter:null,warn:t.late>0})},_l=({labels:e,summary:t})=>ut("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[U(Mr,{labels:e,summary:t}),U(ct,{label:e.deferred,value:v(t.deferred),sub:t.awaiting>0?R(e.deferredshare,v(Ft(t.deferred,t.awaiting))):"",meter:null,warn:!1}),t.sitefigures?ut(Pr,{children:[U(ct,{label:e.courses,value:v(t.courses),sub:t.methods===1?e.methods_one:R(e.methods,v(t.methods)),meter:null,warn:!1}),U(ct,{label:e.methodsfull,value:v(t.methodsfull),sub:e.methodsfullsub,meter:null,warn:t.methodsfull>0})]}):null]}),Nl=({labels:e,summary:t})=>{let n=t.narrowed?e.methodnote:"";return ut("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[t.places>0?U(ct,{label:e.placestaken,value:se(e.ofmany,{taken:v(t.placestaken),total:v(t.places)}),sub:n,meter:Ft(t.placestaken,t.places),warn:t.placestaken>=t.places}):null,t.applicantlimit>0?U(ct,{label:e.held,value:se(e.ofmany,{taken:v(t.applicants),total:v(t.applicantlimit)}),sub:n,meter:Ft(t.applicants,t.applicantlimit),warn:t.applicants*5>=t.applicantlimit*4}):null,U(Mr,{labels:e,summary:t}),U(ct,{label:e.status,value:t.open?e.open:e.closed,sub:t.open&&t.closes>0?R(e.closes,Vn(t.closes)):"",meter:null,warn:!1})]})},xr=({labels:e,kind:t,summary:n,error:r,onRetry:o})=>{let a=r?U(xt,{labels:e,onRetry:o}):null;return n===null&&a?a:n===null?ut("div",{className:"enrol_apply-rview-band","aria-busy":"true",children:[Array.from({length:Rl[t]},(l,u)=>ut("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[U("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),U("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"})]},u)),U("span",{className:"visually-hidden",role:"status",children:e.loadsummary})]}):ut(Pr,{children:[a,t==="method"?U(Nl,{labels:e,summary:n}):U(_l,{labels:e,summary:n})]})};import{Fragment as In,jsx as A,jsxs as Je}from"react/jsx-runtime";var El={course:300,awaiting:170,deferred:120,oldest:150,places:220,status:190,queue:170},Lr=yt(El,150,{course:160},80,800),Dr={course:"asc",awaiting:"desc",oldest:"asc"},Cl=e=>[["course",e.coursemethod],["awaiting",e.awaiting],["deferred",e.deferred],["oldest",e.oldestwait],["places",e.placestaken],["status",e.status],["queue",e.queue]].map(([t,n])=>({key:t,title:n,sortable:t in Dr,default:!0,active:!0,fixed:t==="course"})),Ar=e=>{let[t,n]=cn(null),[r,o]=cn(!1),[a,l]=cn(!1),u=Fn(0),i=Fn(null),s=Fn(e);s.current=e;let w=kl(b=>{let p=++u.current;i.current||(i.current=ne("enrol_apply/queue:methods")),o(!0),Sr(b).then(_=>{p===u.current&&(_.page!==b.page&&s.current(_.page),n(_),l(!1),o(!1))}).catch(()=>{p===u.current&&(l(!0),o(!1))})},[]);return Sl(()=>{!r&&i.current&&(i.current(),i.current=null)},[r,t,a]),{answer:t,loading:r,error:a,load:w}},Tr=(e,t)=>e!==null&&e.sort===t?e.direction==="asc"?"desc":"asc":Dr[t]??"asc",Ml=({labels:e,row:t})=>t.capacityknown?t.places<=0?A("span",{className:"enrol_apply-rview-c",children:R(e.takennolimit,v(t.placestaken))}):Je(In,{children:[A("span",{className:"enrol_apply-rview-c",children:se(e.ofmany,{taken:v(t.placestaken),total:v(t.places)})}),A("span",{className:"enrol_apply-qview-meter"+(t.placesfull?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:A("span",{style:{width:`${Ft(t.placestaken,t.places)}%`}})})]}):Je("span",{className:"enrol_apply-rview-c",children:[A("span",{"aria-hidden":"true",children:"\u2013"}),A("span",{className:"visually-hidden",children:e.capacityhidden})]}),xl=({labels:e,row:t})=>t.capacityknown?t.placesfull||t.limitreached?Je("span",{className:"enrol_apply-status enrol_apply-status--neutral",title:e.methodfullwarn,children:[e.methodfull,A("span",{className:"visually-hidden",children:" "+e.methodfullwarn})]}):t.open?Je(In,{children:[A("span",{className:"enrol_apply-rview-c",children:e.open}),t.closes>0?A("span",{className:"enrol_apply-rview-sub",children:R(e.closes,Vn(t.closes))}):null]}):A("span",{className:"enrol_apply-rview-c",children:e.closed}):A("span",{className:"visually-hidden",children:e.capacityhidden}),Vr=({labels:e,row:t})=>t.method.queueurl===""?null:Je("a",{className:"btn btn-sm btn-outline-secondary",href:t.method.queueurl,children:[e.openqueue,A("span",{className:"visually-hidden",children:" "+t.method.name})]}),Fr=({labels:e,row:t})=>A(Vt,{labels:e,row:{course:t.course,method:{...t.method,full:!1}}}),Ir=({labels:e,row:t,column:n})=>{switch(n){case"awaiting":return A("span",{className:"enrol_apply-qview-figure","data-figure":"awaiting",children:v(t.awaiting)});case"deferred":return A("span",{className:"enrol_apply-qview-figure","data-figure":"deferred",children:v(t.deferred)});case"oldest":return A("span",{className:"enrol_apply-rview-c",children:We(e,t.oldestwait)});case"places":return A(Ml,{labels:e,row:t});case"status":return A(xl,{labels:e,row:t});default:return A(Vr,{labels:e,row:t})}},Pl=({labels:e,columns:t,rows:n,single:r})=>A(Rt,{labels:e,rows:n,single:r,renderCard:o=>({head:Je("div",{className:"enrol_apply-qview-methodhead",children:[A(Fr,{labels:e,row:o}),A(Vr,{labels:e,row:o})]}),lines:A("dl",{className:"enrol_apply-rview-card-list",children:t.filter(a=>!["course","queue"].includes(a.key)).map(a=>Je("div",{className:"enrol_apply-rview-card-item",children:[A("dt",{children:a.title}),A("dd",{children:A(Ir,{labels:e,row:o,column:a.key})})]},a.key))}),fields:[]})}),Or=e=>{let{labels:t,answer:n,narrow:r}=e,[o,a]=cn({}),l=Cl(t),u=n===null?[]:n.rows.map(s=>({...s,id:s.method.id})),i=(s,w)=>{let b={...o};w===null?delete b[s]:b[s]=w,a(b)};return Je(In,{children:[A(Nt,{labels:t,loading:e.loading,loaded:n!==null,error:e.error,total:n===null?0:n.total,filtered:e.filtered,cards:r,narrow:r,skeleton:{columns:l,lead:"course",widths:o,sizing:Lr},onRetry:e.onRetry,children:r?A(Pl,{labels:t,columns:l,rows:u,single:r}):A(bt,{labels:t,columns:l,lead:"course",rows:u,widths:o,sizing:Lr,sort:n?.sort??"",direction:n?.direction??"desc",renderLead:s=>A(Fr,{labels:t,row:s}),renderCell:(s,w)=>A(Ir,{labels:t,row:s,column:w.key}),onSort:e.onSort,onWidth:i,onWidthCommit:()=>{}})}),n!==null&&n.total>0?A(vt,{labels:t,page:n.page,perpage:n.perpage,perpages:e.perpages,total:n.total,shown:n.rows.length,narrow:r,onPage:e.onPage,onPerpage:e.onPerpage}):null]})};import{useLayoutEffect as Ll,useRef as Dl}from"react";import{jsx as un,jsxs as Hr}from"react/jsx-runtime";var Al=4,Tl=e=>{Ll(()=>{let t=e.current;if(!t)return;let n=document.documentElement.style,r=n.scrollPaddingBottom,o=()=>{let l=parseFloat(window.getComputedStyle(t).bottom)||0,u=`${Math.ceil(t.offsetHeight+l)+Al}px`;n.scrollPaddingBottom=u,t.style.setProperty("--enrol-apply-dock-room",u);let i=document.activeElement;if(!i?.closest('[data-region="enrol_apply-rows"]'))return;let s=t.getBoundingClientRect(),w=i.getBoundingClientRect();w.bottom>s.top&&w.top<s.bottom&&i.scrollIntoView({block:"nearest",inline:"nearest"})};o();let a=typeof ResizeObserver>"u"?null:new ResizeObserver(o);return a?.observe(t),()=>{a?.disconnect(),n.scrollPaddingBottom=r}},[e])},Wr=({labels:e,count:t,methods:n})=>un("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?R(e.selected,v(t))+(n>1?" "+R(e.dockmethods,v(n)):""):""}),qr=({labels:e,count:t,methods:n,actions:r,onDecide:o})=>{let a=Dl(null);return Tl(a),Hr("div",{className:"enrol_apply-qview-dock",ref:a,role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[Hr("span",{className:"enrol_apply-qview-dockcount",children:[R(e.selected,v(t)),n>1?un("span",{className:"enrol_apply-qview-dockmethods",children:" "+R(e.dockmethods,v(n))}):null]}),un("div",{className:"enrol_apply-qview-dockactions",children:r.map(l=>un("button",{type:"button",className:"btn "+l.classes,onClick:u=>o(l.value,u.currentTarget),children:l.label},l.value))})]})};import{useEffect as Fl,useId as Il,useRef as Kr,useState as pt}from"react";import{Fragment as Ur,jsx as ie,jsxs as dt}from"react/jsx-runtime";var Br=5,$r=e=>{let t=[];return e.forEach(n=>{let r=t.find(o=>o.id===n.method.id);r?r.rows.push(n):t.push({id:n.method.id,rows:[n]})}),t},On=({labels:e,rows:t})=>{let n=t.length-Br;return dt("ul",{className:"enrol_apply-qview-sheetwho",children:[t.slice(0,Br).map(r=>dt("li",{children:[ie(ge,{decorative:!0,name:"enrol_apply-qview-picture",html:r.applicant.picture}),ie("span",{children:r.applicant.fullname})]},r.id)),n>0?ie("li",{className:"enrol_apply-qview-sheetmore",children:R(e.andmore,v(n))}):null]})},Vl=({labels:e,id:t,group:n,approval:r,message:o,onMessage:a})=>{let l=n.rows[0],u=n.rows.length;return dt("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${t}-head`,children:[dt("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${t}-head`,children:[ie("strong",{children:l.course.name}),ie("span",{children:" \xB7 "+l.method.name})," ",ie(Tn,{labels:e,row:l})]}),ie("div",{className:"enrol_apply-qview-sheetline",children:u===1?e.count_one:R(e.count,v(u))}),r&&l.method.full?ie("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,ie(On,{labels:e,rows:n.rows}),ie("label",{className:"form-label",htmlFor:`${t}-message`,children:e.sheetmessage}),ie("textarea",{className:"form-control",id:`${t}-message`,rows:2,value:o,"aria-describedby":`${t}-head`,onChange:i=>a(n.id,i.target.value)}),l.method.queueurl!==""?dt("p",{className:"enrol_apply-qview-sheetopen",children:[ie("a",{href:l.method.queueurl,children:e.openmethod}),r?dt(Ur,{children:[" ",ie("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},Qr=({labels:e,id:t,groups:n,approval:r,messages:o,onMessage:a})=>dt(Ur,{children:[ie("div",{className:"alert alert-info",children:R(e.spans,v(n.length))}),n.map((l,u)=>ie(Vl,{labels:e,id:`${t}-method${u}`,group:l,approval:r,message:o[l.id]??"",onMessage:a},l.id))]});import{Fragment as dn,jsx as T,jsxs as ce}from"react/jsx-runtime";var Ol="button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]",Hl=(e,t,n)=>{let r=v(n);return t==="cancel"?[R(n===1?e.sheetcancelone:e.sheetcancel,r),R(e.sheetcancelcommit,r)]:t==="wait"?[R(n===1?e.sheetwaitone:e.sheetwait,r),R(e.sheetwaitcommit,r)]:[R(n===1?e.sheetconfirmone:e.sheetconfirm,r),R(e.sheetconfirmcommit,r)]},Hn=({id:e,text:t})=>T("div",{className:"form-text",id:e,children:t}),Gr=({id:e,label:t,help:n,value:r,last:o,onChange:a})=>ce("div",{className:o?"mb-0":"mb-3",children:[T("label",{className:"form-label",htmlFor:e,children:t}),T("textarea",{className:"form-control",id:e,rows:3,value:r,"aria-describedby":`${e}help`,onChange:l=>a(l.target.value)}),T(Hn,{id:`${e}help`,text:n})]}),Wl=({labels:e,decision:t,offer:n})=>ce(dn,{children:[t==="cancel"?T("div",{className:"alert alert-danger",children:e.sheetcanceldanger}):null,t==="wait"?T("p",{className:"enrol_apply-qview-sheetline",children:e.sheetwaitline}):null,t==="confirm"&&n.placesfull!==""?T("div",{className:"alert alert-warning",children:n.placesfull}):null]}),ql=({id:e,offer:t,groups:n,setGroups:r,roleid:o,setRoleid:a})=>ce(dn,{children:[t.summary?ce("div",{className:"enrol_apply-qview-sheetsummary",children:[ce("dl",{className:"row mb-0",children:[T("dt",{className:"col-sm-4",children:t.summary.groupslabel}),T("dd",{className:"col-sm-8",children:t.summary.groups}),T("dt",{className:"col-sm-4",children:t.summary.rolelabel}),T("dd",{className:"col-sm-8",children:t.summary.role})]}),ce("div",{className:"form-text",children:[t.summary.help,t.summary.note!==""?" "+t.summary.note:""]})]}):null,t.groups?ce("div",{className:"mb-3",children:[T("label",{className:"form-label",htmlFor:`${e}-groups`,children:t.groups.label}),T("select",{className:"form-select",id:`${e}-groups`,multiple:!0,value:n,"aria-describedby":`${e}-groupshelp`,onChange:l=>r(Array.from(l.target.selectedOptions,u=>u.value)),children:t.groups.options.map(l=>T("option",{value:String(l.id),children:l.name},l.id))}),T(Hn,{id:`${e}-groupshelp`,text:t.groups.help})]}):null,t.roles?ce("div",{className:"mb-3",children:[T("label",{className:"form-label",htmlFor:`${e}-role`,children:t.roles.label}),ce("select",{className:"form-select",id:`${e}-role`,value:o,"aria-describedby":`${e}-rolehelp`,onChange:l=>a(l.target.value),children:[T("option",{value:"0",children:t.roles.default}),t.roles.options.map(l=>T("option",{value:String(l.id),children:l.name},l.id))]}),T(Hn,{id:`${e}-rolehelp`,text:t.roles.help})]}):null]}),Bl=(e,t,n,r)=>e.some(o=>o!=="")||t!=="0"||n.length!==r.length||n.some(o=>!r.includes(o)),$l=(e,t,n)=>{if(!t)return;let r=Array.from(t.querySelectorAll(Ol));if(r.length===0){e.preventDefault();return}let o=r[0],a=r[r.length-1],l=document.activeElement;e.shiftKey&&(l===o||l===n)?(e.preventDefault(),a.focus()):!e.shiftKey&&(l===a||l===n)&&(e.preventDefault(),o.focus())},zr=({labels:e,decision:t,rows:n,offer:r,onClose:o,onCommit:a})=>{let l=Il(),u=Kr(null),i=Kr(null),[s,w]=pt(""),[b,p]=pt({}),[_,c]=pt(""),[k]=pt(()=>(r.groups?.options??[]).filter(h=>h.selected).map(h=>String(h.id))),[M,y]=pt(k),[O,Z]=pt("0"),[K,F]=pt(!1),[de,G]=Hl(e,t,n.length),X=t==="confirm",pe=$r(n),f=pe.length>1;Fl(()=>(i.current?.focus(),document.body.classList.add("modal-open"),()=>document.body.classList.remove("modal-open")),[]);let V=h=>{if(h.key==="Escape"){h.preventDefault(),h.stopPropagation(),K||o();return}h.key==="Tab"&&$l(h,u.current,i.current)},Q=()=>{if(K)return;F(!0);let h=X&&!f;a({message:f?"":s,note:_,messages:f?Object.fromEntries(pe.map(L=>[L.id,b[L.id]??""])):null,groups:h&&r.groups?M.map(Number):null,roleid:h&&r.roles?Number(O):null})},g=Bl([s,_,...Object.values(b)],O,M,k);return ce(dn,{children:[T("div",{className:"modal-backdrop show"}),T("div",{className:"modal show d-block enrol_apply-qview-sheet",role:"presentation",onMouseDown:h=>{h.target===h.currentTarget&&!K&&!g&&o()},children:T("div",{className:"modal-dialog modal-lg modal-dialog-scrollable",children:ce("div",{className:"modal-content",role:"dialog","aria-modal":"true","aria-labelledby":`${l}-title`,tabIndex:-1,ref:u,onKeyDown:V,"data-region":"enrol_apply-sheet",children:[ce("div",{className:"modal-header",children:[T("h5",{className:"modal-title",id:`${l}-title`,tabIndex:-1,ref:i,children:de}),T("button",{type:"button",className:"btn-close","aria-label":e.close,onClick:o,disabled:K})]}),ce("div",{className:"modal-body",children:[T(Wl,{labels:e,decision:t,offer:r}),f?T(Qr,{labels:e,id:l,groups:pe,approval:X,messages:b,onMessage:(h,L)=>p(W=>({...W,[h]:L}))}):ce(dn,{children:[T(On,{labels:e,rows:n}),X?T(ql,{id:l,offer:r,groups:M,setGroups:y,roleid:O,setRoleid:Z}):null,T(Gr,{id:`${l}-message`,label:r.message.label,help:r.message.help,value:s,last:!1,onChange:w})]}),T(Gr,{id:`${l}-note`,label:r.note.label,help:r.note.help,value:_,last:!0,onChange:c})]}),ce("div",{className:"modal-footer",children:[T("button",{type:"button",className:"btn btn-secondary",onClick:o,disabled:K,children:e.back}),T("button",{type:"button",className:"btn "+(t==="cancel"?"btn-danger":"btn-primary"),onClick:Q,disabled:K,children:G})]})]})})})]})};import{Fragment as Wn,jsx as te,jsxs as qn}from"react/jsx-runtime";var Ql=["applicant","course","wait","group"],Ul=(e,t)=>e.filter(n=>!Ql.includes(n.key)&&it(t,n.key).trim()!=="").map(n=>({key:n.key,title:n.title,content:te(Dn,{html:it(t,n.key)})})),jr=({labels:e,narrowed:t,viewonly:n})=>qn(Wn,{children:[t?te("p",{className:"enrol_apply-rview-narrowed",children:e.narrowed}):null,n?te("div",{className:"alert alert-info",role:"status",children:e.viewonly}):null]}),Kl=({labels:e,row:t,column:n})=>n==="course"?te(Vt,{labels:e,row:t}):te(Dn,{html:it(t,n)}),Gl=({labels:e,row:t,shown:n})=>{let r=o=>n.some(a=>a.key===o);return qn(Wn,{children:[r("course")?te("div",{className:"enrol_apply-rview-card-line",children:te(Vt,{labels:e,row:t})}):null,r("wait")?te(ge,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--open",html:it(t,"wait")}):null,r("group")&&it(t,"group")!==""?te(ge,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",html:it(t,"group")}):null]})},Yr=e=>{let{labels:t,list:n,shown:r,cards:o,narrow:a,selection:l}=e;return o?te(Rt,{labels:t,rows:n,single:a,selection:l,renderCard:u=>({head:te(An,{labels:t,row:u}),lines:te(Gl,{labels:t,row:u,shown:r}),fields:Ul(r,u)})}):te(bt,{labels:t,columns:r,lead:"applicant",rows:n,widths:e.widths,sizing:an,sort:e.sort,direction:e.direction,selection:l,renderLead:u=>te(An,{labels:t,row:u}),renderCell:(u,i)=>te(Kl,{labels:t,row:u,column:i.key}),onSort:e.onSort,onWidth:e.onWidth,onWidthCommit:e.onWidthCommit})},Zr=(e,t,n,r,o)=>{if(t===null||!n)return null;let a=new Set(r.map(l=>l.method.id)).size;return qn(Wn,{children:[te(Wr,{labels:e,count:r.length,methods:a}),r.length>0?te(qr,{labels:e,count:r.length,methods:a,actions:t.actions,onDecide:o}):null]})},Xr=(e,t,n,r,o,a)=>t!==null&&n!==null&&r.length>0?te(zr,{labels:e,decision:n,rows:r,offer:t,onClose:o,onCommit:a}):null;import{Fragment as to,jsx as et,jsxs as Bn}from"react/jsx-runtime";var zl=300,jl=500,Jr="enrol_apply_queue_view",Yl={method:["applicant","wait","group","comment"],site:["applicant","course","wait","details"],mentees:["applicant","course","wait","comment"]},Zl="method",Xl="course",Jl=(e,t)=>e.show===Pe?{...e,sort:"",direction:"asc",page:0,perpage:t[0]}:e,eo=e=>e.scope!=="all"||e.search!==""||Object.entries(e.filters).some(([t,n])=>n!==""&&!(t===kt&&n===Tt)),ea=e=>{let t=Y(e).current,{labels:n,enrolid:r}=t,o=Y(null),a=Yt(o),[l,u]=ye(()=>Zt(Jr)),[i]=ye(()=>lr(t)),s=Y(i),[w,b]=ye(i),[p,_]=ye(i.search),[c,k]=ye(null),[M,y]=ye(!0),[O,Z]=ye(!1),[K,F]=ye(null),[de,G]=ye(!0),[X,pe]=ye(!1),[f,V]=ye({}),Q=Y(0),g=Y(0),h=Y(0),L=Y(!1),W=Y(Promise.resolve()),J=Y(0),Fe=Y(null),$e=Y(null),oe=Y(null),le=Y(null),Qe=Y(!1),me=Y(null),Ue=Y(null),rt=Y(null),wt=Y(()=>{}),[$t,Ie]=ye(()=>new Set),[Ae,ke]=ye(null),Se=Y(null),he=It(d=>{s.current={...s.current,page:d},b(s.current),nn(t,s.current,!1)},[t]),we=Ar(he),Ke=It((d,x=!1)=>{if(g.current>0){L.current=!0;return}L.current=!1;let P=++Q.current;Fe.current||(Fe.current=ne("enrol_apply/queue:rows")),y(!0),kr(r,Jl(d,t.perpages)).then(ee=>{P===Q.current&&(Qe.current||(Qe.current=!0,V(Object.fromEntries(ee.preference.widths.map(Ye=>[Ye.key,Ye.width])))),d.show!==Pe&&ee.page!==s.current.page&&he(ee.page),k(ee),Ie(Ye=>{let Nn=new Set(ee.rows.filter(Ct=>Ct.selectable).map(Ct=>Ct.userenrolmentid)),Zn=Array.from(Ye).filter(Ct=>Nn.has(Ct));return Zn.length===Ye.size?Ye:new Set(Zn)}),Z(x),y(!1))}).catch(()=>{P===Q.current&&(Z(!0),y(!1))})},[r,t,he]),Te=we.load,Ee=It(d=>{Ke(d),d.show===Pe&&Te(d)},[Ke,Te]),ot=It(()=>{let d=++J.current;$e.current||($e.current=ne("enrol_apply/queue:summary")),G(!0),Er(r).then(x=>{d===J.current&&(F(x),pe(!1),G(!1))}).catch(()=>{d===J.current&&(pe(!0),G(!1))})},[r]),z=It((d,x)=>{s.current={...s.current,...d},b(s.current),Ie(new Set),nn(t,s.current,x),Ee(s.current)},[Ee,t]);mt(()=>{!M&&Fe.current&&(Fe.current(),Fe.current=null)},[M,c,O]),mt(()=>{!de&&$e.current&&($e.current(),$e.current=null)},[de,K,X]),mt(()=>{nn(t,s.current,!1),Ee(s.current),ot()},[Ee,ot,t]),mt(()=>{let d=x=>{let P=ar(x.state);P!==null&&(s.current=P,b(P),_(P.search),Ie(new Set),Ee(P))};return window.addEventListener("popstate",d),()=>window.removeEventListener("popstate",d)},[Ee]),mt(()=>()=>{oe.current!==null&&window.clearTimeout(oe.current),le.current?.(),wt.current()},[]);let Qt=d=>{u(d),Xt(Jr,d)},fe=w.show===Pe,Ge=d=>{if(d===Pe){fe||z({show:Pe,sort:"",direction:"asc",page:0},!0);return}Qt(d),fe&&z({show:"",sort:"",direction:"asc",page:0},!0)},ve=()=>{oe.current!==null&&(window.clearTimeout(oe.current),oe.current=null),le.current?.(),le.current=null},vn=d=>{_(d);let x=d.trim(),P=x.length>=t.searchmin?x:"";if(P===s.current.search){ve();return}if(d===""){ve(),z({search:"",page:0},!1);return}oe.current!==null&&window.clearTimeout(oe.current),le.current||(le.current=ne("enrol_apply/queue:search")),oe.current=window.setTimeout(()=>{oe.current=null,z({search:P,page:0},!1),le.current?.(),le.current=null},zl)},Ce=_r(c,t),{groupdefault:Ut,allcolumns:Oe,usedefault:ze,list:gt,decides:lt}=Ce,ht=(d,x)=>{let P={...s.current.filters};x!==""?P[d]=x:d===kt&&Ut!==""?P[kt]=Tt:delete P[d],d===Xl&&delete P[Zl],z({filters:P,page:0},!0)},je=()=>Ut!==""?{[kt]:Tt}:{},Me=(d,x)=>{let P=ne("enrol_apply/queue:preference"),ee=x?++h.current:0;x&&(g.current+=1,Q.current+=1,L.current=L.current||Fe.current!==null);let Ye=W.current.then(()=>Cr(r,d)).then(()=>!0,()=>!1);W.current=Ye.then(Nn=>{g.current-=x?1:0,x&&ee===h.current&&(Nn?Ke(s.current):(Z(!0),y(!1),L.current&&Ke(s.current,!0))),P()})},He=Oe.filter(d=>!d.fixed&&d.active).map(d=>d.key),ft=d=>Object.entries(d).map(([x,P])=>({key:x,width:P})),Kt=(d,x)=>{let P=x?[...He,d]:He.filter(ee=>ee!==d);c&&k({...c,columns:c.columns.map(ee=>ee.key===d?{...ee,active:x}:ee),preference:{...c.preference,usedefault:!1,columns:P}}),Me({usedefault:!1,columns:P,widths:ft(f)},!0)},yn=d=>{let x=new Set(d.columns);c&&k({...c,columns:c.columns.map(P=>P.fixed?P:{...P,active:x.has(P.key)||x.has("answers")&&P.key.startsWith("answer:")}),presets:c.presets.map(P=>({...P,active:P.name===d.name})),preference:{...c.preference,usedefault:!1,columns:d.columns}}),Me({usedefault:!1,columns:d.columns,widths:ft(f)},!0)},Gt=()=>{me.current!==null&&(window.clearTimeout(me.current),me.current=null);let d=rt.current;rt.current=null,d!==null&&Me({usedefault:ze,columns:ze?[]:He,widths:ft(d)},!1),Ue.current?.(),Ue.current=null};wt.current=Gt;let bn=(d,x,P=!1)=>{let ee={...f};if(x===null?delete ee[d]:ee[d]=x,V(ee),rt.current=ee,!P){Gt();return}me.current!==null&&window.clearTimeout(me.current),Ue.current||(Ue.current=ne("enrol_apply/queue:width")),me.current=window.setTimeout(()=>wt.current(),jl)},Rn=d=>{let x=c!==null&&c.sort===d&&c.direction==="asc"?"desc":"asc";z({sort:d,direction:x,page:0},!0)},_n=Oe.filter(d=>d.active),zt=t.methods===null?[]:[{value:Pe,label:t.methods.label,icon:"queue"}],jt={...n,...t.methods??{}},Et=l==="cards"||l==="auto"&&a;mt(()=>{Ae===null&&Se.current&&(Se.current.focus(),Se.current=null)},[Ae]);let at=t.decision,{chosen:st,selection:m}=Nr($t,Ie,Ce,n);mt(()=>{st.length===0&&ke(null)},[st.length]);let S=(d,x)=>{Se.current=x,ke(d)},C=d=>{at===null||Ae===null||Rr({action:Pt(t,s.current,!0),sesskey:at.sesskey,decision:Ae,userenrolments:st.map(x=>x.id),...d})},q=c===null?null:et(Yr,{labels:n,list:gt,shown:_n,cards:Et,narrow:a,widths:f,sort:c.sort,direction:c.direction,selection:m,onSort:Rn,onWidth:bn,onWidthCommit:()=>wt.current()}),be=Yl[t.kind].map(d=>({key:d,title:d==="applicant"?n.applicant:"",sortable:!1,default:!0,active:!0,fixed:d==="applicant"})),Re=Bn(to,{children:[et(Nt,{labels:n,loading:M,loaded:c!==null,error:O,total:Ce.total,filtered:eo(w),cards:Et,narrow:a,skeleton:{columns:be,lead:"applicant",widths:f,sizing:an},dock:Zr(n,at,lt,st,S),onRetry:()=>Ke(s.current),children:q}),c!==null&&c.total>0?et(vt,{labels:n,page:w.page,perpage:w.perpage,perpages:t.perpages,total:c.total,shown:c.rows.length,narrow:a,onPage:d=>z({page:d},!0),onPerpage:d=>z({perpage:d,page:0},!0)}):null]});return Bn("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-queueview",children:[et(xr,{labels:n,kind:t.kind,summary:K,error:X,onRetry:ot}),Ce.notingroup?et("p",{className:"enrol_apply-rview-narrowed",children:n.notingroup}):Bn(to,{children:[et(jr,{labels:n,narrowed:Ce.narrowed,viewonly:Ce.viewonly}),et(vr,{labels:n,narrow:a,query:w,rows:c,columns:Oe,presets:Ce.presets,usedefault:ze,haswidths:Object.keys(f).length>0,view:l,extraViews:zt,methods:fe?we.answer?.total??null:void 0,search:p,searchmin:t.searchmin,searching:M,tableurl:Pt(t,w,!1),reporturl:t.reporturl,onScope:d=>z({scope:d,page:0},!0),onSearch:vn,onFilter:ht,onClearFilters:()=>z({filters:je(),page:0},!0),onClearAll:()=>{_(""),ve(),z({filters:je(),search:"",page:0},!0)},onColumn:Kt,onPreset:yn,onDefaultColumns:()=>{c&&k({...c,preference:{...c.preference,usedefault:!0,columns:[]}}),Me({usedefault:!0,columns:[],widths:ft(f)},!0)},onResetWidths:()=>{V({}),Me({usedefault:ze,columns:ze?[]:He,widths:[]},!1)},onView:Ge}),fe?et(Or,{labels:jt,answer:we.answer,loading:we.loading,error:we.error,filtered:eo(w),narrow:a,perpages:t.perpages,onSort:d=>z({sort:d,direction:Tr(we.answer,d),page:0},!0),onPage:d=>z({page:d},!0),onPerpage:d=>z({perpage:d,page:0},!0),onRetry:()=>Te(s.current)}):Re]}),Xr(n,at,Ae,st,()=>ke(null),C)]})},no=ea;import{useCallback as jn,useEffect as fn,useRef as I,useState as Ne}from"react";import{useState as $n}from"react";import{Fragment as Un,jsx as N,jsxs as re}from"react/jsx-runtime";var Qn=8,ro=7,Ot=({label:e,value:t,sub:n,warn:r,link:o})=>re("div",{className:"enrol_apply-rview-tile"+(r?" enrol_apply-rview-tile--warn":""),children:[N("div",{className:"enrol_apply-rview-tile-label",children:e}),N("div",{className:"enrol_apply-rview-tile-value",children:t}),N("div",{className:"enrol_apply-rview-tile-sub",children:n}),o??null]}),ta=({labels:e,ended:t})=>t>0?N(Ot,{label:e.ended,value:v(t),sub:e.endedsub}):null,oo=({label:e,share:t,figure:n,warn:r})=>re("div",{className:"enrol_apply-rview-hrow",role:"listitem",children:[N("span",{className:"enrol_apply-rview-hrow-label",title:e,children:e}),N("span",{className:"enrol_apply-rview-track","aria-hidden":"true",children:N("span",{className:"enrol_apply-rview-fill"+(r?" enrol_apply-rview-fill--late":""),style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),N("span",{className:"enrol_apply-rview-hrow-n",children:n})]}),na=({compact:e})=>re("div",{"aria-hidden":"true",children:[N("div",{className:"enrol_apply-rview-band",children:Array.from({length:e?3:4},(t,n)=>re("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"}),N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"})]},n))}),e?null:N("div",{className:"enrol_apply-rview-dist",children:[0,1].map(t=>re("div",{className:"enrol_apply-rview-panel enrol_apply-rview-sk",children:[N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"}),N("span",{className:"enrol_apply-rview-skb"}),N("span",{className:"enrol_apply-rview-skb"}),N("span",{className:"enrol_apply-rview-skb"})]},t))})]}),ra=({labels:e,bymethod:t,bygroup:n,methods:r})=>{let[o,a]=$n(r>1?"method":"group"),[l,u]=$n(!1),[i,s]=$n(""),w=o==="method"?t:n,b=Math.max(86400,...w.map(y=>y.median??0)),p=y=>N(oo,{label:y.name,share:(y.median??0)/b,figure:`${y.median===null?"\u2013":We(e,y.median)} (${v(y.count)})`,warn:(y.median??0)>ro*86400},y.id),_=[...w].sort((y,O)=>O.count-y.count),c=o==="group"&&w.length>Qn,k=i.trim().toLocaleLowerCase(),M=[...w].filter(y=>k===""||y.name.toLocaleLowerCase().includes(k)).sort((y,O)=>(O.median??0)-(y.median??0));return re("div",{className:"enrol_apply-rview-panel",children:[re("div",{className:"enrol_apply-rview-panel-title",children:[N("span",{children:e.medianby}),r>1?N(Lt,{label:e.breakdown,small:!0,value:o,options:[{value:"method",label:e.bymethod},{value:"group",label:e.bygroup}],onChange:y=>a(y)}):N("span",{children:e.bygroup})]}),c?re(Un,{children:[N("div",{className:"enrol_apply-rview-note",children:R(e.topgroups,v(Qn))}),N("div",{role:"list",children:_.slice(0,Qn).map(p)}),N("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":l,onClick:()=>u(!l),children:l?e.hide:R(e.allgroups,v(w.length))}),l?re(Un,{children:[N("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:e.searchgroup,"aria-label":e.searchgroup,value:i,onChange:y=>s(y.target.value)}),N("div",{className:"enrol_apply-rview-scrolllist",role:"list",children:M.length?M.map(p):N("p",{className:"enrol_apply-rview-note",children:e.nogroupmatch})})]}):null]}):N("div",{role:"list",children:_.map(p)})]})},lo=({labels:e,summary:t,loading:n,error:r,compactHint:o,measure:a,methods:l,queueurl:u,pendingstatus:i,onMeasure:s,onRetry:w})=>{let b=re("div",{className:"enrol_apply-rview-bandhead",children:[N("span",{className:"enrol_apply-rview-bandtitle",children:e.turnaround}),N(Lt,{label:e.measure,small:!0,value:a,options:[{value:"first",label:e.measurefirst},{value:"resolution",label:e.measureresolution}],onChange:c=>s(c)})]}),p=r?N(xt,{labels:e,onRetry:w}):null,_;if(t===null&&p)_=p;else if(t===null)_=re(Un,{children:[N(na,{compact:o}),N("span",{className:"visually-hidden",role:"status",children:e.loadband})]});else{let c=t.measure==="resolution",k=t.median??null,M=t.p90??null,y=t.oldest??null,O=e.nothingopen;y!==null&&(O=R(e.oldest,We(e,y))+(t.late>0?" \xB7 "+R(e.late,v(t.late)):""));let Z=u===""?null:N("a",{className:"enrol_apply-rview-tile-link",href:c?u:`${u}&status=${i}`,children:e.openqueue}),K=Math.max(1,...t.buckets.map(F=>F.count));_=re("div",{className:"enrol_apply-rview-dim",children:[p,re("div",{className:"enrol_apply-rview-band",children:[N(Ot,{label:c?e.medianresolution:e.medianfirst,value:k===null?"\u2013":We(e,k),sub:R(e.mediansub,v(t.decided))}),t.compact?null:N(Ot,{label:e.p90,value:M===null?"\u2013":We(e,M),sub:e.p90sub}),N(Ot,{label:e.open,value:v(t.open),sub:O,warn:t.late>0,link:Z}),N(Ot,{label:e.withoutperson,value:v(t.withoutperson),sub:e.withoutpersonsub}),N(ta,{labels:e,ended:t.ended})]}),t.compact?null:re("div",{className:"enrol_apply-rview-dist",children:[re("div",{className:"enrol_apply-rview-panel",children:[re("div",{className:"enrol_apply-rview-panel-title",children:[N("span",{children:c?e.distresolution:e.distfirst}),N("span",{className:"enrol_apply-rview-note",children:R(e.decisions,v(t.decided))})]}),N("div",{role:"list",children:t.buckets.map((F,de)=>{let G=v(F.todays??0),X=se(e.bucket,{from:v(F.fromdays),to:G});return de===0?X=R(e.bucketfirst,v(F.todays??0)):(F.todays??null)===null&&(X=R(e.bucketlast,v(F.fromdays))),N(oo,{label:X,share:F.count/K,figure:v(F.count),warn:F.fromdays>=ro},F.fromdays)})})]}),N(ra,{labels:e,bymethod:t.bymethod,bygroup:t.bygroup,methods:l})]})]})}return re("section",{className:"enrol_apply-rview-region enrol_apply-rview-bandregion","aria-label":e.turnaround,"aria-busy":n,"data-region":"enrol_apply-band",children:[n&&t!==null?N("div",{className:"enrol_apply-rview-progress"}):null,b,_]})};var ao=e=>e.facet!==""&&e.options.length>0,so=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},io=e=>e.reduce((t,n)=>({...t,...so(n)}),{}),Kn=e=>{if(!e.applied)return"";let t=so(e),n=t[`${e.name}_value`];if(n==null)return"";let r=Number(t[`${e.name}_operator`]??0);if(e.facet==="waited"){let o=Number(n)*Number(t[`${e.name}_unit`]??0)/86400;return r===2&&Number.isFinite(o)?String(o):""}return e.facet==="decider"?r===3?String(n):"":String(n)},co=(e,t,n)=>{let r=Gn(e,t);return t.facet==="waited"?(r[`${t.name}_operator`]=n===""?0:2,r[`${t.name}_value`]=n===""?0:Number(n),r[`${t.name}_unit`]=86400):t.facet==="decider"?(r[`${t.name}_operator`]=n===""?0:3,r[`${t.name}_value`]=n):(r[`${t.name}_operator`]=n===""?0:1,r[`${t.name}_value`]=n),r},Gn=(e,t)=>{let n={...e};for(let r of Object.keys(n))r.startsWith(`${t.name}_`)&&delete n[r];return n},uo=e=>{let t=Kn(e);return e.facet===""||t===""?"":e.options.find(n=>n.value===t)?.label??(e.facet==="decider"?t:"")};import{jsx as po,jsxs as ca}from"react/jsx-runtime";var oa=["auto","table","cards"],mo=(e,t)=>t.facet==="waited"?e.waitedmore:t.facet==="decider"?e.decidedby:t.title,la=(e,t)=>{switch(t){case"decisions":return e.presetdecisions;case"answers":return e.presetanswers;case"groups":return e.presetgroups;default:return t}},aa=(e,t,n)=>{let r={measure:e};return t!=="all"&&(r.scope=t),n!==""&&(r.search=n),encodeURIComponent(JSON.stringify(r))},sa=(e,t)=>({name:t.name,title:mo(e,t),options:t.options,groupings:t.groupings,find:t.facet==="decider"?{label:e.searchdeciders,nomatch:e.nodecidermatch}:{label:e.searchgroups,nomatch:e.nogroupmatch}}),ia=(e,t)=>{let n=uo(t),r=n!==""?mo(e,t):t.title;return{key:t.name,text:n===""?r:se(e.filterchip,{title:r,value:n})}},wo=e=>{let{labels:t,filters:n}=e,r=e.measure==="resolution"?"submission:resolutiontime":"submission:waittime",o=p=>ao(p)&&(p.facet!=="waited"||p.name===r),a=n.filter(o),l=n.filter(p=>!o(p)),u=p=>n.find(_=>_.name===p),i=e.downloadurl!==""&&e.formats.length>0,s=aa(e.measure,e.scope,e.appliedsearch),w=i?e.formats.map(p=>({key:p.value,label:p.label,href:`${e.downloadurl}&parameters=${s}&download=${encodeURIComponent(p.value)}`})):[],b=e.presets.map(p=>({name:p.name,label:la(t,p.name),active:p.active}));return po(on,{labels:t,narrow:e.narrow,scopes:[{value:"all",label:t.all},{value:"awaiting",label:t.awaiting},{value:"decided",label:t.decided}],scope:e.scope,total:e.total,facets:a.map(p=>sa(t,p)),values:Object.fromEntries(a.map(p=>[p.name,Kn(p)])),panelnote:l.length>0?ca("p",{className:"enrol_apply-rview-note",children:[t.morefiltershelp," ",po("a",{href:e.tableurl,children:t.morefilters})]}):null,chips:n.filter(p=>p.applied).map(p=>ia(t,p)),columns:e.columns,sets:b,usedefault:e.usedefault,haswidths:e.haswidths,view:e.view,views:oa,tableurl:e.tableurl,downloads:w,search:e.search,searchmin:e.searchmin,searching:e.searching,onScope:p=>e.onScope(p),onSearch:e.onSearch,onFacet:(p,_)=>{let c=u(p);c&&e.onFilter(c,_)},onRemoveChip:p=>{let _=u(p);_&&e.onRemoveFilter(_)},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll,onColumn:e.onColumn,onSet:p=>{let _=e.presets.find(c=>c.name===p);_&&e.onPreset(_)},onDefaultColumns:e.onDefaultColumns,onResetWidths:e.onResetWidths,onView:e.onView})};import{Fragment as ha,jsx as pn}from"react/jsx-runtime";var ua=["outcome","wait","decided","group"],da={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},pa=180,ma={applicant:200,submitted:104,decided:104},wa=80,ga=800,mn=yt(da,pa,ma,wa,ga),De=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",wn=(e,t)=>yr(t,ua.includes(e)),Ht=({column:e,html:t})=>pn(ln,{parts:wn(e,t)}),gn=({row:e,label:t})=>e.reviewurl===""?null:pn("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:e.reviewurl,children:t}),hn=({row:e,identity:t})=>pn(ha,{children:t.map(n=>{let r=De(e,n.key);return r===""?null:pn(ge,{name:"enrol_apply-rview-sub",title:Jt(r),html:r},n.key)})});import{Fragment as go,jsx as ue,jsxs as qt}from"react/jsx-runtime";var fa=["applicant","outcome","submitted","wait","decided","group","method"],Wt=({row:e,column:t})=>{let n=wn(t,De(e,t))[0]??"";return n===""?null:ue(ge,{name:"enrol_apply-rview-inline",html:n})},va=(e,t,n,r)=>{let o=l=>t.some(u=>u.key===l),a=t.filter(l=>!fa.includes(l.key)&&De(r,l.key).trim()!=="");return{head:qt(go,{children:[qt("div",{className:"enrol_apply-rview-card-who",children:[ue(ge,{name:"enrol_apply-rview-card-name",html:De(r,"applicant")}),o("outcome")?ue(Wt,{row:r,column:"outcome"}):null,ue(hn,{row:r,identity:n})]}),ue(gn,{row:r,label:e.review})]}),lines:qt(go,{children:[qt("div",{className:"enrol_apply-rview-card-line"+(r.open?" enrol_apply-rview-card-line--open":""),children:[o("wait")?ue(Wt,{row:r,column:"wait"}):null,o("wait")&&o("submitted")?ue("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("submitted")?ue(Wt,{row:r,column:"submitted"}):null]}),o("decided")?ue("div",{className:"enrol_apply-rview-card-line",children:wn("decided",De(r,"decided")).map((l,u)=>ue(ge,{name:"enrol_apply-rview-inline",html:l},u))}):null,o("group")||o("method")?qt("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",children:[o("group")?ue(Wt,{row:r,column:"group"}):null,o("group")&&o("method")&&De(r,"group")!==""?ue("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("method")?ue(Wt,{row:r,column:"method"}):null]}):null]}),fields:a.map(l=>({key:l.key,title:l.title,content:ue(Ht,{column:l.key,html:De(r,l.key)})}))}},ho=({labels:e,columns:t,identity:n,rows:r,single:o})=>ue(Rt,{labels:e,rows:r,single:o,renderCard:a=>va(e,t,n,a)});import{Fragment as ba,jsx as tt,jsxs as zn}from"react/jsx-runtime";var ya=({row:e,longest:t})=>!e.open&&!e.decidedbyperson?null:tt("span",{className:"enrol_apply-rview-waitbar"+(e.open?" enrol_apply-rview-waitbar--open":""),"aria-hidden":"true",children:tt("span",{style:{width:`${Math.min(100,Math.round(e.wait/t*100))}%`}})}),fo=({labels:e,columns:t,identity:n,rows:r,widths:o,sort:a,direction:l,onSort:u,onWidth:i,onWidthCommit:s})=>{let w=Math.max(86400,...r.filter(b=>b.open||b.decidedbyperson).map(b=>b.wait));return tt(bt,{labels:e,columns:t,lead:"applicant",rows:r,widths:o,sizing:mn,sort:a,direction:l,renderLead:(b,p)=>zn("div",{className:"enrol_apply-rview-applicant",children:[zn("div",{className:"enrol_apply-rview-applicant-text",children:[tt(Ht,{column:p.key,html:De(b,p.key)}),tt(hn,{row:b,identity:n})]}),tt(gn,{row:b,label:e.review})]}),renderCell:(b,p)=>zn(ba,{children:[tt(Ht,{column:p.key,html:De(b,p.key)}),p.key==="wait"?tt(ya,{row:b,longest:w}):null]}),onSort:u,onWidth:i,onWidthCommit:s})};import{fetchOne as Bt}from"@moodle/lms/core/ajax";var vo=(e,t,n)=>Bt({methodname:"enrol_apply_report_rows",args:{enrolid:e,...t,facets:n}}),yo=(e,t,n,r)=>Bt({methodname:"enrol_apply_report_summary",args:{enrolid:e,measure:t,scope:n,search:r}}),bo=(e,t)=>Bt({methodname:"enrol_apply_set_report_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}}),Ro=(e,t,n)=>Bt({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:JSON.stringify({measure:t}),values:JSON.stringify(n)}}),_o=(e,t)=>Bt({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:JSON.stringify({measure:t})}});import{Fragment as Sa,jsx as nt,jsxs as Yn}from"react/jsx-runtime";var Ra=300,_a=500,No="enrol_apply_report_view",Na=["applicant","outcome","submitted","wait","decided","group"],ka=e=>{let{labels:t,enrolid:n,reportid:r}=e,o=I(null),a=Yt(o),[l,u]=Ne(()=>Zt(No)),i={measure:e.measure,scope:"all",search:"",page:0,perpage:e.perpage,sort:"",direction:"desc"},s=I(i),[w,b]=Ne(i),[p,_]=Ne(""),[c,k]=Ne(null),[M,y]=Ne(!0),[O,Z]=Ne(!1),[K,F]=Ne(null),[de,G]=Ne(!0),[X,pe]=Ne(!1),[f,V]=Ne(!1),Q=I(0),g=I(0),h=I(Promise.resolve()),L=I(null),W=I(!1),J=I(0),Fe=I(0),$e=I(Promise.resolve()),oe=I(!1),le=I(!1),Qe=I(!1),[me,Ue]=Ne({}),[rt,wt]=Ne({}),$t=m=>m||f,Ie=I(0),Ae=I(0),ke=I(null),Se=I(null),he=I(null),we=I(null),Ke=I(!1),Te=I(null),Ee=I(null),ot=I(null),z=I(()=>{}),Qt=()=>{Ie.current+=1,oe.current=oe.current||ke.current!==null,le.current=le.current||ke.current!==null},fe=jn((m,S,C=!1)=>{if(oe.current=oe.current||S,Q.current>0||J.current>0){le.current=!0;return}le.current=!1;let q=oe.current,be=++Ie.current;ke.current||(ke.current=ne("enrol_apply/report:rows")),y(!0),vo(n,m,q).then(Re=>{be===Ie.current&&(oe.current=!1,C||(L.current=null,W.current=!1),Re.counted&&wt(Object.fromEntries(Re.filters.map(d=>[d.name,d]))),Ke.current||(Ke.current=!0,Ue(Object.fromEntries(Re.preference.widths.map(d=>[d.key,d.width])))),Re.page!==s.current.page&&(s.current={...s.current,page:Re.page},b(s.current)),k(Re),Z(C),y(!1))}).catch(()=>{be===Ie.current&&(Z(!0),y(!1))})},[n]),Ge=jn(m=>{if(Q.current>0){Qe.current=!0;return}Qe.current=!1;let S=++Ae.current;Se.current||(Se.current=ne("enrol_apply/report:band")),G(!0),yo(n,m.measure,m.scope,m.search).then(C=>{S===Ae.current&&(F(C),pe(!1),G(!1))}).catch(()=>{S===Ae.current&&(pe(!0),G(!1))})},[n]),ve=jn((m,S,C)=>{s.current={...s.current,...m},b(s.current),S&&fe(s.current,C),C&&Ge(s.current)},[fe,Ge]);fn(()=>{!M&&ke.current&&(ke.current(),ke.current=null)},[M,c,O]),fn(()=>{!de&&Se.current&&(Se.current(),Se.current=null)},[de,K,X]),fn(()=>{fe(s.current,!0),Ge(s.current)},[fe,Ge]),fn(()=>()=>{he.current!==null&&window.clearTimeout(he.current),we.current?.(),z.current()},[]);let vn=m=>{u(m),Xt(No,m)},Ce=()=>{he.current!==null&&(window.clearTimeout(he.current),he.current=null),we.current?.(),we.current=null},Ut=m=>{_(m);let S=m.trim(),C=S.length>=e.searchmin?S:"";if(C===s.current.search){Ce();return}if(m===""){Ce(),ve({search:"",page:0},!0,!0);return}he.current!==null&&window.clearTimeout(he.current),we.current||(we.current=ne("enrol_apply/report:search")),he.current=window.setTimeout(()=>{he.current=null,ve({search:C,page:0},!0,!0),we.current?.(),we.current=null},Ra)},Oe=m=>{let S=m(L.current??io(gt)),C=ne("enrol_apply/report:filters"),q=++g.current;L.current=S,Q.current+=1,V(!0),Qt(),Ae.current+=1,Qe.current=Qe.current||Se.current!==null,h.current=h.current.then(()=>{if(q!==g.current)return!0;let be=s.current.measure;return Object.keys(S).length>0?Ro(r,be,S):_o(r,be)}).then(()=>!0,()=>!1).then(be=>{Q.current-=1,q===g.current&&(W.current=!be,V(!1),be?ve({page:0},!0,!0):(Z(!0),y(!1),pe(Re=>Re||Qe.current),G(!1),le.current&&(s.current={...s.current,page:0},b(s.current),fe(s.current,!0,!0),Ge(s.current)))),C()})},ze=m=>{W.current?Oe(S=>S):m()},gt=(c?.filters??[]).map(m=>rt[m.name]?{...m,options:rt[m.name].options,groupings:rt[m.name].groupings}:m),lt=c?.columns??[],ht=lt.filter(m=>!m.fixed&&m.active).map(m=>m.key),je=c?.preference.usedefault??!0,Me=(m,S)=>{let C=ne("enrol_apply/report:preference"),q=S?++Fe.current:0;S&&(J.current+=1,Qt());let be=$e.current.then(()=>bo(n,m)).then(()=>!0,()=>!1);$e.current=be.then(Re=>{J.current-=S?1:0,S&&q===Fe.current&&(Re?fe(s.current,!1):(Z(!0),y(!1),le.current&&fe(s.current,!1,!0))),C()})},He=m=>Object.entries(m).map(([S,C])=>({key:S,width:C})),ft=(m,S)=>{let C=S?[...ht,m]:ht.filter(q=>q!==m);c&&k({...c,columns:c.columns.map(q=>q.key===m?{...q,active:S}:q),preference:{...c.preference,usedefault:!1,columns:C}}),Me({usedefault:!1,columns:C,widths:He(me)},!0)},Kt=()=>{Te.current!==null&&(window.clearTimeout(Te.current),Te.current=null);let m=ot.current;ot.current=null,m!==null&&Me({usedefault:je,columns:je?[]:ht,widths:He(m)},!1),Ee.current?.(),Ee.current=null};z.current=Kt;let yn=(m,S,C=!1)=>{let q={...me};if(S===null?delete q[m]:q[m]=S,Ue(q),ot.current=q,!C){Kt();return}Te.current!==null&&window.clearTimeout(Te.current),Ee.current||(Ee.current=ne("enrol_apply/report:width")),Te.current=window.setTimeout(()=>z.current(),_a)},Gt=m=>{let S=new Set(m.columns);c&&k({...c,columns:c.columns.map(C=>C.fixed?C:{...C,active:S.has(C.key)||S.has("answers")&&C.key.startsWith("answer:")}),presets:c.presets.map(C=>({...C,active:C.name===m.name})),preference:{...c.preference,usedefault:!1,columns:m.columns}}),Me({usedefault:!1,columns:m.columns,widths:He(me)},!0)},bn=m=>{let C=(c?.sort??"")===m&&c?.direction==="asc"?"desc":"asc";ve({sort:m,direction:C,page:0},!0,!1)},Rn=m=>{let S=s.current,C=lt.some(q=>q.key==="wait"&&q.active);ve({measure:m},S.scope!=="all"||S.sort==="wait"||C,!0)},_n=gt.some(m=>m.applied)||w.search!==""||w.scope!=="all",zt=lt.filter(m=>m.key.startsWith("identity:")),jt=lt.filter(m=>m.key==="applicant"||!m.fixed&&m.active),Et=l==="cards"||l==="auto"&&a,at=null;c!==null&&(at=Et?nt(ho,{labels:t,columns:jt,identity:zt,rows:c.rows,single:a}):nt(fo,{labels:t,columns:jt,identity:zt,rows:c.rows,widths:me,sort:c.sort,direction:c.direction,onSort:bn,onWidth:yn,onWidthCommit:()=>z.current()}));let st=Na.map(m=>({key:m,title:m==="applicant"?t.applicant:"",sortable:!1,default:!0,active:!0,fixed:m==="applicant"}));return Yn("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-reportview",children:[c?.narrowed?nt("p",{className:"enrol_apply-rview-narrowed",children:t.narrowed}):null,nt(lo,{labels:t,summary:K,loading:$t(de),error:X,compactHint:c?.narrowed??!1,measure:w.measure,methods:e.methods,queueurl:e.queueurl,pendingstatus:e.pendingstatus,onMeasure:Rn,onRetry:()=>ze(()=>Ge(s.current))}),nt(wo,{labels:t,narrow:a,scope:w.scope,total:c===null?null:c.total,filters:gt,columns:lt.filter(m=>!m.key.startsWith("identity:")||m.active),presets:c?.presets??[],usedefault:je,haswidths:Object.keys(me).length>0,view:l,measure:w.measure,search:p,appliedsearch:w.search,searchmin:e.searchmin,searching:M,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,onScope:m=>ve({scope:m,page:0},!0,!0),onSearch:Ut,onFilter:(m,S)=>Oe(C=>co(C,m,S)),onRemoveFilter:m=>Oe(S=>Gn(S,m)),onClearFilters:()=>Oe(()=>({})),onClearAll:()=>{_(""),Ce(),le.current=le.current||s.current.search!=="",s.current={...s.current,search:""},L.current!==null||gt.some(m=>m.applied)?Oe(()=>({})):ve({page:0},!0,!0)},onColumn:ft,onPreset:Gt,onDefaultColumns:()=>{c&&k({...c,preference:{...c.preference,usedefault:!0,columns:[]}}),Me({usedefault:!0,columns:[],widths:He(me)},!0)},onResetWidths:()=>{Ue({}),Me({usedefault:je,columns:je?[]:ht,widths:[]},!1)},onView:vn}),nt(Nt,{labels:t,loading:$t(M),loaded:c!==null,error:O,total:c?.total??0,filtered:_n,cards:Et,narrow:a,skeleton:{columns:st,lead:"applicant",widths:me,sizing:mn},onRetry:()=>ze(()=>fe(s.current,!0)),children:at}),c!==null&&c.total>0?nt(vt,{labels:t,page:w.page,perpage:w.perpage,perpages:e.perpages,total:c.total,shown:c.rows.length,narrow:a,onPage:m=>ve({page:m},!0,!1),onPerpage:m=>ve({perpage:m,page:0},!0,!1)}):null,e.retention!==""?Yn("p",{className:"enrol_apply-rview-retention","data-region":"enrol_apply-retention",children:[e.retention,e.retentionurl!==""?Yn(Sa,{children:[" ",nt("a",{href:e.retentionurl,children:t.retentionchange})]}):null]}):null]})},ko=ka;import{jsx as So}from"react/jsx-runtime";var Ea=e=>e.mount===void 0||e.mount==="report"?So(ko,{...e}):e.mount==="queue"?So(no,{...e}):null,xc=Ea;export{xc as default};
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

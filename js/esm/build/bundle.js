import{useCallback as Gt,useEffect as gt,useRef as Y,useState as ye}from"react";import{useEffect as Ps,useLayoutEffect as xs,useState as Tr}from"react";var Ms=576,on=e=>{let[t,n]=Tr(!1);return Ps(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let o=new ResizeObserver(s=>{let l=s[0]?.contentRect.width??r.clientWidth;n(l>0&&l<Ms)});return o.observe(r),()=>o.disconnect()},[e]),t},Or=(e,t)=>{let[n,r]=Tr(!1);return xs(()=>{let o=e.current;if(!o)return;let s=()=>r(o.scrollWidth>o.clientWidth+1);if(s(),typeof ResizeObserver>"u")return;let l=new ResizeObserver(s);return l.observe(o),t.current&&l.observe(t.current),()=>l.disconnect()},[e,t]),n},sn=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},ln=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Wl}from"react";import{useEffect as Ds,useId as Hs,useRef as Is,useState as Vs}from"react";import{useMemo as Ls}from"react";import{jsx as Ts}from"react/jsx-runtime";var de=({assets:e,name:t,className:n=""})=>{let r=Object.hasOwn(e.icons,t)?e.icons[t]:null,o=Ls(()=>({__html:r??""}),[r]);return r===null?null:Ts("span",{className:`enrol-apply-kit-icon ${n}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:o})};import{useLayoutEffect as Os}from"react";var Ar="--enrol-apply-kit-room",As=.7,Fs=8,Bs=256,an=(e,t)=>{Os(()=>{let n=e.current;if(!t||!n)return;let r=()=>{let o=window.innerHeight-n.getBoundingClientRect().top-Fs;n.style.setProperty(Ar,`${Math.min(window.innerHeight*As,Math.max(o,Bs))}px`)};return r(),window.addEventListener("resize",r),window.addEventListener("scroll",r,!0),()=>{window.removeEventListener("resize",r),window.removeEventListener("scroll",r,!0),n.style.removeProperty(Ar)}},[e,t])};import{Fragment as Fr,jsx as re,jsxs as Vn}from"react/jsx-runtime";var $s=e=>{let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]')),n=t.indexOf(document.activeElement),r={ArrowDown:(n+1)%t.length,ArrowUp:(Math.max(n,0)-1+t.length)%t.length,Home:0,End:t.length-1};e.key===" "&&t[n]instanceof HTMLAnchorElement?(e.preventDefault(),t[n].click()):e.key in r&&t.length>0&&(e.preventDefault(),t[r[e.key]].focus())},Ws=e=>{try{return["http:","https:"].includes(new URL(e,document.baseURI).protocol)}catch{return!1}},qs=({assets:e,item:t,kind:n,stop:r,reason:o,onFocus:s,onSelect:l})=>{let i=Vn(Fr,{children:[n==="menuitemcheckbox"?re("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:re(de,{assets:e,name:"tick"})}):re(de,{assets:e,name:t.icon??""}),re("span",{className:"enrol-apply-kit-menu-label",children:t.label}),t.hint?Vn(Fr,{children:[" ",re("span",{className:"enrol-apply-kit-menu-hint"+(t.marked?" enrol-apply-kit-menu-hint--new":""),children:t.hint})]}):null,n==="menuitemradio"?re(de,{assets:e,name:"tick",className:"enrol-apply-kit-tick"}):null]}),p={className:"enrol-apply-kit-menu-item"+(t.destructive?" enrol-apply-kit-menu-item--danger":""),role:n,tabIndex:r?0:-1,"aria-disabled":t.disabled?!0:void 0,"aria-describedby":o,onFocus:s,onClick:l};return t.href===void 0?re("button",{type:"button","aria-checked":n==="menuitem"?void 0:!!t.checked,...p,children:i}):re("a",{href:t.disabled?void 0:t.href,...p,className:`${p.className} dropdown-item`,children:i})},Br=({assets:e,id:t,label:n,open:r,sections:o,onSelect:s})=>{let l=Hs(),i=Is(null),[p,a]=Vs(null);an(i,r);let d=o.map(u=>({...u,items:u.items.map(f=>f.href===void 0||Ws(f.href)?f:{...f,disabled:!0})})),c=d.flatMap(u=>u.items),m=c.filter(u=>!u.disabled),h=(c.find(u=>u.key===p)??m.find(u=>u.checked)??m[0]??c[0])?.key;return Ds(()=>{r?i.current?.querySelector('[tabindex="0"]')?.focus():a(null)},[r]),re("div",{className:"enrol-apply-kit-menu",id:t,role:"menu","aria-label":n,hidden:!r,ref:i,onKeyDown:$s,children:d.map((u,f)=>{let E=`${l}-${f}`,R=`${E}-note`;return Vn("div",{className:"enrol-apply-kit-menu-section",role:u.label?"group":"presentation","aria-labelledby":u.label?E:void 0,children:[f>0?re("div",{className:"enrol-apply-kit-menu-sep",role:"separator"}):null,u.label?re("div",{className:"enrol-apply-kit-menu-head",id:E,role:"presentation",children:u.label}):null,u.items.map(k=>re(qs,{assets:e,item:k,kind:u.kind,stop:k.key===h,reason:u.note&&k.disabled&&!k.checked?R:void 0,onFocus:()=>a(k.key),onSelect:()=>{k.disabled||s(k)}},k.key)),u.note?re("div",{className:"enrol-apply-kit-menu-note",id:R,role:"presentation",children:u.note}):null]},E)})})},Ft=({sections:e,onClose:t,...n})=>re(Br,{...n,sections:e.filter(r=>r.items.length>0).map(({label:r,choices:o,note:s,items:l})=>({label:r,kind:o?"menuitemradio":"menuitem",note:s,items:l})),onSelect:r=>{r.onSelect?.(),t()}}),$n=({groups:e,actions:t=[],...n})=>re(Br,{...n,sections:[...e.map(r=>({...r,kind:"menuitemcheckbox"})),{kind:"menuitem",items:t}].filter(r=>r.items.length>0),onSelect:r=>r.onSelect?.()});import{useRef as Qs}from"react";import{useCallback as Ks,useEffect as Dr,useRef as Gs}from"react";var Us=(e,t,n)=>{let r=window.getComputedStyle(e.currentTarget).direction==="rtl";switch(e.key){case"Home":return 0;case"End":return n-1;case"ArrowDown":case(r?"ArrowLeft":"ArrowRight"):return(t+1)%n;case"ArrowUp":case(r?"ArrowRight":"ArrowLeft"):return(Math.max(t,0)-1+n)%n;default:return-1}},cn=(e,t)=>{let n=Array.from(e.currentTarget.querySelectorAll('[role="radio"]')),r=n.length===0?-1:Us(e,n.indexOf(document.activeElement),n.length);r<0||(e.preventDefault(),t(r),n[r].focus())},Bt=()=>{let e=Gs(null);return Dr(()=>{let t=document.activeElement;if(e.current&&(t===null||t===document.body)){let n=e.current();e.current=null,n?.focus()}}),Dr(()=>{let t=()=>{e.current=null};return document.addEventListener("pointerdown",t,!0),document.addEventListener("keydown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",t,!0)}},[]),Ks(t=>{e.current=t},[])};var C=(e,t)=>(e??"").split("{$a}").join(t),K=(e,t)=>(e??"").replace(/\{\$a->(\w+)\}/g,(n,r)=>Object.hasOwn(t,r)?t[r]:n),un=(e,t,n,r=y(n))=>C(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r);function y(e){try{return new Intl.NumberFormat(document.documentElement.lang||void 0).format(e)}catch{return String(e)}}var xe=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase().trim();import{jsx as Wn,jsxs as Hr}from"react/jsx-runtime";var qn=({assets:e,chips:t,onClearAll:n,aside:r,fallback:o})=>{let s=Qs(null),l=Bt(),i=p=>{let a=s.current?.querySelectorAll(".enrol-apply-kit-chip")??[];return a[Math.min(p,a.length-1)]??o?.()??null};return Hr("div",{className:"enrol-apply-kit-chips","data-region":"enrol-apply-kit-chips",hidden:t.length===0&&!r,ref:s,children:[t.map((p,a)=>Hr("button",{type:"button",className:"enrol-apply-kit-chip","aria-label":C(e.strings.removefilter,p.text),onClick:()=>{l(()=>i(a)),p.onRemove()},children:[Wn("span",{className:"enrol-apply-kit-chip-text",children:p.text}),Wn(de,{assets:e,name:"remove"})]},p.key)),t.length>1?Wn("button",{type:"button",className:"enrol-apply-kit-clearall",onClick:()=>{l(()=>i(0)),n()},children:e.strings.clearall}):null,r]})};import{jsx as Ir}from"react/jsx-runtime";var Xe=({value:e,loud:t=!1})=>e===void 0?null:t?Ir("span",{className:"enrol-apply-kit-badge","aria-hidden":"true",hidden:e===0,children:y(e)}):Ir("small",{className:"enrol-apply-kit-counter",children:y(e)});import{useCallback as xl,useEffect as go,useLayoutEffect as rr,useRef as pn,useState as sr}from"react";import{createPortal as Ml}from"react-dom";var Kn=(e,t)=>e.map((n,r)=>({key:`link-${r}`,label:n.label,icon:n.icon??t,href:n.href})),Vr=({strings:e},t)=>{let n=(r,o)=>({label:r,choices:!0,note:o?.choices.find(s=>s.unavailable)?.unavailable,items:(o?.choices??[]).map(s=>({key:`${r}-${s.value}`,label:s.label,icon:s.icon,checked:s.value===o?.value,disabled:!!s.unavailable,onSelect:()=>o?.onChange(s.value)}))});return[n(e.groupby,t.group),n(e.sortby,t.sort)]},Gn=({strings:e},t)=>{let n={auto:e.viewauto,table:e.table,cards:e.cards,list:e.list};return[...t.automatic?[{value:"auto",hint:e.viewautohint}]:[],...t.choices].map(o=>({...o,label:o.label??n[o.value]??o.value,icon:o.icon??o.value}))},$r=(e,t)=>{let n=[],r=[];return Gn(e,t).forEach(o=>(o.separated?r:n).push({key:`view-${o.value}`,label:o.label,icon:o.icon,hint:o.hint,checked:o.value===t.value,onSelect:()=>t.onChange(o.value)})),[{choices:!0,items:n},{choices:!0,items:r},{items:Kn(t.links??[],"table")}]},Wr=({strings:e},t)=>{let{limit:n}=t,r=new Set(t.shown),o=t.catalogue.filter(a=>!a.fixed&&r.has(a.key)).length,s=n!==void 0&&o>=n.most,l=o<=(n?.least??0),i=a=>t.onChange(t.catalogue.filter(d=>d.fixed||(d.key===a?!r.has(a):r.has(d.key))).map(d=>d.key)),p=[...new Set(t.catalogue.map(a=>a.heading))];return[{label:e.columnsets,items:(t.sets??[]).map(a=>({key:`set-${a.name}`,label:a.label,checked:a.active,onSelect:()=>{a.active||t.onSet?.(a.name)}}))},...p.map(a=>({label:a,note:s?n.note:void 0,items:t.catalogue.filter(d=>d.heading===a).map(d=>({key:`column-${d.key}`,label:d.label,hint:d.hint??(d.fixed&&e.alwaysshown||d.isnew&&e.new||void 0),marked:d.isnew&&!d.hint&&!d.fixed,checked:d.fixed||r.has(d.key),disabled:d.fixed||(r.has(d.key)?l:s),onSelect:()=>i(d.key)}))}))]},qr=({strings:e},t)=>[{key:"default",label:e.defaultcolumns,icon:"columns",disabled:t.isDefault,onSelect:t.onDefault},...t.onResetWidths?[{key:"widths",label:e.resetwidths,icon:"reset",disabled:!t.hasWidths,onSelect:t.onResetWidths}]:[]];var $e=(e,t)=>{if(!e)return{};let n=()=>e(t),r=()=>e(null);return{onPointerEnter:o=>{(o.pointerType==="mouse"||o.pointerType==="pen")&&n()},onPointerLeave:r,onFocus:n,onBlur:r}};import{jsx as Un,jsxs as js}from"react/jsx-runtime";var bt=({assets:e,icon:t,label:n,tip:r,chevron:o=!1,badge:s,pressed:l,popup:i,expanded:p,controls:a,held:d=!1,preview:c,onClick:m,onKeyDown:h,ref:u})=>js("button",{type:"button",className:"enrol-apply-kit-iconbtn","aria-label":n,"data-enrol-apply-kit-tip":r??n,"aria-pressed":l,"aria-haspopup":i,"aria-expanded":p,"aria-controls":a,"aria-disabled":d||void 0,ref:u,onClick:d?void 0:m,onKeyDown:d?void 0:h,...c?$e(c.onPreview,c.criterion):{},children:[Un(de,{assets:e,name:t}),o?Un(de,{assets:e,name:"chevron",className:"enrol-apply-kit-chevron"}):null,Un(Xe,{value:s,loud:!0})]});import{jsx as Rt,jsxs as Kr}from"react/jsx-runtime";var Gr=({id:e,assets:t,favourites:n,organise:r,columns:o,view:s,downloads:l,downloadsHeld:i,inforce:p,filters:a,onPreview:d,layer:c,setLayer:m,closeLayer:h})=>{let{strings:u}=t,f=l.length>0||i;if(p===null&&!f&&![n,r,o,s].some(Boolean))return null;let E=(S,N,B)=>{let W=B!==void 0;return Kr("span",{className:"enrol-apply-kit-anchor",children:[Rt(bt,{assets:t,...N,chevron:W,popup:W?"menu":"dialog",expanded:c===S,controls:`${e}-${S}`,onClick:()=>m(c===S?null:S),onKeyDown:V=>{W&&(V.key==="ArrowDown"||V.key==="ArrowUp")&&(V.preventDefault(),m(S))},ref:S==="filters"?a:void 0}),B]})},R=(S,N)=>({assets:t,id:`${e}-${S}`,label:N,open:c===S}),k=s?Gn(t,s):[];return Kr("div",{className:"enrol-apply-kit-capsule",children:[n?Rt(bt,{assets:t,icon:n.pressed?"staron":"star",label:n.count===void 0?u.favourites:C(u.favouritescount,y(n.count)),tip:u.favourites,pressed:n.pressed,preview:{criterion:{kind:"favourites"},onPreview:d},onClick:n.onToggle}):null,p===null?null:E("filters",{icon:"filter",label:p>0?C(u.filtersinforce,y(p)):u.filters,badge:p}),r?E("organise",{icon:"organise",label:u.organise},Rt(Ft,{...R("organise",u.organise),sections:Vr(t,r),onClose:h})):null,o?E("columns",{icon:"columns",label:u.columns},Rt($n,{...R("columns",u.columns),groups:Wr(t,o),actions:qr(t,o)})):null,s?E("view",{icon:(k.find(S=>S.value===s.value)??k[0])?.icon??"list",label:u.view},Rt(Ft,{...R("view",u.view),sections:$r(t,s),onClose:h})):null,f?E("download",{icon:"download",label:u.download,held:i},Rt(Ft,{...R("download",u.download),sections:[{items:Kn(l,"download")}],onClose:h})):null]})};import{useEffect as zs,useId as Ys,useRef as Qr,useState as Ur}from"react";import{Fragment as tl,jsx as U,jsxs as Be}from"react/jsx-runtime";var Js=8,Qn=50,jn=(e,t,n)=>{let r={...e,[t]:n};return n.length===0&&delete r[t],r},jr=(e,t)=>e.options.filter(n=>n.count!==0||t.includes(n.value)),zr=(e,t,n)=>t.includes(n)?t.filter(r=>r!==n):e.kind==="single"?[n]:[...t,n],Xs=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:s,onPreview:l})=>{let{strings:i}=e,[p,a]=Ur(""),[d,c]=Ur(""),m=Qr(null),h=Bt(),u=(t.groupings??[]).length>1?t.groupings??[]:[],f=u.find(N=>N.id===d)?.options??null,E=xe(p),R=n.filter(N=>r.includes(N.value)),k=n.filter(N=>!r.includes(N.value)&&xe(N.label).includes(E)&&(f===null||f.includes(N.value))),S=C(t.find?.label??i.searchoptions,y(t.total??t.options.length));return Be(tl,{children:[Be("div",{className:"enrol-apply-kit-fpanel-find",children:[U("input",{ref:m,type:"search",className:"form-control form-control-sm",placeholder:S,"aria-label":S,autoComplete:"off",value:p,onChange:N=>a(N.target.value)}),u.length>0?Be("select",{className:"form-select form-select-sm","aria-label":i.grouping,value:d,onChange:N=>c(N.target.value),children:[U("option",{value:"",children:i.allgroupings}),u.map(N=>U("option",{value:N.id,children:N.name},N.id))]}):null]}),Be("div",{className:"enrol-apply-kit-fpanel-list",role:"group","aria-labelledby":o,children:[[...R,...k.slice(0,Qn)].map(N=>Be("button",{type:"button",className:"enrol-apply-kit-fpanel-row","aria-pressed":r.includes(N.value),onClick:()=>{h(()=>m.current),s(zr(t,r,N.value))},...$e(l,{kind:"facet",facet:t.key,value:N.value}),children:[U("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:U(de,{assets:e,name:"tick"})}),U("span",{className:"enrol-apply-kit-fpanel-label",children:N.label})," ",U(Xe,{value:N.count})]},N.value)),k.length>Qn?U("p",{className:"enrol-apply-kit-note",children:C(u.length>0?i.moregrouping:i.more,y(k.length-Qn))}):null,R.length+k.length===0?U("p",{className:"enrol-apply-kit-note",children:t.find?.nomatch??i.nomatch}):null]})]})},Zs=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:s,onPreview:l})=>{let i=t.kind==="single",p=i?[{value:"",label:e.strings.any},...n]:n,a=r[0]??"",d=n.some(m=>m.value===a)?a:"",c=m=>{s(i?m===""?[]:[m]:zr(t,r,m))};return U("div",{className:"enrol-apply-kit-fpanel-opts",role:i?"radiogroup":"group","aria-labelledby":o,onKeyDown:i?m=>cn(m,h=>c(p[h].value)):void 0,children:p.map(m=>Be("button",{type:"button",className:"enrol-apply-kit-fpanel-opt",onClick:()=>c(m.value),...m.value===""?{}:$e(l,{kind:"facet",facet:t.key,value:m.value}),...i?{role:"radio","aria-checked":m.value===a,tabIndex:m.value===d?0:-1}:{"aria-pressed":r.includes(m.value)},children:[U("span",{className:"enrol-apply-kit-fpanel-label",children:m.label})," ",U(Xe,{value:m.count})]},m.value))})},el=({assets:e,facet:t,chosen:n,onChoose:r,onPreview:o})=>{let s=Ys(),l=jr(t,n),i=t.options.length>Js?Xs:Zs;return l.length===0?null:Be("div",{className:"enrol-apply-kit-fpanel-group",children:[U("div",{className:"enrol-apply-kit-fpanel-head",id:s,children:t.label}),U(i,{assets:e,facet:t,shown:l,chosen:n,headid:s,onChoose:r,onPreview:o}),t.note?U("p",{className:"enrol-apply-kit-note",children:t.note}):null]})},zn=({assets:e,id:t,open:n,sheet:r=!1,restored:o=!1,facets:s,values:l,total:i,note:p,onChange:a,onClear:d,onShow:c,onPreview:m})=>{let{strings:h}=e,u=Qr(null),f=Bt();an(u,n&&!r);let E=s.some(k=>k.options.some(S=>S.count!==void 0)),R=s.length>0&&s.every(k=>jr(k,l[k.key]??[]).length===0);return zs(()=>{n&&!o&&u.current?.focus()},[n,r]),Be("div",{className:"enrol-apply-kit-fpanel"+(r?" enrol-apply-kit-fpanel--sheet":""),id:t,role:"dialog","aria-label":h.filters,tabIndex:-1,hidden:!n,ref:u,children:[Be("div",{className:"enrol-apply-kit-fpanel-body",children:[s.map(k=>U(el,{assets:e,facet:k,chosen:l[k.key]??[],onChoose:S=>{f(()=>u.current),a(jn(l,k.key,S))},onPreview:m},k.key)),R?U("p",{className:"enrol-apply-kit-note",children:h.nomatch}):null,p?U("div",{className:"enrol-apply-kit-note",children:p}):null]}),Be("div",{className:"enrol-apply-kit-fpanel-foot",children:[U("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:d,children:h.clearfilters}),U("button",{type:"button",className:"btn btn-sm btn-primary",onClick:c,children:i!==null&&E?C(h.showcount,y(i)):h.show})]})]})};import{useEffect as cl,useRef as ul}from"react";import{useEffect as dn,useRef as to}from"react";var nl=5,rl=8,ol=5,Yr=(e,t)=>{let n=e.indexOf(t);if(n<0)return-1;for(;n>=0;){if(n===0||!/[\p{L}\p{N}]/u.test(e.charAt(n-1)))return 0;n=e.indexOf(t,n+1)}return 1},sl=({label:e,group:t=""},n)=>{let r=[Yr(xe(e),n),Yr(xe(t),n)];return[r[0]===0,r[1]===0,r[0]===1,r[1]===1].indexOf(!0)},Jr=(e,t,n)=>e.map(r=>({suggestion:r,rank:sl(r,t)})).filter(({rank:r})=>r>=0).sort((r,o)=>r.rank-o.rank||(o.suggestion.count??-1)-(r.suggestion.count??-1)).slice(0,n).map(({suggestion:r})=>r),Xr=({filters:e,items:t=[]},n,r)=>{let o=xe(n),s=e.filter(({count:l})=>l!==0);return o.length<Math.max(r,1)?{filters:s.sort((l,i)=>(i.count??-1)-(l.count??-1)).slice(0,nl),items:[]}:{filters:Jr(s,o,rl),items:Jr(t,o,ol)}},Zr=(e,t)=>{let n=xe(t),r=Array.from(e).flatMap((p,a)=>(xe(p)||(p.trim()===""?" ":"")).split("").map(d=>({folded:d,place:a}))),o=n===""?-1:r.map(({folded:p})=>p).join("").indexOf(n);if(o<0)return[e,"",""];let s=Array.from(e),l=r[o].place,i=r[o+n.length-1].place+1;return[s.slice(0,l).join(""),s.slice(l,i).join(""),s.slice(i).join("")]};import{Fragment as eo,jsx as kt,jsxs as Dt}from"react/jsx-runtime";var ll=({id:e,suggestion:t,typed:n,active:r,onChoose:o,criterion:s,onPreview:l})=>{let{label:i,group:p,count:a}=t,[d,c,m]=Zr(i,n),h=to(null);return dn(()=>{r&&h.current?.scrollIntoView?.({block:"nearest"})},[r]),Dt("div",{className:"enrol-apply-kit-suggest-option",id:e,role:"option","aria-selected":r,ref:h,onClick:o,...$e(l,s),children:[Dt("span",{className:"enrol-apply-kit-suggest-label",title:i,children:[d,c===""?null:kt("mark",{className:"enrol-apply-kit-suggest-mark",children:c}),m]}),p?Dt(eo,{children:[" ",kt("span",{className:"enrol-apply-kit-suggest-group",children:p})]}):null,a===void 0?null:Dt(eo,{children:[" ",kt("span",{className:"enrol-apply-kit-suggest-count",children:y(a)})]})]})},al=(e,t)=>{let n=to(t);dn(()=>{n.current=t}),dn(()=>n.current?.(e),[JSON.stringify(e)]),dn(()=>()=>n.current?.(null),[])},no=({assets:e,id:t,label:n,offer:r,itemsLabel:o,typed:s,active:l,onChoose:i,onPreview:p})=>{let a=[{name:"filters",kind:"filter",head:s===""?e.strings.startfilter:e.strings.filters,from:0,list:r.filters},{name:"items",kind:"item",head:o,from:r.filters.length,list:r.items}].filter(({list:c})=>c.length>0),d=a.flatMap(({kind:c,list:m})=>m.map(({key:h})=>({kind:c,key:h})));return al(d[l]??null,p),kt("div",{className:"enrol-apply-kit-suggest",id:t,role:"listbox","aria-label":n,onMouseDown:c=>c.preventDefault(),children:a.map(({name:c,head:m,from:h,list:u})=>Dt("div",{role:m?"group":"presentation","aria-labelledby":m?`${t}-${c}`:void 0,children:[m?kt("div",{className:"enrol-apply-kit-menu-head",id:`${t}-${c}`,role:"presentation",children:m}):null,u.map((f,E)=>kt(ll,{id:`${t}-${h+E}`,suggestion:f,typed:s,active:h+E===l,onChoose:()=>i(h+E),criterion:d[h+E],onPreview:p},f.key))]},c))})};import{useEffect as ro,useState as oo}from"react";var il={filters:[],items:[]},so=({value:e,min:t,suggestions:n,onChange:r},o,s)=>{let[l,i]=oo(!0),[p,a]=oo(-1),d=n&&o?Xr(n,e,t):il,c=d.filters.length+d.items.length,m=l&&c>0,h=m&&p<c?p:-1;ro(()=>{i(!0),a(-1)},[o]),ro(()=>a(-1),[e]);let u=f=>{let E=d.filters[f],R=d.items[f-d.filters.length];a(-1),E?(e!==""&&r(""),n?.onFilter(E.key)):R&&(s(),n?.onItem?.(R.key))};return{offer:d,listed:m,active:h,typed:xe(e).length<Math.max(t,1)?"":e,show:()=>i(!0),hide:()=>{i(!1),a(-1)},choose:u,keys:f=>{c!==0&&(f.key==="ArrowDown"?(f.preventDefault(),i(!0),a(m?(h+1)%c:0)):f.key==="ArrowUp"&&m?(f.preventDefault(),a(Math.max(h-1,-1))):(f.key==="Enter"||f.key===" ")&&h>=0&&(f.preventDefault(),u(h)))}}};import{Fragment as dl,jsx as ct,jsxs as lo}from"react/jsx-runtime";var Yn=({assets:e,id:t,search:n,open:r,narrow:o=!1,onOpen:s,onEscape:l,onClose:i,onLeave:p,onReturn:a,onPreview:d,button:c,input:m})=>{let h=ul(r),{offer:u,listed:f,active:E,typed:R,show:k,hide:S,choose:N,keys:B}=so(n,r,i);if(cl(()=>{r&&!h.current&&m.current?.focus(),h.current=r},[r,m]),!r)return ct(bt,{assets:e,icon:"search",label:n.placeholder,onClick:s,ref:c});let W=n.suggestions?{role:"combobox ","aria-autocomplete":"list","aria-expanded":f,"aria-controls":t,"aria-activedescendant":E>=0?`${t}-${E}`:void 0}:{},V=lo("span",{className:"enrol-apply-kit-search-field",onFocus:a,onBlur:D=>{D.currentTarget.contains(D.relatedTarget)||(S(),p(D.relatedTarget))},children:[n.busy&&n.value.trim().length>=n.min?ct("span",{className:"enrol-apply-kit-spin","aria-hidden":"true"}):ct(de,{assets:e,name:"search"}),ct("input",{ref:m,type:"search",className:"enrol-apply-kit-search-input","aria-label":n.placeholder,placeholder:o&&n.short?n.short:n.placeholder,autoComplete:"off",...W,value:n.value,onClick:k,onChange:D=>{k(),n.onChange(D.target.value)},onKeyDown:D=>{B(D),D.key==="Escape"&&(D.preventDefault(),l())}}),n.value!==""?ct("button",{type:"button",className:"enrol-apply-kit-eraser","aria-label":e.strings.cleartext,"data-enrol-apply-kit-tip":e.strings.cleartext,onMouseDown:D=>D.preventDefault(),onClick:()=>{n.onChange(""),k(),m.current?.focus()},children:ct(de,{assets:e,name:"eraser"})}):null]});return lo(dl,{children:[V,f?ct(no,{assets:e,id:t,label:n.placeholder,offer:u,itemsLabel:n.suggestions?.itemsLabel,typed:R,active:E,onChoose:N,onPreview:d}):null]})};import{useCallback as pl,useEffect as ml,useLayoutEffect as fl,useRef as gl,useState as hl}from"react";import{jsx as Jn,jsxs as ao}from"react/jsx-runtime";var wl=e=>{let t=e?.querySelector('[aria-checked="true"]');if(!e||!t||t.offsetWidth===0)return null;let n=window.getComputedStyle(e).direction==="rtl"?t.offsetLeft+t.offsetWidth-e.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${n}px, ${t.offsetTop}px)`}},Et=({label:e,value:t,cells:n,onChange:r,onPreview:o})=>{let s=gl(null),[l,i]=hl(null),p=n.filter(c=>c.count!==0||c.value===t),a=p.some(c=>c.value===t)?t:p[0]?.value,d=pl(()=>{let c=wl(s.current);i(m=>JSON.stringify(m)===JSON.stringify(c)?m:c)},[]);return fl(d),ml(()=>{if(!s.current||typeof ResizeObserver>"u")return;let c=new ResizeObserver(d);return c.observe(s.current),()=>c.disconnect()},[d]),ao("div",{className:"enrol-apply-kit-root enrol-apply-kit-seg"+(l?" enrol-apply-kit-seg--thumb":""),role:"radiogroup","aria-label":e,ref:s,onKeyDown:c=>cn(c,m=>r(p[m].value)),children:[l?Jn("span",{className:"enrol-apply-kit-seg-thumb","aria-hidden":"true",style:l}):null,p.map(c=>ao("button",{type:"button",className:"enrol-apply-kit-seg-cell",role:"radio","aria-checked":c.value===t,tabIndex:c.value===a?0:-1,onClick:()=>r(c.value),...$e(o,{kind:"scope",value:c.value}),children:[Jn("span",{children:c.label})," ",Jn(Xe,{value:c.count})]},c.value))]})};import{useCallback as Zn,useEffect as Rl,useLayoutEffect as kl,useState as er}from"react";import{useCallback as co,useEffect as yl,useRef as Xn}from"react";var io=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};var vl=400,bl=2e3,Ht=e=>{let t=Xn(!1),n=Xn(null),r=Xn(null),o=co(()=>{n.current=null,r.current?.(),r.current=null},[]),s=co(l=>{if(!t.current){l();return}n.current=l,r.current??=io(e)},[e]);return yl(()=>{let l=0,i=()=>{window.clearTimeout(l),t.current=!1;try{n.current?.()}finally{o()}},p=()=>{window.clearTimeout(l),t.current=!0,l=window.setTimeout(i,bl)},a=()=>{window.clearTimeout(l),l=window.setTimeout(i,vl)},d=c=>{c.key==="Tab"&&i()};return document.addEventListener("pointerdown",p,!0),document.addEventListener("pointerup",a,!0),document.addEventListener("click",i,!0),document.addEventListener("contextmenu",i,!0),document.addEventListener("pointercancel",i,!0),document.addEventListener("dragend",i,!0),window.addEventListener("blur",i),document.addEventListener("keydown",d,!0),()=>{document.removeEventListener("pointerdown",p,!0),document.removeEventListener("pointerup",a,!0),document.removeEventListener("click",i,!0),document.removeEventListener("contextmenu",i,!0),document.removeEventListener("pointercancel",i,!0),document.removeEventListener("dragend",i,!0),window.removeEventListener("blur",i),document.removeEventListener("keydown",d,!0),window.clearTimeout(l),t.current=!1,o()}},[o]),{afterPress:s,forget:o}};var uo=(e,t,n,r=null)=>{let[o,s]=er(r),[l,i]=er(r!==null),[p,a]=er(null),d=o===null?null:`${e}-${o}`,{afterPress:c}=Ht("enrol-apply-kit-layer"),m=Zn(f=>{i(!1),s(f)},[]);o!==null&&!n[o]&&(m(null),a(o)),kl(()=>{if(p!==null){let f=`${e}-${p}`;document.getElementById(f)?.contains(document.activeElement)&&t.current?.querySelector(`[aria-controls="${CSS.escape(f)}"]`)?.focus(),a(null)}},[e,t,p]);let h=Zn(()=>d===null?null:t.current?.querySelector(`[aria-controls="${CSS.escape(d)}"]`)??null,[d,t]),u=Zn(()=>{h()?.focus(),m(null)},[h,m]);return Rl(()=>{if(d===null)return;let f=R=>{let k=R.target;if(l&&R.type==="focusin"){i(!document.getElementById(d)?.contains(k));return}let S=document.getElementById(d),N=h();S?.contains(k)||N?.contains(k)||(m(null),R.type==="pointerdown"&&c(()=>{let B=document.activeElement;(B===null||B===document.body||S?.contains(B))&&N?.focus({preventScroll:!0})}))},E=R=>{R.key==="Escape"&&!R.defaultPrevented&&(R.preventDefault(),u())};return document.addEventListener("pointerdown",f,!0),document.addEventListener("focusin",f,!0),document.addEventListener("keydown",E),()=>{document.removeEventListener("pointerdown",f,!0),document.removeEventListener("focusin",f,!0),document.removeEventListener("keydown",E)}},[d,l,h,m,u,c]),{layer:o,setLayer:m,closeLayer:u,restored:l}};import{useCallback as po,useEffect as tr,useRef as nr,useState as El}from"react";var Cl=e=>{let t=e?.getBoundingClientRect();return t!==void 0&&t.width>0&&t.bottom>0&&t.top<window.innerHeight},Nl=()=>{let e=document.activeElement;return e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))},Sl=e=>{let t=document.activeElement?.closest('[role="dialog"], [role="alertdialog"], dialog, .modal');return!!(t&&e&&!t.contains(e)&&!e.contains(t))},mo=(e,t,n)=>{let r=nr(null),o=nr(null),s=nr(!1),[l,i]=El(!1),{afterPress:p,forget:a}=Ht("enrol-apply-kit-fold"),d=t!==void 0,c=d&&l,m=po(()=>p(()=>i(!1)),[p]),h=po(()=>{a(),n(),i(!0),o.current?.focus()},[a,n]),u=()=>{a(),s.current=!0,i(!1)},f=()=>{a(),i(!1)};return tr(()=>{s.current&&(s.current=!1,r.current?.focus())},[l]),tr(()=>{if(!d)return;let k=S=>{S.key!=="/"||S.ctrlKey||S.metaKey||S.altKey||S.defaultPrevented||Nl()||Sl(e.current)||!Cl(e.current)||(S.preventDefault(),h())};return document.addEventListener("keydown",k),()=>document.removeEventListener("keydown",k)},[d,h,e]),tr(()=>{if(!c)return;let k=S=>{e.current?.contains(S.target)||m()};return document.addEventListener("pointerdown",k,!0),()=>document.removeEventListener("pointerdown",k,!0)},[c,m,e]),{searching:c,openSearch:h,closeSearch:u,dropSearch:f,leaveSearch:k=>{(t===""||k!==null&&!e.current?.contains(k))&&m()},keepSearch:a,escape:k=>{k.key==="Escape"&&!k.defaultPrevented&&c&&(k.preventDefault(),u())},button:r,input:o}};import{useEffect as _l,useState as Pl}from"react";var fo=()=>{let[e,t]=Pl(!1);return _l(()=>{let n=r=>{(r.key==="Escape"||r.key==="Tab")&&t(r.key==="Escape")};return document.addEventListener("keydown",n,!0),()=>document.removeEventListener("keydown",n,!0)},[]),{off:e,pointed:({target:n,relatedTarget:r})=>{let o=n instanceof Element?n.closest("[data-enrol-apply-kit-tip]"):null;o&&!(r instanceof Node&&o.contains(r))&&t(!1)}}};import{Fragment as $l,jsx as Me,jsxs as mn}from"react/jsx-runtime";var or=576,Ll=16,Tl=e=>{let t=Array.from(e.children).filter(n=>n.matches(".enrol-apply-kit-seg, .enrol-apply-kit-bar-controls"));return t.length<2?0:t.reduce((n,r)=>n+r.getBoundingClientRect().width,Ll)},Ol=(e,t)=>{let[n,r]=sr(!1),o=pn(or);return rr(()=>{let s=e.current;if(t===void 0&&s&&!n&&!s.matches(".enrol-apply-kit-bar--searching")){o.current=Math.max(o.current,Tl(s));let{width:l}=s.getBoundingClientRect();r(l>0&&l<o.current)}}),rr(()=>{let s=e.current;if(t!==void 0||!s)return;let l=()=>{let p=s.getBoundingClientRect().width;p>0&&r(p<o.current)};if(l(),typeof ResizeObserver>"u")return;let i=new ResizeObserver(l);return i.observe(s),()=>i.disconnect()},[e,t]),t??n},Al=()=>{let[e,t]=sr(()=>window.innerWidth<or);return go(()=>{let n=()=>t(window.innerWidth<or);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]),e},Fl=(e,t)=>{let[n,r]=sr(null);return rr(()=>{r(t?e.current?.closest(".modal, dialog")??document.body:null)},[e,t]),n},Bl=({assets:e,count:t,words:n,narrow:r})=>{let{total:o,text:s,spoken:l,silent:i}=t,p=o===1&&n.thingsOne?n.thingsOne:n.things,a=s??(o===null?"":K(e.strings.count,{count:y(o),things:p})),d=r&&s===void 0&&o!==null?y(o):a,c=l??a;return Me("span",{className:"enrol-apply-kit-bar-count","data-region":"enrol-apply-kit-total","aria-live":i?void 0:"polite",children:d===c?d:mn($l,{children:[Me("span",{"aria-hidden":"true",children:d}),Me("span",{className:"visually-hidden",children:c})]})})},Dl=({assets:e,facets:t=[],values:n,onFacets:r,extraChips:o=[]})=>[...t.flatMap(s=>(n[s.key]??[]).map(l=>({key:JSON.stringify([s.key,l]),text:K(e.strings.facetchip,{facet:s.label,value:s.options.find(i=>i.value===l)?.label??l}),onRemove:()=>r(jn(n,s.key,n[s.key].filter(i=>i!==l)))}))),...o.map(s=>({...s,key:`extra-${s.key}`}))],Hl=({assets:e,favourites:t})=>t?.pressed?[{key:"favourites",text:e.strings.favourites,onRemove:t.onToggle}]:[],Il=({assets:e,search:t})=>{let n=t?.value.trim()??"";return t&&n!==""&&n.length>=t.min?[{key:"search",text:C(e.strings.searchchip,n),onRemove:()=>t.onChange("")}]:[]},Vl=({organise:e,columns:t,view:n,downloads:r=[],downloadsHeld:o},s)=>({filters:s,organise:!!e,columns:!!t,view:!!n,download:r.length>0&&!o}),Ct=e=>{let{id:t,assets:n,count:r,onFacets:o,onPanel:s,onPreview:l,scope:i,favourites:p,facets:a=[],search:d}=e,c=pn(null),m=pn(null),h=Ol(c,e.narrow),u=Al(),f=a.length>0||!!e.panelNote,{layer:E,setLayer:R,closeLayer:k,restored:S}=uo(t,c,Vl(e,f),e.panelOpen&&f?"filters":null),N=E==="filters",B=fo(),{searching:W,openSearch:V,closeSearch:D,dropSearch:ie,leaveSearch:J,keepSearch:me,escape:ne,button:b,input:v}=mo(c,d?.value,xl(()=>R(null),[R])),M=pn(N);go(()=>{M.current!==N&&(M.current=N,s?.(N))},[N,s]);let H=Dl(e),G=[...Hl(e),...H,...W?[]:Il(e)],fe=h&&u&&N,Ee=Fl(c,fe),j=f?Me(zn,{assets:n,id:`${t}-filters`,open:N,sheet:fe,restored:S,facets:a,values:e.values,total:r.total,note:e.panelNote,onChange:o,onClear:()=>e.onClearFilters?e.onClearFilters():o({}),onShow:k,onPreview:l}):null;return mn("div",{className:"enrol-apply-kit-bar"+(h?" enrol-apply-kit-bar--narrow":"")+(W?" enrol-apply-kit-bar--searching":"")+(B.off?" enrol-apply-kit-bar--quiet":""),id:t,"data-region":"enrol-apply-kit-bar",role:"group","aria-label":e.label,ref:c,onKeyDown:E===null?ne:void 0,onPointerOver:B.pointed,children:[i?Me(Et,{...i,onPreview:l}):null,Me("span",{className:"enrol-apply-kit-bar-spacer"}),mn("div",{className:"enrol-apply-kit-bar-controls",children:[mn("div",{className:"enrol-apply-kit-bar-cluster",children:[Me(Bl,{assets:n,count:r,words:e.words,narrow:h}),Me(Gr,{id:t,assets:n,favourites:p,organise:e.organise,columns:e.columns,view:e.view,downloads:e.downloads??[],downloadsHeld:e.downloadsHeld??!1,inforce:f?H.length:null,filters:m,onPreview:l,layer:E,setLayer:R,closeLayer:k})]}),d?Me("div",{className:"enrol-apply-kit-capsule enrol-apply-kit-search",children:Me(Yn,{assets:n,id:`${t}-suggestions`,search:d,open:W,narrow:h,onOpen:V,onEscape:D,onClose:ie,onLeave:J,onReturn:me,onPreview:l,button:b,input:v})}):null,fe?Ee&&Ml(j,Ee):j]}),Me(qn,{assets:n,chips:G,onClearAll:e.onClearAll,aside:e.aside,fallback:()=>b.current??v.current??m.current})]})};import{createRoot as vu}from"react-dom/client";import{jsx as ku}from"react/jsx-runtime";var We=(e,t)=>{let n=Math.max(0,t);if(n<3600)return C(e.waitminutes,y(Math.max(1,Math.round(n/60))));if(n<86400)return C(e.waithours,y(Math.round(n/3600)));let r=Math.floor(n/86400),o=Math.round((n-r*86400)/3600);return o===24&&(r++,o=0),o>0&&r<10?K(e.waitdayshours,{days:y(r),hours:y(o)}):C(e.waitdays,y(r))},fn=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as qe,jsxs as lr}from"react/jsx-runtime";var ql=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),Nt=({labels:e,page:t,perpage:n,perpages:r,total:o,shown:s,narrow:l,onPage:i,onPerpage:p})=>{let a=Wl(),d=Math.max(1,Math.ceil(o/n)),c=t+1,m=o>0?t*n+1:0,h=o>0?m+s-1:0,u=[];if(l)u=[qe("span",{className:"enrol_apply-rview-pager-gap",children:K(e.pageof,{page:y(c),pages:y(d)})},"of")];else{let f=ql(c,d);f.forEach((E,R)=>{R>0&&E-f[R-1]>1&&u.push(qe("span",{className:"enrol_apply-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${E}`)),u.push(qe("button",{type:"button","aria-current":E===c?"page":void 0,onClick:()=>i(E-1),children:y(E)},E))})}return lr("div",{className:"enrol_apply-rview-foot",children:[qe("span",{className:"enrol_apply-rview-num","data-region":"enrol_apply-range",children:K(e.range,{from:y(m),to:y(h),total:y(o)})}),d>1?lr("nav",{className:"enrol_apply-rview-pager","aria-label":e.pages,children:[qe("button",{type:"button",disabled:c===1,onClick:()=>i(t-1),children:e.previous}),u,qe("button",{type:"button",disabled:c===d,onClick:()=>i(t+1),children:e.next})]}):null,lr("span",{className:"enrol_apply-rview-perpage",children:[qe("label",{htmlFor:a,children:e.perpage}),qe("select",{id:a,className:"form-select form-select-sm",value:n,onChange:f=>p(Number(f.target.value)),children:r.map(f=>qe("option",{value:f,children:y(f)},f))})]})]})};var oe=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as zl}from"react";import{useEffect as Kl,useRef as hn}from"react";var St=(e,t,n,r,o)=>({defaultWidth:s=>e[s]??t,minimumWidth:s=>n[s]??r,maximum:o}),Le=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{Fragment as jl,jsx as O,jsxs as De}from"react/jsx-runtime";var gn=16,Gl={ascending:"\u25B2",descending:"\u25BC",none:""},Ul=(e,t)=>e?t==="asc"?"ascending":"descending":"none",ho=(e,t,n)=>t===e.length-1?void 0:{width:`${n}px`},Ql=({selection:e,rows:t})=>{let n=hn(null),r=t.filter(l=>!e.locked.has(l.id)),o=r.filter(l=>e.selected.has(l.id)).length,s=r.length>0&&o===r.length;return Kl(()=>{n.current&&(n.current.indeterminate=o>0&&!s)},[o,s]),De("label",{className:"enrol_apply-rview-pickwrap",children:[O("input",{ref:n,type:"checkbox",className:"enrol_apply-rview-pick",checked:s,disabled:r.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),O("span",{className:"visually-hidden",children:e.pagelabel})]})},ar=({selection:e,row:t})=>e.locked.has(t.id)?O("span",{className:"enrol_apply-rview-pickwrap enrol_apply-rview-pick--none"}):De("label",{className:"enrol_apply-rview-pickwrap",children:[O("input",{type:"checkbox",className:"enrol_apply-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),O("span",{className:"visually-hidden",children:e.label(t)})]}),_t=({labels:e,columns:t,lead:n,rows:r,widths:o,sizing:s,sort:l,direction:i,selection:p,renderLead:a,renderCell:d,onSort:c,onWidth:m,onWidthCommit:h})=>{let u=hn(null),f=hn(null),E=hn(null),R=Or(u,f),k=t.reduce((b,v)=>b+Le(s,o,v.key),0),S=t[t.length-1]?.key,N=b=>{b.currentTarget.classList.toggle("is-scrolled",b.currentTarget.scrollLeft>0)},B=(b,v)=>{let M=f.current?.querySelector(`col[data-col="${CSS.escape(b)}"]`);!M||!f.current||(b!==S&&(M.style.width=`${v}px`),f.current.style.width=`${k-Le(s,o,b)+v}px`)},W=(b,v)=>Math.round(Math.min(s.maximum,Math.max(s.minimumWidth(b),v))),V=b=>b===S&&u.current?Math.max(0,u.current.clientWidth-k):0,D=(b,v,M,H)=>M>0&&(H<0||v+M>=s.maximum)||H===0?v:W(b,v+M+H),ie=(b,v)=>{if(b.button!==0)return;b.preventDefault(),b.currentTarget.setPointerCapture(b.pointerId),b.currentTarget.classList.add("is-active");let M=Le(s,o,v);E.current={key:v,x:b.clientX,width:M,now:M,spare:V(v)}},J=b=>{let v=E.current;if(!v)return;let M=document.documentElement.dir==="rtl",H=(b.clientX-v.x)*(M?-1:1),G=D(v.key,v.width,v.spare,H);G!==v.now&&(B(v.key,G),v.now=G)},me=b=>{let v=E.current;E.current=null,b.currentTarget.classList.remove("is-active"),v&&v.now!==v.width&&m(v.key,v.now)},ne=(b,v)=>{let M=document.documentElement.dir==="rtl",H=0;if(b.key==="ArrowRight")H=M?-gn:gn;else if(b.key==="ArrowLeft")H=M?gn:-gn;else if(b.key==="Home"){b.preventDefault(),m(v,null,!0);return}if(H===0)return;b.preventDefault();let G=D(v,Le(s,o,v),V(v),H);G!==Le(s,o,v)&&m(v,G,!0)};return De(jl,{children:[O("div",{className:"enrol_apply-rview-gridframe",ref:u,tabIndex:0,role:"region","aria-label":R?e.grid:e.caption,onScroll:N,children:De("table",{className:"enrol_apply-rview-grid",ref:f,style:{width:`${k}px`},children:[O("caption",{className:"visually-hidden",children:e.caption}),O("colgroup",{children:t.map((b,v)=>O("col",{"data-col":b.key,style:ho(t,v,Le(s,o,b.key))},b.key))}),O("thead",{children:O("tr",{children:t.map(b=>{let v=Ul(l===b.key,i),M=O("span",{className:"enrol_apply-rview-th-title",children:b.title}),H=b.sortable?De("button",{type:"button",className:"enrol_apply-rview-sortbtn",onClick:()=>c(b.key),children:[M,O("span",{className:"enrol_apply-rview-arrow","aria-hidden":"true",children:Gl[v]})]}):O("span",{className:"enrol_apply-rview-plain",children:M});return De("th",{scope:"col",className:b.key===n?"enrol_apply-rview-fixed":void 0,"aria-sort":b.sortable?v:void 0,title:b.title,"data-column":b.key,children:[p&&b.key===n?De("div",{className:"enrol_apply-rview-lead",children:[O(Ql,{selection:p,rows:r}),H]}):H,O("span",{className:"enrol_apply-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":C(e.resize,b.title),"aria-valuemin":s.minimumWidth(b.key),"aria-valuemax":s.maximum,"aria-valuenow":Le(s,o,b.key),tabIndex:0,onPointerDown:G=>ie(G,b.key),onPointerMove:J,onPointerUp:me,onPointerCancel:me,onDoubleClick:()=>{Le(s,o,b.key)!==s.defaultWidth(b.key)&&m(b.key,null)},onKeyDown:G=>ne(G,b.key),onBlur:h})]},b.key)})})}),O("tbody",{children:r.map(b=>O("tr",{"data-record":b.id,className:p?.selected.has(b.id)?"enrol_apply-rview-row--selected":void 0,children:t.map(v=>v.key===n?O("th",{scope:"row",className:"enrol_apply-rview-fixed",children:p?De("div",{className:"enrol_apply-rview-lead",children:[O(ar,{selection:p,row:b}),a(b,v)]}):a(b,v)},v.key):O("td",{children:d(b,v)},v.key))},b.id))})]})}),De("p",{className:"enrol_apply-rview-hint",children:[R?`${e.scrollhint} `:null,e.resizehint]})]})},wo=({columns:e,lead:t,widths:n,sizing:r})=>{let o=e.reduce((l,i)=>l+Le(r,n,i.key),0),s=["enrol_apply-rview-skb--w80","enrol_apply-rview-skb--w60","enrol_apply-rview-skb--w40"];return O("div",{className:"enrol_apply-rview-gridframe","aria-hidden":"true",children:De("table",{className:"enrol_apply-rview-grid",style:{width:`${o}px`},children:[O("colgroup",{children:e.map((l,i)=>O("col",{style:ho(e,i,Le(r,n,l.key))},l.key))}),O("thead",{children:O("tr",{children:e.map(l=>O("th",{className:l.key===t?"enrol_apply-rview-fixed":void 0,children:O("span",{className:"enrol_apply-rview-plain",children:O("span",{className:"enrol_apply-rview-th-title",children:l.title})})},l.key))})}),O("tbody",{children:Array.from({length:8},(l,i)=>O("tr",{className:"enrol_apply-rview-sk",children:e.map((p,a)=>O("td",{className:p.key===t?"enrol_apply-rview-fixed":void 0,children:O("span",{className:"enrol_apply-rview-skb "+s[(i+a)%3]})},p.key))},i))})]})})};import{jsx as Re,jsxs as It}from"react/jsx-runtime";var Yl=({labels:e,row:t,single:n,selection:r,renderCard:o})=>{let[s,l]=zl(!1),i=o(t),p=!n||s,a=r?.selected.has(t.id)??!1;return It("article",{className:"enrol_apply-rview-card"+(a?" enrol_apply-rview-card--selected":""),role:"listitem","data-record":t.id,children:[It("div",{className:"enrol_apply-rview-card-l1",children:[r?Re(ar,{selection:r,row:t}):null,i.head]}),i.lines,i.fields.length>0?It("div",{className:"enrol_apply-rview-card-more",children:[n?Re("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":s,onClick:()=>l(!s),children:s?e.less:e.more}):null,p?Re("dl",{className:"enrol_apply-rview-card-list",children:i.fields.map(d=>It("div",{className:"enrol_apply-rview-card-item",children:[Re("dt",{children:d.title}),Re("dd",{children:d.content})]},d.key))}):null]}):null]})},Pt=({labels:e,rows:t,single:n,selection:r,renderCard:o})=>Re("div",{className:"enrol_apply-rview-cards"+(n?" enrol_apply-rview-cards--single":""),role:"list",children:t.map(s=>Re(Yl,{labels:e,row:s,single:n,selection:r,renderCard:o},s.id))}),yo=({single:e})=>Re("div",{className:"enrol_apply-rview-cards"+(e?" enrol_apply-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>It("div",{className:"enrol_apply-rview-card enrol_apply-rview-sk",children:[Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"}),Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"})]},n))});import{Fragment as vo,jsx as Ke,jsxs as xt}from"react/jsx-runtime";var Vt=({labels:e,onRetry:t})=>xt("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",Ke("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:t,children:e.retry})]}),Jl=({labels:e,loaded:t,error:n,total:r,filtered:o,cards:s,narrow:l,skeleton:i,children:p,onRetry:a})=>{let d=Ke(Vt,{labels:e,onRetry:a});return n&&(!t||r===0)?d:t?r===0?xt("div",{className:"enrol_apply-rview-empty",children:[Ke("p",{className:"enrol_apply-rview-empty-title",children:o?e.nomatch:e.empty}),o?Ke("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]}):xt("div",{className:"enrol_apply-rview-dim",children:[n?d:null,p]}):xt(vo,{children:[s?Ke(yo,{single:l}):Ke(wo,{...i}),Ke("span",{className:"visually-hidden",role:"status",children:e.loading})]})},Mt=e=>xt(vo,{children:[xt("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?Ke("div",{className:"enrol_apply-rview-progress"}):null,Ke(Jl,{...e})]}),e.dock??null]});var Xl="table",Te="methods",ir="enrolApplyQueue",Zl=e=>e.sort===""?!0:e.show===Te?e.sort==="awaiting"&&e.direction==="desc":e.sort==="wait"&&e.direction==="asc",ea=(e,t,n)=>{let r=[];return t.scope!=="all"&&r.push(["status",String(t.scope==="pending"?e.statuses.pending:e.statuses.deferred)]),t.search!==""&&r.push(["search",t.search]),Object.keys(t.filters).sort().forEach(o=>{t.filters[o]!==""&&r.push([o,t.filters[o]])}),n?(t.show===Te&&r.push(["show",Te]),Zl(t)||r.push(["sort",t.sort],["dir",t.direction]),t.page>0&&r.push(["page",String(t.page)]),t.perpage!==e.perpage&&r.push(["perpage",String(t.perpage)])):r.push(["view",Xl]),r},$t=(e,t,n)=>{let r=new URL(e.pageurl,window.location.href);return ea(e,t,n).forEach(([o,s])=>r.searchParams.set(o,s)),r.toString()},bo=e=>({scope:e.initial.scope,search:e.initial.search,filters:Object.fromEntries(e.initial.filters.map(t=>[t.name,t.value])),sort:e.initial.sort,direction:e.initial.direction,page:e.initial.page,perpage:e.initial.perpage,show:e.methods!==null?e.initial.show:""}),wn=(e,t,n)=>{let r=$t(e,t,!0),o={[ir]:t};try{n&&r!==window.location.href?window.history.pushState(o,"",r):window.history.replaceState(o,"",r)}catch{}document.querySelectorAll('[data-enrol-apply-queue="tablelink"]').forEach(s=>{s.href=$t(e,t,!1)})},Ro=e=>{if(e===null||typeof e!="object"||!(ir in e))return null;let t=e[ir];return{...t,show:t.show??""}};var yn=e=>Object.fromEntries(e.filter(([,t])=>t!=="").map(([t,n])=>[t,[n]])),vn=(e,t)=>[...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,t[n]?.[0]??""]).filter(([n,r])=>r!==(e[n]?.[0]??"")),bn=(e,t)=>({catalogue:e.columns.map(n=>({key:n.key,label:n.title,fixed:n.fixed})),shown:e.columns.filter(n=>n.fixed||n.active).map(n=>n.key),sets:e.presets.map(n=>({name:n.name,label:t(n.name),active:n.active})),isDefault:e.usedefault,hasWidths:e.haswidths,onChange:n=>e.columns.filter(r=>!r.fixed&&r.active!==n.includes(r.key)).forEach(r=>e.onColumn(r.key,!r.active)),onSet:n=>e.presets.filter(r=>r.name===n).forEach(r=>e.onPreset(r)),onDefault:e.onDefaultColumns,onResetWidths:e.onResetWidths}),Rn=(e,t,n,r)=>({value:e,automatic:!0,choices:[{value:"table"},{value:"cards"},...t.map(o=>({...o,separated:!0}))],links:[n],onChange:r});import{Fragment as aa,jsx as cr,jsxs as ia}from"react/jsx-runtime";var Wt="all",Lt="group",ta=(e,t)=>{switch(t){case"everything":return e.preseteverything;case"glance":return e.presetglance;case"answers":return e.presetanswers;default:return t}},ko=(e,t)=>{switch(t){case"course":return{label:e.searchcourses,nomatch:e.nocoursematch};case"category":return{label:e.searchcategories,nomatch:e.nocategorymatch};default:return{label:e.searchgroups,nomatch:e.nogroupmatch}}},na=(e,t)=>t.omitted<=0?"":C(t.name==="category"?e.omittedcategories:e.omittedcourses,y(t.omitted)),ra=(e,t)=>[...t.facets.map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:ko(e,n.name),note:na(e,n),total:n.options.length+Math.max(0,n.omitted)})),...t.fieldfilters.filter(n=>n.control==="select").map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:ko(e,"")}))],oa=(e,t,n)=>n.map(r=>{let o=e.filters[r.key]??"",s=r.options.some(l=>l.value===o)||t.filters.some(l=>l.name===r.key&&l.value===o);return[r.key,s&&!(r.key===Lt&&o===Wt)?o:""]}),sa=(e,t,n)=>n==="appliedfrom"?e.appliedfrom:n==="appliedto"?e.appliedto:t.fieldfilters.find(r=>r.name===n)?.title??n,la=({labels:e,rows:t,methods:n,narrow:r})=>{let o=t===null?null:t.total;if(n===void 0)return{total:o};if(n===null)return{total:o,text:""};let s=un(e,"methods",n);return{total:o,text:r?y(n):s,spoken:s}},Eo=e=>{let{labels:t,assets:n,rows:r,query:o}=e,s=e.methods!==void 0,l=r===null?[]:ra(t,r),i=r===null?{}:yn(oa(o,r,l)),p=r===null?[]:r.filters.filter(a=>!l.some(d=>d.key===a.name)).map(a=>({key:a.name,text:K(n.strings.facetchip,{facet:sa(t,r,a.name),value:a.value}),onRemove:()=>e.onFilter(a.name,"")}));return cr(Ct,{id:"enrol_apply-queuebar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:la(e),scope:{label:t.scope,value:o.scope,cells:[{value:"all",label:t.all},{value:"pending",label:t.pending},{value:"deferred",label:t.deferred}],onChange:e.onScope},facets:l,values:i,onFacets:a=>vn(i,a).forEach(([d,c])=>e.onFilter(d,c)),panelNote:ia(aa,{children:[t.morefiltershelp," ",cr("a",{href:e.tableurl,children:t.morefilters})]}),extraChips:p,aside:e.reporturl!==""?cr("a",{className:"enrol_apply-qview-tolink",href:e.reporturl,children:t.openreport}):null,columns:s?void 0:bn(e,a=>ta(t,a)),view:Rn(s?o.show:e.view,e.extraViews,{label:t.coretable,href:e.tableurl},e.onView),search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{memo as ca}from"react";import{Fragment as da,jsx as ur}from"react/jsx-runtime";var Co=(e,t)=>t?e.split(`
`).map(n=>n.trim()).filter(n=>n!==""):[e],ua=({html:e,name:t,title:n,decorative:r=!1,block:o=!1})=>ur(o?"div":"span",{className:t,title:n,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:e}}),pe=ca(ua),kn=({parts:e})=>ur(da,{children:e.map((t,n)=>ur(pe,{name:n===0?"enrol_apply-rview-c":"enrol_apply-rview-sub",title:fn(t),html:t},n))});import{Fragment as ka,jsx as $,jsxs as Tt}from"react/jsx-runtime";var pa={applicant:320,course:240,wait:150,group:180,comment:260,details:260,history:130},ma=180,fa={applicant:200},ga=80,ha=800,En=St(pa,ma,fa,ga,ha),wa={deferred:"enrol_apply-status--warning",key:"enrol_apply-status--info",appliedbefore:"enrol_apply-status--neutral",own:"enrol_apply-status--neutral",deciding:"enrol_apply-status--warning",full:"enrol_apply-status--neutral"},ut=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",dr=({html:e})=>$(kn,{parts:[e]}),No=({tag:e})=>{let t=wa[e.kind]??"enrol_apply-status--neutral",n=e.title!==""&&e.title!==e.text;return Tt("span",{className:"enrol_apply-status "+t,title:n?e.title:void 0,children:[e.text,n?$("span",{className:"visually-hidden",children:" "+e.title}):null]})},ya=({row:e})=>e.applicant.profileurl===""?$("span",{className:"enrol_apply-qview-name",children:e.applicant.fullname}):$("a",{className:"enrol_apply-qview-name",href:e.applicant.profileurl,children:e.applicant.fullname}),va=({labels:e,row:t})=>$("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,"aria-label":C(e.reviewapplicant,t.applicant.fullname),children:e.review}),ba=({row:e})=>Tt(ka,{children:[$(pe,{decorative:!0,name:"enrol_apply-qview-picture",html:e.applicant.picture}),Tt("div",{className:"enrol_apply-qview-whotext",children:[$("span",{className:"enrol_apply-rview-c",children:$(ya,{row:e})}),e.applicant.identity.map(t=>$("span",{className:"enrol_apply-rview-sub",title:t.value,children:t.value},t.name)),e.applicant.tags.length>0?$("span",{className:"enrol_apply-qview-tags",children:e.applicant.tags.map(t=>$(No,{tag:t},t.kind))}):null]})]}),pr=({labels:e,row:t})=>Tt("div",{className:"enrol_apply-qview-who",children:[$(ba,{row:t}),$(va,{labels:e,row:t})]}),mr=({labels:e,row:t})=>{let n=[];return t.method.deciding&&n.push({kind:"deciding",text:e.grantsdeciding,title:""}),t.method.full&&n.push({kind:"full",text:e.methodfull,title:e.methodfullwarn}),n.length===0?null:$("span",{className:"enrol_apply-qview-tags",children:n.map(r=>$(No,{tag:r},r.kind))})},Ra=({row:e})=>e.method.queueurl===""?$("span",{children:e.method.name}):$("a",{href:e.method.queueurl,children:e.method.name}),qt=({labels:e,row:t})=>Tt("div",{className:"enrol_apply-qview-course",children:[$("span",{className:"enrol_apply-rview-c",title:t.course.name,children:t.course.url===""?$("span",{className:"enrol_apply-qview-coursename",children:t.course.name}):$("a",{className:"enrol_apply-qview-coursename",href:t.course.url,children:t.course.name})}),Tt("div",{className:"enrol_apply-qview-methodline",children:[$("span",{className:"enrol_apply-rview-sub",title:t.method.name,children:$(Ra,{row:t})}),$(mr,{labels:e,row:t})]})]});var Ze=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},So=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Ze(t,"sesskey",e.sesskey),Ze(t,"formaction",e.decision),e.userenrolments.forEach(n=>Ze(t,"userenrolments[]",String(n))),Ze(t,"outcomemessage",e.messages===null?e.message:""),Object.entries(e.messages??{}).forEach(([n,r])=>Ze(t,`outcomemessages[${n}]`,r)),Ze(t,"decisionnote",e.note),e.decision==="confirm"&&e.messages===null&&(e.groups?.forEach(n=>Ze(t,"groups[]",String(n))),e.roleid!==null&&Ze(t,"roleid",String(e.roleid))),document.body.appendChild(t),t.submit()};var _o=(e,t)=>{let n=t.decision!==null&&e!==null&&e.candecide;return{decides:n,notingroup:!!e?.notingroup,narrowed:!!e?.narrowed,viewonly:e!==null&&!n,groupdefault:e?.groupdefault??"",allcolumns:e?.columns??[],usedefault:e?.preference.usedefault??!0,presets:e?.presets??[],total:e?.total??0,list:(e?.rows??[]).map(r=>({...r,id:r.userenrolmentid}))}},Po=(e,t,n,r)=>{let{list:o,decides:s}=n,l=new Set(o.filter(m=>!m.selectable).map(m=>m.id)),i=o.filter(m=>e.has(m.id)),p=(m,h)=>t(u=>{let f=new Set(u);return h&&!l.has(m)?f.add(m):f.delete(m),f}),a=m=>t(()=>m?new Set(o.filter(h=>!l.has(h.id)).map(h=>h.id)):new Set),c=s?{selected:e,locked:l,label:m=>C(r.selectapplicant,m.applicant.fullname),pagelabel:r.selectpage,onSelect:p,onSelectPage:a}:void 0;return{locked:l,chosen:i,selection:c}};import{useCallback as Sa,useEffect as _a,useRef as gr,useState as Nn}from"react";import{fetchOne as Cn}from"@moodle/lms/core/ajax";var xo=(e,t)=>Cn({methodname:"enrol_apply_queue_rows",args:{enrolid:e,scope:t.scope,search:t.search,filters:Object.entries(t.filters).map(([n,r])=>({name:n,value:r})),page:t.page,perpage:t.perpage,sort:t.sort,direction:t.direction}}),Mo=e=>Cn({methodname:"enrol_apply_queue_methods",args:{scope:e.scope,search:e.search,filters:Object.entries(e.filters).map(([t,n])=>({name:t,value:n})),page:e.page,perpage:e.perpage,sort:e.sort,direction:e.direction}}),Lo=e=>Cn({methodname:"enrol_apply_queue_summary",args:{enrolid:e}}),To=(e,t)=>Cn({methodname:"enrol_apply_set_queue_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}});import{Fragment as Fo,jsx as Q,jsxs as pt}from"react/jsx-runtime";var Ea={method:4,site:4,mentees:2},Kt=(e,t)=>Math.min(100,Math.max(0,Math.round(e*100/t))),dt=({label:e,value:t,sub:n,meter:r,warn:o})=>pt("div",{className:"enrol_apply-rview-tile"+(o?" enrol_apply-rview-tile--warn":""),role:"listitem",children:[Q("div",{className:"enrol_apply-rview-tile-label",children:e}),Q("div",{className:"enrol_apply-rview-tile-value",children:t}),r!==null?Q("span",{className:"enrol_apply-qview-meter"+(o?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:Q("span",{style:{width:`${r}%`}})}):null,n!==""?Q("div",{className:"enrol_apply-rview-tile-sub",children:n}):null]}),fr=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.DateTimeFormat(t,{dateStyle:"short"}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleDateString()}},Oo=({labels:e,summary:t})=>{let n=t.awaiting>0?C(e.oldest,We(e,t.oldestwait)):"",r=t.late>0?C(e.late,y(t.late)):"";return Q(dt,{label:e.awaiting,value:y(t.awaiting),sub:[n,r].filter(o=>o!=="").join(" \xB7 "),meter:null,warn:t.late>0})},Ca=({labels:e,summary:t})=>pt("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[Q(Oo,{labels:e,summary:t}),Q(dt,{label:e.deferred,value:y(t.deferred),sub:t.awaiting>0?C(e.deferredshare,y(Kt(t.deferred,t.awaiting))):"",meter:null,warn:!1}),t.sitefigures?pt(Fo,{children:[Q(dt,{label:e.courses,value:y(t.courses),sub:t.methods===1?e.methods_one:C(e.methods,y(t.methods)),meter:null,warn:!1}),Q(dt,{label:e.methodsfull,value:y(t.methodsfull),sub:e.methodsfullsub,meter:null,warn:t.methodsfull>0})]}):null]}),Na=({labels:e,summary:t})=>{let n=t.narrowed?e.methodnote:"";return pt("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[t.places>0?Q(dt,{label:e.placestaken,value:K(e.ofmany,{taken:y(t.placestaken),total:y(t.places)}),sub:n,meter:Kt(t.placestaken,t.places),warn:t.placestaken>=t.places}):null,t.applicantlimit>0?Q(dt,{label:e.held,value:K(e.ofmany,{taken:y(t.applicants),total:y(t.applicantlimit)}),sub:n,meter:Kt(t.applicants,t.applicantlimit),warn:t.applicants*5>=t.applicantlimit*4}):null,Q(Oo,{labels:e,summary:t}),Q(dt,{label:e.status,value:t.open?e.open:e.closed,sub:t.open&&t.closes>0?C(e.closes,fr(t.closes)):"",meter:null,warn:!1})]})},Ao=({labels:e,kind:t,summary:n,error:r,onRetry:o})=>{let s=r?Q(Vt,{labels:e,onRetry:o}):null;return n===null&&s?s:n===null?pt("div",{className:"enrol_apply-rview-band","aria-busy":"true",children:[Array.from({length:Ea[t]},(l,i)=>pt("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[Q("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),Q("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"})]},i)),Q("span",{className:"visually-hidden",role:"status",children:e.loadsummary})]}):pt(Fo,{children:[s,t==="method"?Q(Na,{labels:e,summary:n}):Q(Ca,{labels:e,summary:n})]})};import{Fragment as hr,jsx as A,jsxs as et}from"react/jsx-runtime";var Pa={course:300,awaiting:170,deferred:120,oldest:150,places:220,status:190,queue:170},Bo=St(Pa,150,{course:160},80,800),Do={course:"asc",awaiting:"desc",oldest:"asc"},xa=e=>[["course",e.coursemethod],["awaiting",e.awaiting],["deferred",e.deferred],["oldest",e.oldestwait],["places",e.placestaken],["status",e.status],["queue",e.queue]].map(([t,n])=>({key:t,title:n,sortable:t in Do,default:!0,active:!0,fixed:t==="course"})),Ho=e=>{let[t,n]=Nn(null),[r,o]=Nn(!1),[s,l]=Nn(!1),i=gr(0),p=gr(null),a=gr(e);a.current=e;let d=Sa(c=>{let m=++i.current;p.current||(p.current=oe("enrol_apply/queue:methods")),o(!0),Mo(c).then(h=>{m===i.current&&(h.page!==c.page&&a.current(h.page),n(h),l(!1),o(!1))}).catch(()=>{m===i.current&&(l(!0),o(!1))})},[]);return _a(()=>{!r&&p.current&&(p.current(),p.current=null)},[r,t,s]),{answer:t,loading:r,error:s,load:d}},Io=(e,t)=>e!==null&&e.sort===t?e.direction==="asc"?"desc":"asc":Do[t]??"asc",Ma=({labels:e,row:t})=>t.capacityknown?t.places<=0?A("span",{className:"enrol_apply-rview-c",children:C(e.takennolimit,y(t.placestaken))}):et(hr,{children:[A("span",{className:"enrol_apply-rview-c",children:K(e.ofmany,{taken:y(t.placestaken),total:y(t.places)})}),A("span",{className:"enrol_apply-qview-meter"+(t.placesfull?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:A("span",{style:{width:`${Kt(t.placestaken,t.places)}%`}})})]}):et("span",{className:"enrol_apply-rview-c",children:[A("span",{"aria-hidden":"true",children:"\u2013"}),A("span",{className:"visually-hidden",children:e.capacityhidden})]}),La=({labels:e,row:t})=>t.capacityknown?t.placesfull||t.limitreached?et("span",{className:"enrol_apply-status enrol_apply-status--neutral",title:e.methodfullwarn,children:[e.methodfull,A("span",{className:"visually-hidden",children:" "+e.methodfullwarn})]}):t.open?et(hr,{children:[A("span",{className:"enrol_apply-rview-c",children:e.open}),t.closes>0?A("span",{className:"enrol_apply-rview-sub",children:C(e.closes,fr(t.closes))}):null]}):A("span",{className:"enrol_apply-rview-c",children:e.closed}):A("span",{className:"visually-hidden",children:e.capacityhidden}),Vo=({labels:e,row:t})=>t.method.queueurl===""?null:et("a",{className:"btn btn-sm btn-outline-secondary",href:t.method.queueurl,children:[e.openqueue,A("span",{className:"visually-hidden",children:" "+t.method.name})]}),$o=({labels:e,row:t})=>A(qt,{labels:e,row:{course:t.course,method:{...t.method,full:!1}}}),Wo=({labels:e,row:t,column:n})=>{switch(n){case"awaiting":return A("span",{className:"enrol_apply-qview-figure","data-figure":"awaiting",children:y(t.awaiting)});case"deferred":return A("span",{className:"enrol_apply-qview-figure","data-figure":"deferred",children:y(t.deferred)});case"oldest":return A("span",{className:"enrol_apply-rview-c",children:We(e,t.oldestwait)});case"places":return A(Ma,{labels:e,row:t});case"status":return A(La,{labels:e,row:t});default:return A(Vo,{labels:e,row:t})}},Ta=({labels:e,columns:t,rows:n,single:r})=>A(Pt,{labels:e,rows:n,single:r,renderCard:o=>({head:et("div",{className:"enrol_apply-qview-methodhead",children:[A($o,{labels:e,row:o}),A(Vo,{labels:e,row:o})]}),lines:A("dl",{className:"enrol_apply-rview-card-list",children:t.filter(s=>!["course","queue"].includes(s.key)).map(s=>et("div",{className:"enrol_apply-rview-card-item",children:[A("dt",{children:s.title}),A("dd",{children:A(Wo,{labels:e,row:o,column:s.key})})]},s.key))}),fields:[]})}),qo=e=>{let{labels:t,answer:n,narrow:r}=e,[o,s]=Nn({}),l=xa(t),i=n===null?[]:n.rows.map(a=>({...a,id:a.method.id})),p=(a,d)=>{let c={...o};d===null?delete c[a]:c[a]=d,s(c)};return et(hr,{children:[A(Mt,{labels:t,loading:e.loading,loaded:n!==null,error:e.error,total:n===null?0:n.total,filtered:e.filtered,cards:r,narrow:r,skeleton:{columns:l,lead:"course",widths:o,sizing:Bo},onRetry:e.onRetry,children:r?A(Ta,{labels:t,columns:l,rows:i,single:r}):A(_t,{labels:t,columns:l,lead:"course",rows:i,widths:o,sizing:Bo,sort:n?.sort??"",direction:n?.direction??"desc",renderLead:a=>A($o,{labels:t,row:a}),renderCell:(a,d)=>A(Wo,{labels:t,row:a,column:d.key}),onSort:e.onSort,onWidth:p,onWidthCommit:()=>{}})}),n!==null&&n.total>0?A(Nt,{labels:t,page:n.page,perpage:n.perpage,perpages:e.perpages,total:n.total,shown:n.rows.length,narrow:r,onPage:e.onPage,onPerpage:e.onPerpage}):null]})};import{useLayoutEffect as Oa,useRef as Aa}from"react";import{jsx as Sn,jsxs as Ko}from"react/jsx-runtime";var Fa=4,Ba=e=>{Oa(()=>{let t=e.current;if(!t)return;let n=document.documentElement.style,r=n.scrollPaddingBottom,o=()=>{let l=parseFloat(window.getComputedStyle(t).bottom)||0,i=`${Math.ceil(t.offsetHeight+l)+Fa}px`;n.scrollPaddingBottom=i,t.style.setProperty("--enrol-apply-dock-room",i);let p=document.activeElement;if(!p?.closest('[data-region="enrol_apply-rows"]'))return;let a=t.getBoundingClientRect(),d=p.getBoundingClientRect();d.bottom>a.top&&d.top<a.bottom&&p.scrollIntoView({block:"nearest",inline:"nearest"})};o();let s=typeof ResizeObserver>"u"?null:new ResizeObserver(o);return s?.observe(t),()=>{s?.disconnect(),n.scrollPaddingBottom=r}},[e])},Go=({labels:e,count:t,methods:n})=>Sn("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?C(e.selected,y(t))+(n>1?" "+C(e.dockmethods,y(n)):""):""}),Uo=({labels:e,count:t,methods:n,actions:r,onDecide:o})=>{let s=Aa(null);return Ba(s),Ko("div",{className:"enrol_apply-qview-dock",ref:s,role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[Ko("span",{className:"enrol_apply-qview-dockcount",children:[C(e.selected,y(t)),n>1?Sn("span",{className:"enrol_apply-qview-dockmethods",children:" "+C(e.dockmethods,y(n))}):null]}),Sn("div",{className:"enrol_apply-qview-dockactions",children:r.map(l=>Sn("button",{type:"button",className:"btn "+l.classes,onClick:i=>o(l.value,i.currentTarget),children:l.label},l.value))})]})};import{useEffect as Ha,useId as Ia,useRef as Jo,useState as ft}from"react";import{Fragment as Yo,jsx as se,jsxs as mt}from"react/jsx-runtime";var Qo=5,jo=e=>{let t=[];return e.forEach(n=>{let r=t.find(o=>o.id===n.method.id);r?r.rows.push(n):t.push({id:n.method.id,rows:[n]})}),t},wr=({labels:e,rows:t})=>{let n=t.length-Qo;return mt("ul",{className:"enrol_apply-qview-sheetwho",children:[t.slice(0,Qo).map(r=>mt("li",{children:[se(pe,{decorative:!0,name:"enrol_apply-qview-picture",html:r.applicant.picture}),se("span",{children:r.applicant.fullname})]},r.id)),n>0?se("li",{className:"enrol_apply-qview-sheetmore",children:C(e.andmore,y(n))}):null]})},Da=({labels:e,id:t,group:n,approval:r,message:o,onMessage:s})=>{let l=n.rows[0],i=n.rows.length;return mt("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${t}-head`,children:[mt("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${t}-head`,children:[se("strong",{children:l.course.name}),se("span",{children:" \xB7 "+l.method.name})," ",se(mr,{labels:e,row:l})]}),se("div",{className:"enrol_apply-qview-sheetline",children:i===1?e.count_one:C(e.count,y(i))}),r&&l.method.full?se("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,se(wr,{labels:e,rows:n.rows}),se("label",{className:"form-label",htmlFor:`${t}-message`,children:e.sheetmessage}),se("textarea",{className:"form-control",id:`${t}-message`,rows:2,value:o,"aria-describedby":`${t}-head`,onChange:p=>s(n.id,p.target.value)}),l.method.queueurl!==""?mt("p",{className:"enrol_apply-qview-sheetopen",children:[se("a",{href:l.method.queueurl,children:e.openmethod}),r?mt(Yo,{children:[" ",se("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},zo=({labels:e,id:t,groups:n,approval:r,messages:o,onMessage:s})=>mt(Yo,{children:[se("div",{className:"alert alert-info",children:C(e.spans,y(n.length))}),n.map((l,i)=>se(Da,{labels:e,id:`${t}-method${i}`,group:l,approval:r,message:o[l.id]??"",onMessage:s},l.id))]});import{Fragment as _n,jsx as F,jsxs as le}from"react/jsx-runtime";var Va="button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]",$a=(e,t,n)=>{let r=y(n);return t==="cancel"?[C(n===1?e.sheetcancelone:e.sheetcancel,r),C(e.sheetcancelcommit,r)]:t==="wait"?[C(n===1?e.sheetwaitone:e.sheetwait,r),C(e.sheetwaitcommit,r)]:[C(n===1?e.sheetconfirmone:e.sheetconfirm,r),C(e.sheetconfirmcommit,r)]},yr=({id:e,text:t})=>F("div",{className:"form-text",id:e,children:t}),Xo=({id:e,label:t,help:n,value:r,last:o,onChange:s})=>le("div",{className:o?"mb-0":"mb-3",children:[F("label",{className:"form-label",htmlFor:e,children:t}),F("textarea",{className:"form-control",id:e,rows:3,value:r,"aria-describedby":`${e}help`,onChange:l=>s(l.target.value)}),F(yr,{id:`${e}help`,text:n})]}),Wa=({labels:e,decision:t,offer:n})=>le(_n,{children:[t==="cancel"?F("div",{className:"alert alert-danger",children:e.sheetcanceldanger}):null,t==="wait"?F("p",{className:"enrol_apply-qview-sheetline",children:e.sheetwaitline}):null,t==="confirm"&&n.placesfull!==""?F("div",{className:"alert alert-warning",children:n.placesfull}):null]}),qa=({id:e,offer:t,groups:n,setGroups:r,roleid:o,setRoleid:s})=>le(_n,{children:[t.summary?le("div",{className:"enrol_apply-qview-sheetsummary",children:[le("dl",{className:"row mb-0",children:[F("dt",{className:"col-sm-4",children:t.summary.groupslabel}),F("dd",{className:"col-sm-8",children:t.summary.groups}),F("dt",{className:"col-sm-4",children:t.summary.rolelabel}),F("dd",{className:"col-sm-8",children:t.summary.role})]}),le("div",{className:"form-text",children:[t.summary.help,t.summary.note!==""?" "+t.summary.note:""]})]}):null,t.groups?le("div",{className:"mb-3",children:[F("label",{className:"form-label",htmlFor:`${e}-groups`,children:t.groups.label}),F("select",{className:"form-select",id:`${e}-groups`,multiple:!0,value:n,"aria-describedby":`${e}-groupshelp`,onChange:l=>r(Array.from(l.target.selectedOptions,i=>i.value)),children:t.groups.options.map(l=>F("option",{value:String(l.id),children:l.name},l.id))}),F(yr,{id:`${e}-groupshelp`,text:t.groups.help})]}):null,t.roles?le("div",{className:"mb-3",children:[F("label",{className:"form-label",htmlFor:`${e}-role`,children:t.roles.label}),le("select",{className:"form-select",id:`${e}-role`,value:o,"aria-describedby":`${e}-rolehelp`,onChange:l=>s(l.target.value),children:[F("option",{value:"0",children:t.roles.default}),t.roles.options.map(l=>F("option",{value:String(l.id),children:l.name},l.id))]}),F(yr,{id:`${e}-rolehelp`,text:t.roles.help})]}):null]}),Ka=(e,t,n,r)=>e.some(o=>o!=="")||t!=="0"||n.length!==r.length||n.some(o=>!r.includes(o)),Ga=(e,t,n)=>{if(!t)return;let r=Array.from(t.querySelectorAll(Va));if(r.length===0){e.preventDefault();return}let o=r[0],s=r[r.length-1],l=document.activeElement;e.shiftKey&&(l===o||l===n)?(e.preventDefault(),s.focus()):!e.shiftKey&&(l===s||l===n)&&(e.preventDefault(),o.focus())},Zo=({labels:e,decision:t,rows:n,offer:r,onClose:o,onCommit:s})=>{let l=Ia(),i=Jo(null),p=Jo(null),[a,d]=ft(""),[c,m]=ft({}),[h,u]=ft(""),[f]=ft(()=>(r.groups?.options??[]).filter(v=>v.selected).map(v=>String(v.id))),[E,R]=ft(f),[k,S]=ft("0"),[N,B]=ft(!1),[W,V]=$a(e,t,n.length),D=t==="confirm",ie=jo(n),J=ie.length>1;Ha(()=>(p.current?.focus(),document.body.classList.add("modal-open"),()=>document.body.classList.remove("modal-open")),[]);let me=v=>{if(v.key==="Escape"){v.preventDefault(),v.stopPropagation(),N||o();return}v.key==="Tab"&&Ga(v,i.current,p.current)},ne=()=>{if(N)return;B(!0);let v=D&&!J;s({message:J?"":a,note:h,messages:J?Object.fromEntries(ie.map(M=>[M.id,c[M.id]??""])):null,groups:v&&r.groups?E.map(Number):null,roleid:v&&r.roles?Number(k):null})},b=Ka([a,h,...Object.values(c)],k,E,f);return le(_n,{children:[F("div",{className:"modal-backdrop show"}),F("div",{className:"modal show d-block enrol_apply-qview-sheet",role:"presentation",onMouseDown:v=>{v.target===v.currentTarget&&!N&&!b&&o()},children:F("div",{className:"modal-dialog modal-lg modal-dialog-scrollable",children:le("div",{className:"modal-content",role:"dialog","aria-modal":"true","aria-labelledby":`${l}-title`,tabIndex:-1,ref:i,onKeyDown:me,"data-region":"enrol_apply-sheet",children:[le("div",{className:"modal-header",children:[F("h5",{className:"modal-title",id:`${l}-title`,tabIndex:-1,ref:p,children:W}),F("button",{type:"button",className:"btn-close","aria-label":e.close,onClick:o,disabled:N})]}),le("div",{className:"modal-body",children:[F(Wa,{labels:e,decision:t,offer:r}),J?F(zo,{labels:e,id:l,groups:ie,approval:D,messages:c,onMessage:(v,M)=>m(H=>({...H,[v]:M}))}):le(_n,{children:[F(wr,{labels:e,rows:n}),D?F(qa,{id:l,offer:r,groups:E,setGroups:R,roleid:k,setRoleid:S}):null,F(Xo,{id:`${l}-message`,label:r.message.label,help:r.message.help,value:a,last:!1,onChange:d})]}),F(Xo,{id:`${l}-note`,label:r.note.label,help:r.note.help,value:h,last:!0,onChange:u})]}),le("div",{className:"modal-footer",children:[F("button",{type:"button",className:"btn btn-secondary",onClick:o,disabled:N,children:e.back}),F("button",{type:"button",className:"btn "+(t==="cancel"?"btn-danger":"btn-primary"),onClick:ne,disabled:N,children:V})]})]})})})]})};import{Fragment as vr,jsx as Z,jsxs as br}from"react/jsx-runtime";var Ua=["applicant","course","wait","group"],Qa=(e,t)=>e.filter(n=>!Ua.includes(n.key)&&ut(t,n.key).trim()!=="").map(n=>({key:n.key,title:n.title,content:Z(dr,{html:ut(t,n.key)})})),es=({labels:e,narrowed:t,viewonly:n})=>br(vr,{children:[t?Z("p",{className:"enrol_apply-rview-narrowed",children:e.narrowed}):null,n?Z("div",{className:"alert alert-info",role:"status",children:e.viewonly}):null]}),ja=({labels:e,row:t,column:n})=>n==="course"?Z(qt,{labels:e,row:t}):Z(dr,{html:ut(t,n)}),za=({labels:e,row:t,shown:n})=>{let r=o=>n.some(s=>s.key===o);return br(vr,{children:[r("course")?Z("div",{className:"enrol_apply-rview-card-line",children:Z(qt,{labels:e,row:t})}):null,r("wait")?Z(pe,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--open",html:ut(t,"wait")}):null,r("group")&&ut(t,"group")!==""?Z(pe,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",html:ut(t,"group")}):null]})},ts=e=>{let{labels:t,list:n,shown:r,cards:o,narrow:s,selection:l}=e;return o?Z(Pt,{labels:t,rows:n,single:s,selection:l,renderCard:i=>({head:Z(pr,{labels:t,row:i}),lines:Z(za,{labels:t,row:i,shown:r}),fields:Qa(r,i)})}):Z(_t,{labels:t,columns:r,lead:"applicant",rows:n,widths:e.widths,sizing:En,sort:e.sort,direction:e.direction,selection:l,renderLead:i=>Z(pr,{labels:t,row:i}),renderCell:(i,p)=>Z(ja,{labels:t,row:i,column:p.key}),onSort:e.onSort,onWidth:e.onWidth,onWidthCommit:e.onWidthCommit})},ns=(e,t,n,r,o)=>{if(t===null||!n)return null;let s=new Set(r.map(l=>l.method.id)).size;return br(vr,{children:[Z(Go,{labels:e,count:r.length,methods:s}),r.length>0?Z(Uo,{labels:e,count:r.length,methods:s,actions:t.actions,onDecide:o}):null]})},rs=(e,t,n,r,o,s)=>t!==null&&n!==null&&r.length>0?Z(Zo,{labels:e,decision:n,rows:r,offer:t,onClose:o,onCommit:s}):null;import{Fragment as ls,jsx as tt,jsxs as Rr}from"react/jsx-runtime";var Ya=300,Ja=500,os="enrol_apply_queue_view",Xa={method:["applicant","wait","group","comment"],site:["applicant","course","wait","details"],mentees:["applicant","course","wait","comment"]},Za="method",ei="course",ti=(e,t)=>e.show===Te?{...e,sort:"",direction:"asc",page:0,perpage:t[0]}:e,ss=e=>e.scope!=="all"||e.search!==""||Object.entries(e.filters).some(([t,n])=>n!==""&&!(t===Lt&&n===Wt)),ni=e=>{let t=Y(e).current,{labels:n,enrolid:r}=t,o=Y(null),s=on(o),[l,i]=ye(()=>sn(os)),[p]=ye(()=>bo(t)),a=Y(p),[d,c]=ye(p),[m,h]=ye(p.search),[u,f]=ye(null),[E,R]=ye(!0),[k,S]=ye(!1),[N,B]=ye(null),[W,V]=ye(!0),[D,ie]=ye(!1),[J,me]=ye({}),ne=Y(0),b=Y(0),v=Y(0),M=Y(!1),H=Y(Promise.resolve()),G=Y(0),fe=Y(null),Ee=Y(null),j=Y(null),te=Y(null),Ge=Y(!1),ce=Y(null),Ue=Y(null),ot=Y(null),ht=Y(()=>{}),[Jt,He]=ye(()=>new Set),[Ae,Ce]=ye(null),Ne=Y(null),ge=Gt(g=>{a.current={...a.current,page:g},c(a.current),wn(t,a.current,!1)},[t]),ue=Ho(ge),Qe=Gt((g,L=!1)=>{if(b.current>0){M.current=!0;return}M.current=!1;let T=++ne.current;fe.current||(fe.current=oe("enrol_apply/queue:rows")),R(!0),xo(r,ti(g,t.perpages)).then(X=>{T===ne.current&&(Ge.current||(Ge.current=!0,me(Object.fromEntries(X.preference.widths.map(Je=>[Je.key,Je.width])))),g.show!==Te&&X.page!==a.current.page&&ge(X.page),f(X),He(Je=>{let In=new Set(X.rows.filter(At=>At.selectable).map(At=>At.userenrolmentid)),Lr=Array.from(Je).filter(At=>In.has(At));return Lr.length===Je.size?Je:new Set(Lr)}),S(L),R(!1))}).catch(()=>{T===ne.current&&(S(!0),R(!1))})},[r,t,ge]),Fe=ue.load,Se=Gt(g=>{Qe(g),g.show===Te&&Fe(g)},[Qe,Fe]),st=Gt(()=>{let g=++G.current;Ee.current||(Ee.current=oe("enrol_apply/queue:summary")),V(!0),Lo(r).then(L=>{g===G.current&&(B(L),ie(!1),V(!1))}).catch(()=>{g===G.current&&(ie(!0),V(!1))})},[r]),z=Gt((g,L)=>{a.current={...a.current,...g},c(a.current),He(new Set),wn(t,a.current,L),Se(a.current)},[Se,t]);gt(()=>{!E&&fe.current&&(fe.current(),fe.current=null)},[E,u,k]),gt(()=>{!W&&Ee.current&&(Ee.current(),Ee.current=null)},[W,N,D]),gt(()=>{wn(t,a.current,!1),Se(a.current),st()},[Se,st,t]),gt(()=>{let g=L=>{let T=Ro(L.state);T!==null&&(a.current=T,c(T),h(T.search),He(new Set),Se(T))};return window.addEventListener("popstate",g),()=>window.removeEventListener("popstate",g)},[Se]),gt(()=>()=>{j.current!==null&&window.clearTimeout(j.current),te.current?.(),ht.current()},[]);let Xt=g=>{i(g),ln(os,g)},he=d.show===Te,je=g=>{if(g===Te){he||z({show:Te,sort:"",direction:"asc",page:0},!0);return}Xt(g),he&&z({show:"",sort:"",direction:"asc",page:0},!0)},we=()=>{j.current!==null&&(window.clearTimeout(j.current),j.current=null),te.current?.(),te.current=null},An=g=>{h(g);let L=g.trim(),T=L.length>=t.searchmin?L:"";if(T===a.current.search){we();return}if(g===""){we(),z({search:"",page:0},!1);return}j.current!==null&&window.clearTimeout(j.current),te.current||(te.current=oe("enrol_apply/queue:search")),j.current=window.setTimeout(()=>{j.current=null,z({search:T,page:0},!1),te.current?.(),te.current=null},Ya)},_e=_o(u,t),{groupdefault:Zt,allcolumns:Ie,usedefault:ze,list:wt,decides:lt}=_e,yt=(g,L)=>{let T={...a.current.filters};L!==""?T[g]=L:g===Lt&&Zt!==""?T[Lt]=Wt:delete T[g],g===ei&&delete T[Za],z({filters:T,page:0},!0)},Ye=()=>Zt!==""?{[Lt]:Wt}:{},Pe=(g,L)=>{let T=oe("enrol_apply/queue:preference"),X=L?++v.current:0;L&&(b.current+=1,ne.current+=1,M.current=M.current||fe.current!==null);let Je=H.current.then(()=>To(r,g)).then(()=>!0,()=>!1);H.current=Je.then(In=>{b.current-=L?1:0,L&&X===v.current&&(In?Qe(a.current):(S(!0),R(!1),M.current&&Qe(a.current,!0))),T()})},Ve=Ie.filter(g=>!g.fixed&&g.active).map(g=>g.key),vt=g=>Object.entries(g).map(([L,T])=>({key:L,width:T})),en=(g,L)=>{let T=L?[...Ve,g]:Ve.filter(X=>X!==g);u&&f({...u,columns:u.columns.map(X=>X.key===g?{...X,active:L}:X),preference:{...u.preference,usedefault:!1,columns:T}}),Pe({usedefault:!1,columns:T,widths:vt(J)},!0)},Fn=g=>{let L=new Set(g.columns);u&&f({...u,columns:u.columns.map(T=>T.fixed?T:{...T,active:L.has(T.key)||L.has("answers")&&T.key.startsWith("answer:")}),presets:u.presets.map(T=>({...T,active:T.name===g.name})),preference:{...u.preference,usedefault:!1,columns:g.columns}}),Pe({usedefault:!1,columns:g.columns,widths:vt(J)},!0)},tn=()=>{ce.current!==null&&(window.clearTimeout(ce.current),ce.current=null);let g=ot.current;ot.current=null,g!==null&&Pe({usedefault:ze,columns:ze?[]:Ve,widths:vt(g)},!1),Ue.current?.(),Ue.current=null};ht.current=tn;let Bn=(g,L,T=!1)=>{let X={...J};if(L===null?delete X[g]:X[g]=L,me(X),ot.current=X,!T){tn();return}ce.current!==null&&window.clearTimeout(ce.current),Ue.current||(Ue.current=oe("enrol_apply/queue:width")),ce.current=window.setTimeout(()=>ht.current(),Ja)},Dn=g=>{let L=u!==null&&u.sort===g&&u.direction==="asc"?"desc":"asc";z({sort:g,direction:L,page:0},!0)},Hn=Ie.filter(g=>g.active),nn=t.methods===null?[]:[{value:Te,label:t.methods.label,icon:"list"}],rn={...n,...t.methods??{}},Ot=l==="cards"||l==="auto"&&s;gt(()=>{Ae===null&&Ne.current&&(Ne.current.focus(),Ne.current=null)},[Ae]);let at=t.decision,{chosen:it,selection:w}=Po(Jt,He,_e,n);gt(()=>{it.length===0&&Ce(null)},[it.length]);let P=(g,L)=>{Ne.current=L,Ce(g)},x=g=>{at===null||Ae===null||So({action:$t(t,a.current,!0),sesskey:at.sesskey,decision:Ae,userenrolments:it.map(L=>L.id),...g})},q=u===null?null:tt(ts,{labels:n,list:wt,shown:Hn,cards:Ot,narrow:s,widths:J,sort:u.sort,direction:u.direction,selection:w,onSort:Dn,onWidth:Bn,onWidthCommit:()=>ht.current()}),ve=Xa[t.kind].map(g=>({key:g,title:g==="applicant"?n.applicant:"",sortable:!1,default:!0,active:!0,fixed:g==="applicant"})),be=Rr(ls,{children:[tt(Mt,{labels:n,loading:E,loaded:u!==null,error:k,total:_e.total,filtered:ss(d),cards:Ot,narrow:s,skeleton:{columns:ve,lead:"applicant",widths:J,sizing:En},dock:ns(n,at,lt,it,P),onRetry:()=>Qe(a.current),children:q}),u!==null&&u.total>0?tt(Nt,{labels:n,page:d.page,perpage:d.perpage,perpages:t.perpages,total:u.total,shown:u.rows.length,narrow:s,onPage:g=>z({page:g},!0),onPerpage:g=>z({perpage:g,page:0},!0)}):null]});return Rr("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-queueview",children:[tt(Ao,{labels:n,kind:t.kind,summary:N,error:D,onRetry:st}),_e.notingroup?tt("p",{className:"enrol_apply-rview-narrowed",children:n.notingroup}):Rr(ls,{children:[tt(es,{labels:n,narrowed:_e.narrowed,viewonly:_e.viewonly}),tt(Eo,{labels:n,assets:t.assets,narrow:s,query:d,rows:u,columns:Ie,presets:_e.presets,usedefault:ze,haswidths:Object.keys(J).length>0,view:l,extraViews:nn,methods:he?ue.answer?.total??null:void 0,search:m,searchmin:t.searchmin,searching:E,tableurl:$t(t,d,!1),reporturl:t.reporturl,onScope:g=>z({scope:g,page:0},!0),onSearch:An,onFilter:yt,onClearFilters:()=>z({filters:Ye(),page:0},!0),onClearAll:()=>{h(""),we(),z({filters:Ye(),search:"",page:0},!0)},onColumn:en,onPreset:Fn,onDefaultColumns:()=>{u&&f({...u,preference:{...u.preference,usedefault:!0,columns:[]}}),Pe({usedefault:!0,columns:[],widths:vt(J)},!0)},onResetWidths:()=>{me({}),Pe({usedefault:ze,columns:ze?[]:Ve,widths:[]},!1)},onView:je}),he?tt(qo,{labels:rn,answer:ue.answer,loading:ue.loading,error:ue.error,filtered:ss(d),narrow:s,perpages:t.perpages,onSort:g=>z({sort:g,direction:Io(ue.answer,g),page:0},!0),onPage:g=>z({page:g},!0),onPerpage:g=>z({perpage:g,page:0},!0),onRetry:()=>Fe(a.current)}):be]}),rs(n,at,Ae,it,()=>Ce(null),x)]})},as=ni;import{useCallback as xr,useEffect as On,useRef as I,useState as ke}from"react";import{useState as kr}from"react";import{Fragment as Cr,jsx as _,jsxs as ee}from"react/jsx-runtime";var Er=8,is=7,Ut=({label:e,value:t,sub:n,warn:r,link:o})=>ee("div",{className:"enrol_apply-rview-tile"+(r?" enrol_apply-rview-tile--warn":""),children:[_("div",{className:"enrol_apply-rview-tile-label",children:e}),_("div",{className:"enrol_apply-rview-tile-value",children:t}),_("div",{className:"enrol_apply-rview-tile-sub",children:n}),o??null]}),ri=({labels:e,ended:t})=>t>0?_(Ut,{label:e.ended,value:y(t),sub:e.endedsub}):null,cs=({label:e,share:t,figure:n,warn:r})=>ee("div",{className:"enrol_apply-rview-hrow",role:"listitem",children:[_("span",{className:"enrol_apply-rview-hrow-label",title:e,children:e}),_("span",{className:"enrol_apply-rview-track","aria-hidden":"true",children:_("span",{className:"enrol_apply-rview-fill"+(r?" enrol_apply-rview-fill--late":""),style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),_("span",{className:"enrol_apply-rview-hrow-n",children:n})]}),oi=({compact:e})=>ee("div",{"aria-hidden":"true",children:[_("div",{className:"enrol_apply-rview-band",children:Array.from({length:e?3:4},(t,n)=>ee("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"}),_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"})]},n))}),e?null:_("div",{className:"enrol_apply-rview-dist",children:[0,1].map(t=>ee("div",{className:"enrol_apply-rview-panel enrol_apply-rview-sk",children:[_("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"}),_("span",{className:"enrol_apply-rview-skb"}),_("span",{className:"enrol_apply-rview-skb"}),_("span",{className:"enrol_apply-rview-skb"})]},t))})]}),si=({labels:e,bymethod:t,bygroup:n,methods:r})=>{let[o,s]=kr(r>1?"method":"group"),[l,i]=kr(!1),[p,a]=kr(""),d=o==="method"?t:n,c=Math.max(86400,...d.map(R=>R.median??0)),m=R=>_(cs,{label:R.name,share:(R.median??0)/c,figure:`${R.median===null?"\u2013":We(e,R.median)} (${y(R.count)})`,warn:(R.median??0)>is*86400},R.id),h=[...d].sort((R,k)=>k.count-R.count),u=o==="group"&&d.length>Er,f=p.trim().toLocaleLowerCase(),E=[...d].filter(R=>f===""||R.name.toLocaleLowerCase().includes(f)).sort((R,k)=>(k.median??0)-(R.median??0));return ee("div",{className:"enrol_apply-rview-panel",children:[ee("div",{className:"enrol_apply-rview-panel-title",children:[_("span",{children:e.medianby}),r>1?_(Et,{label:e.breakdown,value:o,cells:[{value:"method",label:e.bymethod},{value:"group",label:e.bygroup}],onChange:R=>s(R)}):_("span",{children:e.bygroup})]}),u?ee(Cr,{children:[_("div",{className:"enrol_apply-rview-note",children:C(e.topgroups,y(Er))}),_("div",{role:"list",children:h.slice(0,Er).map(m)}),_("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":l,onClick:()=>i(!l),children:l?e.hide:C(e.allgroups,y(d.length))}),l?ee(Cr,{children:[_("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:e.searchgroup,"aria-label":e.searchgroup,value:p,onChange:R=>a(R.target.value)}),_("div",{className:"enrol_apply-rview-scrolllist",role:"list",children:E.length?E.map(m):_("p",{className:"enrol_apply-rview-note",children:e.nogroupmatch})})]}):null]}):_("div",{role:"list",children:h.map(m)})]})},us=({labels:e,summary:t,loading:n,error:r,compactHint:o,measure:s,methods:l,queueurl:i,pendingstatus:p,onMeasure:a,onRetry:d})=>{let c=ee("div",{className:"enrol_apply-rview-bandhead",children:[_("span",{className:"enrol_apply-rview-bandtitle",children:e.turnaround}),_(Et,{label:e.measure,value:s,cells:[{value:"first",label:e.measurefirst},{value:"resolution",label:e.measureresolution}],onChange:u=>a(u)})]}),m=r?_(Vt,{labels:e,onRetry:d}):null,h;if(t===null&&m)h=m;else if(t===null)h=ee(Cr,{children:[_(oi,{compact:o}),_("span",{className:"visually-hidden",role:"status",children:e.loadband})]});else{let u=t.measure==="resolution",f=t.median??null,E=t.p90??null,R=t.oldest??null,k=e.nothingopen;R!==null&&(k=C(e.oldest,We(e,R))+(t.late>0?" \xB7 "+C(e.late,y(t.late)):""));let S=i===""?null:_("a",{className:"enrol_apply-rview-tile-link",href:u?i:`${i}&status=${p}`,children:e.openqueue}),N=Math.max(1,...t.buckets.map(B=>B.count));h=ee("div",{className:"enrol_apply-rview-dim",children:[m,ee("div",{className:"enrol_apply-rview-band",children:[_(Ut,{label:u?e.medianresolution:e.medianfirst,value:f===null?"\u2013":We(e,f),sub:C(e.mediansub,y(t.decided))}),t.compact?null:_(Ut,{label:e.p90,value:E===null?"\u2013":We(e,E),sub:e.p90sub}),_(Ut,{label:e.open,value:y(t.open),sub:k,warn:t.late>0,link:S}),_(Ut,{label:e.withoutperson,value:y(t.withoutperson),sub:e.withoutpersonsub}),_(ri,{labels:e,ended:t.ended})]}),t.compact?null:ee("div",{className:"enrol_apply-rview-dist",children:[ee("div",{className:"enrol_apply-rview-panel",children:[ee("div",{className:"enrol_apply-rview-panel-title",children:[_("span",{children:u?e.distresolution:e.distfirst}),_("span",{className:"enrol_apply-rview-note",children:C(e.decisions,y(t.decided))})]}),_("div",{role:"list",children:t.buckets.map((B,W)=>{let V=y(B.todays??0),D=K(e.bucket,{from:y(B.fromdays),to:V});return W===0?D=C(e.bucketfirst,y(B.todays??0)):(B.todays??null)===null&&(D=C(e.bucketlast,y(B.fromdays))),_(cs,{label:D,share:B.count/N,figure:y(B.count),warn:B.fromdays>=is},B.fromdays)})})]}),_(si,{labels:e,bymethod:t.bymethod,bygroup:t.bygroup,methods:l})]})]})}return ee("section",{className:"enrol_apply-rview-region enrol_apply-rview-bandregion","aria-label":e.turnaround,"aria-busy":n,"data-region":"enrol_apply-band",children:[n&&t!==null?_("div",{className:"enrol_apply-rview-progress"}):null,c,h]})};var ds=e=>e.facet!==""&&e.options.length>0,ps=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},ms=e=>e.reduce((t,n)=>({...t,...ps(n)}),{}),Nr=e=>{if(!e.applied)return"";let t=ps(e),n=t[`${e.name}_value`];if(n==null)return"";let r=Number(t[`${e.name}_operator`]??0);if(e.facet==="waited"){let o=Number(n)*Number(t[`${e.name}_unit`]??0)/86400;return r===2&&Number.isFinite(o)?String(o):""}return e.facet==="decider"?r===3?String(n):"":r===1?String(n):""},fs=(e,t,n)=>{let r=Sr(e,t);return t.facet==="waited"?(r[`${t.name}_operator`]=n===""?0:2,r[`${t.name}_value`]=n===""?0:Number(n),r[`${t.name}_unit`]=86400):t.facet==="decider"?(r[`${t.name}_operator`]=n===""?0:3,r[`${t.name}_value`]=n):(r[`${t.name}_operator`]=n===""?0:1,r[`${t.name}_value`]=n),r},Sr=(e,t)=>{let n={...e};for(let r of Object.keys(n))r.startsWith(`${t.name}_`)&&delete n[r];return n},_r=e=>{let t=Nr(e);return e.facet===""||t===""?"":e.options.find(n=>n.value===t)?.label??(e.facet==="decider"?t:"")};import{Fragment as di,jsx as gs,jsxs as pi}from"react/jsx-runtime";var li=(e,t)=>t.facet==="waited"?e.waitedmore:t.facet==="decider"?e.decidedby:t.title,ai=(e,t)=>{switch(t){case"decisions":return e.presetdecisions;case"answers":return e.presetanswers;case"groups":return e.presetgroups;default:return t}},ii=(e,t,n)=>{let r={measure:e};return t!=="all"&&(r.scope=t),n!==""&&(r.search=n),encodeURIComponent(JSON.stringify(r))},ci=(e,t)=>({key:t.name,label:li(e,t),kind:"single",options:t.options.map(n=>n.count<0?{value:n.value,label:n.label}:n),groupings:t.groupings.map(n=>({id:String(n.id),name:n.name,options:n.groups.map(String)})),find:t.facet==="decider"?{label:e.searchdeciders,nomatch:e.nodecidermatch}:{label:e.searchgroups,nomatch:e.nogroupmatch}}),ui=(e,t)=>{let n=_r(t);return n===""?t.title:K(e.strings.facetchip,{facet:t.title,value:n})},hs=e=>{let{labels:t,assets:n,filters:r}=e,o=e.measure==="resolution"?"submission:resolutiontime":"submission:waittime",s=c=>ds(c)&&(c.facet!=="waited"||c.name===o),l=r.filter(s),i=yn(l.map(c=>[c.name,_r(c)===""?"":Nr(c)])),p=r.filter(c=>c.applied&&!i[c.name]).map(c=>({key:c.name,text:ui(n,c),onRemove:()=>e.onRemoveFilter(c)})),a=ii(e.measure,e.scope,e.appliedsearch),d=e.downloadurl!==""?e.formats.map(c=>({label:c.label,href:`${e.downloadurl}&parameters=${a}&download=${encodeURIComponent(c.value)}`})):[];return gs(Ct,{id:"enrol_apply-reportbar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:{total:e.total},scope:{label:t.scope,value:e.scope,cells:[{value:"all",label:t.all},{value:"awaiting",label:t.awaiting},{value:"decided",label:t.decided}],onChange:e.onScope},facets:l.map(c=>ci(t,c)),values:i,onFacets:c=>vn(i,c).forEach(([m,h])=>{let u=r.find(f=>f.name===m);u&&e.onFilter(u,h)}),panelNote:l.length<r.length?pi(di,{children:[t.morefiltershelp," ",gs("a",{href:e.tableurl,children:t.morefilters})]}):null,extraChips:p,columns:bn(e,c=>ai(t,c)),view:Rn(e.view,[],{label:t.coretable,href:e.tableurl},e.onView),downloads:d,search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{Fragment as vi,jsx as Pn}from"react/jsx-runtime";var mi=["outcome","wait","decided","group"],fi={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},gi=180,hi={applicant:200,submitted:104,decided:104},wi=80,yi=800,xn=St(fi,gi,hi,wi,yi),Oe=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",Mn=(e,t)=>Co(t,mi.includes(e)),Qt=({column:e,html:t})=>Pn(kn,{parts:Mn(e,t)}),Ln=({row:e,label:t})=>e.reviewurl===""?null:Pn("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:e.reviewurl,children:t}),Tn=({row:e,identity:t})=>Pn(vi,{children:t.map(n=>{let r=Oe(e,n.key);return r===""?null:Pn(pe,{name:"enrol_apply-rview-sub",title:fn(r),html:r},n.key)})});import{Fragment as ws,jsx as ae,jsxs as zt}from"react/jsx-runtime";var bi=["applicant","outcome","submitted","wait","decided","group","method"],jt=({row:e,column:t})=>{let n=Mn(t,Oe(e,t))[0]??"";return n===""?null:ae(pe,{name:"enrol_apply-rview-inline",html:n})},Ri=(e,t,n,r)=>{let o=l=>t.some(i=>i.key===l),s=t.filter(l=>!bi.includes(l.key)&&Oe(r,l.key).trim()!=="");return{head:zt(ws,{children:[zt("div",{className:"enrol_apply-rview-card-who",children:[ae(pe,{name:"enrol_apply-rview-card-name",html:Oe(r,"applicant")}),o("outcome")?ae(jt,{row:r,column:"outcome"}):null,ae(Tn,{row:r,identity:n})]}),ae(Ln,{row:r,label:e.review})]}),lines:zt(ws,{children:[zt("div",{className:"enrol_apply-rview-card-line"+(r.open?" enrol_apply-rview-card-line--open":""),children:[o("wait")?ae(jt,{row:r,column:"wait"}):null,o("wait")&&o("submitted")?ae("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("submitted")?ae(jt,{row:r,column:"submitted"}):null]}),o("decided")?ae("div",{className:"enrol_apply-rview-card-line",children:Mn("decided",Oe(r,"decided")).map((l,i)=>ae(pe,{name:"enrol_apply-rview-inline",html:l},i))}):null,o("group")||o("method")?zt("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",children:[o("group")?ae(jt,{row:r,column:"group"}):null,o("group")&&o("method")&&Oe(r,"group")!==""?ae("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("method")?ae(jt,{row:r,column:"method"}):null]}):null]}),fields:s.map(l=>({key:l.key,title:l.title,content:ae(Qt,{column:l.key,html:Oe(r,l.key)})}))}},ys=({labels:e,columns:t,identity:n,rows:r,single:o})=>ae(Pt,{labels:e,rows:r,single:o,renderCard:s=>Ri(e,t,n,s)});import{Fragment as Ei,jsx as nt,jsxs as Pr}from"react/jsx-runtime";var ki=({row:e,longest:t})=>!e.open&&!e.decidedbyperson?null:nt("span",{className:"enrol_apply-rview-waitbar"+(e.open?" enrol_apply-rview-waitbar--open":""),"aria-hidden":"true",children:nt("span",{style:{width:`${Math.min(100,Math.round(e.wait/t*100))}%`}})}),vs=({labels:e,columns:t,identity:n,rows:r,widths:o,sort:s,direction:l,onSort:i,onWidth:p,onWidthCommit:a})=>{let d=Math.max(86400,...r.filter(c=>c.open||c.decidedbyperson).map(c=>c.wait));return nt(_t,{labels:e,columns:t,lead:"applicant",rows:r,widths:o,sizing:xn,sort:s,direction:l,renderLead:(c,m)=>Pr("div",{className:"enrol_apply-rview-applicant",children:[Pr("div",{className:"enrol_apply-rview-applicant-text",children:[nt(Qt,{column:m.key,html:Oe(c,m.key)}),nt(Tn,{row:c,identity:n})]}),nt(Ln,{row:c,label:e.review})]}),renderCell:(c,m)=>Pr(Ei,{children:[nt(Qt,{column:m.key,html:Oe(c,m.key)}),m.key==="wait"?nt(ki,{row:c,longest:d}):null]}),onSort:i,onWidth:p,onWidthCommit:a})};import{fetchOne as Yt}from"@moodle/lms/core/ajax";var bs=(e,t,n)=>Yt({methodname:"enrol_apply_report_rows",args:{enrolid:e,...t,facets:n}}),Rs=(e,t,n,r)=>Yt({methodname:"enrol_apply_report_summary",args:{enrolid:e,measure:t,scope:n,search:r}}),ks=(e,t)=>Yt({methodname:"enrol_apply_set_report_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}}),Es=(e,t,n)=>Yt({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:JSON.stringify({measure:t}),values:JSON.stringify(n)}}),Cs=(e,t)=>Yt({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:JSON.stringify({measure:t})}});import{Fragment as Pi,jsx as rt,jsxs as Mr}from"react/jsx-runtime";var Ci=300,Ni=500,Ns="enrol_apply_report_view",Si=["applicant","outcome","submitted","wait","decided","group"],_i=e=>{let{labels:t,enrolid:n,reportid:r}=e,o=I(null),s=on(o),[l,i]=ke(()=>sn(Ns)),p={measure:e.measure,scope:"all",search:"",page:0,perpage:e.perpage,sort:"",direction:"desc"},a=I(p),[d,c]=ke(p),[m,h]=ke(""),[u,f]=ke(null),[E,R]=ke(!0),[k,S]=ke(!1),[N,B]=ke(null),[W,V]=ke(!0),[D,ie]=ke(!1),[J,me]=ke(!1),ne=I(0),b=I(0),v=I(Promise.resolve()),M=I(null),H=I(!1),G=I(0),fe=I(0),Ee=I(Promise.resolve()),j=I(!1),te=I(!1),Ge=I(!1),[ce,Ue]=ke({}),[ot,ht]=ke({}),Jt=w=>w||J,He=I(0),Ae=I(0),Ce=I(null),Ne=I(null),ge=I(null),ue=I(null),Qe=I(!1),Fe=I(null),Se=I(null),st=I(null),z=I(()=>{}),Xt=()=>{He.current+=1,j.current=j.current||Ce.current!==null,te.current=te.current||Ce.current!==null},he=xr((w,P,x=!1)=>{if(j.current=j.current||P,ne.current>0||G.current>0){te.current=!0;return}te.current=!1;let q=j.current,ve=++He.current;Ce.current||(Ce.current=oe("enrol_apply/report:rows")),R(!0),bs(n,w,q).then(be=>{ve===He.current&&(j.current=!1,x||(M.current=null,H.current=!1),be.counted&&ht(Object.fromEntries(be.filters.map(g=>[g.name,g]))),Qe.current||(Qe.current=!0,Ue(Object.fromEntries(be.preference.widths.map(g=>[g.key,g.width])))),be.page!==a.current.page&&(a.current={...a.current,page:be.page},c(a.current)),f(be),S(x),R(!1))}).catch(()=>{ve===He.current&&(S(!0),R(!1))})},[n]),je=xr(w=>{if(ne.current>0){Ge.current=!0;return}Ge.current=!1;let P=++Ae.current;Ne.current||(Ne.current=oe("enrol_apply/report:band")),V(!0),Rs(n,w.measure,w.scope,w.search).then(x=>{P===Ae.current&&(B(x),ie(!1),V(!1))}).catch(()=>{P===Ae.current&&(ie(!0),V(!1))})},[n]),we=xr((w,P,x)=>{a.current={...a.current,...w},c(a.current),P&&he(a.current,x),x&&je(a.current)},[he,je]);On(()=>{!E&&Ce.current&&(Ce.current(),Ce.current=null)},[E,u,k]),On(()=>{!W&&Ne.current&&(Ne.current(),Ne.current=null)},[W,N,D]),On(()=>{he(a.current,!0),je(a.current)},[he,je]),On(()=>()=>{ge.current!==null&&window.clearTimeout(ge.current),ue.current?.(),z.current()},[]);let An=w=>{i(w),ln(Ns,w)},_e=()=>{ge.current!==null&&(window.clearTimeout(ge.current),ge.current=null),ue.current?.(),ue.current=null},Zt=w=>{h(w);let P=w.trim(),x=P.length>=e.searchmin?P:"";if(x===a.current.search){_e();return}if(w===""){_e(),we({search:"",page:0},!0,!0);return}ge.current!==null&&window.clearTimeout(ge.current),ue.current||(ue.current=oe("enrol_apply/report:search")),ge.current=window.setTimeout(()=>{ge.current=null,we({search:x,page:0},!0,!0),ue.current?.(),ue.current=null},Ci)},Ie=w=>{let P=w(M.current??ms(wt)),x=oe("enrol_apply/report:filters"),q=++b.current;M.current=P,ne.current+=1,me(!0),Xt(),Ae.current+=1,Ge.current=Ge.current||Ne.current!==null,v.current=v.current.then(()=>{if(q!==b.current)return!0;let ve=a.current.measure;return Object.keys(P).length>0?Es(r,ve,P):Cs(r,ve)}).then(()=>!0,()=>!1).then(ve=>{ne.current-=1,q===b.current&&(H.current=!ve,me(!1),ve?we({page:0},!0,!0):(S(!0),R(!1),ie(be=>be||Ge.current),V(!1),te.current&&(a.current={...a.current,page:0},c(a.current),he(a.current,!0,!0),je(a.current)))),x()})},ze=w=>{H.current?Ie(P=>P):w()},wt=(u?.filters??[]).map(w=>ot[w.name]?{...w,options:ot[w.name].options,groupings:ot[w.name].groupings}:w),lt=u?.columns??[],yt=lt.filter(w=>!w.fixed&&w.active).map(w=>w.key),Ye=u?.preference.usedefault??!0,Pe=(w,P)=>{let x=oe("enrol_apply/report:preference"),q=P?++fe.current:0;P&&(G.current+=1,Xt());let ve=Ee.current.then(()=>ks(n,w)).then(()=>!0,()=>!1);Ee.current=ve.then(be=>{G.current-=P?1:0,P&&q===fe.current&&(be?he(a.current,!1):(S(!0),R(!1),te.current&&he(a.current,!1,!0))),x()})},Ve=w=>Object.entries(w).map(([P,x])=>({key:P,width:x})),vt=(w,P)=>{let x=P?[...yt,w]:yt.filter(q=>q!==w);u&&f({...u,columns:u.columns.map(q=>q.key===w?{...q,active:P}:q),preference:{...u.preference,usedefault:!1,columns:x}}),Pe({usedefault:!1,columns:x,widths:Ve(ce)},!0)},en=()=>{Fe.current!==null&&(window.clearTimeout(Fe.current),Fe.current=null);let w=st.current;st.current=null,w!==null&&Pe({usedefault:Ye,columns:Ye?[]:yt,widths:Ve(w)},!1),Se.current?.(),Se.current=null};z.current=en;let Fn=(w,P,x=!1)=>{let q={...ce};if(P===null?delete q[w]:q[w]=P,Ue(q),st.current=q,!x){en();return}Fe.current!==null&&window.clearTimeout(Fe.current),Se.current||(Se.current=oe("enrol_apply/report:width")),Fe.current=window.setTimeout(()=>z.current(),Ni)},tn=w=>{let P=new Set(w.columns);u&&f({...u,columns:u.columns.map(x=>x.fixed?x:{...x,active:P.has(x.key)||P.has("answers")&&x.key.startsWith("answer:")}),presets:u.presets.map(x=>({...x,active:x.name===w.name})),preference:{...u.preference,usedefault:!1,columns:w.columns}}),Pe({usedefault:!1,columns:w.columns,widths:Ve(ce)},!0)},Bn=w=>{let x=(u?.sort??"")===w&&u?.direction==="asc"?"desc":"asc";we({sort:w,direction:x,page:0},!0,!1)},Dn=w=>{let P=a.current,x=lt.some(q=>q.key==="wait"&&q.active);we({measure:w},P.scope!=="all"||P.sort==="wait"||x,!0)},Hn=wt.some(w=>w.applied)||d.search!==""||d.scope!=="all",nn=lt.filter(w=>w.key.startsWith("identity:")),rn=lt.filter(w=>w.key==="applicant"||!w.fixed&&w.active),Ot=l==="cards"||l==="auto"&&s,at=null;u!==null&&(at=Ot?rt(ys,{labels:t,columns:rn,identity:nn,rows:u.rows,single:s}):rt(vs,{labels:t,columns:rn,identity:nn,rows:u.rows,widths:ce,sort:u.sort,direction:u.direction,onSort:Bn,onWidth:Fn,onWidthCommit:()=>z.current()}));let it=Si.map(w=>({key:w,title:w==="applicant"?t.applicant:"",sortable:!1,default:!0,active:!0,fixed:w==="applicant"}));return Mr("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-reportview",children:[u?.narrowed?rt("p",{className:"enrol_apply-rview-narrowed",children:t.narrowed}):null,rt(us,{labels:t,summary:N,loading:Jt(W),error:D,compactHint:u?.narrowed??!1,measure:d.measure,methods:e.methods,queueurl:e.queueurl,pendingstatus:e.pendingstatus,onMeasure:Dn,onRetry:()=>ze(()=>je(a.current))}),rt(hs,{labels:t,assets:e.assets,narrow:s,scope:d.scope,total:u===null?null:u.total,filters:wt,columns:lt.filter(w=>!w.key.startsWith("identity:")||w.active),presets:u?.presets??[],usedefault:Ye,haswidths:Object.keys(ce).length>0,view:l,measure:d.measure,search:m,appliedsearch:d.search,searchmin:e.searchmin,searching:E,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,onScope:w=>we({scope:w,page:0},!0,!0),onSearch:Zt,onFilter:(w,P)=>Ie(x=>fs(x,w,P)),onRemoveFilter:w=>Ie(P=>Sr(P,w)),onClearFilters:()=>Ie(()=>({})),onClearAll:()=>{h(""),_e(),te.current=te.current||a.current.search!=="",a.current={...a.current,search:""},M.current!==null||wt.some(w=>w.applied)?Ie(()=>({})):we({page:0},!0,!0)},onColumn:vt,onPreset:tn,onDefaultColumns:()=>{u&&f({...u,preference:{...u.preference,usedefault:!0,columns:[]}}),Pe({usedefault:!0,columns:[],widths:Ve(ce)},!0)},onResetWidths:()=>{Ue({}),Pe({usedefault:Ye,columns:Ye?[]:yt,widths:[]},!1)},onView:An}),rt(Mt,{labels:t,loading:Jt(E),loaded:u!==null,error:k,total:u?.total??0,filtered:Hn,cards:Ot,narrow:s,skeleton:{columns:it,lead:"applicant",widths:ce,sizing:xn},onRetry:()=>ze(()=>he(a.current,!0)),children:at}),u!==null&&u.total>0?rt(Nt,{labels:t,page:d.page,perpage:d.perpage,perpages:e.perpages,total:u.total,shown:u.rows.length,narrow:s,onPage:w=>we({page:w},!0,!1),onPerpage:w=>we({perpage:w,page:0},!0,!1)}):null,e.retention!==""?Mr("p",{className:"enrol_apply-rview-retention","data-region":"enrol_apply-retention",children:[e.retention,e.retentionurl!==""?Mr(Pi,{children:[" ",rt("a",{href:e.retentionurl,children:t.retentionchange})]}):null]}):null]})},Ss=_i;import{jsx as _s}from"react/jsx-runtime";var xi=e=>e.mount===void 0||e.mount==="report"?_s(Ss,{...e}):e.mount==="queue"?_s(as,{...e}):null,vm=xi;export{vm as default};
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
 * An icon of the assets, always decorative: the control it is in has the name.
 *
 * The only place that writes HTML. It takes a key of the assets' icons and no markup, so nothing but what PHP's
 * renderer wrote there can reach it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Icon
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The room an open layer has: from its own top edge down to the window's end.
 *
 * A bar low on the page leaves less than the layer's largest height under it, and the layer's foot fell under the
 * window's edge. Its height follows the room as the page scrolls and the window changes, down to a floor under which
 * the page scrolls instead.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useRoom
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The menus a button of the bar opens: actions and groups of choices, or independent on/off choices.
 *
 * One item holds the tab stop, the chosen one until the arrows move it; an opened menu takes the focus on it. The
 * arrows go through every item of every section and wrap; an item with nothing to do is reached and does nothing. A
 * link to anything but a page of the web is such an item: the addresses come from the surface's data.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Menu
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Where the keyboard goes: along a group of choices, and after the control it was on has gone.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/focus
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * Words and numbers: filling the strings the props carry, and comparing what a reader types.
 *
 * The strings arrive translated with their placeholders ("{$a} more"), and only the client knows the value. A value
 * goes into its sentence here, before any markup: the finished sentence is a text node or an attribute.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/str
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filters in force, each removed with one press, then "Clear all" from two up.
 *
 * The row stays in the page while it is empty, hidden: a chip that goes leaves the keyboard on the chip that takes
 * its place, or where the row's owner says when none is left.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Chips
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A number that counts items: quiet beside what it counts, or loud on Filters.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Counter
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What the bar's four menus hold, from the props a surface gives: Organise, Columns, View and Download.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/barMenus
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What a control would keep, said while the reader points at it or the keyboard is on it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/preview
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A control with an icon and no visible word: its accessible name, and the tooltip that repeats it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/IconButton
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar's capsule of icon buttons: the favourites star, Filters, then Organise, Columns, View and Download, each menu
 * under its own button.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Capsule
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter panel: a group per facet, and a foot that clears or closes. Each press applies at once.
 *
 * A facet of up to eight options draws them: a radio group led by "Any" for one value, pressed toggles for several.
 * A longer one is a searched list of at most fifty rows, the chosen ones on top. An option that would list nothing
 * is left out unless it is chosen, and so is a facet with no option to draw; where that leaves no facet, the panel says
 * that no option matches.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/FilterPanel
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What the open search offers for a text, and in what order.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/suggest
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The list under the open search: filters to put in force, then items to go to.
 *
 * The focus stays in the field, whose aria-activedescendant names the active option: a press here never takes it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/SuggestionList
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The suggestions of an open search: what is offered, which option is active, and what the field's keys do.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useSuggestions
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The search in place: a button that opens into a field, and the eraser that empties the field and keeps it open.
 *
 * Its owner decides when it folds, since that moves what is around it; Escape alone folds it at once from here, the
 * text staying in force, and gives the keyboard back to the button. Where the surface offers suggestions the field is
 * the combobox of the list under it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/SearchField
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A segmented control: one of two to four visible values, each with its count where the surface counts.
 *
 * A radio group with one tab stop. The chosen cell's ground is one thumb that slides to it; until the cells have a
 * size to measure, the chosen cell carries the ground itself.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Segmented
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * A synchronous hold on Moodle's pending-JavaScript counter, the one Behat waits on.
 *
 * M.util.js_pending is what core/pending itself calls; it is on every page and takes effect at once.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/pending
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * What must wait for the pointer to come up: a change of layout a press causes.
 *
 * A browser sends the click to what the press and the release have in common. A layout that moves between the
 * two (a field folding as the press takes its focus) puts something else under the pointer, and the click is
 * lost. So such a change runs as the click arrives, its target settled and its handlers still to run; without a
 * press it runs at once, which is the keyboard's path.
 *
 * On a touch screen the focus moves, and the click is aimed, after the finger has left: the release alone does
 * not end a press, its click does.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/usePress
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The one open layer of a bar: which it is, and what closes it. A layer the bar no longer offers is closed, not hidden:
 * it takes no key while it is away and does not open by itself when it is offered again.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useLayer
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The search in place: when it opens and when it folds.
 *
 * The search opens on its button and on `/`. It folds on Escape, and when the reader leaves it, which waits for the
 * click of a press. A text left in it stays in force.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useSearch
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar's tooltips, put off by Escape until the reader comes to a button again.
 *
 * A tooltip shown by hover or focus must be dismissible without moving either (WCAG 1.4.13), and the Escape that closes
 * a menu gives the focus back to its button, which would raise that button's tooltip. The key is only listened to: it
 * still closes whatever is open.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useTips
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The filter bar: the scope, the count, a capsule of icon buttons, the search in place, and the chips in force.
 *
 * One layer is open at a time. A layer closes on Escape, which gives the focus back to its button, and on a press or
 * a focus anywhere but in it and on its button. Several bars may share a page, drawn by this module or by another
 * copy of it, so they agree through the document alone: `/` belongs to the first bar on screen that takes it.
 *
 * At the narrow step (a container under 576 px, or one the line does not fit) the scope goes to a line of its own, the
 * menus hang from the controls' end and the open search takes the line. The panel is a sheet on a narrow screen alone:
 * in a side column of a wide one it hangs under the controls, as wide as the column.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/FilterBar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The bar on a page that is not React: an island over an element the page's template drew.
 *
 * The element carries the bar's data, everything in the props but the functions, as JSON in
 * data-enrol-apply-kit-props. The page keeps what is in force: a callback changes it there, and the page hands the
 * bar the data that changed with update(). The bar never reads the page, and the page never reaches into the bar.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/mount
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The kit's one public module: the filter bar, its parts, and what a surface needs to feed them.
 *
 * The colours and sizes come from tokens the bar, a menu, the panel and the segmented control declare on themselves.
 * Any other part drawn outside a bar goes inside an element of the class enrol-apply-kit-root, or it is drawn bare.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/index
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The plugin's one door to the filter bar kit: nothing else imports the folder.
 *
 * @module     enrol_apply/kit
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
 * The report's and the queue's facts in the filter bar's shape: the columns, the views, and what a change means.
 *
 * The bar hands back the whole of what is now in force; both views write one change at a time, each its own way (the
 * report through core's stored filters, the queue in its address), so the whole is read here as its changes.
 *
 * @module     enrol_apply/datareport/barprops
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The queue's filter bar: the kit's bar with the queue's facts and nouns.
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
 * The course report's filter bar: the kit's bar with the report's facts and nouns.
 *
 * The scope is all, awaiting or decided. Filters draws the report's facets, which live in core's store
 * (core_reportbuilder_set_filters, filters.ts): the filters that pick one option of a list, "Waited more
 * than" for the wait the band measures and "Decided by", each option with the rows it would list under
 * every other filter in force, the scope and the search (the rows answer counts them). The other
 * filters are set in core's table view, which the panel's note links, and appear as chips that remove
 * them; so does one of a facet whose value the panel does not offer. Columns starts with three sets
 * (Decisions, Answers, Groups). View is Automatic, Table or Cards, and core's own table view. Download
 * links core's download of the report with the measure, the scope and the search in force, which the
 * report applies itself.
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

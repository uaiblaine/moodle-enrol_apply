import{useCallback as Kt,useEffect as gt,useRef as z,useState as we}from"react";import{useEffect as Ns,useLayoutEffect as Ss,useState as Pr}from"react";var _s=576,rn=e=>{let[t,n]=Pr(!1);return Ns(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let o=new ResizeObserver(s=>{let l=s[0]?.contentRect.width??r.clientWidth;n(l>0&&l<_s)});return o.observe(r),()=>o.disconnect()},[e]),t},xr=(e,t)=>{let[n,r]=Pr(!1);return Ss(()=>{let o=e.current;if(!o)return;let s=()=>r(o.scrollWidth>o.clientWidth+1);if(s(),typeof ResizeObserver>"u")return;let l=new ResizeObserver(s);return l.observe(o),t.current&&l.observe(t.current),()=>l.disconnect()},[e,t]),n},on=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},sn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as xl}from"react";import{useEffect as Ms,useId as Ls,useRef as Ts,useState as As}from"react";import{useMemo as Ps}from"react";import{jsx as xs}from"react/jsx-runtime";var de=({assets:e,name:t,className:n=""})=>{let r=Object.hasOwn(e.icons,t)?e.icons[t]:null,o=Ps(()=>({__html:r??""}),[r]);return r===null?null:xs("span",{className:`enrol-apply-kit-icon ${n}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:o})};import{Fragment as Mr,jsx as re,jsxs as In}from"react/jsx-runtime";var Os=e=>{let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]')),n=t.indexOf(document.activeElement),r={ArrowDown:(n+1)%t.length,ArrowUp:(Math.max(n,0)-1+t.length)%t.length,Home:0,End:t.length-1};e.key===" "&&t[n]instanceof HTMLAnchorElement?(e.preventDefault(),t[n].click()):e.key in r&&t.length>0&&(e.preventDefault(),t[r[e.key]].focus())},Fs=({assets:e,item:t,kind:n,stop:r,reason:o,onFocus:s,onSelect:l})=>{let i=In(Mr,{children:[n==="menuitemcheckbox"?re("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:re(de,{assets:e,name:"tick"})}):re(de,{assets:e,name:t.icon??""}),re("span",{className:"enrol-apply-kit-menu-label",children:t.label}),t.hint?In(Mr,{children:[" ",re("span",{className:"enrol-apply-kit-menu-hint"+(t.marked?" enrol-apply-kit-menu-hint--new":""),children:t.hint})]}):null,n==="menuitemradio"?re(de,{assets:e,name:"tick",className:"enrol-apply-kit-tick"}):null]}),c={className:"enrol-apply-kit-menu-item"+(t.destructive?" enrol-apply-kit-menu-item--danger":""),role:n,tabIndex:r?0:-1,onFocus:s,onClick:l};return t.href===void 0?re("button",{type:"button","aria-checked":n==="menuitem"?void 0:!!t.checked,"aria-disabled":t.disabled?!0:void 0,"aria-describedby":o,...c,children:i}):re("a",{href:t.href,...c,className:`${c.className} dropdown-item`,children:i})},Lr=({assets:e,id:t,label:n,open:r,sections:o,onSelect:s})=>{let l=Ls(),i=Ts(null),[c,a]=As(null),p=o.flatMap(f=>f.items),u=p.filter(f=>!f.disabled),m=(p.find(f=>f.key===c)??u.find(f=>f.checked)??u[0]??p[0])?.key;return Ms(()=>{r?i.current?.querySelector('[tabindex="0"]')?.focus():a(null)},[r]),re("div",{className:"enrol-apply-kit-menu",id:t,role:"menu","aria-label":n,hidden:!r,ref:i,onKeyDown:Os,children:o.map((f,d)=>{let v=`${l}-${d}`,k=`${v}-note`;return In("div",{className:"enrol-apply-kit-menu-section",role:f.label?"group":"presentation","aria-labelledby":f.label?v:void 0,children:[d>0?re("div",{className:"enrol-apply-kit-menu-sep",role:"separator"}):null,f.label?re("div",{className:"enrol-apply-kit-menu-head",id:v,role:"presentation",children:f.label}):null,f.items.map(b=>re(Fs,{assets:e,item:b,kind:f.kind,stop:b.key===m,reason:f.note&&b.disabled&&!b.checked?k:void 0,onFocus:()=>a(b.key),onSelect:()=>{b.disabled||s(b)}},b.key)),f.note?re("div",{className:"enrol-apply-kit-menu-note",id:k,role:"presentation",children:f.note}):null]},v)})})},Ft=({sections:e,onClose:t,...n})=>re(Lr,{...n,sections:e.filter(r=>r.items.length>0).map(({label:r,choices:o,note:s,items:l})=>({label:r,kind:o?"menuitemradio":"menuitem",note:s,items:l})),onSelect:r=>{r.onSelect?.(),t()}}),Hn=({groups:e,actions:t=[],...n})=>re(Lr,{...n,sections:[...e.map(r=>({...r,kind:"menuitemcheckbox"})),{kind:"menuitem",items:t}].filter(r=>r.items.length>0),onSelect:r=>r.onSelect?.()});import{useRef as Hs}from"react";import{useCallback as Bs,useEffect as Tr,useRef as Ds}from"react";var Is=(e,t,n)=>{let r=window.getComputedStyle(e.currentTarget).direction==="rtl";switch(e.key){case"Home":return 0;case"End":return n-1;case"ArrowDown":case(r?"ArrowLeft":"ArrowRight"):return(t+1)%n;case"ArrowUp":case(r?"ArrowRight":"ArrowLeft"):return(Math.max(t,0)-1+n)%n;default:return-1}},ln=(e,t)=>{let n=Array.from(e.currentTarget.querySelectorAll('[role="radio"]')),r=n.length===0?-1:Is(e,n.indexOf(document.activeElement),n.length);r<0||(e.preventDefault(),t(r),n[r].focus())},Bt=()=>{let e=Ds(null);return Tr(()=>{let t=document.activeElement;if(e.current&&(t===null||t===document.body)){let n=e.current();e.current=null,n?.focus()}}),Tr(()=>{let t=()=>{e.current=null};return document.addEventListener("pointerdown",t,!0),document.addEventListener("keydown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",t,!0)}},[]),Bs(t=>{e.current=t},[])};var E=(e,t)=>(e??"").split("{$a}").join(t),K=(e,t)=>(e??"").replace(/\{\$a->(\w+)\}/g,(n,r)=>Object.hasOwn(t,r)?t[r]:n),an=(e,t,n,r=w(n))=>E(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r);function w(e){try{return new Intl.NumberFormat(document.documentElement.lang||void 0).format(e)}catch{return String(e)}}var xe=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase().trim();import{jsx as Vn,jsxs as Ar}from"react/jsx-runtime";var $n=({assets:e,chips:t,onClearAll:n,aside:r,fallback:o})=>{let s=Hs(null),l=Bt(),i=c=>{let a=s.current?.querySelectorAll(".enrol-apply-kit-chip")??[];return a[Math.min(c,a.length-1)]??o?.()??null};return Ar("div",{className:"enrol-apply-kit-chips","data-region":"enrol-apply-kit-chips",hidden:t.length===0&&!r,ref:s,children:[t.map((c,a)=>Ar("button",{type:"button",className:"enrol-apply-kit-chip","aria-label":E(e.strings.removefilter,c.text),onClick:()=>{l(()=>i(a)),c.onRemove()},children:[Vn("span",{className:"enrol-apply-kit-chip-text",children:c.text}),Vn(de,{assets:e,name:"remove"})]},c.key)),t.length>1?Vn("button",{type:"button",className:"enrol-apply-kit-clearall",onClick:()=>{l(()=>i(0)),n()},children:e.strings.clearall}):null,r]})};import{jsx as Or}from"react/jsx-runtime";var Ze=({value:e,loud:t=!1})=>e===void 0?null:t?Or("span",{className:"enrol-apply-kit-badge","aria-hidden":"true",hidden:e===0,children:w(e)}):Or("small",{className:"enrol-apply-kit-counter",children:w(e)});import{useCallback as yl,useEffect as uo,useLayoutEffect as co,useRef as un,useState as po}from"react";import{createPortal as vl}from"react-dom";var Wn=(e,t)=>e.map((n,r)=>({key:`link-${r}`,label:n.label,icon:n.icon??t,href:n.href})),Fr=({strings:e},t)=>{let n=(r,o)=>({label:r,choices:!0,note:o?.choices.find(s=>s.unavailable)?.unavailable,items:(o?.choices??[]).map(s=>({key:`${r}-${s.value}`,label:s.label,icon:s.icon,checked:s.value===o?.value,disabled:!!s.unavailable,onSelect:()=>o?.onChange(s.value)}))});return[n(e.groupby,t.group),n(e.sortby,t.sort)]},qn=({strings:e},t)=>{let n={auto:e.viewauto,table:e.table,cards:e.cards,list:e.list};return[...t.automatic?[{value:"auto",hint:e.viewautohint}]:[],...t.choices].map(o=>({...o,label:o.label??n[o.value]??o.value,icon:o.icon??o.value}))},Br=(e,t)=>{let n=[],r=[];return qn(e,t).forEach(o=>(o.separated?r:n).push({key:`view-${o.value}`,label:o.label,icon:o.icon,hint:o.hint,checked:o.value===t.value,onSelect:()=>t.onChange(o.value)})),[{choices:!0,items:n},{choices:!0,items:r},{items:Wn(t.links??[],"table")}]},Dr=({strings:e},t)=>{let{limit:n}=t,r=new Set(t.shown),o=t.catalogue.filter(c=>!c.fixed&&r.has(c.key)).length,s=n!==void 0&&o>=n.most,l=o<=(n?.least??0),i=c=>t.onChange(t.catalogue.filter(a=>a.fixed||(a.key===c?!r.has(c):r.has(a.key))).map(a=>a.key));return[{label:e.columnsets,items:(t.sets??[]).map(c=>({key:`set-${c.name}`,label:c.label,checked:c.active,onSelect:()=>{c.active||t.onSet?.(c.name)}}))},{note:s?n.note:void 0,items:t.catalogue.map(c=>({key:`column-${c.key}`,label:c.label,hint:c.hint??(c.fixed&&e.alwaysshown||c.isnew&&e.new||void 0),marked:c.isnew&&!c.hint&&!c.fixed,checked:c.fixed||r.has(c.key),disabled:c.fixed||(r.has(c.key)?l:s),onSelect:()=>i(c.key)}))}]},Ir=({strings:e},t)=>[{key:"default",label:e.defaultcolumns,icon:"columns",disabled:t.isDefault,onSelect:t.onDefault},...t.onResetWidths?[{key:"widths",label:e.resetwidths,icon:"reset",disabled:!t.hasWidths,onSelect:t.onResetWidths}]:[]];var $e=(e,t)=>{if(!e)return{};let n=()=>e(t),r=()=>e(null);return{onPointerEnter:o=>{(o.pointerType==="mouse"||o.pointerType==="pen")&&n()},onPointerLeave:r,onFocus:n,onBlur:r}};import{jsx as Kn,jsxs as Vs}from"react/jsx-runtime";var bt=({assets:e,icon:t,label:n,tip:r,chevron:o=!1,badge:s,pressed:l,popup:i,expanded:c,controls:a,held:p=!1,preview:u,onClick:m,onKeyDown:f,ref:d})=>Vs("button",{type:"button",className:"enrol-apply-kit-iconbtn","aria-label":n,"data-enrol-apply-kit-tip":r??n,"aria-pressed":l,"aria-haspopup":i,"aria-expanded":c,"aria-controls":a,"aria-disabled":p||void 0,ref:d,onClick:p?void 0:m,onKeyDown:p?void 0:f,...u?$e(u.onPreview,u.criterion):{},children:[Kn(de,{assets:e,name:t}),o?Kn(de,{assets:e,name:"chevron",className:"enrol-apply-kit-chevron"}):null,Kn(Ze,{value:s,loud:!0})]});import{jsx as Rt,jsxs as Hr}from"react/jsx-runtime";var Vr=({id:e,assets:t,favourites:n,organise:r,columns:o,view:s,downloads:l,downloadsHeld:i,inforce:c,filters:a,onPreview:p,layer:u,setLayer:m,closeLayer:f})=>{let{strings:d}=t,v=l.length>0||i;if(c===null&&!v&&![n,r,o,s].some(Boolean))return null;let k=(_,C,D)=>{let W=D!==void 0;return Hr("span",{className:"enrol-apply-kit-anchor",children:[Rt(bt,{assets:t,...C,chevron:W,popup:W?"menu":"dialog",expanded:u===_&&!C.held,controls:`${e}-${_}`,onClick:()=>m(u===_?null:_),onKeyDown:V=>{W&&(V.key==="ArrowDown"||V.key==="ArrowUp")&&(V.preventDefault(),m(_))},ref:_==="filters"?a:void 0}),D]})},b=(_,C)=>({assets:t,id:`${e}-${_}`,label:C,open:u===_}),N=s?qn(t,s):[];return Hr("div",{className:"enrol-apply-kit-capsule",children:[n?Rt(bt,{assets:t,icon:n.pressed?"staron":"star",label:n.count===void 0?d.favourites:E(d.favouritescount,w(n.count)),tip:d.favourites,pressed:n.pressed,preview:{criterion:{kind:"favourites"},onPreview:p},onClick:n.onToggle}):null,c===null?null:k("filters",{icon:"filter",label:c>0?E(d.filtersinforce,w(c)):d.filters,badge:c}),r?k("organise",{icon:"organise",label:d.organise},Rt(Ft,{...b("organise",d.organise),sections:Fr(t,r),onClose:f})):null,o?k("columns",{icon:"columns",label:d.columns},Rt(Hn,{...b("columns",d.columns),groups:Dr(t,o),actions:Ir(t,o)})):null,s?k("view",{icon:(N.find(_=>_.value===s.value)??N[0])?.icon??"list",label:d.view},Rt(Ft,{...b("view",d.view),sections:Br(t,s),onClose:f})):null,v?k("download",{icon:"download",label:d.download,held:i},Rt(Ft,{...b("download",d.download),open:u==="download"&&!i,sections:[{items:Wn(l,"download")}],onClose:f})):null]})};import{useEffect as $s,useId as Ws,useRef as Wr,useState as $r}from"react";import{Fragment as Qs,jsx as j,jsxs as Be}from"react/jsx-runtime";var qs=8,Gn=50,Un=(e,t,n)=>{let r={...e,[t]:n};return n.length===0&&delete r[t],r},qr=(e,t,n)=>t.includes(n)?t.filter(r=>r!==n):e.kind==="single"?[n]:[...t,n],Ks=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:s,onPreview:l})=>{let{strings:i}=e,[c,a]=$r(""),[p,u]=$r(""),m=Wr(null),f=Bt(),d=(t.groupings??[]).length>1?t.groupings??[]:[],v=d.find(C=>C.id===p)?.options??null,k=xe(c),b=n.filter(C=>r.includes(C.value)),N=n.filter(C=>!r.includes(C.value)&&xe(C.label).includes(k)&&(v===null||v.includes(C.value))),_=E(t.find?.label??i.searchoptions,w(t.total??t.options.length));return Be(Qs,{children:[Be("div",{className:"enrol-apply-kit-fpanel-find",children:[j("input",{ref:m,type:"search",className:"form-control form-control-sm",placeholder:_,"aria-label":_,autoComplete:"off",value:c,onChange:C=>a(C.target.value)}),d.length>0?Be("select",{className:"form-select form-select-sm","aria-label":i.grouping,value:p,onChange:C=>u(C.target.value),children:[j("option",{value:"",children:i.allgroupings}),d.map(C=>j("option",{value:C.id,children:C.name},C.id))]}):null]}),Be("div",{className:"enrol-apply-kit-fpanel-list",role:"group","aria-labelledby":o,children:[[...b,...N.slice(0,Gn)].map(C=>Be("button",{type:"button",className:"enrol-apply-kit-fpanel-row","aria-pressed":r.includes(C.value),onClick:()=>{f(()=>m.current),s(qr(t,r,C.value))},...$e(l,{kind:"facet",facet:t.key,value:C.value}),children:[j("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:j(de,{assets:e,name:"tick"})}),j("span",{className:"enrol-apply-kit-fpanel-label",children:C.label})," ",j(Ze,{value:C.count})]},C.value)),N.length>Gn?j("p",{className:"enrol-apply-kit-note",children:E(d.length>0?i.moregrouping:i.more,w(N.length-Gn))}):null,b.length+N.length===0?j("p",{className:"enrol-apply-kit-note",children:t.find?.nomatch??i.nomatch}):null]})]})},Gs=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:s,onPreview:l})=>{let i=t.kind==="single",c=i?[{value:"",label:e.strings.any},...n]:n,a=r[0]??"",p=n.some(m=>m.value===a)?a:"",u=m=>{s(i?m===""?[]:[m]:qr(t,r,m))};return j("div",{className:"enrol-apply-kit-fpanel-opts",role:i?"radiogroup":"group","aria-labelledby":o,onKeyDown:i?m=>ln(m,f=>u(c[f].value)):void 0,children:c.map(m=>Be("button",{type:"button",className:"enrol-apply-kit-fpanel-opt",onClick:()=>u(m.value),...m.value===""?{}:$e(l,{kind:"facet",facet:t.key,value:m.value}),...i?{role:"radio","aria-checked":m.value===a,tabIndex:m.value===p?0:-1}:{"aria-pressed":r.includes(m.value)},children:[j("span",{className:"enrol-apply-kit-fpanel-label",children:m.label})," ",j(Ze,{value:m.count})]},m.value))})},Us=({assets:e,facet:t,chosen:n,onChoose:r,onPreview:o})=>{let s=Ws(),l=t.options.filter(c=>c.count!==0||n.includes(c.value)),i=t.options.length>qs?Ks:Gs;return l.length===0?null:Be("div",{className:"enrol-apply-kit-fpanel-group",children:[j("div",{className:"enrol-apply-kit-fpanel-head",id:s,children:t.label}),j(i,{assets:e,facet:t,shown:l,chosen:n,headid:s,onChoose:r,onPreview:o}),t.note?j("p",{className:"enrol-apply-kit-note",children:t.note}):null]})},Qn=({assets:e,id:t,open:n,sheet:r=!1,restored:o=!1,facets:s,values:l,total:i,note:c,onChange:a,onClear:p,onShow:u,onPreview:m})=>{let{strings:f}=e,d=Wr(null),v=Bt(),k=s.some(b=>b.options.some(N=>N.count!==void 0));return $s(()=>{n&&!o&&d.current?.focus()},[n,r]),Be("div",{className:"enrol-apply-kit-fpanel"+(r?" enrol-apply-kit-fpanel--sheet":""),id:t,role:"dialog","aria-label":f.filters,tabIndex:-1,hidden:!n,ref:d,children:[Be("div",{className:"enrol-apply-kit-fpanel-body",children:[s.map(b=>j(Us,{assets:e,facet:b,chosen:l[b.key]??[],onChoose:N=>{v(()=>d.current),a(Un(l,b.key,N))},onPreview:m},b.key)),c?j("div",{className:"enrol-apply-kit-note",children:c}):null]}),Be("div",{className:"enrol-apply-kit-fpanel-foot",children:[j("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:p,children:f.clearfilters}),j("button",{type:"button",className:"btn btn-sm btn-primary",onClick:u,children:i!==null&&k?E(f.showcount,w(i)):f.show})]})]})};import{useEffect as tl,useRef as nl}from"react";import{useEffect as cn,useRef as zr}from"react";var js=5,zs=8,Ys=5,Kr=(e,t)=>{let n=e.indexOf(t);if(n<0)return-1;for(;n>=0;){if(n===0||!/[\p{L}\p{N}]/u.test(e.charAt(n-1)))return 0;n=e.indexOf(t,n+1)}return 1},Js=({label:e,group:t=""},n)=>{let r=[Kr(xe(e),n),Kr(xe(t),n)];return[r[0]===0,r[1]===0,r[0]===1,r[1]===1].indexOf(!0)},Gr=(e,t,n)=>e.map(r=>({suggestion:r,rank:Js(r,t)})).filter(({rank:r})=>r>=0).sort((r,o)=>r.rank-o.rank||(o.suggestion.count??-1)-(r.suggestion.count??-1)).slice(0,n).map(({suggestion:r})=>r),Ur=({filters:e,items:t=[]},n,r)=>{let o=xe(n),s=e.filter(({count:l})=>l!==0);return o.length<Math.max(r,1)?{filters:s.sort((l,i)=>(i.count??-1)-(l.count??-1)).slice(0,js),items:[]}:{filters:Gr(s,o,zs),items:Gr(t,o,Ys)}},Qr=(e,t)=>{let n=xe(t),r=Array.from(e).flatMap((c,a)=>(xe(c)||(c.trim()===""?" ":"")).split("").map(p=>({folded:p,place:a}))),o=n===""?-1:r.map(({folded:c})=>c).join("").indexOf(n);if(o<0)return[e,"",""];let s=Array.from(e),l=r[o].place,i=r[o+n.length-1].place+1;return[s.slice(0,l).join(""),s.slice(l,i).join(""),s.slice(i).join("")]};import{Fragment as jr,jsx as kt,jsxs as Dt}from"react/jsx-runtime";var Zs=({id:e,suggestion:t,typed:n,active:r,onChoose:o,criterion:s,onPreview:l})=>{let{label:i,group:c,count:a}=t,[p,u,m]=Qr(i,n),f=zr(null);return cn(()=>{r&&f.current?.scrollIntoView?.({block:"nearest"})},[r]),Dt("div",{className:"enrol-apply-kit-suggest-option",id:e,role:"option","aria-selected":r,ref:f,onClick:o,...$e(l,s),children:[Dt("span",{className:"enrol-apply-kit-suggest-label",title:i,children:[p,u===""?null:kt("mark",{className:"enrol-apply-kit-suggest-mark",children:u}),m]}),c?Dt(jr,{children:[" ",kt("span",{className:"enrol-apply-kit-suggest-group",children:c})]}):null,a===void 0?null:Dt(jr,{children:[" ",kt("span",{className:"enrol-apply-kit-suggest-count",children:w(a)})]})]})},Xs=(e,t)=>{let n=zr(t);cn(()=>{n.current=t}),cn(()=>n.current?.(e),[JSON.stringify(e)]),cn(()=>()=>n.current?.(null),[])},Yr=({assets:e,id:t,label:n,offer:r,itemsLabel:o,typed:s,active:l,onChoose:i,onPreview:c})=>{let a=[{name:"filters",kind:"filter",head:s===""?e.strings.startfilter:e.strings.filters,from:0,list:r.filters},{name:"items",kind:"item",head:o,from:r.filters.length,list:r.items}].filter(({list:u})=>u.length>0),p=a.flatMap(({kind:u,list:m})=>m.map(({key:f})=>({kind:u,key:f})));return Xs(p[l]??null,c),kt("div",{className:"enrol-apply-kit-suggest",id:t,role:"listbox","aria-label":n,onMouseDown:u=>u.preventDefault(),children:a.map(({name:u,head:m,from:f,list:d})=>Dt("div",{role:"group","aria-labelledby":`${t}-${u}`,children:[kt("div",{className:"enrol-apply-kit-menu-head",id:`${t}-${u}`,role:"presentation",children:m}),d.map((v,k)=>kt(Zs,{id:`${t}-${f+k}`,suggestion:v,typed:s,active:f+k===l,onChoose:()=>i(f+k),criterion:p[f+k],onPreview:c},v.key))]},u))})};import{useEffect as Jr,useState as Zr}from"react";var el={filters:[],items:[]},Xr=({value:e,min:t,suggestions:n,onChange:r},o,s)=>{let[l,i]=Zr(!0),[c,a]=Zr(-1),p=n&&o?Ur(n,e,t):el,u=p.filters.length+p.items.length,m=l&&u>0,f=m&&c<u?c:-1;Jr(()=>{i(!0),a(-1)},[o]),Jr(()=>a(-1),[e]);let d=v=>{let k=p.filters[v],b=p.items[v-p.filters.length];a(-1),k?(e!==""&&r(""),n?.onFilter(k.key)):b&&(s(),n?.onItem?.(b.key))};return{offer:p,listed:m,active:f,typed:xe(e).length<Math.max(t,1)?"":e,show:()=>i(!0),hide:()=>{i(!1),a(-1)},choose:d,keys:v=>{u!==0&&(v.key==="ArrowDown"?(v.preventDefault(),i(!0),a(m?(f+1)%u:0)):v.key==="ArrowUp"&&m?(v.preventDefault(),a(Math.max(f-1,-1))):(v.key==="Enter"||v.key===" ")&&f>=0&&(v.preventDefault(),d(f)))}}};import{Fragment as rl,jsx as ct,jsxs as eo}from"react/jsx-runtime";var jn=({assets:e,id:t,search:n,open:r,narrow:o=!1,onOpen:s,onEscape:l,onClose:i,onLeave:c,onReturn:a,onPreview:p,button:u,input:m})=>{let f=nl(r),{offer:d,listed:v,active:k,typed:b,show:N,hide:_,choose:C,keys:D}=Xr(n,r,i);if(tl(()=>{r&&!f.current&&m.current?.focus(),f.current=r},[r,m]),!r)return ct(bt,{assets:e,icon:"search",label:n.placeholder,onClick:s,ref:u});let W=n.suggestions?{role:"combobox ","aria-autocomplete":"list","aria-expanded":v,"aria-controls":t,"aria-activedescendant":k>=0?`${t}-${k}`:void 0}:{},V=eo("span",{className:"enrol-apply-kit-search-field",onFocus:a,onBlur:B=>{B.currentTarget.contains(B.relatedTarget)||(_(),c(B.relatedTarget))},children:[n.busy&&n.value.trim().length>=n.min?ct("span",{className:"enrol-apply-kit-spin","aria-hidden":"true"}):ct(de,{assets:e,name:"search"}),ct("input",{ref:m,type:"search",className:"enrol-apply-kit-search-input","aria-label":n.placeholder,placeholder:o&&n.short?n.short:n.placeholder,autoComplete:"off",...W,value:n.value,onClick:N,onChange:B=>{N(),n.onChange(B.target.value)},onKeyDown:B=>{D(B),B.key==="Escape"&&(B.preventDefault(),l())}}),n.value!==""?ct("button",{type:"button",className:"enrol-apply-kit-eraser","aria-label":e.strings.cleartext,"data-enrol-apply-kit-tip":e.strings.cleartext,onMouseDown:B=>B.preventDefault(),onClick:()=>{n.onChange(""),N(),m.current?.focus()},children:ct(de,{assets:e,name:"eraser"})}):null]});return eo(rl,{children:[V,v?ct(Yr,{assets:e,id:t,label:n.placeholder,offer:d,itemsLabel:n.suggestions?.itemsLabel,typed:b,active:k,onChoose:C,onPreview:p}):null]})};import{useCallback as ol,useEffect as sl,useLayoutEffect as ll,useRef as al,useState as il}from"react";import{jsx as zn,jsxs as to}from"react/jsx-runtime";var cl=e=>{let t=e?.querySelector('[aria-checked="true"]');if(!e||!t||t.offsetWidth===0)return null;let n=window.getComputedStyle(e).direction==="rtl"?t.offsetLeft+t.offsetWidth-e.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${n}px, ${t.offsetTop}px)`}},Et=({label:e,value:t,cells:n,onChange:r,onPreview:o})=>{let s=al(null),[l,i]=il(null),c=n.filter(u=>u.count!==0||u.value===t),a=c.some(u=>u.value===t)?t:c[0]?.value,p=ol(()=>{let u=cl(s.current);i(m=>JSON.stringify(m)===JSON.stringify(u)?m:u)},[]);return ll(p),sl(()=>{if(!s.current||typeof ResizeObserver>"u")return;let u=new ResizeObserver(p);return u.observe(s.current),()=>u.disconnect()},[p]),to("div",{className:"enrol-apply-kit-root enrol-apply-kit-seg"+(l?" enrol-apply-kit-seg--thumb":""),role:"radiogroup","aria-label":e,ref:s,onKeyDown:u=>ln(u,m=>r(c[m].value)),children:[l?zn("span",{className:"enrol-apply-kit-seg-thumb","aria-hidden":"true",style:l}):null,c.map(u=>to("button",{type:"button",className:"enrol-apply-kit-seg-cell",role:"radio","aria-checked":u.value===t,tabIndex:u.value===a?0:-1,onClick:()=>r(u.value),...$e(o,{kind:"scope",value:u.value}),children:[zn("span",{children:u.label})," ",zn(Ze,{value:u.count})]},u.value))]})};import{useCallback as Yn,useEffect as ul,useState as no}from"react";var ro=(e,t,n=null)=>{let[r,o]=no(n),[s,l]=no(n!==null),i=r===null?null:`${e}-${r}`,c=Yn(u=>{l(!1),o(u)},[]),a=Yn(()=>i===null?null:t.current?.querySelector(`[aria-controls="${CSS.escape(i)}"]`)??null,[i,t]),p=Yn(()=>{a()?.focus(),c(null)},[a,c]);return ul(()=>{if(i===null)return;let u=f=>{let d=f.target;if(s&&f.type==="focusin"){l(!document.getElementById(i)?.contains(d));return}!document.getElementById(i)?.contains(d)&&!a()?.contains(d)&&c(null)},m=f=>{f.key==="Escape"&&!f.defaultPrevented&&(f.preventDefault(),p())};return document.addEventListener("pointerdown",u,!0),document.addEventListener("focusin",u,!0),document.addEventListener("keydown",m),()=>{document.removeEventListener("pointerdown",u,!0),document.removeEventListener("focusin",u,!0),document.removeEventListener("keydown",m)}},[i,s,a,c,p]),{layer:r,setLayer:c,closeLayer:p,restored:s}};import{useCallback as lo,useEffect as Xn,useRef as er,useState as ml}from"react";import{useCallback as so,useEffect as dl,useRef as Jn}from"react";var oo=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};var pl=400,Zn=e=>{let t=Jn(!1),n=Jn(null),r=Jn(null),o=so(()=>{n.current=null,r.current?.(),r.current=null},[]),s=so(l=>{if(!t.current){l();return}n.current=l,r.current??=oo(e)},[e]);return dl(()=>{let l=0,i=()=>{window.clearTimeout(l),t.current=!1,n.current?.(),o()},c=()=>{window.clearTimeout(l),t.current=!0},a=()=>{window.clearTimeout(l),l=window.setTimeout(i,pl)},p=u=>{u.key==="Tab"&&i()};return document.addEventListener("pointerdown",c,!0),document.addEventListener("pointerup",a,!0),document.addEventListener("click",i,!0),document.addEventListener("contextmenu",i,!0),document.addEventListener("pointercancel",i,!0),document.addEventListener("keydown",p,!0),()=>{document.removeEventListener("pointerdown",c,!0),document.removeEventListener("pointerup",a,!0),document.removeEventListener("click",i,!0),document.removeEventListener("contextmenu",i,!0),document.removeEventListener("pointercancel",i,!0),document.removeEventListener("keydown",p,!0),window.clearTimeout(l),t.current=!1,o()}},[o]),{afterPress:s,forget:o}};var fl=e=>{let t=e?.getBoundingClientRect();return t!==void 0&&t.width>0&&t.bottom>0&&t.top<window.innerHeight},gl=()=>{let e=document.activeElement;return e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))},ao=(e,t,n)=>{let r=er(null),o=er(null),s=er(!1),[l,i]=ml(!1),{afterPress:c,forget:a}=Zn("enrol-apply-kit-fold"),p=t!==void 0,u=p&&l,m=lo(()=>c(()=>i(!1)),[c]),f=lo(()=>{a(),n(),i(!0),o.current?.focus()},[a,n]),d=()=>{a(),s.current=!0,i(!1)},v=()=>{a(),i(!1)};return Xn(()=>{s.current&&(s.current=!1,r.current?.focus())},[l]),Xn(()=>{if(!p)return;let N=_=>{_.key!=="/"||_.ctrlKey||_.metaKey||_.altKey||_.defaultPrevented||gl()||!fl(e.current)||(_.preventDefault(),f())};return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[p,f,e]),Xn(()=>{if(!u)return;let N=_=>{e.current?.contains(_.target)||m()};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[u,m,e]),{searching:u,openSearch:f,closeSearch:d,dropSearch:v,leaveSearch:N=>{(t===""||N!==null&&!e.current?.contains(N))&&m()},keepSearch:a,escape:N=>{N.key==="Escape"&&!N.defaultPrevented&&u&&(N.preventDefault(),d())},button:r,input:o}};import{useEffect as hl,useState as wl}from"react";var io=()=>{let[e,t]=wl(!1);return hl(()=>{let n=r=>{(r.key==="Escape"||r.key==="Tab")&&t(r.key==="Escape")};return document.addEventListener("keydown",n,!0),()=>document.removeEventListener("keydown",n,!0)},[]),{off:e,pointed:({target:n,relatedTarget:r})=>{let o=n instanceof Element?n.closest("[data-enrol-apply-kit-tip]"):null;o&&!(r instanceof Node&&o.contains(r))&&t(!1)}}};import{Fragment as Pl,jsx as Me,jsxs as dn}from"react/jsx-runtime";var tr=576,bl=16,Rl=e=>{let t=Array.from(e.children).filter(n=>n.matches(".enrol-apply-kit-seg, .enrol-apply-kit-bar-controls"));return t.length<2?0:t.reduce((n,r)=>n+r.getBoundingClientRect().width,bl)},kl=(e,t)=>{let[n,r]=po(!1),o=un(tr);return co(()=>{let s=e.current;if(t===void 0&&s&&!n&&!s.matches(".enrol-apply-kit-bar--searching")){o.current=Math.max(o.current,Rl(s));let{width:l}=s.getBoundingClientRect();r(l>0&&l<o.current)}}),co(()=>{let s=e.current;if(t!==void 0||!s)return;let l=()=>{let c=s.getBoundingClientRect().width;c>0&&r(c<o.current)};if(l(),typeof ResizeObserver>"u")return;let i=new ResizeObserver(l);return i.observe(s),()=>i.disconnect()},[e,t]),t??n},El=()=>{let[e,t]=po(()=>window.innerWidth<tr);return uo(()=>{let n=()=>t(window.innerWidth<tr);return window.addEventListener("resize",n),()=>window.removeEventListener("resize",n)},[]),e},Cl=({assets:e,count:t,words:n,narrow:r})=>{let{total:o,text:s,spoken:l,silent:i}=t,c=o===1&&n.thingsOne?n.thingsOne:n.things,a=s??(o===null?"":K(e.strings.count,{count:w(o),things:c})),p=r&&s===void 0&&o!==null?w(o):a,u=l??a;return Me("span",{className:"enrol-apply-kit-bar-count","data-region":"enrol-apply-kit-total","aria-live":i?void 0:"polite",children:p===u?p:dn(Pl,{children:[Me("span",{"aria-hidden":"true",children:p}),Me("span",{className:"visually-hidden",children:u})]})})},Nl=({assets:e,facets:t=[],values:n,onFacets:r,extraChips:o=[]})=>[...t.flatMap(s=>(n[s.key]??[]).map(l=>({key:JSON.stringify([s.key,l]),text:K(e.strings.facetchip,{facet:s.label,value:s.options.find(i=>i.value===l)?.label??l}),onRemove:()=>r(Un(n,s.key,n[s.key].filter(i=>i!==l)))}))),...o.map(s=>({...s,key:`extra-${s.key}`}))],Sl=({assets:e,favourites:t})=>t?.pressed?[{key:"favourites",text:e.strings.favourites,onRemove:t.onToggle}]:[],_l=({assets:e,search:t})=>{let n=t?.value.trim()??"";return t&&n!==""&&n.length>=t.min?[{key:"search",text:E(e.strings.searchchip,n),onRemove:()=>t.onChange("")}]:[]},Ct=e=>{let{id:t,assets:n,count:r,onFacets:o,onPanel:s,onPreview:l,scope:i,favourites:c,facets:a=[],search:p}=e,u=un(null),m=un(null),f=kl(u,e.narrow),d=El(),v=a.length>0||!!e.panelNote,{layer:k,setLayer:b,closeLayer:N,restored:_}=ro(t,u,e.panelOpen&&v?"filters":null),C=k==="filters",D=io(),{searching:W,openSearch:V,closeSearch:B,dropSearch:ie,leaveSearch:Y,keepSearch:me,escape:ne,button:R,input:y}=ao(u,p?.value,yl(()=>b(null),[b])),M=un(C);uo(()=>{M.current!==C&&(M.current=C,s?.(C))},[C,s]);let I=Nl(e),G=[...Sl(e),...I,...W?[]:_l(e)],ye=f&&d&&C,Ee=v?Me(Qn,{assets:n,id:`${t}-filters`,open:C,sheet:ye,restored:_,facets:a,values:e.values,total:r.total,note:e.panelNote,onChange:o,onClear:()=>e.onClearFilters?e.onClearFilters():o({}),onShow:N,onPreview:l}):null;return dn("div",{className:"enrol-apply-kit-bar"+(f?" enrol-apply-kit-bar--narrow":"")+(W?" enrol-apply-kit-bar--searching":"")+(D.off?" enrol-apply-kit-bar--quiet":""),id:t,"data-region":"enrol-apply-kit-bar",role:"group","aria-label":e.label,ref:u,onKeyDown:k===null?ne:void 0,onPointerOver:D.pointed,children:[i?Me(Et,{...i,onPreview:l}):null,Me("span",{className:"enrol-apply-kit-bar-spacer"}),dn("div",{className:"enrol-apply-kit-bar-controls",children:[dn("div",{className:"enrol-apply-kit-bar-cluster",children:[Me(Cl,{assets:n,count:r,words:e.words,narrow:f}),Me(Vr,{id:t,assets:n,favourites:c,organise:e.organise,columns:e.columns,view:e.view,downloads:e.downloads??[],downloadsHeld:e.downloadsHeld??!1,inforce:v?I.length:null,filters:m,onPreview:l,layer:k,setLayer:b,closeLayer:N})]}),p?Me("div",{className:"enrol-apply-kit-capsule enrol-apply-kit-search",children:Me(jn,{assets:n,id:`${t}-suggestions`,search:p,open:W,narrow:f,onOpen:V,onEscape:B,onClose:ie,onLeave:Y,onReturn:me,onPreview:l,button:R,input:y})}):null,ye?vl(Ee,u.current?.closest(".modal, dialog")??document.body):Ee]}),Me($n,{assets:n,chips:G,onClearAll:e.onClearAll,aside:e.aside,fallback:()=>R.current??y.current??m.current})]})};import{createRoot as tu}from"react-dom/client";import{jsx as ou}from"react/jsx-runtime";var We=(e,t)=>{let n=Math.max(0,t);if(n<3600)return E(e.waitminutes,w(Math.max(1,Math.round(n/60))));if(n<86400)return E(e.waithours,w(Math.round(n/3600)));let r=Math.floor(n/86400),o=Math.round((n-r*86400)/3600);return o===24&&(r++,o=0),o>0&&r<10?K(e.waitdayshours,{days:w(r),hours:w(o)}):E(e.waitdays,w(r))},pn=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as qe,jsxs as nr}from"react/jsx-runtime";var Ml=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),Nt=({labels:e,page:t,perpage:n,perpages:r,total:o,shown:s,narrow:l,onPage:i,onPerpage:c})=>{let a=xl(),p=Math.max(1,Math.ceil(o/n)),u=t+1,m=o>0?t*n+1:0,f=o>0?m+s-1:0,d=[];if(l)d=[qe("span",{className:"enrol_apply-rview-pager-gap",children:K(e.pageof,{page:w(u),pages:w(p)})},"of")];else{let v=Ml(u,p);v.forEach((k,b)=>{b>0&&k-v[b-1]>1&&d.push(qe("span",{className:"enrol_apply-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${k}`)),d.push(qe("button",{type:"button","aria-current":k===u?"page":void 0,onClick:()=>i(k-1),children:w(k)},k))})}return nr("div",{className:"enrol_apply-rview-foot",children:[qe("span",{className:"enrol_apply-rview-num","data-region":"enrol_apply-range",children:K(e.range,{from:w(m),to:w(f),total:w(o)})}),p>1?nr("nav",{className:"enrol_apply-rview-pager","aria-label":e.pages,children:[qe("button",{type:"button",disabled:u===1,onClick:()=>i(t-1),children:e.previous}),d,qe("button",{type:"button",disabled:u===p,onClick:()=>i(t+1),children:e.next})]}):null,nr("span",{className:"enrol_apply-rview-perpage",children:[qe("label",{htmlFor:a,children:e.perpage}),qe("select",{id:a,className:"form-select form-select-sm",value:n,onChange:v=>c(Number(v.target.value)),children:r.map(v=>qe("option",{value:v,children:w(v)},v))})]})]})};var oe=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as Bl}from"react";import{useEffect as Ll,useRef as fn}from"react";var St=(e,t,n,r,o)=>({defaultWidth:s=>e[s]??t,minimumWidth:s=>n[s]??r,maximum:o}),Le=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{Fragment as Fl,jsx as A,jsxs as De}from"react/jsx-runtime";var mn=16,Tl={ascending:"\u25B2",descending:"\u25BC",none:""},Al=(e,t)=>e?t==="asc"?"ascending":"descending":"none",mo=(e,t,n)=>t===e.length-1?void 0:{width:`${n}px`},Ol=({selection:e,rows:t})=>{let n=fn(null),r=t.filter(l=>!e.locked.has(l.id)),o=r.filter(l=>e.selected.has(l.id)).length,s=r.length>0&&o===r.length;return Ll(()=>{n.current&&(n.current.indeterminate=o>0&&!s)},[o,s]),De("label",{className:"enrol_apply-rview-pickwrap",children:[A("input",{ref:n,type:"checkbox",className:"enrol_apply-rview-pick",checked:s,disabled:r.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),A("span",{className:"visually-hidden",children:e.pagelabel})]})},rr=({selection:e,row:t})=>e.locked.has(t.id)?A("span",{className:"enrol_apply-rview-pickwrap enrol_apply-rview-pick--none"}):De("label",{className:"enrol_apply-rview-pickwrap",children:[A("input",{type:"checkbox",className:"enrol_apply-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),A("span",{className:"visually-hidden",children:e.label(t)})]}),_t=({labels:e,columns:t,lead:n,rows:r,widths:o,sizing:s,sort:l,direction:i,selection:c,renderLead:a,renderCell:p,onSort:u,onWidth:m,onWidthCommit:f})=>{let d=fn(null),v=fn(null),k=fn(null),b=xr(d,v),N=t.reduce((R,y)=>R+Le(s,o,y.key),0),_=t[t.length-1]?.key,C=R=>{R.currentTarget.classList.toggle("is-scrolled",R.currentTarget.scrollLeft>0)},D=(R,y)=>{let M=v.current?.querySelector(`col[data-col="${CSS.escape(R)}"]`);!M||!v.current||(R!==_&&(M.style.width=`${y}px`),v.current.style.width=`${N-Le(s,o,R)+y}px`)},W=(R,y)=>Math.round(Math.min(s.maximum,Math.max(s.minimumWidth(R),y))),V=R=>R===_&&d.current?Math.max(0,d.current.clientWidth-N):0,B=(R,y,M,I)=>M>0&&(I<0||y+M>=s.maximum)||I===0?y:W(R,y+M+I),ie=(R,y)=>{if(R.button!==0)return;R.preventDefault(),R.currentTarget.setPointerCapture(R.pointerId),R.currentTarget.classList.add("is-active");let M=Le(s,o,y);k.current={key:y,x:R.clientX,width:M,now:M,spare:V(y)}},Y=R=>{let y=k.current;if(!y)return;let M=document.documentElement.dir==="rtl",I=(R.clientX-y.x)*(M?-1:1),G=B(y.key,y.width,y.spare,I);G!==y.now&&(D(y.key,G),y.now=G)},me=R=>{let y=k.current;k.current=null,R.currentTarget.classList.remove("is-active"),y&&y.now!==y.width&&m(y.key,y.now)},ne=(R,y)=>{let M=document.documentElement.dir==="rtl",I=0;if(R.key==="ArrowRight")I=M?-mn:mn;else if(R.key==="ArrowLeft")I=M?mn:-mn;else if(R.key==="Home"){R.preventDefault(),m(y,null,!0);return}if(I===0)return;R.preventDefault();let G=B(y,Le(s,o,y),V(y),I);G!==Le(s,o,y)&&m(y,G,!0)};return De(Fl,{children:[A("div",{className:"enrol_apply-rview-gridframe",ref:d,tabIndex:0,role:"region","aria-label":b?e.grid:e.caption,onScroll:C,children:De("table",{className:"enrol_apply-rview-grid",ref:v,style:{width:`${N}px`},children:[A("caption",{className:"visually-hidden",children:e.caption}),A("colgroup",{children:t.map((R,y)=>A("col",{"data-col":R.key,style:mo(t,y,Le(s,o,R.key))},R.key))}),A("thead",{children:A("tr",{children:t.map(R=>{let y=Al(l===R.key,i),M=A("span",{className:"enrol_apply-rview-th-title",children:R.title}),I=R.sortable?De("button",{type:"button",className:"enrol_apply-rview-sortbtn",onClick:()=>u(R.key),children:[M,A("span",{className:"enrol_apply-rview-arrow","aria-hidden":"true",children:Tl[y]})]}):A("span",{className:"enrol_apply-rview-plain",children:M});return De("th",{scope:"col",className:R.key===n?"enrol_apply-rview-fixed":void 0,"aria-sort":R.sortable?y:void 0,title:R.title,"data-column":R.key,children:[c&&R.key===n?De("div",{className:"enrol_apply-rview-lead",children:[A(Ol,{selection:c,rows:r}),I]}):I,A("span",{className:"enrol_apply-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":E(e.resize,R.title),"aria-valuemin":s.minimumWidth(R.key),"aria-valuemax":s.maximum,"aria-valuenow":Le(s,o,R.key),tabIndex:0,onPointerDown:G=>ie(G,R.key),onPointerMove:Y,onPointerUp:me,onPointerCancel:me,onDoubleClick:()=>{Le(s,o,R.key)!==s.defaultWidth(R.key)&&m(R.key,null)},onKeyDown:G=>ne(G,R.key),onBlur:f})]},R.key)})})}),A("tbody",{children:r.map(R=>A("tr",{"data-record":R.id,className:c?.selected.has(R.id)?"enrol_apply-rview-row--selected":void 0,children:t.map(y=>y.key===n?A("th",{scope:"row",className:"enrol_apply-rview-fixed",children:c?De("div",{className:"enrol_apply-rview-lead",children:[A(rr,{selection:c,row:R}),a(R,y)]}):a(R,y)},y.key):A("td",{children:p(R,y)},y.key))},R.id))})]})}),De("p",{className:"enrol_apply-rview-hint",children:[b?`${e.scrollhint} `:null,e.resizehint]})]})},fo=({columns:e,lead:t,widths:n,sizing:r})=>{let o=e.reduce((l,i)=>l+Le(r,n,i.key),0),s=["enrol_apply-rview-skb--w80","enrol_apply-rview-skb--w60","enrol_apply-rview-skb--w40"];return A("div",{className:"enrol_apply-rview-gridframe","aria-hidden":"true",children:De("table",{className:"enrol_apply-rview-grid",style:{width:`${o}px`},children:[A("colgroup",{children:e.map((l,i)=>A("col",{style:mo(e,i,Le(r,n,l.key))},l.key))}),A("thead",{children:A("tr",{children:e.map(l=>A("th",{className:l.key===t?"enrol_apply-rview-fixed":void 0,children:A("span",{className:"enrol_apply-rview-plain",children:A("span",{className:"enrol_apply-rview-th-title",children:l.title})})},l.key))})}),A("tbody",{children:Array.from({length:8},(l,i)=>A("tr",{className:"enrol_apply-rview-sk",children:e.map((c,a)=>A("td",{className:c.key===t?"enrol_apply-rview-fixed":void 0,children:A("span",{className:"enrol_apply-rview-skb "+s[(i+a)%3]})},c.key))},i))})]})})};import{jsx as Re,jsxs as It}from"react/jsx-runtime";var Dl=({labels:e,row:t,single:n,selection:r,renderCard:o})=>{let[s,l]=Bl(!1),i=o(t),c=!n||s,a=r?.selected.has(t.id)??!1;return It("article",{className:"enrol_apply-rview-card"+(a?" enrol_apply-rview-card--selected":""),role:"listitem","data-record":t.id,children:[It("div",{className:"enrol_apply-rview-card-l1",children:[r?Re(rr,{selection:r,row:t}):null,i.head]}),i.lines,i.fields.length>0?It("div",{className:"enrol_apply-rview-card-more",children:[n?Re("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":s,onClick:()=>l(!s),children:s?e.less:e.more}):null,c?Re("dl",{className:"enrol_apply-rview-card-list",children:i.fields.map(p=>It("div",{className:"enrol_apply-rview-card-item",children:[Re("dt",{children:p.title}),Re("dd",{children:p.content})]},p.key))}):null]}):null]})},Pt=({labels:e,rows:t,single:n,selection:r,renderCard:o})=>Re("div",{className:"enrol_apply-rview-cards"+(n?" enrol_apply-rview-cards--single":""),role:"list",children:t.map(s=>Re(Dl,{labels:e,row:s,single:n,selection:r,renderCard:o},s.id))}),go=({single:e})=>Re("div",{className:"enrol_apply-rview-cards"+(e?" enrol_apply-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>It("div",{className:"enrol_apply-rview-card enrol_apply-rview-sk",children:[Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"}),Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),Re("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"})]},n))});import{Fragment as ho,jsx as Ke,jsxs as xt}from"react/jsx-runtime";var Ht=({labels:e,onRetry:t})=>xt("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",Ke("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:t,children:e.retry})]}),Il=({labels:e,loaded:t,error:n,total:r,filtered:o,cards:s,narrow:l,skeleton:i,children:c,onRetry:a})=>{let p=Ke(Ht,{labels:e,onRetry:a});return n&&(!t||r===0)?p:t?r===0?xt("div",{className:"enrol_apply-rview-empty",children:[Ke("p",{className:"enrol_apply-rview-empty-title",children:o?e.nomatch:e.empty}),o?Ke("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]}):xt("div",{className:"enrol_apply-rview-dim",children:[n?p:null,c]}):xt(ho,{children:[s?Ke(go,{single:l}):Ke(fo,{...i}),Ke("span",{className:"visually-hidden",role:"status",children:e.loading})]})},Mt=e=>xt(ho,{children:[xt("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?Ke("div",{className:"enrol_apply-rview-progress"}):null,Ke(Il,{...e})]}),e.dock??null]});var Hl="table",Te="methods",or="enrolApplyQueue",Vl=e=>e.sort===""?!0:e.show===Te?e.sort==="awaiting"&&e.direction==="desc":e.sort==="wait"&&e.direction==="asc",$l=(e,t,n)=>{let r=[];return t.scope!=="all"&&r.push(["status",String(t.scope==="pending"?e.statuses.pending:e.statuses.deferred)]),t.search!==""&&r.push(["search",t.search]),Object.keys(t.filters).sort().forEach(o=>{t.filters[o]!==""&&r.push([o,t.filters[o]])}),n?(t.show===Te&&r.push(["show",Te]),Vl(t)||r.push(["sort",t.sort],["dir",t.direction]),t.page>0&&r.push(["page",String(t.page)]),t.perpage!==e.perpage&&r.push(["perpage",String(t.perpage)])):r.push(["view",Hl]),r},Vt=(e,t,n)=>{let r=new URL(e.pageurl,window.location.href);return $l(e,t,n).forEach(([o,s])=>r.searchParams.set(o,s)),r.toString()},wo=e=>({scope:e.initial.scope,search:e.initial.search,filters:Object.fromEntries(e.initial.filters.map(t=>[t.name,t.value])),sort:e.initial.sort,direction:e.initial.direction,page:e.initial.page,perpage:e.initial.perpage,show:e.methods!==null?e.initial.show:""}),gn=(e,t,n)=>{let r=Vt(e,t,!0),o={[or]:t};try{n&&r!==window.location.href?window.history.pushState(o,"",r):window.history.replaceState(o,"",r)}catch{}document.querySelectorAll('[data-enrol-apply-queue="tablelink"]').forEach(s=>{s.href=Vt(e,t,!1)})},yo=e=>{if(e===null||typeof e!="object"||!(or in e))return null;let t=e[or];return{...t,show:t.show??""}};var hn=e=>Object.fromEntries(e.filter(([,t])=>t!=="").map(([t,n])=>[t,[n]])),wn=(e,t)=>[...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,t[n]?.[0]??""]).filter(([n,r])=>r!==(e[n]?.[0]??"")),yn=(e,t)=>({catalogue:e.columns.map(n=>({key:n.key,label:n.title,fixed:n.fixed})),shown:e.columns.filter(n=>n.fixed||n.active).map(n=>n.key),sets:e.presets.map(n=>({name:n.name,label:t(n.name),active:n.active})),isDefault:e.usedefault,hasWidths:e.haswidths,onChange:n=>e.columns.filter(r=>!r.fixed&&r.active!==n.includes(r.key)).forEach(r=>e.onColumn(r.key,!r.active)),onSet:n=>e.presets.filter(r=>r.name===n).forEach(r=>e.onPreset(r)),onDefault:e.onDefaultColumns,onResetWidths:e.onResetWidths}),vn=(e,t,n,r)=>({value:e,automatic:!0,choices:[{value:"table"},{value:"cards"},...t.map(o=>({...o,separated:!0}))],links:[n],onChange:r});import{Fragment as jl,jsx as sr,jsxs as zl}from"react/jsx-runtime";var $t="all",Lt="group",Wl=(e,t)=>{switch(t){case"everything":return e.preseteverything;case"glance":return e.presetglance;case"answers":return e.presetanswers;default:return t}},vo=(e,t)=>{switch(t){case"course":return{label:e.searchcourses,nomatch:e.nocoursematch};case"category":return{label:e.searchcategories,nomatch:e.nocategorymatch};default:return{label:e.searchgroups,nomatch:e.nogroupmatch}}},ql=(e,t)=>t.omitted<=0?"":E(t.name==="category"?e.omittedcategories:e.omittedcourses,w(t.omitted)),Kl=(e,t)=>[...t.facets.map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:vo(e,n.name),note:ql(e,n),total:n.options.length+Math.max(0,n.omitted)})),...t.fieldfilters.filter(n=>n.control==="select").map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:vo(e,"")}))],Gl=(e,t,n)=>n.map(r=>{let o=e.filters[r.key]??"",s=r.options.some(l=>l.value===o)||t.filters.some(l=>l.name===r.key&&l.value===o);return[r.key,s&&!(r.key===Lt&&o===$t)?o:""]}),Ul=(e,t,n)=>n==="appliedfrom"?e.appliedfrom:n==="appliedto"?e.appliedto:t.fieldfilters.find(r=>r.name===n)?.title??n,Ql=({labels:e,rows:t,methods:n,narrow:r})=>{let o=t===null?null:t.total;if(n===void 0)return{total:o};if(n===null)return{total:o,text:""};let s=an(e,"methods",n);return{total:o,text:r?w(n):s,spoken:s}},bo=e=>{let{labels:t,assets:n,rows:r,query:o}=e,s=e.methods!==void 0,l=r===null?[]:Kl(t,r),i=r===null?{}:hn(Gl(o,r,l)),c=r===null?[]:r.filters.filter(a=>!l.some(p=>p.key===a.name)).map(a=>({key:a.name,text:K(n.strings.facetchip,{facet:Ul(t,r,a.name),value:a.value}),onRemove:()=>e.onFilter(a.name,"")}));return sr(Ct,{id:"enrol_apply-queuebar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:Ql(e),scope:{label:t.scope,value:o.scope,cells:[{value:"all",label:t.all},{value:"pending",label:t.pending},{value:"deferred",label:t.deferred}],onChange:e.onScope},facets:l,values:i,onFacets:a=>wn(i,a).forEach(([p,u])=>e.onFilter(p,u)),panelNote:zl(jl,{children:[t.morefiltershelp," ",sr("a",{href:e.tableurl,children:t.morefilters})]}),extraChips:c,aside:e.reporturl!==""?sr("a",{className:"enrol_apply-qview-tolink",href:e.reporturl,children:t.openreport}):null,columns:s?void 0:yn(e,a=>Wl(t,a)),view:vn(s?o.show:e.view,e.extraViews,{label:t.coretable,href:e.tableurl},e.onView),search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{memo as Yl}from"react";import{Fragment as Zl,jsx as lr}from"react/jsx-runtime";var Ro=(e,t)=>t?e.split(`
`).map(n=>n.trim()).filter(n=>n!==""):[e],Jl=({html:e,name:t,title:n,decorative:r=!1,block:o=!1})=>lr(o?"div":"span",{className:t,title:n,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:e}}),pe=Yl(Jl),bn=({parts:e})=>lr(Zl,{children:e.map((t,n)=>lr(pe,{name:n===0?"enrol_apply-rview-c":"enrol_apply-rview-sub",title:pn(t),html:t},n))});import{Fragment as ca,jsx as $,jsxs as Tt}from"react/jsx-runtime";var Xl={applicant:320,course:240,wait:150,group:180,comment:260,details:260,history:130},ea=180,ta={applicant:200},na=80,ra=800,Rn=St(Xl,ea,ta,na,ra),oa={deferred:"enrol_apply-status--warning",key:"enrol_apply-status--info",appliedbefore:"enrol_apply-status--neutral",own:"enrol_apply-status--neutral",deciding:"enrol_apply-status--warning",full:"enrol_apply-status--neutral"},ut=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",ar=({html:e})=>$(bn,{parts:[e]}),ko=({tag:e})=>{let t=oa[e.kind]??"enrol_apply-status--neutral",n=e.title!==""&&e.title!==e.text;return Tt("span",{className:"enrol_apply-status "+t,title:n?e.title:void 0,children:[e.text,n?$("span",{className:"visually-hidden",children:" "+e.title}):null]})},sa=({row:e})=>e.applicant.profileurl===""?$("span",{className:"enrol_apply-qview-name",children:e.applicant.fullname}):$("a",{className:"enrol_apply-qview-name",href:e.applicant.profileurl,children:e.applicant.fullname}),la=({labels:e,row:t})=>$("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,"aria-label":E(e.reviewapplicant,t.applicant.fullname),children:e.review}),aa=({row:e})=>Tt(ca,{children:[$(pe,{decorative:!0,name:"enrol_apply-qview-picture",html:e.applicant.picture}),Tt("div",{className:"enrol_apply-qview-whotext",children:[$("span",{className:"enrol_apply-rview-c",children:$(sa,{row:e})}),e.applicant.identity.map(t=>$("span",{className:"enrol_apply-rview-sub",title:t.value,children:t.value},t.name)),e.applicant.tags.length>0?$("span",{className:"enrol_apply-qview-tags",children:e.applicant.tags.map(t=>$(ko,{tag:t},t.kind))}):null]})]}),ir=({labels:e,row:t})=>Tt("div",{className:"enrol_apply-qview-who",children:[$(aa,{row:t}),$(la,{labels:e,row:t})]}),cr=({labels:e,row:t})=>{let n=[];return t.method.deciding&&n.push({kind:"deciding",text:e.grantsdeciding,title:""}),t.method.full&&n.push({kind:"full",text:e.methodfull,title:e.methodfullwarn}),n.length===0?null:$("span",{className:"enrol_apply-qview-tags",children:n.map(r=>$(ko,{tag:r},r.kind))})},ia=({row:e})=>e.method.queueurl===""?$("span",{children:e.method.name}):$("a",{href:e.method.queueurl,children:e.method.name}),Wt=({labels:e,row:t})=>Tt("div",{className:"enrol_apply-qview-course",children:[$("span",{className:"enrol_apply-rview-c",title:t.course.name,children:t.course.url===""?$("span",{className:"enrol_apply-qview-coursename",children:t.course.name}):$("a",{className:"enrol_apply-qview-coursename",href:t.course.url,children:t.course.name})}),Tt("div",{className:"enrol_apply-qview-methodline",children:[$("span",{className:"enrol_apply-rview-sub",title:t.method.name,children:$(ia,{row:t})}),$(cr,{labels:e,row:t})]})]});var Xe=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},Eo=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Xe(t,"sesskey",e.sesskey),Xe(t,"formaction",e.decision),e.userenrolments.forEach(n=>Xe(t,"userenrolments[]",String(n))),Xe(t,"outcomemessage",e.messages===null?e.message:""),Object.entries(e.messages??{}).forEach(([n,r])=>Xe(t,`outcomemessages[${n}]`,r)),Xe(t,"decisionnote",e.note),e.decision==="confirm"&&e.messages===null&&(e.groups?.forEach(n=>Xe(t,"groups[]",String(n))),e.roleid!==null&&Xe(t,"roleid",String(e.roleid))),document.body.appendChild(t),t.submit()};var Co=(e,t)=>{let n=t.decision!==null&&e!==null&&e.candecide;return{decides:n,notingroup:!!e?.notingroup,narrowed:!!e?.narrowed,viewonly:e!==null&&!n,groupdefault:e?.groupdefault??"",allcolumns:e?.columns??[],usedefault:e?.preference.usedefault??!0,presets:e?.presets??[],total:e?.total??0,list:(e?.rows??[]).map(r=>({...r,id:r.userenrolmentid}))}},No=(e,t,n,r)=>{let{list:o,decides:s}=n,l=new Set(o.filter(m=>!m.selectable).map(m=>m.id)),i=o.filter(m=>e.has(m.id)),c=(m,f)=>t(d=>{let v=new Set(d);return f&&!l.has(m)?v.add(m):v.delete(m),v}),a=m=>t(()=>m?new Set(o.filter(f=>!l.has(f.id)).map(f=>f.id)):new Set),u=s?{selected:e,locked:l,label:m=>E(r.selectapplicant,m.applicant.fullname),pagelabel:r.selectpage,onSelect:c,onSelectPage:a}:void 0;return{locked:l,chosen:i,selection:u}};import{useCallback as ma,useEffect as fa,useRef as dr,useState as En}from"react";import{fetchOne as kn}from"@moodle/lms/core/ajax";var So=(e,t)=>kn({methodname:"enrol_apply_queue_rows",args:{enrolid:e,scope:t.scope,search:t.search,filters:Object.entries(t.filters).map(([n,r])=>({name:n,value:r})),page:t.page,perpage:t.perpage,sort:t.sort,direction:t.direction}}),_o=e=>kn({methodname:"enrol_apply_queue_methods",args:{scope:e.scope,search:e.search,filters:Object.entries(e.filters).map(([t,n])=>({name:t,value:n})),page:e.page,perpage:e.perpage,sort:e.sort,direction:e.direction}}),Po=e=>kn({methodname:"enrol_apply_queue_summary",args:{enrolid:e}}),xo=(e,t)=>kn({methodname:"enrol_apply_set_queue_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}});import{Fragment as To,jsx as U,jsxs as pt}from"react/jsx-runtime";var ua={method:4,site:4,mentees:2},qt=(e,t)=>Math.min(100,Math.max(0,Math.round(e*100/t))),dt=({label:e,value:t,sub:n,meter:r,warn:o})=>pt("div",{className:"enrol_apply-rview-tile"+(o?" enrol_apply-rview-tile--warn":""),role:"listitem",children:[U("div",{className:"enrol_apply-rview-tile-label",children:e}),U("div",{className:"enrol_apply-rview-tile-value",children:t}),r!==null?U("span",{className:"enrol_apply-qview-meter"+(o?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:U("span",{style:{width:`${r}%`}})}):null,n!==""?U("div",{className:"enrol_apply-rview-tile-sub",children:n}):null]}),ur=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.DateTimeFormat(t,{dateStyle:"short"}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleDateString()}},Mo=({labels:e,summary:t})=>{let n=t.awaiting>0?E(e.oldest,We(e,t.oldestwait)):"",r=t.late>0?E(e.late,w(t.late)):"";return U(dt,{label:e.awaiting,value:w(t.awaiting),sub:[n,r].filter(o=>o!=="").join(" \xB7 "),meter:null,warn:t.late>0})},da=({labels:e,summary:t})=>pt("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[U(Mo,{labels:e,summary:t}),U(dt,{label:e.deferred,value:w(t.deferred),sub:t.awaiting>0?E(e.deferredshare,w(qt(t.deferred,t.awaiting))):"",meter:null,warn:!1}),t.sitefigures?pt(To,{children:[U(dt,{label:e.courses,value:w(t.courses),sub:t.methods===1?e.methods_one:E(e.methods,w(t.methods)),meter:null,warn:!1}),U(dt,{label:e.methodsfull,value:w(t.methodsfull),sub:e.methodsfullsub,meter:null,warn:t.methodsfull>0})]}):null]}),pa=({labels:e,summary:t})=>{let n=t.narrowed?e.methodnote:"";return pt("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[t.places>0?U(dt,{label:e.placestaken,value:K(e.ofmany,{taken:w(t.placestaken),total:w(t.places)}),sub:n,meter:qt(t.placestaken,t.places),warn:t.placestaken>=t.places}):null,t.applicantlimit>0?U(dt,{label:e.held,value:K(e.ofmany,{taken:w(t.applicants),total:w(t.applicantlimit)}),sub:n,meter:qt(t.applicants,t.applicantlimit),warn:t.applicants*5>=t.applicantlimit*4}):null,U(Mo,{labels:e,summary:t}),U(dt,{label:e.status,value:t.open?e.open:e.closed,sub:t.open&&t.closes>0?E(e.closes,ur(t.closes)):"",meter:null,warn:!1})]})},Lo=({labels:e,kind:t,summary:n,error:r,onRetry:o})=>{let s=r?U(Ht,{labels:e,onRetry:o}):null;return n===null&&s?s:n===null?pt("div",{className:"enrol_apply-rview-band","aria-busy":"true",children:[Array.from({length:ua[t]},(l,i)=>pt("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[U("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),U("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"})]},i)),U("span",{className:"visually-hidden",role:"status",children:e.loadsummary})]}):pt(To,{children:[s,t==="method"?U(pa,{labels:e,summary:n}):U(da,{labels:e,summary:n})]})};import{Fragment as pr,jsx as O,jsxs as et}from"react/jsx-runtime";var ga={course:300,awaiting:170,deferred:120,oldest:150,places:220,status:190,queue:170},Ao=St(ga,150,{course:160},80,800),Oo={course:"asc",awaiting:"desc",oldest:"asc"},ha=e=>[["course",e.coursemethod],["awaiting",e.awaiting],["deferred",e.deferred],["oldest",e.oldestwait],["places",e.placestaken],["status",e.status],["queue",e.queue]].map(([t,n])=>({key:t,title:n,sortable:t in Oo,default:!0,active:!0,fixed:t==="course"})),Fo=e=>{let[t,n]=En(null),[r,o]=En(!1),[s,l]=En(!1),i=dr(0),c=dr(null),a=dr(e);a.current=e;let p=ma(u=>{let m=++i.current;c.current||(c.current=oe("enrol_apply/queue:methods")),o(!0),_o(u).then(f=>{m===i.current&&(f.page!==u.page&&a.current(f.page),n(f),l(!1),o(!1))}).catch(()=>{m===i.current&&(l(!0),o(!1))})},[]);return fa(()=>{!r&&c.current&&(c.current(),c.current=null)},[r,t,s]),{answer:t,loading:r,error:s,load:p}},Bo=(e,t)=>e!==null&&e.sort===t?e.direction==="asc"?"desc":"asc":Oo[t]??"asc",wa=({labels:e,row:t})=>t.capacityknown?t.places<=0?O("span",{className:"enrol_apply-rview-c",children:E(e.takennolimit,w(t.placestaken))}):et(pr,{children:[O("span",{className:"enrol_apply-rview-c",children:K(e.ofmany,{taken:w(t.placestaken),total:w(t.places)})}),O("span",{className:"enrol_apply-qview-meter"+(t.placesfull?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:O("span",{style:{width:`${qt(t.placestaken,t.places)}%`}})})]}):et("span",{className:"enrol_apply-rview-c",children:[O("span",{"aria-hidden":"true",children:"\u2013"}),O("span",{className:"visually-hidden",children:e.capacityhidden})]}),ya=({labels:e,row:t})=>t.capacityknown?t.placesfull||t.limitreached?et("span",{className:"enrol_apply-status enrol_apply-status--neutral",title:e.methodfullwarn,children:[e.methodfull,O("span",{className:"visually-hidden",children:" "+e.methodfullwarn})]}):t.open?et(pr,{children:[O("span",{className:"enrol_apply-rview-c",children:e.open}),t.closes>0?O("span",{className:"enrol_apply-rview-sub",children:E(e.closes,ur(t.closes))}):null]}):O("span",{className:"enrol_apply-rview-c",children:e.closed}):O("span",{className:"visually-hidden",children:e.capacityhidden}),Do=({labels:e,row:t})=>t.method.queueurl===""?null:et("a",{className:"btn btn-sm btn-outline-secondary",href:t.method.queueurl,children:[e.openqueue,O("span",{className:"visually-hidden",children:" "+t.method.name})]}),Io=({labels:e,row:t})=>O(Wt,{labels:e,row:{course:t.course,method:{...t.method,full:!1}}}),Ho=({labels:e,row:t,column:n})=>{switch(n){case"awaiting":return O("span",{className:"enrol_apply-qview-figure","data-figure":"awaiting",children:w(t.awaiting)});case"deferred":return O("span",{className:"enrol_apply-qview-figure","data-figure":"deferred",children:w(t.deferred)});case"oldest":return O("span",{className:"enrol_apply-rview-c",children:We(e,t.oldestwait)});case"places":return O(wa,{labels:e,row:t});case"status":return O(ya,{labels:e,row:t});default:return O(Do,{labels:e,row:t})}},va=({labels:e,columns:t,rows:n,single:r})=>O(Pt,{labels:e,rows:n,single:r,renderCard:o=>({head:et("div",{className:"enrol_apply-qview-methodhead",children:[O(Io,{labels:e,row:o}),O(Do,{labels:e,row:o})]}),lines:O("dl",{className:"enrol_apply-rview-card-list",children:t.filter(s=>!["course","queue"].includes(s.key)).map(s=>et("div",{className:"enrol_apply-rview-card-item",children:[O("dt",{children:s.title}),O("dd",{children:O(Ho,{labels:e,row:o,column:s.key})})]},s.key))}),fields:[]})}),Vo=e=>{let{labels:t,answer:n,narrow:r}=e,[o,s]=En({}),l=ha(t),i=n===null?[]:n.rows.map(a=>({...a,id:a.method.id})),c=(a,p)=>{let u={...o};p===null?delete u[a]:u[a]=p,s(u)};return et(pr,{children:[O(Mt,{labels:t,loading:e.loading,loaded:n!==null,error:e.error,total:n===null?0:n.total,filtered:e.filtered,cards:r,narrow:r,skeleton:{columns:l,lead:"course",widths:o,sizing:Ao},onRetry:e.onRetry,children:r?O(va,{labels:t,columns:l,rows:i,single:r}):O(_t,{labels:t,columns:l,lead:"course",rows:i,widths:o,sizing:Ao,sort:n?.sort??"",direction:n?.direction??"desc",renderLead:a=>O(Io,{labels:t,row:a}),renderCell:(a,p)=>O(Ho,{labels:t,row:a,column:p.key}),onSort:e.onSort,onWidth:c,onWidthCommit:()=>{}})}),n!==null&&n.total>0?O(Nt,{labels:t,page:n.page,perpage:n.perpage,perpages:e.perpages,total:n.total,shown:n.rows.length,narrow:r,onPage:e.onPage,onPerpage:e.onPerpage}):null]})};import{useLayoutEffect as ba,useRef as Ra}from"react";import{jsx as Cn,jsxs as $o}from"react/jsx-runtime";var ka=4,Ea=e=>{ba(()=>{let t=e.current;if(!t)return;let n=document.documentElement.style,r=n.scrollPaddingBottom,o=()=>{let l=parseFloat(window.getComputedStyle(t).bottom)||0,i=`${Math.ceil(t.offsetHeight+l)+ka}px`;n.scrollPaddingBottom=i,t.style.setProperty("--enrol-apply-dock-room",i);let c=document.activeElement;if(!c?.closest('[data-region="enrol_apply-rows"]'))return;let a=t.getBoundingClientRect(),p=c.getBoundingClientRect();p.bottom>a.top&&p.top<a.bottom&&c.scrollIntoView({block:"nearest",inline:"nearest"})};o();let s=typeof ResizeObserver>"u"?null:new ResizeObserver(o);return s?.observe(t),()=>{s?.disconnect(),n.scrollPaddingBottom=r}},[e])},Wo=({labels:e,count:t,methods:n})=>Cn("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?E(e.selected,w(t))+(n>1?" "+E(e.dockmethods,w(n)):""):""}),qo=({labels:e,count:t,methods:n,actions:r,onDecide:o})=>{let s=Ra(null);return Ea(s),$o("div",{className:"enrol_apply-qview-dock",ref:s,role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[$o("span",{className:"enrol_apply-qview-dockcount",children:[E(e.selected,w(t)),n>1?Cn("span",{className:"enrol_apply-qview-dockmethods",children:" "+E(e.dockmethods,w(n))}):null]}),Cn("div",{className:"enrol_apply-qview-dockactions",children:r.map(l=>Cn("button",{type:"button",className:"btn "+l.classes,onClick:i=>o(l.value,i.currentTarget),children:l.label},l.value))})]})};import{useEffect as Na,useId as Sa,useRef as jo,useState as ft}from"react";import{Fragment as Qo,jsx as se,jsxs as mt}from"react/jsx-runtime";var Ko=5,Go=e=>{let t=[];return e.forEach(n=>{let r=t.find(o=>o.id===n.method.id);r?r.rows.push(n):t.push({id:n.method.id,rows:[n]})}),t},mr=({labels:e,rows:t})=>{let n=t.length-Ko;return mt("ul",{className:"enrol_apply-qview-sheetwho",children:[t.slice(0,Ko).map(r=>mt("li",{children:[se(pe,{decorative:!0,name:"enrol_apply-qview-picture",html:r.applicant.picture}),se("span",{children:r.applicant.fullname})]},r.id)),n>0?se("li",{className:"enrol_apply-qview-sheetmore",children:E(e.andmore,w(n))}):null]})},Ca=({labels:e,id:t,group:n,approval:r,message:o,onMessage:s})=>{let l=n.rows[0],i=n.rows.length;return mt("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${t}-head`,children:[mt("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${t}-head`,children:[se("strong",{children:l.course.name}),se("span",{children:" \xB7 "+l.method.name})," ",se(cr,{labels:e,row:l})]}),se("div",{className:"enrol_apply-qview-sheetline",children:i===1?e.count_one:E(e.count,w(i))}),r&&l.method.full?se("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,se(mr,{labels:e,rows:n.rows}),se("label",{className:"form-label",htmlFor:`${t}-message`,children:e.sheetmessage}),se("textarea",{className:"form-control",id:`${t}-message`,rows:2,value:o,"aria-describedby":`${t}-head`,onChange:c=>s(n.id,c.target.value)}),l.method.queueurl!==""?mt("p",{className:"enrol_apply-qview-sheetopen",children:[se("a",{href:l.method.queueurl,children:e.openmethod}),r?mt(Qo,{children:[" ",se("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},Uo=({labels:e,id:t,groups:n,approval:r,messages:o,onMessage:s})=>mt(Qo,{children:[se("div",{className:"alert alert-info",children:E(e.spans,w(n.length))}),n.map((l,i)=>se(Ca,{labels:e,id:`${t}-method${i}`,group:l,approval:r,message:o[l.id]??"",onMessage:s},l.id))]});import{Fragment as Nn,jsx as F,jsxs as le}from"react/jsx-runtime";var _a="button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]",Pa=(e,t,n)=>{let r=w(n);return t==="cancel"?[E(n===1?e.sheetcancelone:e.sheetcancel,r),E(e.sheetcancelcommit,r)]:t==="wait"?[E(n===1?e.sheetwaitone:e.sheetwait,r),E(e.sheetwaitcommit,r)]:[E(n===1?e.sheetconfirmone:e.sheetconfirm,r),E(e.sheetconfirmcommit,r)]},fr=({id:e,text:t})=>F("div",{className:"form-text",id:e,children:t}),zo=({id:e,label:t,help:n,value:r,last:o,onChange:s})=>le("div",{className:o?"mb-0":"mb-3",children:[F("label",{className:"form-label",htmlFor:e,children:t}),F("textarea",{className:"form-control",id:e,rows:3,value:r,"aria-describedby":`${e}help`,onChange:l=>s(l.target.value)}),F(fr,{id:`${e}help`,text:n})]}),xa=({labels:e,decision:t,offer:n})=>le(Nn,{children:[t==="cancel"?F("div",{className:"alert alert-danger",children:e.sheetcanceldanger}):null,t==="wait"?F("p",{className:"enrol_apply-qview-sheetline",children:e.sheetwaitline}):null,t==="confirm"&&n.placesfull!==""?F("div",{className:"alert alert-warning",children:n.placesfull}):null]}),Ma=({id:e,offer:t,groups:n,setGroups:r,roleid:o,setRoleid:s})=>le(Nn,{children:[t.summary?le("div",{className:"enrol_apply-qview-sheetsummary",children:[le("dl",{className:"row mb-0",children:[F("dt",{className:"col-sm-4",children:t.summary.groupslabel}),F("dd",{className:"col-sm-8",children:t.summary.groups}),F("dt",{className:"col-sm-4",children:t.summary.rolelabel}),F("dd",{className:"col-sm-8",children:t.summary.role})]}),le("div",{className:"form-text",children:[t.summary.help,t.summary.note!==""?" "+t.summary.note:""]})]}):null,t.groups?le("div",{className:"mb-3",children:[F("label",{className:"form-label",htmlFor:`${e}-groups`,children:t.groups.label}),F("select",{className:"form-select",id:`${e}-groups`,multiple:!0,value:n,"aria-describedby":`${e}-groupshelp`,onChange:l=>r(Array.from(l.target.selectedOptions,i=>i.value)),children:t.groups.options.map(l=>F("option",{value:String(l.id),children:l.name},l.id))}),F(fr,{id:`${e}-groupshelp`,text:t.groups.help})]}):null,t.roles?le("div",{className:"mb-3",children:[F("label",{className:"form-label",htmlFor:`${e}-role`,children:t.roles.label}),le("select",{className:"form-select",id:`${e}-role`,value:o,"aria-describedby":`${e}-rolehelp`,onChange:l=>s(l.target.value),children:[F("option",{value:"0",children:t.roles.default}),t.roles.options.map(l=>F("option",{value:String(l.id),children:l.name},l.id))]}),F(fr,{id:`${e}-rolehelp`,text:t.roles.help})]}):null]}),La=(e,t,n,r)=>e.some(o=>o!=="")||t!=="0"||n.length!==r.length||n.some(o=>!r.includes(o)),Ta=(e,t,n)=>{if(!t)return;let r=Array.from(t.querySelectorAll(_a));if(r.length===0){e.preventDefault();return}let o=r[0],s=r[r.length-1],l=document.activeElement;e.shiftKey&&(l===o||l===n)?(e.preventDefault(),s.focus()):!e.shiftKey&&(l===s||l===n)&&(e.preventDefault(),o.focus())},Yo=({labels:e,decision:t,rows:n,offer:r,onClose:o,onCommit:s})=>{let l=Sa(),i=jo(null),c=jo(null),[a,p]=ft(""),[u,m]=ft({}),[f,d]=ft(""),[v]=ft(()=>(r.groups?.options??[]).filter(y=>y.selected).map(y=>String(y.id))),[k,b]=ft(v),[N,_]=ft("0"),[C,D]=ft(!1),[W,V]=Pa(e,t,n.length),B=t==="confirm",ie=Go(n),Y=ie.length>1;Na(()=>(c.current?.focus(),document.body.classList.add("modal-open"),()=>document.body.classList.remove("modal-open")),[]);let me=y=>{if(y.key==="Escape"){y.preventDefault(),y.stopPropagation(),C||o();return}y.key==="Tab"&&Ta(y,i.current,c.current)},ne=()=>{if(C)return;D(!0);let y=B&&!Y;s({message:Y?"":a,note:f,messages:Y?Object.fromEntries(ie.map(M=>[M.id,u[M.id]??""])):null,groups:y&&r.groups?k.map(Number):null,roleid:y&&r.roles?Number(N):null})},R=La([a,f,...Object.values(u)],N,k,v);return le(Nn,{children:[F("div",{className:"modal-backdrop show"}),F("div",{className:"modal show d-block enrol_apply-qview-sheet",role:"presentation",onMouseDown:y=>{y.target===y.currentTarget&&!C&&!R&&o()},children:F("div",{className:"modal-dialog modal-lg modal-dialog-scrollable",children:le("div",{className:"modal-content",role:"dialog","aria-modal":"true","aria-labelledby":`${l}-title`,tabIndex:-1,ref:i,onKeyDown:me,"data-region":"enrol_apply-sheet",children:[le("div",{className:"modal-header",children:[F("h5",{className:"modal-title",id:`${l}-title`,tabIndex:-1,ref:c,children:W}),F("button",{type:"button",className:"btn-close","aria-label":e.close,onClick:o,disabled:C})]}),le("div",{className:"modal-body",children:[F(xa,{labels:e,decision:t,offer:r}),Y?F(Uo,{labels:e,id:l,groups:ie,approval:B,messages:u,onMessage:(y,M)=>m(I=>({...I,[y]:M}))}):le(Nn,{children:[F(mr,{labels:e,rows:n}),B?F(Ma,{id:l,offer:r,groups:k,setGroups:b,roleid:N,setRoleid:_}):null,F(zo,{id:`${l}-message`,label:r.message.label,help:r.message.help,value:a,last:!1,onChange:p})]}),F(zo,{id:`${l}-note`,label:r.note.label,help:r.note.help,value:f,last:!0,onChange:d})]}),le("div",{className:"modal-footer",children:[F("button",{type:"button",className:"btn btn-secondary",onClick:o,disabled:C,children:e.back}),F("button",{type:"button",className:"btn "+(t==="cancel"?"btn-danger":"btn-primary"),onClick:ne,disabled:C,children:V})]})]})})})]})};import{Fragment as gr,jsx as Z,jsxs as hr}from"react/jsx-runtime";var Aa=["applicant","course","wait","group"],Oa=(e,t)=>e.filter(n=>!Aa.includes(n.key)&&ut(t,n.key).trim()!=="").map(n=>({key:n.key,title:n.title,content:Z(ar,{html:ut(t,n.key)})})),Jo=({labels:e,narrowed:t,viewonly:n})=>hr(gr,{children:[t?Z("p",{className:"enrol_apply-rview-narrowed",children:e.narrowed}):null,n?Z("div",{className:"alert alert-info",role:"status",children:e.viewonly}):null]}),Fa=({labels:e,row:t,column:n})=>n==="course"?Z(Wt,{labels:e,row:t}):Z(ar,{html:ut(t,n)}),Ba=({labels:e,row:t,shown:n})=>{let r=o=>n.some(s=>s.key===o);return hr(gr,{children:[r("course")?Z("div",{className:"enrol_apply-rview-card-line",children:Z(Wt,{labels:e,row:t})}):null,r("wait")?Z(pe,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--open",html:ut(t,"wait")}):null,r("group")&&ut(t,"group")!==""?Z(pe,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",html:ut(t,"group")}):null]})},Zo=e=>{let{labels:t,list:n,shown:r,cards:o,narrow:s,selection:l}=e;return o?Z(Pt,{labels:t,rows:n,single:s,selection:l,renderCard:i=>({head:Z(ir,{labels:t,row:i}),lines:Z(Ba,{labels:t,row:i,shown:r}),fields:Oa(r,i)})}):Z(_t,{labels:t,columns:r,lead:"applicant",rows:n,widths:e.widths,sizing:Rn,sort:e.sort,direction:e.direction,selection:l,renderLead:i=>Z(ir,{labels:t,row:i}),renderCell:(i,c)=>Z(Fa,{labels:t,row:i,column:c.key}),onSort:e.onSort,onWidth:e.onWidth,onWidthCommit:e.onWidthCommit})},Xo=(e,t,n,r,o)=>{if(t===null||!n)return null;let s=new Set(r.map(l=>l.method.id)).size;return hr(gr,{children:[Z(Wo,{labels:e,count:r.length,methods:s}),r.length>0?Z(qo,{labels:e,count:r.length,methods:s,actions:t.actions,onDecide:o}):null]})},es=(e,t,n,r,o,s)=>t!==null&&n!==null&&r.length>0?Z(Yo,{labels:e,decision:n,rows:r,offer:t,onClose:o,onCommit:s}):null;import{Fragment as rs,jsx as tt,jsxs as wr}from"react/jsx-runtime";var Da=300,Ia=500,ts="enrol_apply_queue_view",Ha={method:["applicant","wait","group","comment"],site:["applicant","course","wait","details"],mentees:["applicant","course","wait","comment"]},Va="method",$a="course",Wa=(e,t)=>e.show===Te?{...e,sort:"",direction:"asc",page:0,perpage:t[0]}:e,ns=e=>e.scope!=="all"||e.search!==""||Object.entries(e.filters).some(([t,n])=>n!==""&&!(t===Lt&&n===$t)),qa=e=>{let t=z(e).current,{labels:n,enrolid:r}=t,o=z(null),s=rn(o),[l,i]=we(()=>on(ts)),[c]=we(()=>wo(t)),a=z(c),[p,u]=we(c),[m,f]=we(c.search),[d,v]=we(null),[k,b]=we(!0),[N,_]=we(!1),[C,D]=we(null),[W,V]=we(!0),[B,ie]=we(!1),[Y,me]=we({}),ne=z(0),R=z(0),y=z(0),M=z(!1),I=z(Promise.resolve()),G=z(0),ye=z(null),Ee=z(null),ee=z(null),te=z(null),Ge=z(!1),ce=z(null),Ue=z(null),ot=z(null),ht=z(()=>{}),[Yt,Ie]=we(()=>new Set),[Oe,Ce]=we(null),Ne=z(null),fe=Kt(g=>{a.current={...a.current,page:g},u(a.current),gn(t,a.current,!1)},[t]),ue=Fo(fe),Qe=Kt((g,L=!1)=>{if(R.current>0){M.current=!0;return}M.current=!1;let T=++ne.current;ye.current||(ye.current=oe("enrol_apply/queue:rows")),b(!0),So(r,Wa(g,t.perpages)).then(J=>{T===ne.current&&(Ge.current||(Ge.current=!0,me(Object.fromEntries(J.preference.widths.map(Je=>[Je.key,Je.width])))),g.show!==Te&&J.page!==a.current.page&&fe(J.page),v(J),Ie(Je=>{let Dn=new Set(J.rows.filter(Ot=>Ot.selectable).map(Ot=>Ot.userenrolmentid)),_r=Array.from(Je).filter(Ot=>Dn.has(Ot));return _r.length===Je.size?Je:new Set(_r)}),_(L),b(!1))}).catch(()=>{T===ne.current&&(_(!0),b(!1))})},[r,t,fe]),Fe=ue.load,Se=Kt(g=>{Qe(g),g.show===Te&&Fe(g)},[Qe,Fe]),st=Kt(()=>{let g=++G.current;Ee.current||(Ee.current=oe("enrol_apply/queue:summary")),V(!0),Po(r).then(L=>{g===G.current&&(D(L),ie(!1),V(!1))}).catch(()=>{g===G.current&&(ie(!0),V(!1))})},[r]),Q=Kt((g,L)=>{a.current={...a.current,...g},u(a.current),Ie(new Set),gn(t,a.current,L),Se(a.current)},[Se,t]);gt(()=>{!k&&ye.current&&(ye.current(),ye.current=null)},[k,d,N]),gt(()=>{!W&&Ee.current&&(Ee.current(),Ee.current=null)},[W,C,B]),gt(()=>{gn(t,a.current,!1),Se(a.current),st()},[Se,st,t]),gt(()=>{let g=L=>{let T=yo(L.state);T!==null&&(a.current=T,u(T),f(T.search),Ie(new Set),Se(T))};return window.addEventListener("popstate",g),()=>window.removeEventListener("popstate",g)},[Se]),gt(()=>()=>{ee.current!==null&&window.clearTimeout(ee.current),te.current?.(),ht.current()},[]);let Jt=g=>{i(g),sn(ts,g)},ge=p.show===Te,je=g=>{if(g===Te){ge||Q({show:Te,sort:"",direction:"asc",page:0},!0);return}Jt(g),ge&&Q({show:"",sort:"",direction:"asc",page:0},!0)},he=()=>{ee.current!==null&&(window.clearTimeout(ee.current),ee.current=null),te.current?.(),te.current=null},Tn=g=>{f(g);let L=g.trim(),T=L.length>=t.searchmin?L:"";if(T===a.current.search){he();return}if(g===""){he(),Q({search:"",page:0},!1);return}ee.current!==null&&window.clearTimeout(ee.current),te.current||(te.current=oe("enrol_apply/queue:search")),ee.current=window.setTimeout(()=>{ee.current=null,Q({search:T,page:0},!1),te.current?.(),te.current=null},Da)},_e=Co(d,t),{groupdefault:Zt,allcolumns:He,usedefault:ze,list:wt,decides:lt}=_e,yt=(g,L)=>{let T={...a.current.filters};L!==""?T[g]=L:g===Lt&&Zt!==""?T[Lt]=$t:delete T[g],g===$a&&delete T[Va],Q({filters:T,page:0},!0)},Ye=()=>Zt!==""?{[Lt]:$t}:{},Pe=(g,L)=>{let T=oe("enrol_apply/queue:preference"),J=L?++y.current:0;L&&(R.current+=1,ne.current+=1,M.current=M.current||ye.current!==null);let Je=I.current.then(()=>xo(r,g)).then(()=>!0,()=>!1);I.current=Je.then(Dn=>{R.current-=L?1:0,L&&J===y.current&&(Dn?Qe(a.current):(_(!0),b(!1),M.current&&Qe(a.current,!0))),T()})},Ve=He.filter(g=>!g.fixed&&g.active).map(g=>g.key),vt=g=>Object.entries(g).map(([L,T])=>({key:L,width:T})),Xt=(g,L)=>{let T=L?[...Ve,g]:Ve.filter(J=>J!==g);d&&v({...d,columns:d.columns.map(J=>J.key===g?{...J,active:L}:J),preference:{...d.preference,usedefault:!1,columns:T}}),Pe({usedefault:!1,columns:T,widths:vt(Y)},!0)},An=g=>{let L=new Set(g.columns);d&&v({...d,columns:d.columns.map(T=>T.fixed?T:{...T,active:L.has(T.key)||L.has("answers")&&T.key.startsWith("answer:")}),presets:d.presets.map(T=>({...T,active:T.name===g.name})),preference:{...d.preference,usedefault:!1,columns:g.columns}}),Pe({usedefault:!1,columns:g.columns,widths:vt(Y)},!0)},en=()=>{ce.current!==null&&(window.clearTimeout(ce.current),ce.current=null);let g=ot.current;ot.current=null,g!==null&&Pe({usedefault:ze,columns:ze?[]:Ve,widths:vt(g)},!1),Ue.current?.(),Ue.current=null};ht.current=en;let On=(g,L,T=!1)=>{let J={...Y};if(L===null?delete J[g]:J[g]=L,me(J),ot.current=J,!T){en();return}ce.current!==null&&window.clearTimeout(ce.current),Ue.current||(Ue.current=oe("enrol_apply/queue:width")),ce.current=window.setTimeout(()=>ht.current(),Ia)},Fn=g=>{let L=d!==null&&d.sort===g&&d.direction==="asc"?"desc":"asc";Q({sort:g,direction:L,page:0},!0)},Bn=He.filter(g=>g.active),tn=t.methods===null?[]:[{value:Te,label:t.methods.label,icon:"list"}],nn={...n,...t.methods??{}},At=l==="cards"||l==="auto"&&s;gt(()=>{Oe===null&&Ne.current&&(Ne.current.focus(),Ne.current=null)},[Oe]);let at=t.decision,{chosen:it,selection:h}=No(Yt,Ie,_e,n);gt(()=>{it.length===0&&Ce(null)},[it.length]);let P=(g,L)=>{Ne.current=L,Ce(g)},x=g=>{at===null||Oe===null||Eo({action:Vt(t,a.current,!0),sesskey:at.sesskey,decision:Oe,userenrolments:it.map(L=>L.id),...g})},q=d===null?null:tt(Zo,{labels:n,list:wt,shown:Bn,cards:At,narrow:s,widths:Y,sort:d.sort,direction:d.direction,selection:h,onSort:Fn,onWidth:On,onWidthCommit:()=>ht.current()}),ve=Ha[t.kind].map(g=>({key:g,title:g==="applicant"?n.applicant:"",sortable:!1,default:!0,active:!0,fixed:g==="applicant"})),be=wr(rs,{children:[tt(Mt,{labels:n,loading:k,loaded:d!==null,error:N,total:_e.total,filtered:ns(p),cards:At,narrow:s,skeleton:{columns:ve,lead:"applicant",widths:Y,sizing:Rn},dock:Xo(n,at,lt,it,P),onRetry:()=>Qe(a.current),children:q}),d!==null&&d.total>0?tt(Nt,{labels:n,page:p.page,perpage:p.perpage,perpages:t.perpages,total:d.total,shown:d.rows.length,narrow:s,onPage:g=>Q({page:g},!0),onPerpage:g=>Q({perpage:g,page:0},!0)}):null]});return wr("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-queueview",children:[tt(Lo,{labels:n,kind:t.kind,summary:C,error:B,onRetry:st}),_e.notingroup?tt("p",{className:"enrol_apply-rview-narrowed",children:n.notingroup}):wr(rs,{children:[tt(Jo,{labels:n,narrowed:_e.narrowed,viewonly:_e.viewonly}),tt(bo,{labels:n,assets:t.assets,narrow:s,query:p,rows:d,columns:He,presets:_e.presets,usedefault:ze,haswidths:Object.keys(Y).length>0,view:l,extraViews:tn,methods:ge?ue.answer?.total??null:void 0,search:m,searchmin:t.searchmin,searching:k,tableurl:Vt(t,p,!1),reporturl:t.reporturl,onScope:g=>Q({scope:g,page:0},!0),onSearch:Tn,onFilter:yt,onClearFilters:()=>Q({filters:Ye(),page:0},!0),onClearAll:()=>{f(""),he(),Q({filters:Ye(),search:"",page:0},!0)},onColumn:Xt,onPreset:An,onDefaultColumns:()=>{d&&v({...d,preference:{...d.preference,usedefault:!0,columns:[]}}),Pe({usedefault:!0,columns:[],widths:vt(Y)},!0)},onResetWidths:()=>{me({}),Pe({usedefault:ze,columns:ze?[]:Ve,widths:[]},!1)},onView:je}),ge?tt(Vo,{labels:nn,answer:ue.answer,loading:ue.loading,error:ue.error,filtered:ns(p),narrow:s,perpages:t.perpages,onSort:g=>Q({sort:g,direction:Bo(ue.answer,g),page:0},!0),onPage:g=>Q({page:g},!0),onPerpage:g=>Q({perpage:g,page:0},!0),onRetry:()=>Fe(a.current)}):be]}),es(n,at,Oe,it,()=>Ce(null),x)]})},os=qa;import{useCallback as Nr,useEffect as Ln,useRef as H,useState as ke}from"react";import{useState as yr}from"react";import{Fragment as br,jsx as S,jsxs as X}from"react/jsx-runtime";var vr=8,ss=7,Gt=({label:e,value:t,sub:n,warn:r,link:o})=>X("div",{className:"enrol_apply-rview-tile"+(r?" enrol_apply-rview-tile--warn":""),children:[S("div",{className:"enrol_apply-rview-tile-label",children:e}),S("div",{className:"enrol_apply-rview-tile-value",children:t}),S("div",{className:"enrol_apply-rview-tile-sub",children:n}),o??null]}),Ka=({labels:e,ended:t})=>t>0?S(Gt,{label:e.ended,value:w(t),sub:e.endedsub}):null,ls=({label:e,share:t,figure:n,warn:r})=>X("div",{className:"enrol_apply-rview-hrow",role:"listitem",children:[S("span",{className:"enrol_apply-rview-hrow-label",title:e,children:e}),S("span",{className:"enrol_apply-rview-track","aria-hidden":"true",children:S("span",{className:"enrol_apply-rview-fill"+(r?" enrol_apply-rview-fill--late":""),style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),S("span",{className:"enrol_apply-rview-hrow-n",children:n})]}),Ga=({compact:e})=>X("div",{"aria-hidden":"true",children:[S("div",{className:"enrol_apply-rview-band",children:Array.from({length:e?3:4},(t,n)=>X("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[S("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),S("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"}),S("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"})]},n))}),e?null:S("div",{className:"enrol_apply-rview-dist",children:[0,1].map(t=>X("div",{className:"enrol_apply-rview-panel enrol_apply-rview-sk",children:[S("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"}),S("span",{className:"enrol_apply-rview-skb"}),S("span",{className:"enrol_apply-rview-skb"}),S("span",{className:"enrol_apply-rview-skb"})]},t))})]}),Ua=({labels:e,bymethod:t,bygroup:n,methods:r})=>{let[o,s]=yr(r>1?"method":"group"),[l,i]=yr(!1),[c,a]=yr(""),p=o==="method"?t:n,u=Math.max(86400,...p.map(b=>b.median??0)),m=b=>S(ls,{label:b.name,share:(b.median??0)/u,figure:`${b.median===null?"\u2013":We(e,b.median)} (${w(b.count)})`,warn:(b.median??0)>ss*86400},b.id),f=[...p].sort((b,N)=>N.count-b.count),d=o==="group"&&p.length>vr,v=c.trim().toLocaleLowerCase(),k=[...p].filter(b=>v===""||b.name.toLocaleLowerCase().includes(v)).sort((b,N)=>(N.median??0)-(b.median??0));return X("div",{className:"enrol_apply-rview-panel",children:[X("div",{className:"enrol_apply-rview-panel-title",children:[S("span",{children:e.medianby}),r>1?S(Et,{label:e.breakdown,value:o,cells:[{value:"method",label:e.bymethod},{value:"group",label:e.bygroup}],onChange:b=>s(b)}):S("span",{children:e.bygroup})]}),d?X(br,{children:[S("div",{className:"enrol_apply-rview-note",children:E(e.topgroups,w(vr))}),S("div",{role:"list",children:f.slice(0,vr).map(m)}),S("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":l,onClick:()=>i(!l),children:l?e.hide:E(e.allgroups,w(p.length))}),l?X(br,{children:[S("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:e.searchgroup,"aria-label":e.searchgroup,value:c,onChange:b=>a(b.target.value)}),S("div",{className:"enrol_apply-rview-scrolllist",role:"list",children:k.length?k.map(m):S("p",{className:"enrol_apply-rview-note",children:e.nogroupmatch})})]}):null]}):S("div",{role:"list",children:f.map(m)})]})},as=({labels:e,summary:t,loading:n,error:r,compactHint:o,measure:s,methods:l,queueurl:i,pendingstatus:c,onMeasure:a,onRetry:p})=>{let u=X("div",{className:"enrol_apply-rview-bandhead",children:[S("span",{className:"enrol_apply-rview-bandtitle",children:e.turnaround}),S(Et,{label:e.measure,value:s,cells:[{value:"first",label:e.measurefirst},{value:"resolution",label:e.measureresolution}],onChange:d=>a(d)})]}),m=r?S(Ht,{labels:e,onRetry:p}):null,f;if(t===null&&m)f=m;else if(t===null)f=X(br,{children:[S(Ga,{compact:o}),S("span",{className:"visually-hidden",role:"status",children:e.loadband})]});else{let d=t.measure==="resolution",v=t.median??null,k=t.p90??null,b=t.oldest??null,N=e.nothingopen;b!==null&&(N=E(e.oldest,We(e,b))+(t.late>0?" \xB7 "+E(e.late,w(t.late)):""));let _=i===""?null:S("a",{className:"enrol_apply-rview-tile-link",href:d?i:`${i}&status=${c}`,children:e.openqueue}),C=Math.max(1,...t.buckets.map(D=>D.count));f=X("div",{className:"enrol_apply-rview-dim",children:[m,X("div",{className:"enrol_apply-rview-band",children:[S(Gt,{label:d?e.medianresolution:e.medianfirst,value:v===null?"\u2013":We(e,v),sub:E(e.mediansub,w(t.decided))}),t.compact?null:S(Gt,{label:e.p90,value:k===null?"\u2013":We(e,k),sub:e.p90sub}),S(Gt,{label:e.open,value:w(t.open),sub:N,warn:t.late>0,link:_}),S(Gt,{label:e.withoutperson,value:w(t.withoutperson),sub:e.withoutpersonsub}),S(Ka,{labels:e,ended:t.ended})]}),t.compact?null:X("div",{className:"enrol_apply-rview-dist",children:[X("div",{className:"enrol_apply-rview-panel",children:[X("div",{className:"enrol_apply-rview-panel-title",children:[S("span",{children:d?e.distresolution:e.distfirst}),S("span",{className:"enrol_apply-rview-note",children:E(e.decisions,w(t.decided))})]}),S("div",{role:"list",children:t.buckets.map((D,W)=>{let V=w(D.todays??0),B=K(e.bucket,{from:w(D.fromdays),to:V});return W===0?B=E(e.bucketfirst,w(D.todays??0)):(D.todays??null)===null&&(B=E(e.bucketlast,w(D.fromdays))),S(ls,{label:B,share:D.count/C,figure:w(D.count),warn:D.fromdays>=ss},D.fromdays)})})]}),S(Ua,{labels:e,bymethod:t.bymethod,bygroup:t.bygroup,methods:l})]})]})}return X("section",{className:"enrol_apply-rview-region enrol_apply-rview-bandregion","aria-label":e.turnaround,"aria-busy":n,"data-region":"enrol_apply-band",children:[n&&t!==null?S("div",{className:"enrol_apply-rview-progress"}):null,u,f]})};var is=e=>e.facet!==""&&e.options.length>0,cs=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},us=e=>e.reduce((t,n)=>({...t,...cs(n)}),{}),Rr=e=>{if(!e.applied)return"";let t=cs(e),n=t[`${e.name}_value`];if(n==null)return"";let r=Number(t[`${e.name}_operator`]??0);if(e.facet==="waited"){let o=Number(n)*Number(t[`${e.name}_unit`]??0)/86400;return r===2&&Number.isFinite(o)?String(o):""}return e.facet==="decider"?r===3?String(n):"":r===1?String(n):""},ds=(e,t,n)=>{let r=kr(e,t);return t.facet==="waited"?(r[`${t.name}_operator`]=n===""?0:2,r[`${t.name}_value`]=n===""?0:Number(n),r[`${t.name}_unit`]=86400):t.facet==="decider"?(r[`${t.name}_operator`]=n===""?0:3,r[`${t.name}_value`]=n):(r[`${t.name}_operator`]=n===""?0:1,r[`${t.name}_value`]=n),r},kr=(e,t)=>{let n={...e};for(let r of Object.keys(n))r.startsWith(`${t.name}_`)&&delete n[r];return n},Er=e=>{let t=Rr(e);return e.facet===""||t===""?"":e.options.find(n=>n.value===t)?.label??(e.facet==="decider"?t:"")};import{Fragment as Za,jsx as ps,jsxs as Xa}from"react/jsx-runtime";var Qa=(e,t)=>t.facet==="waited"?e.waitedmore:t.facet==="decider"?e.decidedby:t.title,ja=(e,t)=>{switch(t){case"decisions":return e.presetdecisions;case"answers":return e.presetanswers;case"groups":return e.presetgroups;default:return t}},za=(e,t,n)=>{let r={measure:e};return t!=="all"&&(r.scope=t),n!==""&&(r.search=n),encodeURIComponent(JSON.stringify(r))},Ya=(e,t)=>({key:t.name,label:Qa(e,t),kind:"single",options:t.options.map(n=>n.count<0?{value:n.value,label:n.label}:n),groupings:t.groupings.map(n=>({id:String(n.id),name:n.name,options:n.groups.map(String)})),find:t.facet==="decider"?{label:e.searchdeciders,nomatch:e.nodecidermatch}:{label:e.searchgroups,nomatch:e.nogroupmatch}}),Ja=(e,t)=>{let n=Er(t);return n===""?t.title:K(e.strings.facetchip,{facet:t.title,value:n})},ms=e=>{let{labels:t,assets:n,filters:r}=e,o=e.measure==="resolution"?"submission:resolutiontime":"submission:waittime",s=u=>is(u)&&(u.facet!=="waited"||u.name===o),l=r.filter(s),i=hn(l.map(u=>[u.name,Er(u)===""?"":Rr(u)])),c=r.filter(u=>u.applied&&!i[u.name]).map(u=>({key:u.name,text:Ja(n,u),onRemove:()=>e.onRemoveFilter(u)})),a=za(e.measure,e.scope,e.appliedsearch),p=e.downloadurl!==""?e.formats.map(u=>({label:u.label,href:`${e.downloadurl}&parameters=${a}&download=${encodeURIComponent(u.value)}`})):[];return ps(Ct,{id:"enrol_apply-reportbar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:{total:e.total},scope:{label:t.scope,value:e.scope,cells:[{value:"all",label:t.all},{value:"awaiting",label:t.awaiting},{value:"decided",label:t.decided}],onChange:e.onScope},facets:l.map(u=>Ya(t,u)),values:i,onFacets:u=>wn(i,u).forEach(([m,f])=>{let d=r.find(v=>v.name===m);d&&e.onFilter(d,f)}),panelNote:l.length<r.length?Xa(Za,{children:[t.morefiltershelp," ",ps("a",{href:e.tableurl,children:t.morefilters})]}):null,extraChips:c,columns:yn(e,u=>ja(t,u)),view:vn(e.view,[],{label:t.coretable,href:e.tableurl},e.onView),downloads:p,search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{Fragment as li,jsx as Sn}from"react/jsx-runtime";var ei=["outcome","wait","decided","group"],ti={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},ni=180,ri={applicant:200,submitted:104,decided:104},oi=80,si=800,_n=St(ti,ni,ri,oi,si),Ae=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",Pn=(e,t)=>Ro(t,ei.includes(e)),Ut=({column:e,html:t})=>Sn(bn,{parts:Pn(e,t)}),xn=({row:e,label:t})=>e.reviewurl===""?null:Sn("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:e.reviewurl,children:t}),Mn=({row:e,identity:t})=>Sn(li,{children:t.map(n=>{let r=Ae(e,n.key);return r===""?null:Sn(pe,{name:"enrol_apply-rview-sub",title:pn(r),html:r},n.key)})});import{Fragment as fs,jsx as ae,jsxs as jt}from"react/jsx-runtime";var ai=["applicant","outcome","submitted","wait","decided","group","method"],Qt=({row:e,column:t})=>{let n=Pn(t,Ae(e,t))[0]??"";return n===""?null:ae(pe,{name:"enrol_apply-rview-inline",html:n})},ii=(e,t,n,r)=>{let o=l=>t.some(i=>i.key===l),s=t.filter(l=>!ai.includes(l.key)&&Ae(r,l.key).trim()!=="");return{head:jt(fs,{children:[jt("div",{className:"enrol_apply-rview-card-who",children:[ae(pe,{name:"enrol_apply-rview-card-name",html:Ae(r,"applicant")}),o("outcome")?ae(Qt,{row:r,column:"outcome"}):null,ae(Mn,{row:r,identity:n})]}),ae(xn,{row:r,label:e.review})]}),lines:jt(fs,{children:[jt("div",{className:"enrol_apply-rview-card-line"+(r.open?" enrol_apply-rview-card-line--open":""),children:[o("wait")?ae(Qt,{row:r,column:"wait"}):null,o("wait")&&o("submitted")?ae("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("submitted")?ae(Qt,{row:r,column:"submitted"}):null]}),o("decided")?ae("div",{className:"enrol_apply-rview-card-line",children:Pn("decided",Ae(r,"decided")).map((l,i)=>ae(pe,{name:"enrol_apply-rview-inline",html:l},i))}):null,o("group")||o("method")?jt("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",children:[o("group")?ae(Qt,{row:r,column:"group"}):null,o("group")&&o("method")&&Ae(r,"group")!==""?ae("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("method")?ae(Qt,{row:r,column:"method"}):null]}):null]}),fields:s.map(l=>({key:l.key,title:l.title,content:ae(Ut,{column:l.key,html:Ae(r,l.key)})}))}},gs=({labels:e,columns:t,identity:n,rows:r,single:o})=>ae(Pt,{labels:e,rows:r,single:o,renderCard:s=>ii(e,t,n,s)});import{Fragment as ui,jsx as nt,jsxs as Cr}from"react/jsx-runtime";var ci=({row:e,longest:t})=>!e.open&&!e.decidedbyperson?null:nt("span",{className:"enrol_apply-rview-waitbar"+(e.open?" enrol_apply-rview-waitbar--open":""),"aria-hidden":"true",children:nt("span",{style:{width:`${Math.min(100,Math.round(e.wait/t*100))}%`}})}),hs=({labels:e,columns:t,identity:n,rows:r,widths:o,sort:s,direction:l,onSort:i,onWidth:c,onWidthCommit:a})=>{let p=Math.max(86400,...r.filter(u=>u.open||u.decidedbyperson).map(u=>u.wait));return nt(_t,{labels:e,columns:t,lead:"applicant",rows:r,widths:o,sizing:_n,sort:s,direction:l,renderLead:(u,m)=>Cr("div",{className:"enrol_apply-rview-applicant",children:[Cr("div",{className:"enrol_apply-rview-applicant-text",children:[nt(Ut,{column:m.key,html:Ae(u,m.key)}),nt(Mn,{row:u,identity:n})]}),nt(xn,{row:u,label:e.review})]}),renderCell:(u,m)=>Cr(ui,{children:[nt(Ut,{column:m.key,html:Ae(u,m.key)}),m.key==="wait"?nt(ci,{row:u,longest:p}):null]}),onSort:i,onWidth:c,onWidthCommit:a})};import{fetchOne as zt}from"@moodle/lms/core/ajax";var ws=(e,t,n)=>zt({methodname:"enrol_apply_report_rows",args:{enrolid:e,...t,facets:n}}),ys=(e,t,n,r)=>zt({methodname:"enrol_apply_report_summary",args:{enrolid:e,measure:t,scope:n,search:r}}),vs=(e,t)=>zt({methodname:"enrol_apply_set_report_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}}),bs=(e,t,n)=>zt({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:JSON.stringify({measure:t}),values:JSON.stringify(n)}}),Rs=(e,t)=>zt({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:JSON.stringify({measure:t})}});import{Fragment as gi,jsx as rt,jsxs as Sr}from"react/jsx-runtime";var di=300,pi=500,ks="enrol_apply_report_view",mi=["applicant","outcome","submitted","wait","decided","group"],fi=e=>{let{labels:t,enrolid:n,reportid:r}=e,o=H(null),s=rn(o),[l,i]=ke(()=>on(ks)),c={measure:e.measure,scope:"all",search:"",page:0,perpage:e.perpage,sort:"",direction:"desc"},a=H(c),[p,u]=ke(c),[m,f]=ke(""),[d,v]=ke(null),[k,b]=ke(!0),[N,_]=ke(!1),[C,D]=ke(null),[W,V]=ke(!0),[B,ie]=ke(!1),[Y,me]=ke(!1),ne=H(0),R=H(0),y=H(Promise.resolve()),M=H(null),I=H(!1),G=H(0),ye=H(0),Ee=H(Promise.resolve()),ee=H(!1),te=H(!1),Ge=H(!1),[ce,Ue]=ke({}),[ot,ht]=ke({}),Yt=h=>h||Y,Ie=H(0),Oe=H(0),Ce=H(null),Ne=H(null),fe=H(null),ue=H(null),Qe=H(!1),Fe=H(null),Se=H(null),st=H(null),Q=H(()=>{}),Jt=()=>{Ie.current+=1,ee.current=ee.current||Ce.current!==null,te.current=te.current||Ce.current!==null},ge=Nr((h,P,x=!1)=>{if(ee.current=ee.current||P,ne.current>0||G.current>0){te.current=!0;return}te.current=!1;let q=ee.current,ve=++Ie.current;Ce.current||(Ce.current=oe("enrol_apply/report:rows")),b(!0),ws(n,h,q).then(be=>{ve===Ie.current&&(ee.current=!1,x||(M.current=null,I.current=!1),be.counted&&ht(Object.fromEntries(be.filters.map(g=>[g.name,g]))),Qe.current||(Qe.current=!0,Ue(Object.fromEntries(be.preference.widths.map(g=>[g.key,g.width])))),be.page!==a.current.page&&(a.current={...a.current,page:be.page},u(a.current)),v(be),_(x),b(!1))}).catch(()=>{ve===Ie.current&&(_(!0),b(!1))})},[n]),je=Nr(h=>{if(ne.current>0){Ge.current=!0;return}Ge.current=!1;let P=++Oe.current;Ne.current||(Ne.current=oe("enrol_apply/report:band")),V(!0),ys(n,h.measure,h.scope,h.search).then(x=>{P===Oe.current&&(D(x),ie(!1),V(!1))}).catch(()=>{P===Oe.current&&(ie(!0),V(!1))})},[n]),he=Nr((h,P,x)=>{a.current={...a.current,...h},u(a.current),P&&ge(a.current,x),x&&je(a.current)},[ge,je]);Ln(()=>{!k&&Ce.current&&(Ce.current(),Ce.current=null)},[k,d,N]),Ln(()=>{!W&&Ne.current&&(Ne.current(),Ne.current=null)},[W,C,B]),Ln(()=>{ge(a.current,!0),je(a.current)},[ge,je]),Ln(()=>()=>{fe.current!==null&&window.clearTimeout(fe.current),ue.current?.(),Q.current()},[]);let Tn=h=>{i(h),sn(ks,h)},_e=()=>{fe.current!==null&&(window.clearTimeout(fe.current),fe.current=null),ue.current?.(),ue.current=null},Zt=h=>{f(h);let P=h.trim(),x=P.length>=e.searchmin?P:"";if(x===a.current.search){_e();return}if(h===""){_e(),he({search:"",page:0},!0,!0);return}fe.current!==null&&window.clearTimeout(fe.current),ue.current||(ue.current=oe("enrol_apply/report:search")),fe.current=window.setTimeout(()=>{fe.current=null,he({search:x,page:0},!0,!0),ue.current?.(),ue.current=null},di)},He=h=>{let P=h(M.current??us(wt)),x=oe("enrol_apply/report:filters"),q=++R.current;M.current=P,ne.current+=1,me(!0),Jt(),Oe.current+=1,Ge.current=Ge.current||Ne.current!==null,y.current=y.current.then(()=>{if(q!==R.current)return!0;let ve=a.current.measure;return Object.keys(P).length>0?bs(r,ve,P):Rs(r,ve)}).then(()=>!0,()=>!1).then(ve=>{ne.current-=1,q===R.current&&(I.current=!ve,me(!1),ve?he({page:0},!0,!0):(_(!0),b(!1),ie(be=>be||Ge.current),V(!1),te.current&&(a.current={...a.current,page:0},u(a.current),ge(a.current,!0,!0),je(a.current)))),x()})},ze=h=>{I.current?He(P=>P):h()},wt=(d?.filters??[]).map(h=>ot[h.name]?{...h,options:ot[h.name].options,groupings:ot[h.name].groupings}:h),lt=d?.columns??[],yt=lt.filter(h=>!h.fixed&&h.active).map(h=>h.key),Ye=d?.preference.usedefault??!0,Pe=(h,P)=>{let x=oe("enrol_apply/report:preference"),q=P?++ye.current:0;P&&(G.current+=1,Jt());let ve=Ee.current.then(()=>vs(n,h)).then(()=>!0,()=>!1);Ee.current=ve.then(be=>{G.current-=P?1:0,P&&q===ye.current&&(be?ge(a.current,!1):(_(!0),b(!1),te.current&&ge(a.current,!1,!0))),x()})},Ve=h=>Object.entries(h).map(([P,x])=>({key:P,width:x})),vt=(h,P)=>{let x=P?[...yt,h]:yt.filter(q=>q!==h);d&&v({...d,columns:d.columns.map(q=>q.key===h?{...q,active:P}:q),preference:{...d.preference,usedefault:!1,columns:x}}),Pe({usedefault:!1,columns:x,widths:Ve(ce)},!0)},Xt=()=>{Fe.current!==null&&(window.clearTimeout(Fe.current),Fe.current=null);let h=st.current;st.current=null,h!==null&&Pe({usedefault:Ye,columns:Ye?[]:yt,widths:Ve(h)},!1),Se.current?.(),Se.current=null};Q.current=Xt;let An=(h,P,x=!1)=>{let q={...ce};if(P===null?delete q[h]:q[h]=P,Ue(q),st.current=q,!x){Xt();return}Fe.current!==null&&window.clearTimeout(Fe.current),Se.current||(Se.current=oe("enrol_apply/report:width")),Fe.current=window.setTimeout(()=>Q.current(),pi)},en=h=>{let P=new Set(h.columns);d&&v({...d,columns:d.columns.map(x=>x.fixed?x:{...x,active:P.has(x.key)||P.has("answers")&&x.key.startsWith("answer:")}),presets:d.presets.map(x=>({...x,active:x.name===h.name})),preference:{...d.preference,usedefault:!1,columns:h.columns}}),Pe({usedefault:!1,columns:h.columns,widths:Ve(ce)},!0)},On=h=>{let x=(d?.sort??"")===h&&d?.direction==="asc"?"desc":"asc";he({sort:h,direction:x,page:0},!0,!1)},Fn=h=>{let P=a.current,x=lt.some(q=>q.key==="wait"&&q.active);he({measure:h},P.scope!=="all"||P.sort==="wait"||x,!0)},Bn=wt.some(h=>h.applied)||p.search!==""||p.scope!=="all",tn=lt.filter(h=>h.key.startsWith("identity:")),nn=lt.filter(h=>h.key==="applicant"||!h.fixed&&h.active),At=l==="cards"||l==="auto"&&s,at=null;d!==null&&(at=At?rt(gs,{labels:t,columns:nn,identity:tn,rows:d.rows,single:s}):rt(hs,{labels:t,columns:nn,identity:tn,rows:d.rows,widths:ce,sort:d.sort,direction:d.direction,onSort:On,onWidth:An,onWidthCommit:()=>Q.current()}));let it=mi.map(h=>({key:h,title:h==="applicant"?t.applicant:"",sortable:!1,default:!0,active:!0,fixed:h==="applicant"}));return Sr("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-reportview",children:[d?.narrowed?rt("p",{className:"enrol_apply-rview-narrowed",children:t.narrowed}):null,rt(as,{labels:t,summary:C,loading:Yt(W),error:B,compactHint:d?.narrowed??!1,measure:p.measure,methods:e.methods,queueurl:e.queueurl,pendingstatus:e.pendingstatus,onMeasure:Fn,onRetry:()=>ze(()=>je(a.current))}),rt(ms,{labels:t,assets:e.assets,narrow:s,scope:p.scope,total:d===null?null:d.total,filters:wt,columns:lt.filter(h=>!h.key.startsWith("identity:")||h.active),presets:d?.presets??[],usedefault:Ye,haswidths:Object.keys(ce).length>0,view:l,measure:p.measure,search:m,appliedsearch:p.search,searchmin:e.searchmin,searching:k,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,onScope:h=>he({scope:h,page:0},!0,!0),onSearch:Zt,onFilter:(h,P)=>He(x=>ds(x,h,P)),onRemoveFilter:h=>He(P=>kr(P,h)),onClearFilters:()=>He(()=>({})),onClearAll:()=>{f(""),_e(),te.current=te.current||a.current.search!=="",a.current={...a.current,search:""},M.current!==null||wt.some(h=>h.applied)?He(()=>({})):he({page:0},!0,!0)},onColumn:vt,onPreset:en,onDefaultColumns:()=>{d&&v({...d,preference:{...d.preference,usedefault:!0,columns:[]}}),Pe({usedefault:!0,columns:[],widths:Ve(ce)},!0)},onResetWidths:()=>{Ue({}),Pe({usedefault:Ye,columns:Ye?[]:yt,widths:[]},!1)},onView:Tn}),rt(Mt,{labels:t,loading:Yt(k),loaded:d!==null,error:N,total:d?.total??0,filtered:Bn,cards:At,narrow:s,skeleton:{columns:it,lead:"applicant",widths:ce,sizing:_n},onRetry:()=>ze(()=>ge(a.current,!0)),children:at}),d!==null&&d.total>0?rt(Nt,{labels:t,page:p.page,perpage:p.perpage,perpages:e.perpages,total:d.total,shown:d.rows.length,narrow:s,onPage:h=>he({page:h},!0,!1),onPerpage:h=>he({perpage:h,page:0},!0,!1)}):null,e.retention!==""?Sr("p",{className:"enrol_apply-rview-retention","data-region":"enrol_apply-retention",children:[e.retention,e.retentionurl!==""?Sr(gi,{children:[" ",rt("a",{href:e.retentionurl,children:t.retentionchange})]}):null]}):null]})},Es=fi;import{jsx as Cs}from"react/jsx-runtime";var hi=e=>e.mount===void 0||e.mount==="report"?Cs(Es,{...e}):e.mount==="queue"?Cs(os,{...e}):null,tm=hi;export{tm as default};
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
 * The menus a button of the bar opens: actions and groups of choices, or independent on/off choices.
 *
 * One item holds the tab stop, the chosen one until the arrows move it; an opened menu takes the focus on it. The
 * arrows go through every item of every section and wrap; an item with nothing to do is reached and does nothing.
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
 * is left out unless it is chosen, and so is a facet with no option to draw.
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
 * The one open layer of a bar: which it is, and what closes it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useLayer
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

import{useCallback as Wt,useEffect as ft,useRef as j,useState as ye}from"react";import{useEffect as hs,useLayoutEffect as ys,useState as Cr}from"react";var ws=576,tn=e=>{let[t,n]=Cr(!1);return hs(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let o=new ResizeObserver(s=>{let l=s[0]?.contentRect.width??r.clientWidth;n(l>0&&l<ws)});return o.observe(r),()=>o.disconnect()},[e]),t},Nr=(e,t)=>{let[n,r]=Cr(!1);return ys(()=>{let o=e.current;if(!o)return;let s=()=>r(o.scrollWidth>o.clientWidth+1);if(s(),typeof ResizeObserver>"u")return;let l=new ResizeObserver(s);return l.observe(o),t.current&&l.observe(t.current),()=>l.disconnect()},[e,t]),n},nn=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},rn=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as bl}from"react";import{useEffect as Rs,useId as ks,useRef as Cs,useState as Ns}from"react";import{useMemo as vs}from"react";import{jsx as bs}from"react/jsx-runtime";var pe=({assets:e,name:t,className:n=""})=>{let r=Object.hasOwn(e.icons,t)?e.icons[t]:null,o=vs(()=>({__html:r??""}),[r]);return r===null?null:bs("span",{className:`enrol-apply-kit-icon ${n}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:o})};import{Fragment as Sr,jsx as oe,jsxs as Fn}from"react/jsx-runtime";var Ss=e=>{let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]')),n=t.indexOf(document.activeElement),r={ArrowDown:(n+1)%t.length,ArrowUp:(Math.max(n,0)-1+t.length)%t.length,Home:0,End:t.length-1};e.key===" "&&t[n]instanceof HTMLAnchorElement?(e.preventDefault(),t[n].click()):e.key in r&&t.length>0&&(e.preventDefault(),t[r[e.key]].focus())},Es=({assets:e,item:t,kind:n,stop:r,reason:o,onFocus:s,onSelect:l})=>{let i=Fn(Sr,{children:[n==="menuitemcheckbox"?oe("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:oe(pe,{assets:e,name:"tick"})}):oe(pe,{assets:e,name:t.icon??""}),oe("span",{className:"enrol-apply-kit-menu-label",children:t.label}),t.hint?Fn(Sr,{children:[" ",oe("span",{className:"enrol-apply-kit-menu-hint"+(t.marked?" enrol-apply-kit-menu-hint--new":""),children:t.hint})]}):null,n==="menuitemradio"?oe(pe,{assets:e,name:"tick",className:"enrol-apply-kit-tick"}):null]}),c={className:"enrol-apply-kit-menu-item"+(t.destructive?" enrol-apply-kit-menu-item--danger":""),role:n,tabIndex:r?0:-1,onFocus:s,onClick:l};return t.href===void 0?oe("button",{type:"button","aria-checked":n==="menuitem"?void 0:!!t.checked,"aria-disabled":t.disabled?!0:void 0,"aria-describedby":o,...c,children:i}):oe("a",{href:t.href,...c,className:`${c.className} dropdown-item`,children:i})},Er=({assets:e,id:t,label:n,open:r,sections:o,onSelect:s})=>{let l=ks(),i=Cs(null),[c,a]=Ns(null),d=o.flatMap(m=>m.items),u=d.filter(m=>!m.disabled),h=(d.find(m=>m.key===c)??u.find(m=>m.checked)??u[0]??d[0])?.key;return Rs(()=>{r?i.current?.querySelector('[tabindex="0"]')?.focus():a(null)},[r]),oe("div",{className:"enrol-apply-kit-menu",id:t,role:"menu","aria-label":n,hidden:!r,ref:i,onKeyDown:Ss,children:o.map((m,p)=>{let w=`${l}-${p}`,N=`${w}-note`;return Fn("div",{className:"enrol-apply-kit-menu-section",role:m.label?"group":"presentation","aria-labelledby":m.label?w:void 0,children:[p>0?oe("div",{className:"enrol-apply-kit-menu-sep",role:"separator"}):null,m.label?oe("div",{className:"enrol-apply-kit-menu-head",id:w,role:"presentation",children:m.label}):null,m.items.map(R=>oe(Es,{assets:e,item:R,kind:m.kind,stop:R.key===h,reason:m.note&&R.disabled&&!R.checked?N:void 0,onFocus:()=>a(R.key),onSelect:()=>{R.disabled||s(R)}},R.key)),m.note?oe("div",{className:"enrol-apply-kit-menu-note",id:N,role:"presentation",children:m.note}):null]},w)})})},Ot=({sections:e,onClose:t,...n})=>oe(Er,{...n,sections:e.filter(r=>r.items.length>0).map(({label:r,choices:o,items:s})=>({label:r,kind:o?"menuitemradio":"menuitem",items:s})),onSelect:r=>{r.onSelect?.(),t()}}),Bn=({groups:e,actions:t=[],...n})=>oe(Er,{...n,sections:[...e.map(r=>({...r,kind:"menuitemcheckbox"})),{kind:"menuitem",items:t}].filter(r=>r.items.length>0),onSelect:r=>r.onSelect?.()});import{useRef as Ps}from"react";import{useCallback as _s,useEffect as _r,useRef as xs}from"react";var Ms=(e,t,n)=>{let r=window.getComputedStyle(e.currentTarget).direction==="rtl";switch(e.key){case"Home":return 0;case"End":return n-1;case"ArrowDown":case(r?"ArrowLeft":"ArrowRight"):return(t+1)%n;case"ArrowUp":case(r?"ArrowRight":"ArrowLeft"):return(Math.max(t,0)-1+n)%n;default:return-1}},on=(e,t)=>{let n=Array.from(e.currentTarget.querySelectorAll('[role="radio"]')),r=n.length===0?-1:Ms(e,n.indexOf(document.activeElement),n.length);r<0||(e.preventDefault(),t(r),n[r].focus())},sn=()=>{let e=xs(null);return _r(()=>{let t=document.activeElement;if(e.current&&(t===null||t===document.body)){let n=e.current();e.current=null,n?.focus()}}),_r(()=>{let t=()=>{e.current=null};return document.addEventListener("pointerdown",t,!0),document.addEventListener("keydown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",t,!0)}},[]),_s(t=>{e.current=t},[])};var k=(e,t)=>(e??"").split("{$a}").join(t),W=(e,t)=>(e??"").replace(/\{\$a->(\w+)\}/g,(n,r)=>Object.hasOwn(t,r)?t[r]:n),ln=(e,t,n,r=y(n))=>k(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r);function y(e){try{return new Intl.NumberFormat(document.documentElement.lang||void 0).format(e)}catch{return String(e)}}var _e=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase().trim();import{jsx as Dn,jsxs as xr}from"react/jsx-runtime";var In=({assets:e,chips:t,onClearAll:n,aside:r,fallback:o})=>{let s=Ps(null),l=sn(),i=c=>{let a=s.current?.querySelectorAll(".enrol-apply-kit-chip")??[];return a[Math.min(c,a.length-1)]??o?.()??null};return xr("div",{className:"enrol-apply-kit-chips","data-region":"enrol-apply-kit-chips",hidden:t.length===0&&!r,ref:s,children:[t.map((c,a)=>xr("button",{type:"button",className:"enrol-apply-kit-chip","aria-label":k(e.strings.removefilter,c.text),onClick:()=>{l(()=>i(a)),c.onRemove()},children:[Dn("span",{className:"enrol-apply-kit-chip-text",children:c.text}),Dn(pe,{assets:e,name:"remove"})]},c.key)),t.length>1?Dn("button",{type:"button",className:"enrol-apply-kit-clearall",onClick:()=>{l(()=>i(0)),n()},children:e.strings.clearall}):null,r]})};import{jsx as Mr}from"react/jsx-runtime";var Je=({value:e,loud:t=!1})=>e===void 0?null:t?Mr("span",{className:"enrol-apply-kit-badge","aria-hidden":"true",hidden:e===0,children:y(e)}):Mr("small",{className:"enrol-apply-kit-counter",children:y(e)});import{useCallback as cl,useLayoutEffect as ul,useRef as no,useState as dl}from"react";import{createPortal as pl}from"react-dom";var Hn=(e,t)=>e.map((n,r)=>({key:`link-${r}`,label:n.label,icon:n.icon??t,href:n.href})),Pr=({strings:e},t)=>{let n=(r,o)=>({label:r,choices:!0,items:(o?.choices??[]).map(s=>({key:`${r}-${s.value}`,label:s.label,icon:s.icon,checked:s.value===o?.value,onSelect:()=>o?.onChange(s.value)}))});return[n(e.groupby,t.group),n(e.sortby,t.sort)]},Vn=({strings:e},t)=>{let n={auto:e.viewauto,table:e.table,cards:e.cards,list:e.list};return[...t.automatic?[{value:"auto",hint:e.viewautohint}]:[],...t.choices].map(o=>({...o,label:o.label??n[o.value]??o.value,icon:o.icon??o.value}))},Lr=(e,t)=>{let n=[],r=[];return Vn(e,t).forEach(o=>(o.separated?r:n).push({key:`view-${o.value}`,label:o.label,icon:o.icon,hint:o.hint,checked:o.value===t.value,onSelect:()=>t.onChange(o.value)})),[{choices:!0,items:n},{choices:!0,items:r},{items:Hn(t.links??[],"table")}]},Tr=({strings:e},t)=>{let{limit:n}=t,r=new Set(t.shown),o=t.catalogue.filter(c=>!c.fixed&&r.has(c.key)).length,s=n!==void 0&&o>=n.most,l=o<=(n?.least??0),i=c=>t.onChange(t.catalogue.filter(a=>a.fixed||(a.key===c?!r.has(c):r.has(a.key))).map(a=>a.key));return[{label:e.columnsets,items:(t.sets??[]).map(c=>({key:`set-${c.name}`,label:c.label,checked:c.active,onSelect:()=>{c.active||t.onSet?.(c.name)}}))},{note:s?n.note:void 0,items:t.catalogue.map(c=>({key:`column-${c.key}`,label:c.label,hint:c.hint??(c.fixed&&e.alwaysshown||c.isnew&&e.new||void 0),marked:c.isnew&&!c.hint&&!c.fixed,checked:c.fixed||r.has(c.key),disabled:c.fixed||(r.has(c.key)?l:s),onSelect:()=>i(c.key)}))}]},Ar=({strings:e},t)=>[{key:"default",label:e.defaultcolumns,icon:"columns",disabled:t.isDefault,onSelect:t.onDefault},...t.onResetWidths?[{key:"widths",label:e.resetwidths,icon:"reset",disabled:!t.hasWidths,onSelect:t.onResetWidths}]:[]];import{jsx as $n,jsxs as Ls}from"react/jsx-runtime";var vt=({assets:e,icon:t,label:n,tip:r,chevron:o=!1,badge:s,pressed:l,popup:i,expanded:c,controls:a,held:d=!1,onClick:u,onKeyDown:h,ref:m})=>Ls("button",{type:"button",className:"enrol-apply-kit-iconbtn","aria-label":n,"data-enrol-apply-kit-tip":r??n,"aria-pressed":l,"aria-haspopup":i,"aria-expanded":c,"aria-controls":a,"aria-disabled":d||void 0,ref:m,onClick:d?void 0:u,onKeyDown:d?void 0:h,children:[$n(pe,{assets:e,name:t}),o?$n(pe,{assets:e,name:"chevron",className:"enrol-apply-kit-chevron"}):null,$n(Je,{value:s,loud:!0})]});import{jsx as bt,jsxs as Or}from"react/jsx-runtime";var Fr=({id:e,assets:t,favourites:n,organise:r,columns:o,view:s,downloads:l,downloadsHeld:i,inforce:c,filters:a,layer:d,setLayer:u,closeLayer:h})=>{let{strings:m}=t,p=l.length>0||i;if(c===null&&!p&&![n,r,o,s].some(Boolean))return null;let w=(S,C,I)=>{let B=I!==void 0;return Or("span",{className:"enrol-apply-kit-anchor",children:[bt(vt,{assets:t,...C,chevron:B,popup:B?"menu":"dialog",expanded:d===S&&!C.held,controls:`${e}-${S}`,onClick:()=>u(d===S?null:S),onKeyDown:q=>{B&&(q.key==="ArrowDown"||q.key==="ArrowUp")&&(q.preventDefault(),u(S))},ref:S==="filters"?a:void 0}),I]})},N=(S,C)=>({assets:t,id:`${e}-${S}`,label:C,open:d===S}),R=s?Vn(t,s):[];return Or("div",{className:"enrol-apply-kit-capsule",children:[n?bt(vt,{assets:t,icon:n.pressed?"staron":"star",label:n.count===void 0?m.favourites:k(m.favouritescount,y(n.count)),tip:m.favourites,pressed:n.pressed,onClick:n.onToggle}):null,c===null?null:w("filters",{icon:"filter",label:c>0?k(m.filtersinforce,y(c)):m.filters,badge:c}),r?w("organise",{icon:"organise",label:m.organise},bt(Ot,{...N("organise",m.organise),sections:Pr(t,r),onClose:h})):null,o?w("columns",{icon:"columns",label:m.columns},bt(Bn,{...N("columns",m.columns),groups:Tr(t,o),actions:Ar(t,o)})):null,s?w("view",{icon:(R.find(S=>S.value===s.value)??R[0])?.icon??"list",label:m.view},bt(Ot,{...N("view",m.view),sections:Lr(t,s),onClose:h})):null,p?w("download",{icon:"download",label:m.download,held:i},bt(Ot,{...N("download",m.download),open:d==="download"&&!i,sections:[{items:Hn(l,"download")}],onClose:h})):null]})};import{useEffect as Ts,useId as As,useRef as Dr,useState as Br}from"react";import{Fragment as Is,jsx as Q,jsxs as Oe}from"react/jsx-runtime";var Os=8,Wn=50,qn=(e,t,n)=>{let r={...e,[t]:n};return n.length===0&&delete r[t],r},Ir=(e,t,n)=>t.includes(n)?t.filter(r=>r!==n):e.kind==="single"?[n]:[...t,n],Fs=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:s})=>{let{strings:l}=e,[i,c]=Br(""),[a,d]=Br(""),u=Dr(null),h=sn(),m=(t.groupings??[]).length>1?t.groupings??[]:[],p=m.find(C=>C.id===a)?.options??null,w=_e(i),N=n.filter(C=>r.includes(C.value)),R=n.filter(C=>!r.includes(C.value)&&_e(C.label).includes(w)&&(p===null||p.includes(C.value))),S=k(t.find?.label??l.searchoptions,y(t.total??t.options.length));return Oe(Is,{children:[Oe("div",{className:"enrol-apply-kit-fpanel-find",children:[Q("input",{ref:u,type:"search",className:"form-control form-control-sm",placeholder:S,"aria-label":S,autoComplete:"off",value:i,onChange:C=>c(C.target.value)}),m.length>0?Oe("select",{className:"form-select form-select-sm","aria-label":l.grouping,value:a,onChange:C=>d(C.target.value),children:[Q("option",{value:"",children:l.allgroupings}),m.map(C=>Q("option",{value:C.id,children:C.name},C.id))]}):null]}),Oe("div",{className:"enrol-apply-kit-fpanel-list",role:"group","aria-labelledby":o,children:[[...N,...R.slice(0,Wn)].map(C=>Oe("button",{type:"button",className:"enrol-apply-kit-fpanel-row","aria-pressed":r.includes(C.value),onClick:()=>{h(()=>u.current),s(Ir(t,r,C.value))},children:[Q("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:Q(pe,{assets:e,name:"tick"})}),Q("span",{className:"enrol-apply-kit-fpanel-label",children:C.label})," ",Q(Je,{value:C.count})]},C.value)),R.length>Wn?Q("p",{className:"enrol-apply-kit-note",children:k(m.length>0?l.moregrouping:l.more,y(R.length-Wn))}):null,N.length+R.length===0?Q("p",{className:"enrol-apply-kit-note",children:t.find?.nomatch??l.nomatch}):null]})]})},Bs=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:s})=>{let l=t.kind==="single",i=l?[{value:"",label:e.strings.any},...n]:n,c=r[0]??"",a=n.some(u=>u.value===c)?c:"",d=u=>{s(l?u===""?[]:[u]:Ir(t,r,u))};return Q("div",{className:"enrol-apply-kit-fpanel-opts",role:l?"radiogroup":"group","aria-labelledby":o,onKeyDown:l?u=>on(u,h=>d(i[h].value)):void 0,children:i.map(u=>Oe("button",{type:"button",className:"enrol-apply-kit-fpanel-opt",onClick:()=>d(u.value),...l?{role:"radio","aria-checked":u.value===c,tabIndex:u.value===a?0:-1}:{"aria-pressed":r.includes(u.value)},children:[Q("span",{className:"enrol-apply-kit-fpanel-label",children:u.label})," ",Q(Je,{value:u.count})]},u.value))})},Ds=({assets:e,facet:t,chosen:n,onChoose:r})=>{let o=As(),s=t.options.filter(i=>i.count!==0||n.includes(i.value)),l=t.options.length>Os?Fs:Bs;return Oe("div",{className:"enrol-apply-kit-fpanel-group",children:[Q("div",{className:"enrol-apply-kit-fpanel-head",id:o,children:t.label}),Q(l,{assets:e,facet:t,shown:s,chosen:n,headid:o,onChoose:r}),t.note?Q("p",{className:"enrol-apply-kit-note",children:t.note}):null]})},Kn=({assets:e,id:t,open:n,sheet:r=!1,facets:o,values:s,total:l,note:i,onChange:c,onClear:a,onShow:d})=>{let{strings:u}=e,h=Dr(null),m=o.some(p=>p.options.some(w=>w.count!==void 0));return Ts(()=>{n&&h.current?.focus()},[n,r]),Oe("div",{className:"enrol-apply-kit-fpanel"+(r?" enrol-apply-kit-fpanel--sheet":""),id:t,role:"dialog","aria-label":u.filters,tabIndex:-1,hidden:!n,ref:h,children:[Oe("div",{className:"enrol-apply-kit-fpanel-body",children:[o.map(p=>Q(Ds,{assets:e,facet:p,chosen:s[p.key]??[],onChoose:w=>c(qn(s,p.key,w))},p.key)),i?Q("div",{className:"enrol-apply-kit-note",children:i}):null]}),Oe("div",{className:"enrol-apply-kit-fpanel-foot",children:[Q("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:a,children:u.clearfilters}),Q("button",{type:"button",className:"btn btn-sm btn-primary",onClick:d,children:l!==null&&m?k(u.showcount,y(l)):u.show})]})]})};import{useEffect as Qs,useRef as js}from"react";import{useEffect as qs,useRef as Ks}from"react";var Hs=5,Vs=8,$s=5,Hr=(e,t)=>{let n=e.indexOf(t);if(n<0)return-1;for(;n>=0;){if(n===0||!/[\p{L}\p{N}]/u.test(e.charAt(n-1)))return 0;n=e.indexOf(t,n+1)}return 1},Ws=({label:e,group:t=""},n)=>{let r=[Hr(_e(e),n),Hr(_e(t),n)];return[r[0]===0,r[1]===0,r[0]===1,r[1]===1].indexOf(!0)},Vr=(e,t,n)=>e.map(r=>({suggestion:r,rank:Ws(r,t)})).filter(({rank:r})=>r>=0).sort((r,o)=>r.rank-o.rank||(o.suggestion.count??-1)-(r.suggestion.count??-1)).slice(0,n).map(({suggestion:r})=>r),$r=({filters:e,items:t=[]},n,r)=>{let o=_e(n),s=e.filter(({count:l})=>l!==0);return o.length<Math.max(r,1)?{filters:s.sort((l,i)=>(i.count??-1)-(l.count??-1)).slice(0,Hs),items:[]}:{filters:Vr(s,o,Vs),items:Vr(t,o,$s)}},Wr=(e,t)=>{let n=_e(t),r=Array.from(e).flatMap((c,a)=>(_e(c)||(c.trim()===""?" ":"")).split("").map(d=>({folded:d,place:a}))),o=n===""?-1:r.map(({folded:c})=>c).join("").indexOf(n);if(o<0)return[e,"",""];let s=Array.from(e),l=r[o].place,i=r[o+n.length-1].place+1;return[s.slice(0,l).join(""),s.slice(l,i).join(""),s.slice(i).join("")]};import{Fragment as qr,jsx as Rt,jsxs as Ft}from"react/jsx-runtime";var Gs=({id:e,suggestion:t,typed:n,active:r,onChoose:o})=>{let{label:s,group:l,count:i}=t,[c,a,d]=Wr(s,n),u=Ks(null);return qs(()=>{r&&u.current?.scrollIntoView?.({block:"nearest"})},[r]),Ft("div",{className:"enrol-apply-kit-suggest-option",id:e,role:"option","aria-selected":r,ref:u,onClick:o,children:[Ft("span",{className:"enrol-apply-kit-suggest-label",title:s,children:[c,a===""?null:Rt("mark",{className:"enrol-apply-kit-suggest-mark",children:a}),d]}),l?Ft(qr,{children:[" ",Rt("span",{className:"enrol-apply-kit-suggest-group",children:l})]}):null,i===void 0?null:Ft(qr,{children:[" ",Rt("span",{className:"enrol-apply-kit-suggest-count",children:y(i)})]})]})},Kr=({assets:e,id:t,label:n,offer:r,itemsLabel:o,typed:s,active:l,onChoose:i})=>{let c=[{name:"filters",head:s===""?e.strings.startfilter:e.strings.filters,from:0,list:r.filters},{name:"items",head:o,from:r.filters.length,list:r.items}].filter(({list:a})=>a.length>0);return Rt("div",{className:"enrol-apply-kit-suggest",id:t,role:"listbox","aria-label":n,onMouseDown:a=>a.preventDefault(),children:c.map(({name:a,head:d,from:u,list:h})=>Ft("div",{role:"group","aria-labelledby":`${t}-${a}`,children:[Rt("div",{className:"enrol-apply-kit-menu-head",id:`${t}-${a}`,role:"presentation",children:d}),h.map((m,p)=>Rt(Gs,{id:`${t}-${u+p}`,suggestion:m,typed:s,active:u+p===l,onChoose:()=>i(u+p)},m.key))]},a))})};import{useEffect as Gr,useState as Ur}from"react";var Us={filters:[],items:[]},Qr=({value:e,min:t,suggestions:n,onChange:r},o,s)=>{let[l,i]=Ur(!0),[c,a]=Ur(-1),d=n&&o?$r(n,e,t):Us,u=d.filters.length+d.items.length,h=l&&u>0,m=h&&c<u?c:-1;Gr(()=>{i(!0),a(-1)},[o]),Gr(()=>a(-1),[e]);let p=w=>{let N=d.filters[w],R=d.items[w-d.filters.length];a(-1),N?(e!==""&&r(""),n?.onFilter(N.key)):R&&(s(),n?.onItem?.(R.key))};return{offer:d,listed:h,active:m,typed:_e(e).length<Math.max(t,1)?"":e,show:()=>i(!0),hide:()=>{i(!1),a(-1)},choose:p,keys:w=>{u!==0&&(w.key==="ArrowDown"?(w.preventDefault(),i(!0),a(h?(m+1)%u:0)):w.key==="ArrowUp"&&h?(w.preventDefault(),a(Math.max(m-1,-1))):(w.key==="Enter"||w.key===" ")&&m>=0&&(w.preventDefault(),p(m)))}}};import{Fragment as zs,jsx as it,jsxs as jr}from"react/jsx-runtime";var Gn=({assets:e,id:t,search:n,open:r,narrow:o=!1,onOpen:s,onEscape:l,onClose:i,onLeave:c,onReturn:a,button:d,input:u})=>{let h=js(r),{offer:m,listed:p,active:w,typed:N,show:R,hide:S,choose:C,keys:I}=Qr(n,r,i);if(Qs(()=>{r&&!h.current&&u.current?.focus(),h.current=r},[r,u]),!r)return it(vt,{assets:e,icon:"search",label:n.placeholder,onClick:s,ref:d});let B=n.suggestions?{role:"combobox ","aria-autocomplete":"list","aria-expanded":p,"aria-controls":t,"aria-activedescendant":w>=0?`${t}-${w}`:void 0}:{},q=jr("span",{className:"enrol-apply-kit-search-field",onFocus:a,onBlur:F=>{F.currentTarget.contains(F.relatedTarget)||(S(),c(F.relatedTarget))},children:[n.busy&&n.value.trim().length>=n.min?it("span",{className:"enrol-apply-kit-spin","aria-hidden":"true"}):it(pe,{assets:e,name:"search"}),it("input",{ref:u,type:"search",className:"enrol-apply-kit-search-input","aria-label":n.placeholder,placeholder:o&&n.short?n.short:n.placeholder,autoComplete:"off",...B,value:n.value,onClick:R,onChange:F=>{R(),n.onChange(F.target.value)},onKeyDown:F=>{I(F),F.key==="Escape"&&(F.preventDefault(),l())}}),n.value!==""?it("button",{type:"button",className:"enrol-apply-kit-eraser","aria-label":e.strings.cleartext,"data-enrol-apply-kit-tip":e.strings.cleartext,onMouseDown:F=>F.preventDefault(),onClick:()=>{n.onChange(""),R(),u.current?.focus()},children:it(pe,{assets:e,name:"eraser"})}):null]});return jr(zs,{children:[q,p?it(Kr,{assets:e,id:t,label:n.placeholder,offer:m,itemsLabel:n.suggestions?.itemsLabel,typed:N,active:w,onChoose:C}):null]})};import{useCallback as Ys,useEffect as Js,useLayoutEffect as Zs,useRef as Xs,useState as el}from"react";import{jsx as Un,jsxs as zr}from"react/jsx-runtime";var tl=e=>{let t=e?.querySelector('[aria-checked="true"]');if(!e||!t||t.offsetWidth===0)return null;let n=window.getComputedStyle(e).direction==="rtl"?t.offsetLeft+t.offsetWidth-e.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${n}px, ${t.offsetTop}px)`}},kt=({label:e,value:t,cells:n,onChange:r})=>{let o=Xs(null),[s,l]=el(null),i=n.filter(d=>d.count!==0||d.value===t),c=i.some(d=>d.value===t)?t:i[0]?.value,a=Ys(()=>{let d=tl(o.current);l(u=>JSON.stringify(u)===JSON.stringify(d)?u:d)},[]);return Zs(a),Js(()=>{if(!o.current||typeof ResizeObserver>"u")return;let d=new ResizeObserver(a);return d.observe(o.current),()=>d.disconnect()},[a]),zr("div",{className:"enrol-apply-kit-root enrol-apply-kit-seg"+(s?" enrol-apply-kit-seg--thumb":""),role:"radiogroup","aria-label":e,ref:o,onKeyDown:d=>on(d,u=>r(i[u].value)),children:[s?Un("span",{className:"enrol-apply-kit-seg-thumb","aria-hidden":"true",style:s}):null,i.map(d=>zr("button",{type:"button",className:"enrol-apply-kit-seg-cell",role:"radio","aria-checked":d.value===t,tabIndex:d.value===c?0:-1,onClick:()=>r(d.value),children:[Un("span",{children:d.label})," ",Un(Je,{value:d.count})]},d.value))]})};import{useCallback as Yr,useEffect as nl,useState as rl}from"react";var Jr=(e,t)=>{let[n,r]=rl(null),o=n===null?null:`${e}-${n}`,s=Yr(()=>o===null?null:t.current?.querySelector(`[aria-controls="${CSS.escape(o)}"]`)??null,[o,t]),l=Yr(()=>{s()?.focus(),r(null)},[s]);return nl(()=>{if(o===null)return;let i=a=>{let d=a.target;!document.getElementById(o)?.contains(d)&&!s()?.contains(d)&&r(null)},c=a=>{a.key==="Escape"&&!a.defaultPrevented&&(a.preventDefault(),l())};return document.addEventListener("pointerdown",i,!0),document.addEventListener("focusin",i,!0),document.addEventListener("keydown",c),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("focusin",i,!0),document.removeEventListener("keydown",c)}},[o,s,l]),{layer:n,setLayer:r,closeLayer:l}};import{useCallback as eo,useEffect as zn,useRef as Yn,useState as ll}from"react";import{useCallback as Xr,useEffect as ol,useRef as Qn}from"react";var Zr=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};var sl=400,jn=e=>{let t=Qn(!1),n=Qn(null),r=Qn(null),o=Xr(()=>{n.current=null,r.current?.(),r.current=null},[]),s=Xr(l=>{if(!t.current){l();return}n.current=l,r.current??=Zr(e)},[e]);return ol(()=>{let l=0,i=()=>{window.clearTimeout(l),t.current=!1,n.current?.(),o()},c=()=>{window.clearTimeout(l),t.current=!0},a=()=>{window.clearTimeout(l),l=window.setTimeout(i,sl)},d=u=>{u.key==="Tab"&&i()};return document.addEventListener("pointerdown",c,!0),document.addEventListener("pointerup",a,!0),document.addEventListener("click",i,!0),document.addEventListener("contextmenu",i,!0),document.addEventListener("pointercancel",i,!0),document.addEventListener("keydown",d,!0),()=>{document.removeEventListener("pointerdown",c,!0),document.removeEventListener("pointerup",a,!0),document.removeEventListener("click",i,!0),document.removeEventListener("contextmenu",i,!0),document.removeEventListener("pointercancel",i,!0),document.removeEventListener("keydown",d,!0),window.clearTimeout(l),t.current=!1,o()}},[o]),{afterPress:s,forget:o}};var al=e=>{let t=e?.getBoundingClientRect();return t!==void 0&&t.width>0&&t.bottom>0&&t.top<window.innerHeight},il=()=>{let e=document.activeElement;return e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))},to=(e,t,n)=>{let r=Yn(null),o=Yn(null),s=Yn(!1),[l,i]=ll(!1),{afterPress:c,forget:a}=jn("enrol-apply-kit-fold"),d=t!==void 0,u=d&&l,h=eo(()=>c(()=>i(!1)),[c]),m=eo(()=>{a(),n(),i(!0),o.current?.focus()},[a,n]),p=()=>{a(),s.current=!0,i(!1)},w=()=>{a(),i(!1)};return zn(()=>{s.current&&(s.current=!1,r.current?.focus())},[l]),zn(()=>{if(!d)return;let S=C=>{C.key!=="/"||C.ctrlKey||C.metaKey||C.altKey||C.defaultPrevented||il()||!al(e.current)||(C.preventDefault(),m())};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[d,m,e]),zn(()=>{if(!u)return;let S=C=>{e.current?.contains(C.target)||h()};return document.addEventListener("pointerdown",S,!0),()=>document.removeEventListener("pointerdown",S,!0)},[u,h,e]),{searching:u,openSearch:m,closeSearch:p,dropSearch:w,leaveSearch:S=>{(t===""||S!==null&&!e.current?.contains(S))&&h()},keepSearch:a,escape:S=>{S.key==="Escape"&&!S.defaultPrevented&&u&&(S.preventDefault(),p())},button:r,input:o}};import{Fragment as vl,jsx as xe,jsxs as an}from"react/jsx-runtime";var ml=576,fl=(e,t)=>{let[n,r]=dl(!1);return ul(()=>{let o=e.current;if(t!==void 0||!o)return;let s=()=>{let i=o.getBoundingClientRect().width;i>0&&r(i<ml)};if(s(),typeof ResizeObserver>"u")return;let l=new ResizeObserver(s);return l.observe(o),()=>l.disconnect()},[e,t]),t??n},gl=({assets:e,count:t,words:n,narrow:r})=>{let{total:o,text:s,spoken:l}=t,i=o===1&&n.thingsOne?n.thingsOne:n.things,c=s??(o===null?"":W(e.strings.count,{count:y(o),things:i})),a=r&&s===void 0&&o!==null?y(o):c,d=l??c;return xe("span",{className:"enrol-apply-kit-bar-count","data-region":"enrol-apply-kit-total","aria-live":"polite",children:a===d?a:an(vl,{children:[xe("span",{"aria-hidden":"true",children:a}),xe("span",{className:"visually-hidden",children:d})]})})},hl=({assets:e,facets:t=[],values:n,onFacets:r,extraChips:o=[]})=>[...t.flatMap(s=>(n[s.key]??[]).map(l=>({key:JSON.stringify([s.key,l]),text:W(e.strings.facetchip,{facet:s.label,value:s.options.find(i=>i.value===l)?.label??l}),onRemove:()=>r(qn(n,s.key,n[s.key].filter(i=>i!==l)))}))),...o.map(s=>({...s,key:`extra-${s.key}`}))],yl=({assets:e,favourites:t})=>t?.pressed?[{key:"favourites",text:e.strings.favourites,onRemove:t.onToggle}]:[],wl=({assets:e,search:t})=>{let n=t?.value.trim()??"";return t&&n!==""&&n.length>=t.min?[{key:"search",text:k(e.strings.searchchip,n),onRemove:()=>t.onChange("")}]:[]},Ct=e=>{let{id:t,assets:n,count:r,onFacets:o,scope:s,favourites:l,facets:i=[],search:c}=e,a=no(null),d=no(null),u=fl(a,e.narrow),h=Jr(t,a),{layer:m,setLayer:p,closeLayer:w}=h,{searching:N,openSearch:R,closeSearch:S,dropSearch:C,leaveSearch:I,keepSearch:B,escape:q,button:F,input:G}=to(a,c?.value,cl(()=>p(null),[p])),re=hl(e),z=[...yl(e),...re,...N?[]:wl(e)],ce=i.length>0||!!e.panelNote,ee=u&&m==="filters",v=ce?xe(Kn,{assets:n,id:`${t}-filters`,open:m==="filters",sheet:ee,facets:i,values:e.values,total:r.total,note:e.panelNote,onChange:o,onClear:()=>e.onClearFilters?e.onClearFilters():o({}),onShow:w}):null;return an("div",{className:"enrol-apply-kit-bar"+(u?" enrol-apply-kit-bar--narrow":"")+(N?" enrol-apply-kit-bar--searching":""),id:t,"data-region":"enrol-apply-kit-bar",role:"group","aria-label":e.label,ref:a,onKeyDown:m===null?q:void 0,children:[s?xe(kt,{...s}):null,xe("span",{className:"enrol-apply-kit-bar-spacer"}),an("div",{className:"enrol-apply-kit-bar-controls",children:[an("div",{className:"enrol-apply-kit-bar-cluster",children:[xe(gl,{assets:n,count:r,words:e.words,narrow:u}),xe(Fr,{id:t,assets:n,favourites:l,organise:e.organise,columns:e.columns,view:e.view,downloads:e.downloads??[],downloadsHeld:e.downloadsHeld??!1,inforce:ce?re.length:null,filters:d,...h})]}),c?xe("div",{className:"enrol-apply-kit-capsule enrol-apply-kit-search",children:xe(Gn,{assets:n,id:`${t}-suggestions`,search:c,open:N,narrow:u,onOpen:R,onEscape:S,onClose:C,onLeave:I,onReturn:B,button:F,input:G})}):null,ee?pl(v,a.current?.closest(".modal, dialog")??document.body):v]}),xe(In,{assets:n,chips:z,onClearAll:e.onClearAll,aside:e.aside,fallback:()=>F.current??G.current??d.current})]})};import{createRoot as Ic}from"react-dom/client";import{jsx as $c}from"react/jsx-runtime";var Ve=(e,t)=>{let n=Math.max(0,t);if(n<3600)return k(e.waitminutes,y(Math.max(1,Math.round(n/60))));if(n<86400)return k(e.waithours,y(Math.round(n/3600)));let r=Math.floor(n/86400),o=Math.round((n-r*86400)/3600);return o===24&&(r++,o=0),o>0&&r<10?W(e.waitdayshours,{days:y(r),hours:y(o)}):k(e.waitdays,y(r))},cn=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as $e,jsxs as Jn}from"react/jsx-runtime";var Rl=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),Nt=({labels:e,page:t,perpage:n,perpages:r,total:o,shown:s,narrow:l,onPage:i,onPerpage:c})=>{let a=bl(),d=Math.max(1,Math.ceil(o/n)),u=t+1,h=o>0?t*n+1:0,m=o>0?h+s-1:0,p=[];if(l)p=[$e("span",{className:"enrol_apply-rview-pager-gap",children:W(e.pageof,{page:y(u),pages:y(d)})},"of")];else{let w=Rl(u,d);w.forEach((N,R)=>{R>0&&N-w[R-1]>1&&p.push($e("span",{className:"enrol_apply-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${N}`)),p.push($e("button",{type:"button","aria-current":N===u?"page":void 0,onClick:()=>i(N-1),children:y(N)},N))})}return Jn("div",{className:"enrol_apply-rview-foot",children:[$e("span",{className:"enrol_apply-rview-num","data-region":"enrol_apply-range",children:W(e.range,{from:y(h),to:y(m),total:y(o)})}),d>1?Jn("nav",{className:"enrol_apply-rview-pager","aria-label":e.pages,children:[$e("button",{type:"button",disabled:u===1,onClick:()=>i(t-1),children:e.previous}),p,$e("button",{type:"button",disabled:u===d,onClick:()=>i(t+1),children:e.next})]}):null,Jn("span",{className:"enrol_apply-rview-perpage",children:[$e("label",{htmlFor:a,children:e.perpage}),$e("select",{id:a,className:"form-select form-select-sm",value:n,onChange:w=>c(Number(w.target.value)),children:r.map(w=>$e("option",{value:w,children:y(w)},w))})]})]})};var se=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as _l}from"react";import{useEffect as kl,useRef as dn}from"react";var St=(e,t,n,r,o)=>({defaultWidth:s=>e[s]??t,minimumWidth:s=>n[s]??r,maximum:o}),Me=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{Fragment as El,jsx as T,jsxs as Fe}from"react/jsx-runtime";var un=16,Cl={ascending:"\u25B2",descending:"\u25BC",none:""},Nl=(e,t)=>e?t==="asc"?"ascending":"descending":"none",ro=(e,t,n)=>t===e.length-1?void 0:{width:`${n}px`},Sl=({selection:e,rows:t})=>{let n=dn(null),r=t.filter(l=>!e.locked.has(l.id)),o=r.filter(l=>e.selected.has(l.id)).length,s=r.length>0&&o===r.length;return kl(()=>{n.current&&(n.current.indeterminate=o>0&&!s)},[o,s]),Fe("label",{className:"enrol_apply-rview-pickwrap",children:[T("input",{ref:n,type:"checkbox",className:"enrol_apply-rview-pick",checked:s,disabled:r.length===0,onChange:l=>e.onSelectPage(l.target.checked)}),T("span",{className:"visually-hidden",children:e.pagelabel})]})},Zn=({selection:e,row:t})=>e.locked.has(t.id)?T("span",{className:"enrol_apply-rview-pickwrap enrol_apply-rview-pick--none"}):Fe("label",{className:"enrol_apply-rview-pickwrap",children:[T("input",{type:"checkbox",className:"enrol_apply-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),T("span",{className:"visually-hidden",children:e.label(t)})]}),Et=({labels:e,columns:t,lead:n,rows:r,widths:o,sizing:s,sort:l,direction:i,selection:c,renderLead:a,renderCell:d,onSort:u,onWidth:h,onWidthCommit:m})=>{let p=dn(null),w=dn(null),N=dn(null),R=Nr(p,w),S=t.reduce((v,b)=>v+Me(s,o,b.key),0),C=t[t.length-1]?.key,I=v=>{v.currentTarget.classList.toggle("is-scrolled",v.currentTarget.scrollLeft>0)},B=(v,b)=>{let L=w.current?.querySelector(`col[data-col="${CSS.escape(v)}"]`);!L||!w.current||(v!==C&&(L.style.width=`${b}px`),w.current.style.width=`${S-Me(s,o,v)+b}px`)},q=(v,b)=>Math.round(Math.min(s.maximum,Math.max(s.minimumWidth(v),b))),F=v=>v===C&&p.current?Math.max(0,p.current.clientWidth-S):0,G=(v,b,L,V)=>L>0&&(V<0||b+L>=s.maximum)||V===0?b:q(v,b+L+V),re=(v,b)=>{if(v.button!==0)return;v.preventDefault(),v.currentTarget.setPointerCapture(v.pointerId),v.currentTarget.classList.add("is-active");let L=Me(s,o,b);N.current={key:b,x:v.clientX,width:L,now:L,spare:F(b)}},z=v=>{let b=N.current;if(!b)return;let L=document.documentElement.dir==="rtl",V=(v.clientX-b.x)*(L?-1:1),Y=G(b.key,b.width,b.spare,V);Y!==b.now&&(B(b.key,Y),b.now=Y)},ce=v=>{let b=N.current;N.current=null,v.currentTarget.classList.remove("is-active"),b&&b.now!==b.width&&h(b.key,b.now)},ee=(v,b)=>{let L=document.documentElement.dir==="rtl",V=0;if(v.key==="ArrowRight")V=L?-un:un;else if(v.key==="ArrowLeft")V=L?un:-un;else if(v.key==="Home"){v.preventDefault(),h(b,null,!0);return}if(V===0)return;v.preventDefault();let Y=G(b,Me(s,o,b),F(b),V);Y!==Me(s,o,b)&&h(b,Y,!0)};return Fe(El,{children:[T("div",{className:"enrol_apply-rview-gridframe",ref:p,tabIndex:0,role:"region","aria-label":R?e.grid:e.caption,onScroll:I,children:Fe("table",{className:"enrol_apply-rview-grid",ref:w,style:{width:`${S}px`},children:[T("caption",{className:"visually-hidden",children:e.caption}),T("colgroup",{children:t.map((v,b)=>T("col",{"data-col":v.key,style:ro(t,b,Me(s,o,v.key))},v.key))}),T("thead",{children:T("tr",{children:t.map(v=>{let b=Nl(l===v.key,i),L=T("span",{className:"enrol_apply-rview-th-title",children:v.title}),V=v.sortable?Fe("button",{type:"button",className:"enrol_apply-rview-sortbtn",onClick:()=>u(v.key),children:[L,T("span",{className:"enrol_apply-rview-arrow","aria-hidden":"true",children:Cl[b]})]}):T("span",{className:"enrol_apply-rview-plain",children:L});return Fe("th",{scope:"col",className:v.key===n?"enrol_apply-rview-fixed":void 0,"aria-sort":v.sortable?b:void 0,title:v.title,"data-column":v.key,children:[c&&v.key===n?Fe("div",{className:"enrol_apply-rview-lead",children:[T(Sl,{selection:c,rows:r}),V]}):V,T("span",{className:"enrol_apply-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":k(e.resize,v.title),"aria-valuemin":s.minimumWidth(v.key),"aria-valuemax":s.maximum,"aria-valuenow":Me(s,o,v.key),tabIndex:0,onPointerDown:Y=>re(Y,v.key),onPointerMove:z,onPointerUp:ce,onPointerCancel:ce,onDoubleClick:()=>{Me(s,o,v.key)!==s.defaultWidth(v.key)&&h(v.key,null)},onKeyDown:Y=>ee(Y,v.key),onBlur:m})]},v.key)})})}),T("tbody",{children:r.map(v=>T("tr",{"data-record":v.id,className:c?.selected.has(v.id)?"enrol_apply-rview-row--selected":void 0,children:t.map(b=>b.key===n?T("th",{scope:"row",className:"enrol_apply-rview-fixed",children:c?Fe("div",{className:"enrol_apply-rview-lead",children:[T(Zn,{selection:c,row:v}),a(v,b)]}):a(v,b)},b.key):T("td",{children:d(v,b)},b.key))},v.id))})]})}),Fe("p",{className:"enrol_apply-rview-hint",children:[R?`${e.scrollhint} `:null,e.resizehint]})]})},oo=({columns:e,lead:t,widths:n,sizing:r})=>{let o=e.reduce((l,i)=>l+Me(r,n,i.key),0),s=["enrol_apply-rview-skb--w80","enrol_apply-rview-skb--w60","enrol_apply-rview-skb--w40"];return T("div",{className:"enrol_apply-rview-gridframe","aria-hidden":"true",children:Fe("table",{className:"enrol_apply-rview-grid",style:{width:`${o}px`},children:[T("colgroup",{children:e.map((l,i)=>T("col",{style:ro(e,i,Me(r,n,l.key))},l.key))}),T("thead",{children:T("tr",{children:e.map(l=>T("th",{className:l.key===t?"enrol_apply-rview-fixed":void 0,children:T("span",{className:"enrol_apply-rview-plain",children:T("span",{className:"enrol_apply-rview-th-title",children:l.title})})},l.key))})}),T("tbody",{children:Array.from({length:8},(l,i)=>T("tr",{className:"enrol_apply-rview-sk",children:e.map((c,a)=>T("td",{className:c.key===t?"enrol_apply-rview-fixed":void 0,children:T("span",{className:"enrol_apply-rview-skb "+s[(i+a)%3]})},c.key))},i))})]})})};import{jsx as be,jsxs as Bt}from"react/jsx-runtime";var xl=({labels:e,row:t,single:n,selection:r,renderCard:o})=>{let[s,l]=_l(!1),i=o(t),c=!n||s,a=r?.selected.has(t.id)??!1;return Bt("article",{className:"enrol_apply-rview-card"+(a?" enrol_apply-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Bt("div",{className:"enrol_apply-rview-card-l1",children:[r?be(Zn,{selection:r,row:t}):null,i.head]}),i.lines,i.fields.length>0?Bt("div",{className:"enrol_apply-rview-card-more",children:[n?be("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":s,onClick:()=>l(!s),children:s?e.less:e.more}):null,c?be("dl",{className:"enrol_apply-rview-card-list",children:i.fields.map(d=>Bt("div",{className:"enrol_apply-rview-card-item",children:[be("dt",{children:d.title}),be("dd",{children:d.content})]},d.key))}):null]}):null]})},_t=({labels:e,rows:t,single:n,selection:r,renderCard:o})=>be("div",{className:"enrol_apply-rview-cards"+(n?" enrol_apply-rview-cards--single":""),role:"list",children:t.map(s=>be(xl,{labels:e,row:s,single:n,selection:r,renderCard:o},s.id))}),so=({single:e})=>be("div",{className:"enrol_apply-rview-cards"+(e?" enrol_apply-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Bt("div",{className:"enrol_apply-rview-card enrol_apply-rview-sk",children:[be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"}),be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),be("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"})]},n))});import{Fragment as lo,jsx as We,jsxs as xt}from"react/jsx-runtime";var Dt=({labels:e,onRetry:t})=>xt("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",We("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:t,children:e.retry})]}),Ml=({labels:e,loaded:t,error:n,total:r,filtered:o,cards:s,narrow:l,skeleton:i,children:c,onRetry:a})=>{let d=We(Dt,{labels:e,onRetry:a});return n&&(!t||r===0)?d:t?r===0?xt("div",{className:"enrol_apply-rview-empty",children:[We("p",{className:"enrol_apply-rview-empty-title",children:o?e.nomatch:e.empty}),o?We("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]}):xt("div",{className:"enrol_apply-rview-dim",children:[n?d:null,c]}):xt(lo,{children:[s?We(so,{single:l}):We(oo,{...i}),We("span",{className:"visually-hidden",role:"status",children:e.loading})]})},Mt=e=>xt(lo,{children:[xt("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?We("div",{className:"enrol_apply-rview-progress"}):null,We(Ml,{...e})]}),e.dock??null]});var Pl="table",Pe="methods",Xn="enrolApplyQueue",Ll=e=>e.sort===""?!0:e.show===Pe?e.sort==="awaiting"&&e.direction==="desc":e.sort==="wait"&&e.direction==="asc",Tl=(e,t,n)=>{let r=[];return t.scope!=="all"&&r.push(["status",String(t.scope==="pending"?e.statuses.pending:e.statuses.deferred)]),t.search!==""&&r.push(["search",t.search]),Object.keys(t.filters).sort().forEach(o=>{t.filters[o]!==""&&r.push([o,t.filters[o]])}),n?(t.show===Pe&&r.push(["show",Pe]),Ll(t)||r.push(["sort",t.sort],["dir",t.direction]),t.page>0&&r.push(["page",String(t.page)]),t.perpage!==e.perpage&&r.push(["perpage",String(t.perpage)])):r.push(["view",Pl]),r},It=(e,t,n)=>{let r=new URL(e.pageurl,window.location.href);return Tl(e,t,n).forEach(([o,s])=>r.searchParams.set(o,s)),r.toString()},ao=e=>({scope:e.initial.scope,search:e.initial.search,filters:Object.fromEntries(e.initial.filters.map(t=>[t.name,t.value])),sort:e.initial.sort,direction:e.initial.direction,page:e.initial.page,perpage:e.initial.perpage,show:e.methods!==null?e.initial.show:""}),pn=(e,t,n)=>{let r=It(e,t,!0),o={[Xn]:t};try{n&&r!==window.location.href?window.history.pushState(o,"",r):window.history.replaceState(o,"",r)}catch{}document.querySelectorAll('[data-enrol-apply-queue="tablelink"]').forEach(s=>{s.href=It(e,t,!1)})},io=e=>{if(e===null||typeof e!="object"||!(Xn in e))return null;let t=e[Xn];return{...t,show:t.show??""}};var mn=e=>Object.fromEntries(e.filter(([,t])=>t!=="").map(([t,n])=>[t,[n]])),fn=(e,t)=>[...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,t[n]?.[0]??""]).filter(([n,r])=>r!==(e[n]?.[0]??"")),gn=(e,t)=>({catalogue:e.columns.map(n=>({key:n.key,label:n.title,fixed:n.fixed})),shown:e.columns.filter(n=>n.fixed||n.active).map(n=>n.key),sets:e.presets.map(n=>({name:n.name,label:t(n.name),active:n.active})),isDefault:e.usedefault,hasWidths:e.haswidths,onChange:n=>e.columns.filter(r=>!r.fixed&&r.active!==n.includes(r.key)).forEach(r=>e.onColumn(r.key,!r.active)),onSet:n=>e.presets.filter(r=>r.name===n).forEach(r=>e.onPreset(r)),onDefault:e.onDefaultColumns,onResetWidths:e.onResetWidths}),hn=(e,t,n,r)=>({value:e,automatic:!0,choices:[{value:"table"},{value:"cards"},...t.map(o=>({...o,separated:!0}))],links:[n],onChange:r});import{Fragment as Hl,jsx as er,jsxs as Vl}from"react/jsx-runtime";var Ht="all",Pt="group",Al=(e,t)=>{switch(t){case"everything":return e.preseteverything;case"glance":return e.presetglance;case"answers":return e.presetanswers;default:return t}},co=(e,t)=>{switch(t){case"course":return{label:e.searchcourses,nomatch:e.nocoursematch};case"category":return{label:e.searchcategories,nomatch:e.nocategorymatch};default:return{label:e.searchgroups,nomatch:e.nogroupmatch}}},Ol=(e,t)=>t.omitted<=0?"":k(t.name==="category"?e.omittedcategories:e.omittedcourses,y(t.omitted)),Fl=(e,t)=>[...t.facets.map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:co(e,n.name),note:Ol(e,n),total:n.options.length+Math.max(0,n.omitted)})),...t.fieldfilters.filter(n=>n.control==="select").map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:co(e,"")}))],Bl=(e,t,n)=>n.map(r=>{let o=e.filters[r.key]??"",s=r.options.some(l=>l.value===o)||t.filters.some(l=>l.name===r.key&&l.value===o);return[r.key,s&&!(r.key===Pt&&o===Ht)?o:""]}),Dl=(e,t,n)=>n==="appliedfrom"?e.appliedfrom:n==="appliedto"?e.appliedto:t.fieldfilters.find(r=>r.name===n)?.title??n,Il=({labels:e,rows:t,methods:n,narrow:r})=>{let o=t===null?null:t.total;if(n===void 0)return{total:o};if(n===null)return{total:o,text:""};let s=ln(e,"methods",n);return{total:o,text:r?y(n):s,spoken:s}},uo=e=>{let{labels:t,assets:n,rows:r,query:o}=e,s=e.methods!==void 0,l=r===null?[]:Fl(t,r),i=r===null?{}:mn(Bl(o,r,l)),c=r===null?[]:r.filters.filter(a=>!l.some(d=>d.key===a.name)).map(a=>({key:a.name,text:W(n.strings.facetchip,{facet:Dl(t,r,a.name),value:a.value}),onRemove:()=>e.onFilter(a.name,"")}));return er(Ct,{id:"enrol_apply-queuebar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:Il(e),scope:{label:t.scope,value:o.scope,cells:[{value:"all",label:t.all},{value:"pending",label:t.pending},{value:"deferred",label:t.deferred}],onChange:e.onScope},facets:l,values:i,onFacets:a=>fn(i,a).forEach(([d,u])=>e.onFilter(d,u)),panelNote:Vl(Hl,{children:[t.morefiltershelp," ",er("a",{href:e.tableurl,children:t.morefilters})]}),extraChips:c,aside:e.reporturl!==""?er("a",{className:"enrol_apply-qview-tolink",href:e.reporturl,children:t.openreport}):null,columns:s?void 0:gn(e,a=>Al(t,a)),view:hn(s?o.show:e.view,e.extraViews,{label:t.coretable,href:e.tableurl},e.onView),search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{memo as $l}from"react";import{Fragment as ql,jsx as tr}from"react/jsx-runtime";var po=(e,t)=>t?e.split(`
`).map(n=>n.trim()).filter(n=>n!==""):[e],Wl=({html:e,name:t,title:n,decorative:r=!1,block:o=!1})=>tr(o?"div":"span",{className:t,title:n,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:e}}),me=$l(Wl),yn=({parts:e})=>tr(ql,{children:e.map((t,n)=>tr(me,{name:n===0?"enrol_apply-rview-c":"enrol_apply-rview-sub",title:cn(t),html:t},n))});import{Fragment as ea,jsx as H,jsxs as Lt}from"react/jsx-runtime";var Kl={applicant:320,course:240,wait:150,group:180,comment:260,details:260,history:130},Gl=180,Ul={applicant:200},Ql=80,jl=800,wn=St(Kl,Gl,Ul,Ql,jl),zl={deferred:"enrol_apply-status--warning",key:"enrol_apply-status--info",appliedbefore:"enrol_apply-status--neutral",own:"enrol_apply-status--neutral",deciding:"enrol_apply-status--warning",full:"enrol_apply-status--neutral"},ct=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",nr=({html:e})=>H(yn,{parts:[e]}),mo=({tag:e})=>{let t=zl[e.kind]??"enrol_apply-status--neutral",n=e.title!==""&&e.title!==e.text;return Lt("span",{className:"enrol_apply-status "+t,title:n?e.title:void 0,children:[e.text,n?H("span",{className:"visually-hidden",children:" "+e.title}):null]})},Yl=({row:e})=>e.applicant.profileurl===""?H("span",{className:"enrol_apply-qview-name",children:e.applicant.fullname}):H("a",{className:"enrol_apply-qview-name",href:e.applicant.profileurl,children:e.applicant.fullname}),Jl=({labels:e,row:t})=>H("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,"aria-label":k(e.reviewapplicant,t.applicant.fullname),children:e.review}),Zl=({row:e})=>Lt(ea,{children:[H(me,{decorative:!0,name:"enrol_apply-qview-picture",html:e.applicant.picture}),Lt("div",{className:"enrol_apply-qview-whotext",children:[H("span",{className:"enrol_apply-rview-c",children:H(Yl,{row:e})}),e.applicant.identity.map(t=>H("span",{className:"enrol_apply-rview-sub",title:t.value,children:t.value},t.name)),e.applicant.tags.length>0?H("span",{className:"enrol_apply-qview-tags",children:e.applicant.tags.map(t=>H(mo,{tag:t},t.kind))}):null]})]}),rr=({labels:e,row:t})=>Lt("div",{className:"enrol_apply-qview-who",children:[H(Zl,{row:t}),H(Jl,{labels:e,row:t})]}),or=({labels:e,row:t})=>{let n=[];return t.method.deciding&&n.push({kind:"deciding",text:e.grantsdeciding,title:""}),t.method.full&&n.push({kind:"full",text:e.methodfull,title:e.methodfullwarn}),n.length===0?null:H("span",{className:"enrol_apply-qview-tags",children:n.map(r=>H(mo,{tag:r},r.kind))})},Xl=({row:e})=>e.method.queueurl===""?H("span",{children:e.method.name}):H("a",{href:e.method.queueurl,children:e.method.name}),Vt=({labels:e,row:t})=>Lt("div",{className:"enrol_apply-qview-course",children:[H("span",{className:"enrol_apply-rview-c",title:t.course.name,children:t.course.url===""?H("span",{className:"enrol_apply-qview-coursename",children:t.course.name}):H("a",{className:"enrol_apply-qview-coursename",href:t.course.url,children:t.course.name})}),Lt("div",{className:"enrol_apply-qview-methodline",children:[H("span",{className:"enrol_apply-rview-sub",title:t.method.name,children:H(Xl,{row:t})}),H(or,{labels:e,row:t})]})]});var Ze=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},fo=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Ze(t,"sesskey",e.sesskey),Ze(t,"formaction",e.decision),e.userenrolments.forEach(n=>Ze(t,"userenrolments[]",String(n))),Ze(t,"outcomemessage",e.messages===null?e.message:""),Object.entries(e.messages??{}).forEach(([n,r])=>Ze(t,`outcomemessages[${n}]`,r)),Ze(t,"decisionnote",e.note),e.decision==="confirm"&&e.messages===null&&(e.groups?.forEach(n=>Ze(t,"groups[]",String(n))),e.roleid!==null&&Ze(t,"roleid",String(e.roleid))),document.body.appendChild(t),t.submit()};var go=(e,t)=>{let n=t.decision!==null&&e!==null&&e.candecide;return{decides:n,notingroup:!!e?.notingroup,narrowed:!!e?.narrowed,viewonly:e!==null&&!n,groupdefault:e?.groupdefault??"",allcolumns:e?.columns??[],usedefault:e?.preference.usedefault??!0,presets:e?.presets??[],total:e?.total??0,list:(e?.rows??[]).map(r=>({...r,id:r.userenrolmentid}))}},ho=(e,t,n,r)=>{let{list:o,decides:s}=n,l=new Set(o.filter(h=>!h.selectable).map(h=>h.id)),i=o.filter(h=>e.has(h.id)),c=(h,m)=>t(p=>{let w=new Set(p);return m&&!l.has(h)?w.add(h):w.delete(h),w}),a=h=>t(()=>h?new Set(o.filter(m=>!l.has(m.id)).map(m=>m.id)):new Set),u=s?{selected:e,locked:l,label:h=>k(r.selectapplicant,h.applicant.fullname),pagelabel:r.selectpage,onSelect:c,onSelectPage:a}:void 0;return{locked:l,chosen:i,selection:u}};import{useCallback as oa,useEffect as sa,useRef as lr,useState as bn}from"react";import{fetchOne as vn}from"@moodle/lms/core/ajax";var yo=(e,t)=>vn({methodname:"enrol_apply_queue_rows",args:{enrolid:e,scope:t.scope,search:t.search,filters:Object.entries(t.filters).map(([n,r])=>({name:n,value:r})),page:t.page,perpage:t.perpage,sort:t.sort,direction:t.direction}}),wo=e=>vn({methodname:"enrol_apply_queue_methods",args:{scope:e.scope,search:e.search,filters:Object.entries(e.filters).map(([t,n])=>({name:t,value:n})),page:e.page,perpage:e.perpage,sort:e.sort,direction:e.direction}}),vo=e=>vn({methodname:"enrol_apply_queue_summary",args:{enrolid:e}}),bo=(e,t)=>vn({methodname:"enrol_apply_set_queue_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}});import{Fragment as Co,jsx as K,jsxs as dt}from"react/jsx-runtime";var ta={method:4,site:4,mentees:2},$t=(e,t)=>Math.min(100,Math.max(0,Math.round(e*100/t))),ut=({label:e,value:t,sub:n,meter:r,warn:o})=>dt("div",{className:"enrol_apply-rview-tile"+(o?" enrol_apply-rview-tile--warn":""),role:"listitem",children:[K("div",{className:"enrol_apply-rview-tile-label",children:e}),K("div",{className:"enrol_apply-rview-tile-value",children:t}),r!==null?K("span",{className:"enrol_apply-qview-meter"+(o?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:K("span",{style:{width:`${r}%`}})}):null,n!==""?K("div",{className:"enrol_apply-rview-tile-sub",children:n}):null]}),sr=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.DateTimeFormat(t,{dateStyle:"short"}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleDateString()}},Ro=({labels:e,summary:t})=>{let n=t.awaiting>0?k(e.oldest,Ve(e,t.oldestwait)):"",r=t.late>0?k(e.late,y(t.late)):"";return K(ut,{label:e.awaiting,value:y(t.awaiting),sub:[n,r].filter(o=>o!=="").join(" \xB7 "),meter:null,warn:t.late>0})},na=({labels:e,summary:t})=>dt("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[K(Ro,{labels:e,summary:t}),K(ut,{label:e.deferred,value:y(t.deferred),sub:t.awaiting>0?k(e.deferredshare,y($t(t.deferred,t.awaiting))):"",meter:null,warn:!1}),t.sitefigures?dt(Co,{children:[K(ut,{label:e.courses,value:y(t.courses),sub:t.methods===1?e.methods_one:k(e.methods,y(t.methods)),meter:null,warn:!1}),K(ut,{label:e.methodsfull,value:y(t.methodsfull),sub:e.methodsfullsub,meter:null,warn:t.methodsfull>0})]}):null]}),ra=({labels:e,summary:t})=>{let n=t.narrowed?e.methodnote:"";return dt("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[t.places>0?K(ut,{label:e.placestaken,value:W(e.ofmany,{taken:y(t.placestaken),total:y(t.places)}),sub:n,meter:$t(t.placestaken,t.places),warn:t.placestaken>=t.places}):null,t.applicantlimit>0?K(ut,{label:e.held,value:W(e.ofmany,{taken:y(t.applicants),total:y(t.applicantlimit)}),sub:n,meter:$t(t.applicants,t.applicantlimit),warn:t.applicants*5>=t.applicantlimit*4}):null,K(Ro,{labels:e,summary:t}),K(ut,{label:e.status,value:t.open?e.open:e.closed,sub:t.open&&t.closes>0?k(e.closes,sr(t.closes)):"",meter:null,warn:!1})]})},ko=({labels:e,kind:t,summary:n,error:r,onRetry:o})=>{let s=r?K(Dt,{labels:e,onRetry:o}):null;return n===null&&s?s:n===null?dt("div",{className:"enrol_apply-rview-band","aria-busy":"true",children:[Array.from({length:ta[t]},(l,i)=>dt("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[K("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),K("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"})]},i)),K("span",{className:"visually-hidden",role:"status",children:e.loadsummary})]}):dt(Co,{children:[s,t==="method"?K(ra,{labels:e,summary:n}):K(na,{labels:e,summary:n})]})};import{Fragment as ar,jsx as A,jsxs as Xe}from"react/jsx-runtime";var la={course:300,awaiting:170,deferred:120,oldest:150,places:220,status:190,queue:170},No=St(la,150,{course:160},80,800),So={course:"asc",awaiting:"desc",oldest:"asc"},aa=e=>[["course",e.coursemethod],["awaiting",e.awaiting],["deferred",e.deferred],["oldest",e.oldestwait],["places",e.placestaken],["status",e.status],["queue",e.queue]].map(([t,n])=>({key:t,title:n,sortable:t in So,default:!0,active:!0,fixed:t==="course"})),Eo=e=>{let[t,n]=bn(null),[r,o]=bn(!1),[s,l]=bn(!1),i=lr(0),c=lr(null),a=lr(e);a.current=e;let d=oa(u=>{let h=++i.current;c.current||(c.current=se("enrol_apply/queue:methods")),o(!0),wo(u).then(m=>{h===i.current&&(m.page!==u.page&&a.current(m.page),n(m),l(!1),o(!1))}).catch(()=>{h===i.current&&(l(!0),o(!1))})},[]);return sa(()=>{!r&&c.current&&(c.current(),c.current=null)},[r,t,s]),{answer:t,loading:r,error:s,load:d}},_o=(e,t)=>e!==null&&e.sort===t?e.direction==="asc"?"desc":"asc":So[t]??"asc",ia=({labels:e,row:t})=>t.capacityknown?t.places<=0?A("span",{className:"enrol_apply-rview-c",children:k(e.takennolimit,y(t.placestaken))}):Xe(ar,{children:[A("span",{className:"enrol_apply-rview-c",children:W(e.ofmany,{taken:y(t.placestaken),total:y(t.places)})}),A("span",{className:"enrol_apply-qview-meter"+(t.placesfull?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:A("span",{style:{width:`${$t(t.placestaken,t.places)}%`}})})]}):Xe("span",{className:"enrol_apply-rview-c",children:[A("span",{"aria-hidden":"true",children:"\u2013"}),A("span",{className:"visually-hidden",children:e.capacityhidden})]}),ca=({labels:e,row:t})=>t.capacityknown?t.placesfull||t.limitreached?Xe("span",{className:"enrol_apply-status enrol_apply-status--neutral",title:e.methodfullwarn,children:[e.methodfull,A("span",{className:"visually-hidden",children:" "+e.methodfullwarn})]}):t.open?Xe(ar,{children:[A("span",{className:"enrol_apply-rview-c",children:e.open}),t.closes>0?A("span",{className:"enrol_apply-rview-sub",children:k(e.closes,sr(t.closes))}):null]}):A("span",{className:"enrol_apply-rview-c",children:e.closed}):A("span",{className:"visually-hidden",children:e.capacityhidden}),xo=({labels:e,row:t})=>t.method.queueurl===""?null:Xe("a",{className:"btn btn-sm btn-outline-secondary",href:t.method.queueurl,children:[e.openqueue,A("span",{className:"visually-hidden",children:" "+t.method.name})]}),Mo=({labels:e,row:t})=>A(Vt,{labels:e,row:{course:t.course,method:{...t.method,full:!1}}}),Po=({labels:e,row:t,column:n})=>{switch(n){case"awaiting":return A("span",{className:"enrol_apply-qview-figure","data-figure":"awaiting",children:y(t.awaiting)});case"deferred":return A("span",{className:"enrol_apply-qview-figure","data-figure":"deferred",children:y(t.deferred)});case"oldest":return A("span",{className:"enrol_apply-rview-c",children:Ve(e,t.oldestwait)});case"places":return A(ia,{labels:e,row:t});case"status":return A(ca,{labels:e,row:t});default:return A(xo,{labels:e,row:t})}},ua=({labels:e,columns:t,rows:n,single:r})=>A(_t,{labels:e,rows:n,single:r,renderCard:o=>({head:Xe("div",{className:"enrol_apply-qview-methodhead",children:[A(Mo,{labels:e,row:o}),A(xo,{labels:e,row:o})]}),lines:A("dl",{className:"enrol_apply-rview-card-list",children:t.filter(s=>!["course","queue"].includes(s.key)).map(s=>Xe("div",{className:"enrol_apply-rview-card-item",children:[A("dt",{children:s.title}),A("dd",{children:A(Po,{labels:e,row:o,column:s.key})})]},s.key))}),fields:[]})}),Lo=e=>{let{labels:t,answer:n,narrow:r}=e,[o,s]=bn({}),l=aa(t),i=n===null?[]:n.rows.map(a=>({...a,id:a.method.id})),c=(a,d)=>{let u={...o};d===null?delete u[a]:u[a]=d,s(u)};return Xe(ar,{children:[A(Mt,{labels:t,loading:e.loading,loaded:n!==null,error:e.error,total:n===null?0:n.total,filtered:e.filtered,cards:r,narrow:r,skeleton:{columns:l,lead:"course",widths:o,sizing:No},onRetry:e.onRetry,children:r?A(ua,{labels:t,columns:l,rows:i,single:r}):A(Et,{labels:t,columns:l,lead:"course",rows:i,widths:o,sizing:No,sort:n?.sort??"",direction:n?.direction??"desc",renderLead:a=>A(Mo,{labels:t,row:a}),renderCell:(a,d)=>A(Po,{labels:t,row:a,column:d.key}),onSort:e.onSort,onWidth:c,onWidthCommit:()=>{}})}),n!==null&&n.total>0?A(Nt,{labels:t,page:n.page,perpage:n.perpage,perpages:e.perpages,total:n.total,shown:n.rows.length,narrow:r,onPage:e.onPage,onPerpage:e.onPerpage}):null]})};import{useLayoutEffect as da,useRef as pa}from"react";import{jsx as Rn,jsxs as To}from"react/jsx-runtime";var ma=4,fa=e=>{da(()=>{let t=e.current;if(!t)return;let n=document.documentElement.style,r=n.scrollPaddingBottom,o=()=>{let l=parseFloat(window.getComputedStyle(t).bottom)||0,i=`${Math.ceil(t.offsetHeight+l)+ma}px`;n.scrollPaddingBottom=i,t.style.setProperty("--enrol-apply-dock-room",i);let c=document.activeElement;if(!c?.closest('[data-region="enrol_apply-rows"]'))return;let a=t.getBoundingClientRect(),d=c.getBoundingClientRect();d.bottom>a.top&&d.top<a.bottom&&c.scrollIntoView({block:"nearest",inline:"nearest"})};o();let s=typeof ResizeObserver>"u"?null:new ResizeObserver(o);return s?.observe(t),()=>{s?.disconnect(),n.scrollPaddingBottom=r}},[e])},Ao=({labels:e,count:t,methods:n})=>Rn("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?k(e.selected,y(t))+(n>1?" "+k(e.dockmethods,y(n)):""):""}),Oo=({labels:e,count:t,methods:n,actions:r,onDecide:o})=>{let s=pa(null);return fa(s),To("div",{className:"enrol_apply-qview-dock",ref:s,role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[To("span",{className:"enrol_apply-qview-dockcount",children:[k(e.selected,y(t)),n>1?Rn("span",{className:"enrol_apply-qview-dockmethods",children:" "+k(e.dockmethods,y(n))}):null]}),Rn("div",{className:"enrol_apply-qview-dockactions",children:r.map(l=>Rn("button",{type:"button",className:"btn "+l.classes,onClick:i=>o(l.value,i.currentTarget),children:l.label},l.value))})]})};import{useEffect as ha,useId as ya,useRef as Ho,useState as mt}from"react";import{Fragment as Io,jsx as le,jsxs as pt}from"react/jsx-runtime";var Fo=5,Bo=e=>{let t=[];return e.forEach(n=>{let r=t.find(o=>o.id===n.method.id);r?r.rows.push(n):t.push({id:n.method.id,rows:[n]})}),t},ir=({labels:e,rows:t})=>{let n=t.length-Fo;return pt("ul",{className:"enrol_apply-qview-sheetwho",children:[t.slice(0,Fo).map(r=>pt("li",{children:[le(me,{decorative:!0,name:"enrol_apply-qview-picture",html:r.applicant.picture}),le("span",{children:r.applicant.fullname})]},r.id)),n>0?le("li",{className:"enrol_apply-qview-sheetmore",children:k(e.andmore,y(n))}):null]})},ga=({labels:e,id:t,group:n,approval:r,message:o,onMessage:s})=>{let l=n.rows[0],i=n.rows.length;return pt("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${t}-head`,children:[pt("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${t}-head`,children:[le("strong",{children:l.course.name}),le("span",{children:" \xB7 "+l.method.name})," ",le(or,{labels:e,row:l})]}),le("div",{className:"enrol_apply-qview-sheetline",children:i===1?e.count_one:k(e.count,y(i))}),r&&l.method.full?le("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,le(ir,{labels:e,rows:n.rows}),le("label",{className:"form-label",htmlFor:`${t}-message`,children:e.sheetmessage}),le("textarea",{className:"form-control",id:`${t}-message`,rows:2,value:o,"aria-describedby":`${t}-head`,onChange:c=>s(n.id,c.target.value)}),l.method.queueurl!==""?pt("p",{className:"enrol_apply-qview-sheetopen",children:[le("a",{href:l.method.queueurl,children:e.openmethod}),r?pt(Io,{children:[" ",le("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},Do=({labels:e,id:t,groups:n,approval:r,messages:o,onMessage:s})=>pt(Io,{children:[le("div",{className:"alert alert-info",children:k(e.spans,y(n.length))}),n.map((l,i)=>le(ga,{labels:e,id:`${t}-method${i}`,group:l,approval:r,message:o[l.id]??"",onMessage:s},l.id))]});import{Fragment as kn,jsx as O,jsxs as ae}from"react/jsx-runtime";var wa="button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]",va=(e,t,n)=>{let r=y(n);return t==="cancel"?[k(n===1?e.sheetcancelone:e.sheetcancel,r),k(e.sheetcancelcommit,r)]:t==="wait"?[k(n===1?e.sheetwaitone:e.sheetwait,r),k(e.sheetwaitcommit,r)]:[k(n===1?e.sheetconfirmone:e.sheetconfirm,r),k(e.sheetconfirmcommit,r)]},cr=({id:e,text:t})=>O("div",{className:"form-text",id:e,children:t}),Vo=({id:e,label:t,help:n,value:r,last:o,onChange:s})=>ae("div",{className:o?"mb-0":"mb-3",children:[O("label",{className:"form-label",htmlFor:e,children:t}),O("textarea",{className:"form-control",id:e,rows:3,value:r,"aria-describedby":`${e}help`,onChange:l=>s(l.target.value)}),O(cr,{id:`${e}help`,text:n})]}),ba=({labels:e,decision:t,offer:n})=>ae(kn,{children:[t==="cancel"?O("div",{className:"alert alert-danger",children:e.sheetcanceldanger}):null,t==="wait"?O("p",{className:"enrol_apply-qview-sheetline",children:e.sheetwaitline}):null,t==="confirm"&&n.placesfull!==""?O("div",{className:"alert alert-warning",children:n.placesfull}):null]}),Ra=({id:e,offer:t,groups:n,setGroups:r,roleid:o,setRoleid:s})=>ae(kn,{children:[t.summary?ae("div",{className:"enrol_apply-qview-sheetsummary",children:[ae("dl",{className:"row mb-0",children:[O("dt",{className:"col-sm-4",children:t.summary.groupslabel}),O("dd",{className:"col-sm-8",children:t.summary.groups}),O("dt",{className:"col-sm-4",children:t.summary.rolelabel}),O("dd",{className:"col-sm-8",children:t.summary.role})]}),ae("div",{className:"form-text",children:[t.summary.help,t.summary.note!==""?" "+t.summary.note:""]})]}):null,t.groups?ae("div",{className:"mb-3",children:[O("label",{className:"form-label",htmlFor:`${e}-groups`,children:t.groups.label}),O("select",{className:"form-select",id:`${e}-groups`,multiple:!0,value:n,"aria-describedby":`${e}-groupshelp`,onChange:l=>r(Array.from(l.target.selectedOptions,i=>i.value)),children:t.groups.options.map(l=>O("option",{value:String(l.id),children:l.name},l.id))}),O(cr,{id:`${e}-groupshelp`,text:t.groups.help})]}):null,t.roles?ae("div",{className:"mb-3",children:[O("label",{className:"form-label",htmlFor:`${e}-role`,children:t.roles.label}),ae("select",{className:"form-select",id:`${e}-role`,value:o,"aria-describedby":`${e}-rolehelp`,onChange:l=>s(l.target.value),children:[O("option",{value:"0",children:t.roles.default}),t.roles.options.map(l=>O("option",{value:String(l.id),children:l.name},l.id))]}),O(cr,{id:`${e}-rolehelp`,text:t.roles.help})]}):null]}),ka=(e,t,n,r)=>e.some(o=>o!=="")||t!=="0"||n.length!==r.length||n.some(o=>!r.includes(o)),Ca=(e,t,n)=>{if(!t)return;let r=Array.from(t.querySelectorAll(wa));if(r.length===0){e.preventDefault();return}let o=r[0],s=r[r.length-1],l=document.activeElement;e.shiftKey&&(l===o||l===n)?(e.preventDefault(),s.focus()):!e.shiftKey&&(l===s||l===n)&&(e.preventDefault(),o.focus())},$o=({labels:e,decision:t,rows:n,offer:r,onClose:o,onCommit:s})=>{let l=ya(),i=Ho(null),c=Ho(null),[a,d]=mt(""),[u,h]=mt({}),[m,p]=mt(""),[w]=mt(()=>(r.groups?.options??[]).filter(b=>b.selected).map(b=>String(b.id))),[N,R]=mt(w),[S,C]=mt("0"),[I,B]=mt(!1),[q,F]=va(e,t,n.length),G=t==="confirm",re=Bo(n),z=re.length>1;ha(()=>(c.current?.focus(),document.body.classList.add("modal-open"),()=>document.body.classList.remove("modal-open")),[]);let ce=b=>{if(b.key==="Escape"){b.preventDefault(),b.stopPropagation(),I||o();return}b.key==="Tab"&&Ca(b,i.current,c.current)},ee=()=>{if(I)return;B(!0);let b=G&&!z;s({message:z?"":a,note:m,messages:z?Object.fromEntries(re.map(L=>[L.id,u[L.id]??""])):null,groups:b&&r.groups?N.map(Number):null,roleid:b&&r.roles?Number(S):null})},v=ka([a,m,...Object.values(u)],S,N,w);return ae(kn,{children:[O("div",{className:"modal-backdrop show"}),O("div",{className:"modal show d-block enrol_apply-qview-sheet",role:"presentation",onMouseDown:b=>{b.target===b.currentTarget&&!I&&!v&&o()},children:O("div",{className:"modal-dialog modal-lg modal-dialog-scrollable",children:ae("div",{className:"modal-content",role:"dialog","aria-modal":"true","aria-labelledby":`${l}-title`,tabIndex:-1,ref:i,onKeyDown:ce,"data-region":"enrol_apply-sheet",children:[ae("div",{className:"modal-header",children:[O("h5",{className:"modal-title",id:`${l}-title`,tabIndex:-1,ref:c,children:q}),O("button",{type:"button",className:"btn-close","aria-label":e.close,onClick:o,disabled:I})]}),ae("div",{className:"modal-body",children:[O(ba,{labels:e,decision:t,offer:r}),z?O(Do,{labels:e,id:l,groups:re,approval:G,messages:u,onMessage:(b,L)=>h(V=>({...V,[b]:L}))}):ae(kn,{children:[O(ir,{labels:e,rows:n}),G?O(Ra,{id:l,offer:r,groups:N,setGroups:R,roleid:S,setRoleid:C}):null,O(Vo,{id:`${l}-message`,label:r.message.label,help:r.message.help,value:a,last:!1,onChange:d})]}),O(Vo,{id:`${l}-note`,label:r.note.label,help:r.note.help,value:m,last:!0,onChange:p})]}),ae("div",{className:"modal-footer",children:[O("button",{type:"button",className:"btn btn-secondary",onClick:o,disabled:I,children:e.back}),O("button",{type:"button",className:"btn "+(t==="cancel"?"btn-danger":"btn-primary"),onClick:ee,disabled:I,children:F})]})]})})})]})};import{Fragment as ur,jsx as Z,jsxs as dr}from"react/jsx-runtime";var Na=["applicant","course","wait","group"],Sa=(e,t)=>e.filter(n=>!Na.includes(n.key)&&ct(t,n.key).trim()!=="").map(n=>({key:n.key,title:n.title,content:Z(nr,{html:ct(t,n.key)})})),Wo=({labels:e,narrowed:t,viewonly:n})=>dr(ur,{children:[t?Z("p",{className:"enrol_apply-rview-narrowed",children:e.narrowed}):null,n?Z("div",{className:"alert alert-info",role:"status",children:e.viewonly}):null]}),Ea=({labels:e,row:t,column:n})=>n==="course"?Z(Vt,{labels:e,row:t}):Z(nr,{html:ct(t,n)}),_a=({labels:e,row:t,shown:n})=>{let r=o=>n.some(s=>s.key===o);return dr(ur,{children:[r("course")?Z("div",{className:"enrol_apply-rview-card-line",children:Z(Vt,{labels:e,row:t})}):null,r("wait")?Z(me,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--open",html:ct(t,"wait")}):null,r("group")&&ct(t,"group")!==""?Z(me,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",html:ct(t,"group")}):null]})},qo=e=>{let{labels:t,list:n,shown:r,cards:o,narrow:s,selection:l}=e;return o?Z(_t,{labels:t,rows:n,single:s,selection:l,renderCard:i=>({head:Z(rr,{labels:t,row:i}),lines:Z(_a,{labels:t,row:i,shown:r}),fields:Sa(r,i)})}):Z(Et,{labels:t,columns:r,lead:"applicant",rows:n,widths:e.widths,sizing:wn,sort:e.sort,direction:e.direction,selection:l,renderLead:i=>Z(rr,{labels:t,row:i}),renderCell:(i,c)=>Z(Ea,{labels:t,row:i,column:c.key}),onSort:e.onSort,onWidth:e.onWidth,onWidthCommit:e.onWidthCommit})},Ko=(e,t,n,r,o)=>{if(t===null||!n)return null;let s=new Set(r.map(l=>l.method.id)).size;return dr(ur,{children:[Z(Ao,{labels:e,count:r.length,methods:s}),r.length>0?Z(Oo,{labels:e,count:r.length,methods:s,actions:t.actions,onDecide:o}):null]})},Go=(e,t,n,r,o,s)=>t!==null&&n!==null&&r.length>0?Z($o,{labels:e,decision:n,rows:r,offer:t,onClose:o,onCommit:s}):null;import{Fragment as jo,jsx as et,jsxs as pr}from"react/jsx-runtime";var xa=300,Ma=500,Uo="enrol_apply_queue_view",Pa={method:["applicant","wait","group","comment"],site:["applicant","course","wait","details"],mentees:["applicant","course","wait","comment"]},La="method",Ta="course",Aa=(e,t)=>e.show===Pe?{...e,sort:"",direction:"asc",page:0,perpage:t[0]}:e,Qo=e=>e.scope!=="all"||e.search!==""||Object.entries(e.filters).some(([t,n])=>n!==""&&!(t===Pt&&n===Ht)),Oa=e=>{let t=j(e).current,{labels:n,enrolid:r}=t,o=j(null),s=tn(o),[l,i]=ye(()=>nn(Uo)),[c]=ye(()=>ao(t)),a=j(c),[d,u]=ye(c),[h,m]=ye(c.search),[p,w]=ye(null),[N,R]=ye(!0),[S,C]=ye(!1),[I,B]=ye(null),[q,F]=ye(!0),[G,re]=ye(!1),[z,ce]=ye({}),ee=j(0),v=j(0),b=j(0),L=j(!1),V=j(Promise.resolve()),Y=j(0),Be=j(null),qe=j(null),te=j(null),ne=j(null),Ke=j(!1),ue=j(null),Ge=j(null),rt=j(null),gt=j(()=>{}),[jt,De]=ye(()=>new Set),[Te,ke]=ye(null),Ce=j(null),fe=Wt(f=>{a.current={...a.current,page:f},u(a.current),pn(t,a.current,!1)},[t]),de=Eo(fe),Ue=Wt((f,M=!1)=>{if(v.current>0){L.current=!0;return}L.current=!1;let P=++ee.current;Be.current||(Be.current=se("enrol_apply/queue:rows")),R(!0),yo(r,Aa(f,t.perpages)).then(J=>{P===ee.current&&(Ke.current||(Ke.current=!0,ce(Object.fromEntries(J.preference.widths.map(Ye=>[Ye.key,Ye.width])))),f.show!==Pe&&J.page!==a.current.page&&fe(J.page),w(J),De(Ye=>{let On=new Set(J.rows.filter(At=>At.selectable).map(At=>At.userenrolmentid)),kr=Array.from(Ye).filter(At=>On.has(At));return kr.length===Ye.size?Ye:new Set(kr)}),C(M),R(!1))}).catch(()=>{P===ee.current&&(C(!0),R(!1))})},[r,t,fe]),Ae=de.load,Ne=Wt(f=>{Ue(f),f.show===Pe&&Ae(f)},[Ue,Ae]),ot=Wt(()=>{let f=++Y.current;qe.current||(qe.current=se("enrol_apply/queue:summary")),F(!0),vo(r).then(M=>{f===Y.current&&(B(M),re(!1),F(!1))}).catch(()=>{f===Y.current&&(re(!0),F(!1))})},[r]),U=Wt((f,M)=>{a.current={...a.current,...f},u(a.current),De(new Set),pn(t,a.current,M),Ne(a.current)},[Ne,t]);ft(()=>{!N&&Be.current&&(Be.current(),Be.current=null)},[N,p,S]),ft(()=>{!q&&qe.current&&(qe.current(),qe.current=null)},[q,I,G]),ft(()=>{pn(t,a.current,!1),Ne(a.current),ot()},[Ne,ot,t]),ft(()=>{let f=M=>{let P=io(M.state);P!==null&&(a.current=P,u(P),m(P.search),De(new Set),Ne(P))};return window.addEventListener("popstate",f),()=>window.removeEventListener("popstate",f)},[Ne]),ft(()=>()=>{te.current!==null&&window.clearTimeout(te.current),ne.current?.(),gt.current()},[]);let zt=f=>{i(f),rn(Uo,f)},ge=d.show===Pe,Qe=f=>{if(f===Pe){ge||U({show:Pe,sort:"",direction:"asc",page:0},!0);return}zt(f),ge&&U({show:"",sort:"",direction:"asc",page:0},!0)},he=()=>{te.current!==null&&(window.clearTimeout(te.current),te.current=null),ne.current?.(),ne.current=null},Mn=f=>{m(f);let M=f.trim(),P=M.length>=t.searchmin?M:"";if(P===a.current.search){he();return}if(f===""){he(),U({search:"",page:0},!1);return}te.current!==null&&window.clearTimeout(te.current),ne.current||(ne.current=se("enrol_apply/queue:search")),te.current=window.setTimeout(()=>{te.current=null,U({search:P,page:0},!1),ne.current?.(),ne.current=null},xa)},Se=go(p,t),{groupdefault:Yt,allcolumns:Ie,usedefault:je,list:ht,decides:st}=Se,yt=(f,M)=>{let P={...a.current.filters};M!==""?P[f]=M:f===Pt&&Yt!==""?P[Pt]=Ht:delete P[f],f===Ta&&delete P[La],U({filters:P,page:0},!0)},ze=()=>Yt!==""?{[Pt]:Ht}:{},Ee=(f,M)=>{let P=se("enrol_apply/queue:preference"),J=M?++b.current:0;M&&(v.current+=1,ee.current+=1,L.current=L.current||Be.current!==null);let Ye=V.current.then(()=>bo(r,f)).then(()=>!0,()=>!1);V.current=Ye.then(On=>{v.current-=M?1:0,M&&J===b.current&&(On?Ue(a.current):(C(!0),R(!1),L.current&&Ue(a.current,!0))),P()})},He=Ie.filter(f=>!f.fixed&&f.active).map(f=>f.key),wt=f=>Object.entries(f).map(([M,P])=>({key:M,width:P})),Jt=(f,M)=>{let P=M?[...He,f]:He.filter(J=>J!==f);p&&w({...p,columns:p.columns.map(J=>J.key===f?{...J,active:M}:J),preference:{...p.preference,usedefault:!1,columns:P}}),Ee({usedefault:!1,columns:P,widths:wt(z)},!0)},Pn=f=>{let M=new Set(f.columns);p&&w({...p,columns:p.columns.map(P=>P.fixed?P:{...P,active:M.has(P.key)||M.has("answers")&&P.key.startsWith("answer:")}),presets:p.presets.map(P=>({...P,active:P.name===f.name})),preference:{...p.preference,usedefault:!1,columns:f.columns}}),Ee({usedefault:!1,columns:f.columns,widths:wt(z)},!0)},Zt=()=>{ue.current!==null&&(window.clearTimeout(ue.current),ue.current=null);let f=rt.current;rt.current=null,f!==null&&Ee({usedefault:je,columns:je?[]:He,widths:wt(f)},!1),Ge.current?.(),Ge.current=null};gt.current=Zt;let Ln=(f,M,P=!1)=>{let J={...z};if(M===null?delete J[f]:J[f]=M,ce(J),rt.current=J,!P){Zt();return}ue.current!==null&&window.clearTimeout(ue.current),Ge.current||(Ge.current=se("enrol_apply/queue:width")),ue.current=window.setTimeout(()=>gt.current(),Ma)},Tn=f=>{let M=p!==null&&p.sort===f&&p.direction==="asc"?"desc":"asc";U({sort:f,direction:M,page:0},!0)},An=Ie.filter(f=>f.active),Xt=t.methods===null?[]:[{value:Pe,label:t.methods.label,icon:"list"}],en={...n,...t.methods??{}},Tt=l==="cards"||l==="auto"&&s;ft(()=>{Te===null&&Ce.current&&(Ce.current.focus(),Ce.current=null)},[Te]);let lt=t.decision,{chosen:at,selection:g}=ho(jt,De,Se,n);ft(()=>{at.length===0&&ke(null)},[at.length]);let _=(f,M)=>{Ce.current=M,ke(f)},x=f=>{lt===null||Te===null||fo({action:It(t,a.current,!0),sesskey:lt.sesskey,decision:Te,userenrolments:at.map(M=>M.id),...f})},$=p===null?null:et(qo,{labels:n,list:ht,shown:An,cards:Tt,narrow:s,widths:z,sort:p.sort,direction:p.direction,selection:g,onSort:Tn,onWidth:Ln,onWidthCommit:()=>gt.current()}),we=Pa[t.kind].map(f=>({key:f,title:f==="applicant"?n.applicant:"",sortable:!1,default:!0,active:!0,fixed:f==="applicant"})),ve=pr(jo,{children:[et(Mt,{labels:n,loading:N,loaded:p!==null,error:S,total:Se.total,filtered:Qo(d),cards:Tt,narrow:s,skeleton:{columns:we,lead:"applicant",widths:z,sizing:wn},dock:Ko(n,lt,st,at,_),onRetry:()=>Ue(a.current),children:$}),p!==null&&p.total>0?et(Nt,{labels:n,page:d.page,perpage:d.perpage,perpages:t.perpages,total:p.total,shown:p.rows.length,narrow:s,onPage:f=>U({page:f},!0),onPerpage:f=>U({perpage:f,page:0},!0)}):null]});return pr("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-queueview",children:[et(ko,{labels:n,kind:t.kind,summary:I,error:G,onRetry:ot}),Se.notingroup?et("p",{className:"enrol_apply-rview-narrowed",children:n.notingroup}):pr(jo,{children:[et(Wo,{labels:n,narrowed:Se.narrowed,viewonly:Se.viewonly}),et(uo,{labels:n,assets:t.assets,narrow:s,query:d,rows:p,columns:Ie,presets:Se.presets,usedefault:je,haswidths:Object.keys(z).length>0,view:l,extraViews:Xt,methods:ge?de.answer?.total??null:void 0,search:h,searchmin:t.searchmin,searching:N,tableurl:It(t,d,!1),reporturl:t.reporturl,onScope:f=>U({scope:f,page:0},!0),onSearch:Mn,onFilter:yt,onClearFilters:()=>U({filters:ze(),page:0},!0),onClearAll:()=>{m(""),he(),U({filters:ze(),search:"",page:0},!0)},onColumn:Jt,onPreset:Pn,onDefaultColumns:()=>{p&&w({...p,preference:{...p.preference,usedefault:!0,columns:[]}}),Ee({usedefault:!0,columns:[],widths:wt(z)},!0)},onResetWidths:()=>{ce({}),Ee({usedefault:je,columns:je?[]:He,widths:[]},!1)},onView:Qe}),ge?et(Lo,{labels:en,answer:de.answer,loading:de.loading,error:de.error,filtered:Qo(d),narrow:s,perpages:t.perpages,onSort:f=>U({sort:f,direction:_o(de.answer,f),page:0},!0),onPage:f=>U({page:f},!0),onPerpage:f=>U({perpage:f,page:0},!0),onRetry:()=>Ae(a.current)}):ve]}),Go(n,lt,Te,at,()=>ke(null),x)]})},zo=Oa;import{useCallback as br,useEffect as xn,useRef as D,useState as Re}from"react";import{useState as mr}from"react";import{Fragment as gr,jsx as E,jsxs as X}from"react/jsx-runtime";var fr=8,Yo=7,qt=({label:e,value:t,sub:n,warn:r,link:o})=>X("div",{className:"enrol_apply-rview-tile"+(r?" enrol_apply-rview-tile--warn":""),children:[E("div",{className:"enrol_apply-rview-tile-label",children:e}),E("div",{className:"enrol_apply-rview-tile-value",children:t}),E("div",{className:"enrol_apply-rview-tile-sub",children:n}),o??null]}),Fa=({labels:e,ended:t})=>t>0?E(qt,{label:e.ended,value:y(t),sub:e.endedsub}):null,Jo=({label:e,share:t,figure:n,warn:r})=>X("div",{className:"enrol_apply-rview-hrow",role:"listitem",children:[E("span",{className:"enrol_apply-rview-hrow-label",title:e,children:e}),E("span",{className:"enrol_apply-rview-track","aria-hidden":"true",children:E("span",{className:"enrol_apply-rview-fill"+(r?" enrol_apply-rview-fill--late":""),style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),E("span",{className:"enrol_apply-rview-hrow-n",children:n})]}),Ba=({compact:e})=>X("div",{"aria-hidden":"true",children:[E("div",{className:"enrol_apply-rview-band",children:Array.from({length:e?3:4},(t,n)=>X("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[E("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),E("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"}),E("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"})]},n))}),e?null:E("div",{className:"enrol_apply-rview-dist",children:[0,1].map(t=>X("div",{className:"enrol_apply-rview-panel enrol_apply-rview-sk",children:[E("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"}),E("span",{className:"enrol_apply-rview-skb"}),E("span",{className:"enrol_apply-rview-skb"}),E("span",{className:"enrol_apply-rview-skb"})]},t))})]}),Da=({labels:e,bymethod:t,bygroup:n,methods:r})=>{let[o,s]=mr(r>1?"method":"group"),[l,i]=mr(!1),[c,a]=mr(""),d=o==="method"?t:n,u=Math.max(86400,...d.map(R=>R.median??0)),h=R=>E(Jo,{label:R.name,share:(R.median??0)/u,figure:`${R.median===null?"\u2013":Ve(e,R.median)} (${y(R.count)})`,warn:(R.median??0)>Yo*86400},R.id),m=[...d].sort((R,S)=>S.count-R.count),p=o==="group"&&d.length>fr,w=c.trim().toLocaleLowerCase(),N=[...d].filter(R=>w===""||R.name.toLocaleLowerCase().includes(w)).sort((R,S)=>(S.median??0)-(R.median??0));return X("div",{className:"enrol_apply-rview-panel",children:[X("div",{className:"enrol_apply-rview-panel-title",children:[E("span",{children:e.medianby}),r>1?E(kt,{label:e.breakdown,value:o,cells:[{value:"method",label:e.bymethod},{value:"group",label:e.bygroup}],onChange:R=>s(R)}):E("span",{children:e.bygroup})]}),p?X(gr,{children:[E("div",{className:"enrol_apply-rview-note",children:k(e.topgroups,y(fr))}),E("div",{role:"list",children:m.slice(0,fr).map(h)}),E("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":l,onClick:()=>i(!l),children:l?e.hide:k(e.allgroups,y(d.length))}),l?X(gr,{children:[E("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:e.searchgroup,"aria-label":e.searchgroup,value:c,onChange:R=>a(R.target.value)}),E("div",{className:"enrol_apply-rview-scrolllist",role:"list",children:N.length?N.map(h):E("p",{className:"enrol_apply-rview-note",children:e.nogroupmatch})})]}):null]}):E("div",{role:"list",children:m.map(h)})]})},Zo=({labels:e,summary:t,loading:n,error:r,compactHint:o,measure:s,methods:l,queueurl:i,pendingstatus:c,onMeasure:a,onRetry:d})=>{let u=X("div",{className:"enrol_apply-rview-bandhead",children:[E("span",{className:"enrol_apply-rview-bandtitle",children:e.turnaround}),E(kt,{label:e.measure,value:s,cells:[{value:"first",label:e.measurefirst},{value:"resolution",label:e.measureresolution}],onChange:p=>a(p)})]}),h=r?E(Dt,{labels:e,onRetry:d}):null,m;if(t===null&&h)m=h;else if(t===null)m=X(gr,{children:[E(Ba,{compact:o}),E("span",{className:"visually-hidden",role:"status",children:e.loadband})]});else{let p=t.measure==="resolution",w=t.median??null,N=t.p90??null,R=t.oldest??null,S=e.nothingopen;R!==null&&(S=k(e.oldest,Ve(e,R))+(t.late>0?" \xB7 "+k(e.late,y(t.late)):""));let C=i===""?null:E("a",{className:"enrol_apply-rview-tile-link",href:p?i:`${i}&status=${c}`,children:e.openqueue}),I=Math.max(1,...t.buckets.map(B=>B.count));m=X("div",{className:"enrol_apply-rview-dim",children:[h,X("div",{className:"enrol_apply-rview-band",children:[E(qt,{label:p?e.medianresolution:e.medianfirst,value:w===null?"\u2013":Ve(e,w),sub:k(e.mediansub,y(t.decided))}),t.compact?null:E(qt,{label:e.p90,value:N===null?"\u2013":Ve(e,N),sub:e.p90sub}),E(qt,{label:e.open,value:y(t.open),sub:S,warn:t.late>0,link:C}),E(qt,{label:e.withoutperson,value:y(t.withoutperson),sub:e.withoutpersonsub}),E(Fa,{labels:e,ended:t.ended})]}),t.compact?null:X("div",{className:"enrol_apply-rview-dist",children:[X("div",{className:"enrol_apply-rview-panel",children:[X("div",{className:"enrol_apply-rview-panel-title",children:[E("span",{children:p?e.distresolution:e.distfirst}),E("span",{className:"enrol_apply-rview-note",children:k(e.decisions,y(t.decided))})]}),E("div",{role:"list",children:t.buckets.map((B,q)=>{let F=y(B.todays??0),G=W(e.bucket,{from:y(B.fromdays),to:F});return q===0?G=k(e.bucketfirst,y(B.todays??0)):(B.todays??null)===null&&(G=k(e.bucketlast,y(B.fromdays))),E(Jo,{label:G,share:B.count/I,figure:y(B.count),warn:B.fromdays>=Yo},B.fromdays)})})]}),E(Da,{labels:e,bymethod:t.bymethod,bygroup:t.bygroup,methods:l})]})]})}return X("section",{className:"enrol_apply-rview-region enrol_apply-rview-bandregion","aria-label":e.turnaround,"aria-busy":n,"data-region":"enrol_apply-band",children:[n&&t!==null?E("div",{className:"enrol_apply-rview-progress"}):null,u,m]})};var Xo=e=>e.facet!==""&&e.options.length>0,es=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},ts=e=>e.reduce((t,n)=>({...t,...es(n)}),{}),hr=e=>{if(!e.applied)return"";let t=es(e),n=t[`${e.name}_value`];if(n==null)return"";let r=Number(t[`${e.name}_operator`]??0);if(e.facet==="waited"){let o=Number(n)*Number(t[`${e.name}_unit`]??0)/86400;return r===2&&Number.isFinite(o)?String(o):""}return e.facet==="decider"?r===3?String(n):"":r===1?String(n):""},ns=(e,t,n)=>{let r=yr(e,t);return t.facet==="waited"?(r[`${t.name}_operator`]=n===""?0:2,r[`${t.name}_value`]=n===""?0:Number(n),r[`${t.name}_unit`]=86400):t.facet==="decider"?(r[`${t.name}_operator`]=n===""?0:3,r[`${t.name}_value`]=n):(r[`${t.name}_operator`]=n===""?0:1,r[`${t.name}_value`]=n),r},yr=(e,t)=>{let n={...e};for(let r of Object.keys(n))r.startsWith(`${t.name}_`)&&delete n[r];return n},wr=e=>{let t=hr(e);return e.facet===""||t===""?"":e.options.find(n=>n.value===t)?.label??(e.facet==="decider"?t:"")};import{Fragment as qa,jsx as rs,jsxs as Ka}from"react/jsx-runtime";var Ia=(e,t)=>t.facet==="waited"?e.waitedmore:t.facet==="decider"?e.decidedby:t.title,Ha=(e,t)=>{switch(t){case"decisions":return e.presetdecisions;case"answers":return e.presetanswers;case"groups":return e.presetgroups;default:return t}},Va=(e,t,n)=>{let r={measure:e};return t!=="all"&&(r.scope=t),n!==""&&(r.search=n),encodeURIComponent(JSON.stringify(r))},$a=(e,t)=>({key:t.name,label:Ia(e,t),kind:"single",options:t.options.map(n=>n.count<0?{value:n.value,label:n.label}:n),groupings:t.groupings.map(n=>({id:String(n.id),name:n.name,options:n.groups.map(String)})),find:t.facet==="decider"?{label:e.searchdeciders,nomatch:e.nodecidermatch}:{label:e.searchgroups,nomatch:e.nogroupmatch}}),Wa=(e,t)=>{let n=wr(t);return n===""?t.title:W(e.strings.facetchip,{facet:t.title,value:n})},os=e=>{let{labels:t,assets:n,filters:r}=e,o=e.measure==="resolution"?"submission:resolutiontime":"submission:waittime",s=u=>Xo(u)&&(u.facet!=="waited"||u.name===o),l=r.filter(s),i=mn(l.map(u=>[u.name,wr(u)===""?"":hr(u)])),c=r.filter(u=>u.applied&&!i[u.name]).map(u=>({key:u.name,text:Wa(n,u),onRemove:()=>e.onRemoveFilter(u)})),a=Va(e.measure,e.scope,e.appliedsearch),d=e.downloadurl!==""?e.formats.map(u=>({label:u.label,href:`${e.downloadurl}&parameters=${a}&download=${encodeURIComponent(u.value)}`})):[];return rs(Ct,{id:"enrol_apply-reportbar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:{total:e.total},scope:{label:t.scope,value:e.scope,cells:[{value:"all",label:t.all},{value:"awaiting",label:t.awaiting},{value:"decided",label:t.decided}],onChange:e.onScope},facets:l.map(u=>$a(t,u)),values:i,onFacets:u=>fn(i,u).forEach(([h,m])=>{let p=r.find(w=>w.name===h);p&&e.onFilter(p,m)}),panelNote:l.length<r.length?Ka(qa,{children:[t.morefiltershelp," ",rs("a",{href:e.tableurl,children:t.morefilters})]}):null,extraChips:c,columns:gn(e,u=>Ha(t,u)),view:hn(e.view,[],{label:t.coretable,href:e.tableurl},e.onView),downloads:d,search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{Fragment as Ja,jsx as Cn}from"react/jsx-runtime";var Ga=["outcome","wait","decided","group"],Ua={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},Qa=180,ja={applicant:200,submitted:104,decided:104},za=80,Ya=800,Nn=St(Ua,Qa,ja,za,Ya),Le=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",Sn=(e,t)=>po(t,Ga.includes(e)),Kt=({column:e,html:t})=>Cn(yn,{parts:Sn(e,t)}),En=({row:e,label:t})=>e.reviewurl===""?null:Cn("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:e.reviewurl,children:t}),_n=({row:e,identity:t})=>Cn(Ja,{children:t.map(n=>{let r=Le(e,n.key);return r===""?null:Cn(me,{name:"enrol_apply-rview-sub",title:cn(r),html:r},n.key)})});import{Fragment as ss,jsx as ie,jsxs as Ut}from"react/jsx-runtime";var Za=["applicant","outcome","submitted","wait","decided","group","method"],Gt=({row:e,column:t})=>{let n=Sn(t,Le(e,t))[0]??"";return n===""?null:ie(me,{name:"enrol_apply-rview-inline",html:n})},Xa=(e,t,n,r)=>{let o=l=>t.some(i=>i.key===l),s=t.filter(l=>!Za.includes(l.key)&&Le(r,l.key).trim()!=="");return{head:Ut(ss,{children:[Ut("div",{className:"enrol_apply-rview-card-who",children:[ie(me,{name:"enrol_apply-rview-card-name",html:Le(r,"applicant")}),o("outcome")?ie(Gt,{row:r,column:"outcome"}):null,ie(_n,{row:r,identity:n})]}),ie(En,{row:r,label:e.review})]}),lines:Ut(ss,{children:[Ut("div",{className:"enrol_apply-rview-card-line"+(r.open?" enrol_apply-rview-card-line--open":""),children:[o("wait")?ie(Gt,{row:r,column:"wait"}):null,o("wait")&&o("submitted")?ie("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("submitted")?ie(Gt,{row:r,column:"submitted"}):null]}),o("decided")?ie("div",{className:"enrol_apply-rview-card-line",children:Sn("decided",Le(r,"decided")).map((l,i)=>ie(me,{name:"enrol_apply-rview-inline",html:l},i))}):null,o("group")||o("method")?Ut("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",children:[o("group")?ie(Gt,{row:r,column:"group"}):null,o("group")&&o("method")&&Le(r,"group")!==""?ie("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("method")?ie(Gt,{row:r,column:"method"}):null]}):null]}),fields:s.map(l=>({key:l.key,title:l.title,content:ie(Kt,{column:l.key,html:Le(r,l.key)})}))}},ls=({labels:e,columns:t,identity:n,rows:r,single:o})=>ie(_t,{labels:e,rows:r,single:o,renderCard:s=>Xa(e,t,n,s)});import{Fragment as ti,jsx as tt,jsxs as vr}from"react/jsx-runtime";var ei=({row:e,longest:t})=>!e.open&&!e.decidedbyperson?null:tt("span",{className:"enrol_apply-rview-waitbar"+(e.open?" enrol_apply-rview-waitbar--open":""),"aria-hidden":"true",children:tt("span",{style:{width:`${Math.min(100,Math.round(e.wait/t*100))}%`}})}),as=({labels:e,columns:t,identity:n,rows:r,widths:o,sort:s,direction:l,onSort:i,onWidth:c,onWidthCommit:a})=>{let d=Math.max(86400,...r.filter(u=>u.open||u.decidedbyperson).map(u=>u.wait));return tt(Et,{labels:e,columns:t,lead:"applicant",rows:r,widths:o,sizing:Nn,sort:s,direction:l,renderLead:(u,h)=>vr("div",{className:"enrol_apply-rview-applicant",children:[vr("div",{className:"enrol_apply-rview-applicant-text",children:[tt(Kt,{column:h.key,html:Le(u,h.key)}),tt(_n,{row:u,identity:n})]}),tt(En,{row:u,label:e.review})]}),renderCell:(u,h)=>vr(ti,{children:[tt(Kt,{column:h.key,html:Le(u,h.key)}),h.key==="wait"?tt(ei,{row:u,longest:d}):null]}),onSort:i,onWidth:c,onWidthCommit:a})};import{fetchOne as Qt}from"@moodle/lms/core/ajax";var is=(e,t,n)=>Qt({methodname:"enrol_apply_report_rows",args:{enrolid:e,...t,facets:n}}),cs=(e,t,n,r)=>Qt({methodname:"enrol_apply_report_summary",args:{enrolid:e,measure:t,scope:n,search:r}}),us=(e,t)=>Qt({methodname:"enrol_apply_set_report_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}}),ds=(e,t,n)=>Qt({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:JSON.stringify({measure:t}),values:JSON.stringify(n)}}),ps=(e,t)=>Qt({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:JSON.stringify({measure:t})}});import{Fragment as li,jsx as nt,jsxs as Rr}from"react/jsx-runtime";var ni=300,ri=500,ms="enrol_apply_report_view",oi=["applicant","outcome","submitted","wait","decided","group"],si=e=>{let{labels:t,enrolid:n,reportid:r}=e,o=D(null),s=tn(o),[l,i]=Re(()=>nn(ms)),c={measure:e.measure,scope:"all",search:"",page:0,perpage:e.perpage,sort:"",direction:"desc"},a=D(c),[d,u]=Re(c),[h,m]=Re(""),[p,w]=Re(null),[N,R]=Re(!0),[S,C]=Re(!1),[I,B]=Re(null),[q,F]=Re(!0),[G,re]=Re(!1),[z,ce]=Re(!1),ee=D(0),v=D(0),b=D(Promise.resolve()),L=D(null),V=D(!1),Y=D(0),Be=D(0),qe=D(Promise.resolve()),te=D(!1),ne=D(!1),Ke=D(!1),[ue,Ge]=Re({}),[rt,gt]=Re({}),jt=g=>g||z,De=D(0),Te=D(0),ke=D(null),Ce=D(null),fe=D(null),de=D(null),Ue=D(!1),Ae=D(null),Ne=D(null),ot=D(null),U=D(()=>{}),zt=()=>{De.current+=1,te.current=te.current||ke.current!==null,ne.current=ne.current||ke.current!==null},ge=br((g,_,x=!1)=>{if(te.current=te.current||_,ee.current>0||Y.current>0){ne.current=!0;return}ne.current=!1;let $=te.current,we=++De.current;ke.current||(ke.current=se("enrol_apply/report:rows")),R(!0),is(n,g,$).then(ve=>{we===De.current&&(te.current=!1,x||(L.current=null,V.current=!1),ve.counted&&gt(Object.fromEntries(ve.filters.map(f=>[f.name,f]))),Ue.current||(Ue.current=!0,Ge(Object.fromEntries(ve.preference.widths.map(f=>[f.key,f.width])))),ve.page!==a.current.page&&(a.current={...a.current,page:ve.page},u(a.current)),w(ve),C(x),R(!1))}).catch(()=>{we===De.current&&(C(!0),R(!1))})},[n]),Qe=br(g=>{if(ee.current>0){Ke.current=!0;return}Ke.current=!1;let _=++Te.current;Ce.current||(Ce.current=se("enrol_apply/report:band")),F(!0),cs(n,g.measure,g.scope,g.search).then(x=>{_===Te.current&&(B(x),re(!1),F(!1))}).catch(()=>{_===Te.current&&(re(!0),F(!1))})},[n]),he=br((g,_,x)=>{a.current={...a.current,...g},u(a.current),_&&ge(a.current,x),x&&Qe(a.current)},[ge,Qe]);xn(()=>{!N&&ke.current&&(ke.current(),ke.current=null)},[N,p,S]),xn(()=>{!q&&Ce.current&&(Ce.current(),Ce.current=null)},[q,I,G]),xn(()=>{ge(a.current,!0),Qe(a.current)},[ge,Qe]),xn(()=>()=>{fe.current!==null&&window.clearTimeout(fe.current),de.current?.(),U.current()},[]);let Mn=g=>{i(g),rn(ms,g)},Se=()=>{fe.current!==null&&(window.clearTimeout(fe.current),fe.current=null),de.current?.(),de.current=null},Yt=g=>{m(g);let _=g.trim(),x=_.length>=e.searchmin?_:"";if(x===a.current.search){Se();return}if(g===""){Se(),he({search:"",page:0},!0,!0);return}fe.current!==null&&window.clearTimeout(fe.current),de.current||(de.current=se("enrol_apply/report:search")),fe.current=window.setTimeout(()=>{fe.current=null,he({search:x,page:0},!0,!0),de.current?.(),de.current=null},ni)},Ie=g=>{let _=g(L.current??ts(ht)),x=se("enrol_apply/report:filters"),$=++v.current;L.current=_,ee.current+=1,ce(!0),zt(),Te.current+=1,Ke.current=Ke.current||Ce.current!==null,b.current=b.current.then(()=>{if($!==v.current)return!0;let we=a.current.measure;return Object.keys(_).length>0?ds(r,we,_):ps(r,we)}).then(()=>!0,()=>!1).then(we=>{ee.current-=1,$===v.current&&(V.current=!we,ce(!1),we?he({page:0},!0,!0):(C(!0),R(!1),re(ve=>ve||Ke.current),F(!1),ne.current&&(a.current={...a.current,page:0},u(a.current),ge(a.current,!0,!0),Qe(a.current)))),x()})},je=g=>{V.current?Ie(_=>_):g()},ht=(p?.filters??[]).map(g=>rt[g.name]?{...g,options:rt[g.name].options,groupings:rt[g.name].groupings}:g),st=p?.columns??[],yt=st.filter(g=>!g.fixed&&g.active).map(g=>g.key),ze=p?.preference.usedefault??!0,Ee=(g,_)=>{let x=se("enrol_apply/report:preference"),$=_?++Be.current:0;_&&(Y.current+=1,zt());let we=qe.current.then(()=>us(n,g)).then(()=>!0,()=>!1);qe.current=we.then(ve=>{Y.current-=_?1:0,_&&$===Be.current&&(ve?ge(a.current,!1):(C(!0),R(!1),ne.current&&ge(a.current,!1,!0))),x()})},He=g=>Object.entries(g).map(([_,x])=>({key:_,width:x})),wt=(g,_)=>{let x=_?[...yt,g]:yt.filter($=>$!==g);p&&w({...p,columns:p.columns.map($=>$.key===g?{...$,active:_}:$),preference:{...p.preference,usedefault:!1,columns:x}}),Ee({usedefault:!1,columns:x,widths:He(ue)},!0)},Jt=()=>{Ae.current!==null&&(window.clearTimeout(Ae.current),Ae.current=null);let g=ot.current;ot.current=null,g!==null&&Ee({usedefault:ze,columns:ze?[]:yt,widths:He(g)},!1),Ne.current?.(),Ne.current=null};U.current=Jt;let Pn=(g,_,x=!1)=>{let $={...ue};if(_===null?delete $[g]:$[g]=_,Ge($),ot.current=$,!x){Jt();return}Ae.current!==null&&window.clearTimeout(Ae.current),Ne.current||(Ne.current=se("enrol_apply/report:width")),Ae.current=window.setTimeout(()=>U.current(),ri)},Zt=g=>{let _=new Set(g.columns);p&&w({...p,columns:p.columns.map(x=>x.fixed?x:{...x,active:_.has(x.key)||_.has("answers")&&x.key.startsWith("answer:")}),presets:p.presets.map(x=>({...x,active:x.name===g.name})),preference:{...p.preference,usedefault:!1,columns:g.columns}}),Ee({usedefault:!1,columns:g.columns,widths:He(ue)},!0)},Ln=g=>{let x=(p?.sort??"")===g&&p?.direction==="asc"?"desc":"asc";he({sort:g,direction:x,page:0},!0,!1)},Tn=g=>{let _=a.current,x=st.some($=>$.key==="wait"&&$.active);he({measure:g},_.scope!=="all"||_.sort==="wait"||x,!0)},An=ht.some(g=>g.applied)||d.search!==""||d.scope!=="all",Xt=st.filter(g=>g.key.startsWith("identity:")),en=st.filter(g=>g.key==="applicant"||!g.fixed&&g.active),Tt=l==="cards"||l==="auto"&&s,lt=null;p!==null&&(lt=Tt?nt(ls,{labels:t,columns:en,identity:Xt,rows:p.rows,single:s}):nt(as,{labels:t,columns:en,identity:Xt,rows:p.rows,widths:ue,sort:p.sort,direction:p.direction,onSort:Ln,onWidth:Pn,onWidthCommit:()=>U.current()}));let at=oi.map(g=>({key:g,title:g==="applicant"?t.applicant:"",sortable:!1,default:!0,active:!0,fixed:g==="applicant"}));return Rr("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-reportview",children:[p?.narrowed?nt("p",{className:"enrol_apply-rview-narrowed",children:t.narrowed}):null,nt(Zo,{labels:t,summary:I,loading:jt(q),error:G,compactHint:p?.narrowed??!1,measure:d.measure,methods:e.methods,queueurl:e.queueurl,pendingstatus:e.pendingstatus,onMeasure:Tn,onRetry:()=>je(()=>Qe(a.current))}),nt(os,{labels:t,assets:e.assets,narrow:s,scope:d.scope,total:p===null?null:p.total,filters:ht,columns:st.filter(g=>!g.key.startsWith("identity:")||g.active),presets:p?.presets??[],usedefault:ze,haswidths:Object.keys(ue).length>0,view:l,measure:d.measure,search:h,appliedsearch:d.search,searchmin:e.searchmin,searching:N,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,onScope:g=>he({scope:g,page:0},!0,!0),onSearch:Yt,onFilter:(g,_)=>Ie(x=>ns(x,g,_)),onRemoveFilter:g=>Ie(_=>yr(_,g)),onClearFilters:()=>Ie(()=>({})),onClearAll:()=>{m(""),Se(),ne.current=ne.current||a.current.search!=="",a.current={...a.current,search:""},L.current!==null||ht.some(g=>g.applied)?Ie(()=>({})):he({page:0},!0,!0)},onColumn:wt,onPreset:Zt,onDefaultColumns:()=>{p&&w({...p,preference:{...p.preference,usedefault:!0,columns:[]}}),Ee({usedefault:!0,columns:[],widths:He(ue)},!0)},onResetWidths:()=>{Ge({}),Ee({usedefault:ze,columns:ze?[]:yt,widths:[]},!1)},onView:Mn}),nt(Mt,{labels:t,loading:jt(N),loaded:p!==null,error:S,total:p?.total??0,filtered:An,cards:Tt,narrow:s,skeleton:{columns:at,lead:"applicant",widths:ue,sizing:Nn},onRetry:()=>je(()=>ge(a.current,!0)),children:lt}),p!==null&&p.total>0?nt(Nt,{labels:t,page:d.page,perpage:d.perpage,perpages:e.perpages,total:p.total,shown:p.rows.length,narrow:s,onPage:g=>he({page:g},!0,!1),onPerpage:g=>he({perpage:g,page:0},!0,!1)}):null,e.retention!==""?Rr("p",{className:"enrol_apply-rview-retention","data-region":"enrol_apply-retention",children:[e.retention,e.retentionurl!==""?Rr(li,{children:[" ",nt("a",{href:e.retentionurl,children:t.retentionchange})]}):null]}):null]})},fs=si;import{jsx as gs}from"react/jsx-runtime";var ai=e=>e.mount===void 0||e.mount==="report"?gs(fs,{...e}):e.mount==="queue"?gs(zo,{...e}):null,Ip=ai;export{Ip as default};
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
 * is left out unless it is chosen.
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
 * The filter bar: the scope, the count, a capsule of icon buttons, the search in place, and the chips in force.
 *
 * One layer is open at a time. A layer closes on Escape, which gives the focus back to its button, and on a press or
 * a focus anywhere but in it and on its button. Several bars may share a page, drawn by this module or by another
 * copy of it, so they agree through the document alone: `/` belongs to the first bar on screen that takes it.
 *
 * At the narrow step (a container under 576 px) the scope goes to a line of its own, the menus hang from the
 * controls' end, the panel is a sheet and the open search takes the line.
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

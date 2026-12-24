import{useCallback as Ot,useEffect as pt,useRef as G,useState as he}from"react";import{useEffect as rs,useLayoutEffect as os,useState as Rr}from"react";var ss=576,Yt=e=>{let[t,n]=Rr(!1);return rs(()=>{let r=e.current;if(!r||typeof ResizeObserver>"u")return;let o=new ResizeObserver(l=>{let s=l[0]?.contentRect.width??r.clientWidth;n(s>0&&s<ss)});return o.observe(r),()=>o.disconnect()},[e]),t},kr=(e,t)=>{let[n,r]=Rr(!1);return os(()=>{let o=e.current;if(!o)return;let l=()=>r(o.scrollWidth>o.clientWidth+1);if(l(),typeof ResizeObserver>"u")return;let s=new ResizeObserver(l);return s.observe(o),t.current&&s.observe(t.current),()=>s.disconnect()},[e,t]),n},Jt=e=>{try{let t=window.localStorage.getItem(e);return t==="table"||t==="cards"?t:"auto"}catch{return"auto"}},Zt=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};import{useId as Zs}from"react";import{useEffect as is,useId as cs,useRef as us,useState as ds}from"react";import{useMemo as ls}from"react";import{jsx as as}from"react/jsx-runtime";var ce=({assets:e,name:t,className:n=""})=>{let r=Object.hasOwn(e.icons,t)?e.icons[t]:null,o=ls(()=>({__html:r??""}),[r]);return r===null?null:as("span",{className:`enrol-apply-kit-icon ${n}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:o})};import{Fragment as Er,jsx as ue,jsxs as Tn}from"react/jsx-runtime";var ps=e=>{let t=Array.from(e.currentTarget.querySelectorAll('[role^="menuitem"]')),n=t.indexOf(document.activeElement),r={ArrowDown:(n+1)%t.length,ArrowUp:(Math.max(n,0)-1+t.length)%t.length,Home:0,End:t.length-1};e.key===" "&&t[n]instanceof HTMLAnchorElement?(e.preventDefault(),t[n].click()):e.key in r&&t.length>0&&(e.preventDefault(),t[r[e.key]].focus())},ms=({assets:e,item:t,kind:n,stop:r,onFocus:o,onSelect:l})=>{let s=Tn(Er,{children:[n==="menuitemcheckbox"?ue("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:ue(ce,{assets:e,name:"tick"})}):ue(ce,{assets:e,name:t.icon??""}),ue("span",{className:"enrol-apply-kit-menu-label",children:t.label}),t.hint?Tn(Er,{children:[" ",ue("span",{className:"enrol-apply-kit-menu-hint"+(t.marked?" enrol-apply-kit-menu-hint--new":""),children:t.hint})]}):null,n==="menuitemradio"?ue(ce,{assets:e,name:"tick",className:"enrol-apply-kit-tick"}):null]}),i={className:"enrol-apply-kit-menu-item"+(t.destructive?" enrol-apply-kit-menu-item--danger":""),role:n,tabIndex:r?0:-1,onFocus:o,onClick:l};return t.href===void 0?ue("button",{type:"button","aria-checked":n==="menuitem"?void 0:!!t.checked,"aria-disabled":t.disabled?!0:void 0,...i,children:s}):ue("a",{href:t.href,...i,className:`${i.className} dropdown-item`,children:s})},Nr=({assets:e,id:t,label:n,open:r,sections:o,onSelect:l})=>{let s=cs(),i=us(null),[p,a]=ds(null),c=o.flatMap(v=>v.items),u=c.filter(v=>!v.disabled),y=(c.find(v=>v.key===p)??u.find(v=>v.checked)??u[0]??c[0])?.key;return is(()=>{r?i.current?.querySelector('[tabindex="0"]')?.focus():a(null)},[r]),ue("div",{className:"enrol-apply-kit-menu",id:t,role:"menu","aria-label":n,hidden:!r,ref:i,onKeyDown:ps,children:o.map((v,d)=>{let k=`${s}-${d}`;return Tn("div",{className:"enrol-apply-kit-menu-section",role:v.label?"group":"presentation","aria-labelledby":v.label?k:void 0,children:[d>0?ue("div",{className:"enrol-apply-kit-menu-sep",role:"separator"}):null,v.label?ue("div",{className:"enrol-apply-kit-menu-head",id:k,role:"presentation",children:v.label}):null,v.items.map(E=>ue(ms,{assets:e,item:E,kind:v.kind,stop:E.key===y,onFocus:()=>a(E.key),onSelect:()=>{E.disabled||l(E)}},E.key))]},k)})})},Xt=({sections:e,onClose:t,...n})=>ue(Nr,{...n,sections:e.filter(r=>r.items.length>0).map(({label:r,choices:o,items:l})=>({label:r,kind:o?"menuitemradio":"menuitem",items:l})),onSelect:r=>{r.onSelect?.(),t()}}),An=({groups:e,actions:t=[],...n})=>ue(Nr,{...n,sections:[...e.map(({label:r,items:o})=>({label:r,kind:"menuitemcheckbox",items:o})),{kind:"menuitem",items:t}].filter(r=>r.items.length>0),onSelect:r=>r.onSelect?.()});import{useRef as ws}from"react";import{useCallback as fs,useEffect as Cr,useRef as gs}from"react";var hs=(e,t,n)=>{let r=window.getComputedStyle(e.currentTarget).direction==="rtl";switch(e.key){case"Home":return 0;case"End":return n-1;case"ArrowDown":case(r?"ArrowLeft":"ArrowRight"):return(t+1)%n;case"ArrowUp":case(r?"ArrowRight":"ArrowLeft"):return(Math.max(t,0)-1+n)%n;default:return-1}},en=(e,t)=>{let n=Array.from(e.currentTarget.querySelectorAll('[role="radio"]')),r=n.length===0?-1:hs(e,n.indexOf(document.activeElement),n.length);r<0||(e.preventDefault(),t(r),n[r].focus())},tn=()=>{let e=gs(null);return Cr(()=>{let t=document.activeElement;if(e.current&&(t===null||t===document.body)){let n=e.current();e.current=null,n?.focus()}}),Cr(()=>{let t=()=>{e.current=null};return document.addEventListener("pointerdown",t,!0),document.addEventListener("keydown",t,!0),()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",t,!0)}},[]),fs(t=>{e.current=t},[])};var R=(e,t)=>(e??"").split("{$a}").join(t),V=(e,t)=>(e??"").replace(/\{\$a->(\w+)\}/g,(n,r)=>Object.hasOwn(t,r)?t[r]:n),nn=(e,t,n,r=g(n))=>R(n===1&&e[`${t}_one`]?e[`${t}_one`]:e[t],r);function g(e){try{return new Intl.NumberFormat(document.documentElement.lang||void 0).format(e)}catch{return String(e)}}var Fn=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase().trim();import{jsx as Bn,jsxs as Sr}from"react/jsx-runtime";var Dn=({assets:e,chips:t,onClearAll:n,aside:r,fallback:o})=>{let l=ws(null),s=tn(),i=p=>{let a=l.current?.querySelectorAll(".enrol-apply-kit-chip")??[];return a[Math.min(p,a.length-1)]??o?.()??null};return Sr("div",{className:"enrol-apply-kit-chips","data-region":"enrol-apply-kit-chips",hidden:t.length===0&&!r,ref:l,children:[t.map((p,a)=>Sr("button",{type:"button",className:"enrol-apply-kit-chip","aria-label":R(e.strings.removefilter,p.text),onClick:()=>{s(()=>i(a)),p.onRemove()},children:[Bn("span",{className:"enrol-apply-kit-chip-text",children:p.text}),Bn(ce,{assets:e,name:"remove"})]},p.key)),t.length>1?Bn("button",{type:"button",className:"enrol-apply-kit-clearall",onClick:()=>{s(()=>i(0)),n()},children:e.strings.clearall}):null,r]})};import{jsx as _r}from"react/jsx-runtime";var Ye=({value:e,loud:t=!1})=>e===void 0?null:t?_r("span",{className:"enrol-apply-kit-badge","aria-hidden":"true",hidden:e===0,children:g(e)}):_r("small",{className:"enrol-apply-kit-counter",children:g(e)});import{useCallback as $s,useLayoutEffect as qs,useRef as qr,useState as Ks}from"react";import{createPortal as Qs}from"react-dom";var On=(e,t)=>e.map((n,r)=>({key:`link-${r}`,label:n.label,icon:n.icon??t,href:n.href})),In=({strings:e},t)=>{let n={auto:e.viewauto,table:e.table,cards:e.cards,list:e.list};return[...t.automatic?[{value:"auto",hint:e.viewautohint}]:[],...t.choices].map(o=>({...o,label:o.label??n[o.value]??o.value,icon:o.icon??o.value}))},xr=(e,t)=>{let n=[],r=[];return In(e,t).forEach(o=>(o.separated?r:n).push({key:`view-${o.value}`,label:o.label,icon:o.icon,hint:o.hint,checked:o.value===t.value,onSelect:()=>t.onChange(o.value)})),[{choices:!0,items:n},{choices:!0,items:r},{items:On(t.links??[],"table")}]},Mr=({strings:e},t)=>{let n=new Set(t.shown),r=o=>t.onChange(t.catalogue.filter(l=>l.fixed||(l.key===o?!n.has(o):n.has(l.key))).map(l=>l.key));return[{label:e.columnsets,items:(t.sets??[]).map(o=>({key:`set-${o.name}`,label:o.label,checked:o.active,onSelect:()=>{o.active||t.onSet?.(o.name)}}))},{items:t.catalogue.map(o=>({key:`column-${o.key}`,label:o.label,hint:o.hint??(o.fixed&&e.alwaysshown||o.isnew&&e.new||void 0),marked:o.isnew&&!o.hint&&!o.fixed,checked:o.fixed||n.has(o.key),disabled:o.fixed,onSelect:()=>r(o.key)}))}]},Pr=({strings:e},t)=>[{key:"default",label:e.defaultcolumns,icon:"columns",disabled:t.isDefault,onSelect:t.onDefault},...t.onResetWidths?[{key:"widths",label:e.resetwidths,icon:"reset",disabled:!t.hasWidths,onSelect:t.onResetWidths}]:[]];import{jsx as Hn,jsxs as ys}from"react/jsx-runtime";var Pt=({assets:e,icon:t,label:n,tip:r,chevron:o=!1,badge:l,pressed:s,popup:i,expanded:p,controls:a,onClick:c,onKeyDown:u,ref:y})=>ys("button",{type:"button",className:"enrol-apply-kit-iconbtn","aria-label":n,"data-enrol-apply-kit-tip":r??n,"aria-pressed":s,"aria-haspopup":i,"aria-expanded":p,"aria-controls":a,ref:y,onClick:c,onKeyDown:u,children:[Hn(ce,{assets:e,name:t}),o?Hn(ce,{assets:e,name:"chevron",className:"enrol-apply-kit-chevron"}):null,Hn(Ye,{value:l,loud:!0})]});import{jsx as rn,jsxs as Lr}from"react/jsx-runtime";var Tr=({id:e,assets:t,columns:n,view:r,downloads:o,inforce:l,filters:s,layer:i,setLayer:p,closeLayer:a})=>{let{strings:c}=t;if(l===null&&!n&&!r&&o.length===0)return null;let u=(d,k,E)=>{let b=E!==void 0;return Lr("span",{className:"enrol-apply-kit-anchor",children:[rn(Pt,{assets:t,...k,chevron:b,popup:b?"menu":"dialog",expanded:i===d,controls:`${e}-${d}`,onClick:()=>p(i===d?null:d),onKeyDown:_=>{b&&(_.key==="ArrowDown"||_.key==="ArrowUp")&&(_.preventDefault(),p(d))},ref:d==="filters"?s:void 0}),E]})},y=(d,k)=>({assets:t,id:`${e}-${d}`,label:k,open:i===d}),v=r?In(t,r):[];return Lr("div",{className:"enrol-apply-kit-capsule",children:[l===null?null:u("filters",{icon:"filter",label:l>0?R(c.filtersinforce,g(l)):c.filters,badge:l}),n?u("columns",{icon:"columns",label:c.columns},rn(An,{...y("columns",c.columns),groups:Mr(t,n),actions:Pr(t,n)})):null,r?u("view",{icon:(v.find(d=>d.value===r.value)??v[0])?.icon??"list",label:c.view},rn(Xt,{...y("view",c.view),sections:xr(t,r),onClose:a})):null,o.length>0?u("download",{icon:"download",label:c.download},rn(Xt,{...y("download",c.download),sections:[{items:On(o,"download")}],onClose:a})):null]})};import{useEffect as vs,useId as bs,useRef as Fr,useState as Ar}from"react";import{Fragment as Cs,jsx as U,jsxs as Ae}from"react/jsx-runtime";var Rs=8,Vn=50,Wn=(e,t,n)=>{let r={...e,[t]:n};return n.length===0&&delete r[t],r},Br=(e,t,n)=>t.includes(n)?t.filter(r=>r!==n):e.kind==="single"?[n]:[...t,n],ks=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:l})=>{let{strings:s}=e,[i,p]=Ar(""),[a,c]=Ar(""),u=Fr(null),y=tn(),v=(t.groupings??[]).length>1?t.groupings??[]:[],d=v.find(S=>S.id===a)?.options??null,k=Fn(i),E=n.filter(S=>r.includes(S.value)),b=n.filter(S=>!r.includes(S.value)&&Fn(S.label).includes(k)&&(d===null||d.includes(S.value))),_=R(t.find?.label??s.searchoptions,g(t.total??t.options.length));return Ae(Cs,{children:[Ae("div",{className:"enrol-apply-kit-fpanel-find",children:[U("input",{ref:u,type:"search",className:"form-control form-control-sm",placeholder:_,"aria-label":_,autoComplete:"off",value:i,onChange:S=>p(S.target.value)}),v.length>0?Ae("select",{className:"form-select form-select-sm","aria-label":s.grouping,value:a,onChange:S=>c(S.target.value),children:[U("option",{value:"",children:s.allgroupings}),v.map(S=>U("option",{value:S.id,children:S.name},S.id))]}):null]}),Ae("div",{className:"enrol-apply-kit-fpanel-list",role:"group","aria-labelledby":o,children:[[...E,...b.slice(0,Vn)].map(S=>Ae("button",{type:"button",className:"enrol-apply-kit-fpanel-row","aria-pressed":r.includes(S.value),onClick:()=>{y(()=>u.current),l(Br(t,r,S.value))},children:[U("span",{className:"enrol-apply-kit-box","aria-hidden":"true",children:U(ce,{assets:e,name:"tick"})}),U("span",{className:"enrol-apply-kit-fpanel-label",children:S.label})," ",U(Ye,{value:S.count})]},S.value)),b.length>Vn?U("p",{className:"enrol-apply-kit-note",children:R(v.length>0?s.moregrouping:s.more,g(b.length-Vn))}):null,E.length+b.length===0?U("p",{className:"enrol-apply-kit-note",children:t.find?.nomatch??s.nomatch}):null]})]})},Es=({assets:e,facet:t,shown:n,chosen:r,headid:o,onChoose:l})=>{let s=t.kind==="single",i=s?[{value:"",label:e.strings.any},...n]:n,p=r[0]??"",a=n.some(u=>u.value===p)?p:"",c=u=>{l(s?u===""?[]:[u]:Br(t,r,u))};return U("div",{className:"enrol-apply-kit-fpanel-opts",role:s?"radiogroup":"group","aria-labelledby":o,onKeyDown:s?u=>en(u,y=>c(i[y].value)):void 0,children:i.map(u=>Ae("button",{type:"button",className:"enrol-apply-kit-fpanel-opt",onClick:()=>c(u.value),...s?{role:"radio","aria-checked":u.value===p,tabIndex:u.value===a?0:-1}:{"aria-pressed":r.includes(u.value)},children:[U("span",{className:"enrol-apply-kit-fpanel-label",children:u.label})," ",U(Ye,{value:u.count})]},u.value))})},Ns=({assets:e,facet:t,chosen:n,onChoose:r})=>{let o=bs(),l=t.options.filter(i=>i.count!==0||n.includes(i.value)),s=t.options.length>Rs?ks:Es;return Ae("div",{className:"enrol-apply-kit-fpanel-group",children:[U("div",{className:"enrol-apply-kit-fpanel-head",id:o,children:t.label}),U(s,{assets:e,facet:t,shown:l,chosen:n,headid:o,onChoose:r}),t.note?U("p",{className:"enrol-apply-kit-note",children:t.note}):null]})},$n=({assets:e,id:t,open:n,sheet:r=!1,facets:o,values:l,total:s,note:i,onChange:p,onClear:a,onShow:c})=>{let{strings:u}=e,y=Fr(null),v=o.some(d=>d.options.some(k=>k.count!==void 0));return vs(()=>{n&&y.current?.focus()},[n,r]),Ae("div",{className:"enrol-apply-kit-fpanel"+(r?" enrol-apply-kit-fpanel--sheet":""),id:t,role:"dialog","aria-label":u.filters,tabIndex:-1,hidden:!n,ref:y,children:[Ae("div",{className:"enrol-apply-kit-fpanel-body",children:[o.map(d=>U(Ns,{assets:e,facet:d,chosen:l[d.key]??[],onChoose:k=>p(Wn(l,d.key,k))},d.key)),i?U("div",{className:"enrol-apply-kit-note",children:i}):null]}),Ae("div",{className:"enrol-apply-kit-fpanel-foot",children:[U("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:a,children:u.clearfilters}),U("button",{type:"button",className:"btn btn-sm btn-primary",onClick:c,children:s!==null&&v?R(u.showcount,g(s)):u.show})]})]})};import{useEffect as Ss,useRef as _s}from"react";import{jsx as wt,jsxs as xs}from"react/jsx-runtime";var qn=({assets:e,search:t,open:n,narrow:r=!1,onOpen:o,onEscape:l,onLeave:s,button:i,input:p})=>{let a=_s(n);return Ss(()=>{n&&!a.current&&p.current?.focus(),a.current=n},[n,p]),n?xs("span",{className:"enrol-apply-kit-search-field",onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||s(c.relatedTarget)},children:[t.busy&&t.value.trim().length>=t.min?wt("span",{className:"enrol-apply-kit-spin","aria-hidden":"true"}):wt(ce,{assets:e,name:"search"}),wt("input",{ref:p,type:"search",className:"enrol-apply-kit-search-input","aria-label":t.placeholder,placeholder:r&&t.short?t.short:t.placeholder,autoComplete:"off",value:t.value,onChange:c=>t.onChange(c.target.value),onKeyDown:c=>{c.key==="Escape"&&(c.preventDefault(),l())}}),t.value!==""?wt("button",{type:"button",className:"enrol-apply-kit-eraser","aria-label":e.strings.cleartext,"data-enrol-apply-kit-tip":e.strings.cleartext,onMouseDown:c=>c.preventDefault(),onClick:()=>{t.onChange(""),p.current?.focus()},children:wt(ce,{assets:e,name:"eraser"})}):null]}):wt(Pt,{assets:e,icon:"search",label:t.placeholder,onClick:o,ref:i})};import{useCallback as Ms,useEffect as Ps,useLayoutEffect as Ls,useRef as Ts,useState as As}from"react";import{jsx as Kn,jsxs as Dr}from"react/jsx-runtime";var Fs=e=>{let t=e?.querySelector('[aria-checked="true"]');if(!e||!t||t.offsetWidth===0)return null;let n=window.getComputedStyle(e).direction==="rtl"?t.offsetLeft+t.offsetWidth-e.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${n}px, ${t.offsetTop}px)`}},yt=({label:e,value:t,cells:n,onChange:r})=>{let o=Ts(null),[l,s]=As(null),i=n.filter(c=>c.count!==0||c.value===t),p=i.some(c=>c.value===t)?t:i[0]?.value,a=Ms(()=>{let c=Fs(o.current);s(u=>JSON.stringify(u)===JSON.stringify(c)?u:c)},[]);return Ls(a),Ps(()=>{if(!o.current||typeof ResizeObserver>"u")return;let c=new ResizeObserver(a);return c.observe(o.current),()=>c.disconnect()},[a]),Dr("div",{className:"enrol-apply-kit-root enrol-apply-kit-seg"+(l?" enrol-apply-kit-seg--thumb":""),role:"radiogroup","aria-label":e,ref:o,onKeyDown:c=>en(c,u=>r(i[u].value)),children:[l?Kn("span",{className:"enrol-apply-kit-seg-thumb","aria-hidden":"true",style:l}):null,i.map(c=>Dr("button",{type:"button",className:"enrol-apply-kit-seg-cell",role:"radio","aria-checked":c.value===t,tabIndex:c.value===p?0:-1,onClick:()=>r(c.value),children:[Kn("span",{children:c.label})," ",Kn(Ye,{value:c.count})]},c.value))]})};import{useCallback as Or,useEffect as Bs,useState as Ds}from"react";var Ir=(e,t)=>{let[n,r]=Ds(null),o=n===null?null:`${e}-${n}`,l=Or(()=>o===null?null:t.current?.querySelector(`[aria-controls="${CSS.escape(o)}"]`)??null,[o,t]),s=Or(()=>{l()?.focus(),r(null)},[l]);return Bs(()=>{if(o===null)return;let i=a=>{let c=a.target;!document.getElementById(o)?.contains(c)&&!l()?.contains(c)&&r(null)},p=a=>{a.key==="Escape"&&!a.defaultPrevented&&(a.preventDefault(),s())};return document.addEventListener("pointerdown",i,!0),document.addEventListener("focusin",i,!0),document.addEventListener("keydown",p),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("focusin",i,!0),document.removeEventListener("keydown",p)}},[o,l,s]),{layer:n,setLayer:r,closeLayer:s}};import{useCallback as Wr,useEffect as Gn,useRef as jn,useState as Hs}from"react";import{useCallback as Vr,useEffect as Os,useRef as Qn}from"react";var Hr=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};var Is=400,Un=e=>{let t=Qn(!1),n=Qn(null),r=Qn(null),o=Vr(()=>{n.current=null,r.current?.(),r.current=null},[]),l=Vr(s=>{if(!t.current){s();return}n.current=s,r.current??=Hr(e)},[e]);return Os(()=>{let s=0,i=()=>{window.clearTimeout(s),t.current=!1,n.current?.(),o()},p=()=>{window.clearTimeout(s),t.current=!0},a=()=>{window.clearTimeout(s),s=window.setTimeout(i,Is)},c=u=>{u.key==="Tab"&&i()};return document.addEventListener("pointerdown",p,!0),document.addEventListener("pointerup",a,!0),document.addEventListener("click",i,!0),document.addEventListener("contextmenu",i,!0),document.addEventListener("pointercancel",i,!0),document.addEventListener("keydown",c,!0),()=>{document.removeEventListener("pointerdown",p,!0),document.removeEventListener("pointerup",a,!0),document.removeEventListener("click",i,!0),document.removeEventListener("contextmenu",i,!0),document.removeEventListener("pointercancel",i,!0),document.removeEventListener("keydown",c,!0),window.clearTimeout(s),t.current=!1,o()}},[o]),{afterPress:l,forget:o}};var Vs=e=>{let t=e?.getBoundingClientRect();return t!==void 0&&t.width>0&&t.bottom>0&&t.top<window.innerHeight},Ws=()=>{let e=document.activeElement;return e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))},$r=(e,t,n)=>{let r=jn(null),o=jn(null),l=jn(!1),[s,i]=Hs(!1),{afterPress:p,forget:a}=Un("enrol-apply-kit-fold"),c=t!==void 0,u=c&&s,y=Wr(()=>p(()=>i(!1)),[p]),v=Wr(()=>{a(),n(),i(!0),o.current?.focus()},[a,n]),d=()=>{a(),l.current=!0,i(!1)};return Gn(()=>{l.current&&(l.current=!1,r.current?.focus())},[s]),Gn(()=>{if(!c)return;let b=_=>{_.key!=="/"||_.ctrlKey||_.metaKey||_.altKey||_.defaultPrevented||Ws()||!Vs(e.current)||(_.preventDefault(),v())};return document.addEventListener("keydown",b),()=>document.removeEventListener("keydown",b)},[c,v,e]),Gn(()=>{if(!u)return;let b=_=>{e.current?.contains(_.target)||y()};return document.addEventListener("pointerdown",b,!0),()=>document.removeEventListener("pointerdown",b,!0)},[u,y,e]),{searching:u,openSearch:v,closeSearch:d,leaveSearch:b=>{(t===""||b!==null&&!e.current?.contains(b))&&y()},escape:b=>{b.key==="Escape"&&!b.defaultPrevented&&u&&(b.preventDefault(),d())},button:r,input:o}};import{Fragment as Js,jsx as _e,jsxs as on}from"react/jsx-runtime";var Us=576,Gs=(e,t)=>{let[n,r]=Ks(!1);return qs(()=>{let o=e.current;if(t!==void 0||!o)return;let l=()=>{let i=o.getBoundingClientRect().width;i>0&&r(i<Us)};if(l(),typeof ResizeObserver>"u")return;let s=new ResizeObserver(l);return s.observe(o),()=>s.disconnect()},[e,t]),t??n},js=({assets:e,count:t,words:n,narrow:r})=>{let{total:o,text:l,spoken:s}=t,i=o===1&&n.thingsOne?n.thingsOne:n.things,p=l??(o===null?"":V(e.strings.count,{count:g(o),things:i})),a=r&&l===void 0&&o!==null?g(o):p,c=s??p;return _e("span",{className:"enrol-apply-kit-bar-count","data-region":"enrol-apply-kit-total","aria-live":"polite",children:a===c?a:on(Js,{children:[_e("span",{"aria-hidden":"true",children:a}),_e("span",{className:"visually-hidden",children:c})]})})},zs=({assets:e,facets:t=[],values:n,onFacets:r,extraChips:o=[]})=>[...t.flatMap(l=>(n[l.key]??[]).map(s=>({key:JSON.stringify([l.key,s]),text:V(e.strings.facetchip,{facet:l.label,value:l.options.find(i=>i.value===s)?.label??s}),onRemove:()=>r(Wn(n,l.key,n[l.key].filter(i=>i!==s)))}))),...o.map(l=>({...l,key:`extra-${l.key}`}))],Ys=({assets:e,search:t})=>{let n=t?.value.trim()??"";return t&&n!==""&&n.length>=t.min?[{key:"search",text:R(e.strings.searchchip,n),onRemove:()=>t.onChange("")}]:[]},vt=e=>{let{id:t,assets:n,count:r,onFacets:o,scope:l,facets:s=[],search:i}=e,p=qr(null),a=qr(null),c=Gs(p,e.narrow),u=Ir(t,p),{layer:y,setLayer:v,closeLayer:d}=u,{searching:k,openSearch:E,closeSearch:b,leaveSearch:_,escape:S,button:$,input:O}=$r(p,i?.value,$s(()=>v(null),[v])),X=zs(e),J=k?X:[...X,...Ys(e)],q=s.length>0||!!e.panelNote,ne=c&&y==="filters",K=q?_e($n,{assets:n,id:`${t}-filters`,open:y==="filters",sheet:ne,facets:s,values:e.values,total:r.total,note:e.panelNote,onChange:o,onClear:()=>e.onClearFilters?e.onClearFilters():o({}),onShow:d}):null;return on("div",{className:"enrol-apply-kit-bar"+(c?" enrol-apply-kit-bar--narrow":"")+(k?" enrol-apply-kit-bar--searching":""),id:t,"data-region":"enrol-apply-kit-bar",role:"group","aria-label":e.label,ref:p,onKeyDown:y===null?S:void 0,children:[l?_e(yt,{...l}):null,_e("span",{className:"enrol-apply-kit-bar-spacer"}),on("div",{className:"enrol-apply-kit-bar-controls",children:[on("div",{className:"enrol-apply-kit-bar-cluster",children:[_e(js,{assets:n,count:r,words:e.words,narrow:c}),_e(Tr,{id:t,assets:n,columns:e.columns,view:e.view,downloads:e.downloads??[],inforce:q?X.length:null,filters:a,...u})]}),i?_e("div",{className:"enrol-apply-kit-capsule enrol-apply-kit-search",children:_e(qn,{assets:n,search:i,open:k,narrow:c,onOpen:E,onEscape:b,onLeave:_,button:$,input:O})}):null,ne?Qs(K,p.current?.closest(".modal, dialog")??document.body):K]}),_e(Dn,{assets:n,chips:J,onClearAll:e.onClearAll,aside:e.aside,fallback:()=>$.current??O.current??a.current})]})};import{createRoot as rc}from"react-dom/client";import{jsx as lc}from"react/jsx-runtime";var He=(e,t)=>{let n=Math.max(0,t);if(n<3600)return R(e.waitminutes,g(Math.max(1,Math.round(n/60))));if(n<86400)return R(e.waithours,g(Math.round(n/3600)));let r=Math.floor(n/86400),o=Math.round((n-r*86400)/3600);return o===24&&(r++,o=0),o>0&&r<10?V(e.waitdayshours,{days:g(r),hours:g(o)}):R(e.waitdays,g(r))},sn=e=>{let t=document.createElement("template");return t.innerHTML=e,(t.content.textContent||"").replace(/\s+/g," ").trim()};import{jsx as Ve,jsxs as zn}from"react/jsx-runtime";var Xs=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(n=>n>=1&&n<=t).sort((n,r)=>n-r),bt=({labels:e,page:t,perpage:n,perpages:r,total:o,shown:l,narrow:s,onPage:i,onPerpage:p})=>{let a=Zs(),c=Math.max(1,Math.ceil(o/n)),u=t+1,y=o>0?t*n+1:0,v=o>0?y+l-1:0,d=[];if(s)d=[Ve("span",{className:"enrol_apply-rview-pager-gap",children:V(e.pageof,{page:g(u),pages:g(c)})},"of")];else{let k=Xs(u,c);k.forEach((E,b)=>{b>0&&E-k[b-1]>1&&d.push(Ve("span",{className:"enrol_apply-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${E}`)),d.push(Ve("button",{type:"button","aria-current":E===u?"page":void 0,onClick:()=>i(E-1),children:g(E)},E))})}return zn("div",{className:"enrol_apply-rview-foot",children:[Ve("span",{className:"enrol_apply-rview-num","data-region":"enrol_apply-range",children:V(e.range,{from:g(y),to:g(v),total:g(o)})}),c>1?zn("nav",{className:"enrol_apply-rview-pager","aria-label":e.pages,children:[Ve("button",{type:"button",disabled:u===1,onClick:()=>i(t-1),children:e.previous}),d,Ve("button",{type:"button",disabled:u===c,onClick:()=>i(t+1),children:e.next})]}):null,zn("span",{className:"enrol_apply-rview-perpage",children:[Ve("label",{htmlFor:a,children:e.perpage}),Ve("select",{id:a,className:"form-select form-select-sm",value:n,onChange:k=>p(Number(k.target.value)),children:r.map(k=>Ve("option",{value:k,children:g(k)},k))})]})]})};var re=e=>{let t=window.M?.util;t?.js_pending(e);let n=!0;return()=>{n&&(n=!1,t?.js_complete(e))}};import{useState as sl}from"react";import{useEffect as el,useRef as an}from"react";var Rt=(e,t,n,r,o)=>({defaultWidth:l=>e[l]??t,minimumWidth:l=>n[l]??r,maximum:o}),xe=(e,t,n)=>Math.min(e.maximum,Math.max(e.minimumWidth(n),t[n]??e.defaultWidth(n)));import{Fragment as ol,jsx as T,jsxs as Fe}from"react/jsx-runtime";var ln=16,tl={ascending:"\u25B2",descending:"\u25BC",none:""},nl=(e,t)=>e?t==="asc"?"ascending":"descending":"none",Kr=(e,t,n)=>t===e.length-1?void 0:{width:`${n}px`},rl=({selection:e,rows:t})=>{let n=an(null),r=t.filter(s=>!e.locked.has(s.id)),o=r.filter(s=>e.selected.has(s.id)).length,l=r.length>0&&o===r.length;return el(()=>{n.current&&(n.current.indeterminate=o>0&&!l)},[o,l]),Fe("label",{className:"enrol_apply-rview-pickwrap",children:[T("input",{ref:n,type:"checkbox",className:"enrol_apply-rview-pick",checked:l,disabled:r.length===0,onChange:s=>e.onSelectPage(s.target.checked)}),T("span",{className:"visually-hidden",children:e.pagelabel})]})},Yn=({selection:e,row:t})=>e.locked.has(t.id)?T("span",{className:"enrol_apply-rview-pickwrap enrol_apply-rview-pick--none"}):Fe("label",{className:"enrol_apply-rview-pickwrap",children:[T("input",{type:"checkbox",className:"enrol_apply-rview-pick",checked:e.selected.has(t.id),onChange:n=>e.onSelect(t.id,n.target.checked)}),T("span",{className:"visually-hidden",children:e.label(t)})]}),kt=({labels:e,columns:t,lead:n,rows:r,widths:o,sizing:l,sort:s,direction:i,selection:p,renderLead:a,renderCell:c,onSort:u,onWidth:y,onWidthCommit:v})=>{let d=an(null),k=an(null),E=an(null),b=kr(d,k),_=t.reduce((w,h)=>w+xe(l,o,h.key),0),S=t[t.length-1]?.key,$=w=>{w.currentTarget.classList.toggle("is-scrolled",w.currentTarget.scrollLeft>0)},O=(w,h)=>{let L=k.current?.querySelector(`col[data-col="${CSS.escape(w)}"]`);!L||!k.current||(w!==S&&(L.style.width=`${h}px`),k.current.style.width=`${_-xe(l,o,w)+h}px`)},X=(w,h)=>Math.round(Math.min(l.maximum,Math.max(l.minimumWidth(w),h))),J=w=>w===S&&d.current?Math.max(0,d.current.clientWidth-_):0,q=(w,h,L,I)=>L>0&&(I<0||h+L>=l.maximum)||I===0?h:X(w,h+L+I),ne=(w,h)=>{if(w.button!==0)return;w.preventDefault(),w.currentTarget.setPointerCapture(w.pointerId),w.currentTarget.classList.add("is-active");let L=xe(l,o,h);E.current={key:h,x:w.clientX,width:L,now:L,spare:J(h)}},K=w=>{let h=E.current;if(!h)return;let L=document.documentElement.dir==="rtl",I=(w.clientX-h.x)*(L?-1:1),j=q(h.key,h.width,h.spare,I);j!==h.now&&(O(h.key,j),h.now=j)},Re=w=>{let h=E.current;E.current=null,w.currentTarget.classList.remove("is-active"),h&&h.now!==h.width&&y(h.key,h.now)},pe=(w,h)=>{let L=document.documentElement.dir==="rtl",I=0;if(w.key==="ArrowRight")I=L?-ln:ln;else if(w.key==="ArrowLeft")I=L?ln:-ln;else if(w.key==="Home"){w.preventDefault(),y(h,null,!0);return}if(I===0)return;w.preventDefault();let j=q(h,xe(l,o,h),J(h),I);j!==xe(l,o,h)&&y(h,j,!0)};return Fe(ol,{children:[T("div",{className:"enrol_apply-rview-gridframe",ref:d,tabIndex:0,role:"region","aria-label":b?e.grid:e.caption,onScroll:$,children:Fe("table",{className:"enrol_apply-rview-grid",ref:k,style:{width:`${_}px`},children:[T("caption",{className:"visually-hidden",children:e.caption}),T("colgroup",{children:t.map((w,h)=>T("col",{"data-col":w.key,style:Kr(t,h,xe(l,o,w.key))},w.key))}),T("thead",{children:T("tr",{children:t.map(w=>{let h=nl(s===w.key,i),L=T("span",{className:"enrol_apply-rview-th-title",children:w.title}),I=w.sortable?Fe("button",{type:"button",className:"enrol_apply-rview-sortbtn",onClick:()=>u(w.key),children:[L,T("span",{className:"enrol_apply-rview-arrow","aria-hidden":"true",children:tl[h]})]}):T("span",{className:"enrol_apply-rview-plain",children:L});return Fe("th",{scope:"col",className:w.key===n?"enrol_apply-rview-fixed":void 0,"aria-sort":w.sortable?h:void 0,title:w.title,"data-column":w.key,children:[p&&w.key===n?Fe("div",{className:"enrol_apply-rview-lead",children:[T(rl,{selection:p,rows:r}),I]}):I,T("span",{className:"enrol_apply-rview-resize",role:"separator","aria-orientation":"vertical","aria-label":R(e.resize,w.title),"aria-valuemin":l.minimumWidth(w.key),"aria-valuemax":l.maximum,"aria-valuenow":xe(l,o,w.key),tabIndex:0,onPointerDown:j=>ne(j,w.key),onPointerMove:K,onPointerUp:Re,onPointerCancel:Re,onDoubleClick:()=>{xe(l,o,w.key)!==l.defaultWidth(w.key)&&y(w.key,null)},onKeyDown:j=>pe(j,w.key),onBlur:v})]},w.key)})})}),T("tbody",{children:r.map(w=>T("tr",{"data-record":w.id,className:p?.selected.has(w.id)?"enrol_apply-rview-row--selected":void 0,children:t.map(h=>h.key===n?T("th",{scope:"row",className:"enrol_apply-rview-fixed",children:p?Fe("div",{className:"enrol_apply-rview-lead",children:[T(Yn,{selection:p,row:w}),a(w,h)]}):a(w,h)},h.key):T("td",{children:c(w,h)},h.key))},w.id))})]})}),Fe("p",{className:"enrol_apply-rview-hint",children:[b?`${e.scrollhint} `:null,e.resizehint]})]})},Qr=({columns:e,lead:t,widths:n,sizing:r})=>{let o=e.reduce((s,i)=>s+xe(r,n,i.key),0),l=["enrol_apply-rview-skb--w80","enrol_apply-rview-skb--w60","enrol_apply-rview-skb--w40"];return T("div",{className:"enrol_apply-rview-gridframe","aria-hidden":"true",children:Fe("table",{className:"enrol_apply-rview-grid",style:{width:`${o}px`},children:[T("colgroup",{children:e.map((s,i)=>T("col",{style:Kr(e,i,xe(r,n,s.key))},s.key))}),T("thead",{children:T("tr",{children:e.map(s=>T("th",{className:s.key===t?"enrol_apply-rview-fixed":void 0,children:T("span",{className:"enrol_apply-rview-plain",children:T("span",{className:"enrol_apply-rview-th-title",children:s.title})})},s.key))})}),T("tbody",{children:Array.from({length:8},(s,i)=>T("tr",{className:"enrol_apply-rview-sk",children:e.map((p,a)=>T("td",{className:p.key===t?"enrol_apply-rview-fixed":void 0,children:T("span",{className:"enrol_apply-rview-skb "+l[(i+a)%3]})},p.key))},i))})]})})};import{jsx as ve,jsxs as Lt}from"react/jsx-runtime";var ll=({labels:e,row:t,single:n,selection:r,renderCard:o})=>{let[l,s]=sl(!1),i=o(t),p=!n||l,a=r?.selected.has(t.id)??!1;return Lt("article",{className:"enrol_apply-rview-card"+(a?" enrol_apply-rview-card--selected":""),role:"listitem","data-record":t.id,children:[Lt("div",{className:"enrol_apply-rview-card-l1",children:[r?ve(Yn,{selection:r,row:t}):null,i.head]}),i.lines,i.fields.length>0?Lt("div",{className:"enrol_apply-rview-card-more",children:[n?ve("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":l,onClick:()=>s(!l),children:l?e.less:e.more}):null,p?ve("dl",{className:"enrol_apply-rview-card-list",children:i.fields.map(c=>Lt("div",{className:"enrol_apply-rview-card-item",children:[ve("dt",{children:c.title}),ve("dd",{children:c.content})]},c.key))}):null]}):null]})},Et=({labels:e,rows:t,single:n,selection:r,renderCard:o})=>ve("div",{className:"enrol_apply-rview-cards"+(n?" enrol_apply-rview-cards--single":""),role:"list",children:t.map(l=>ve(ll,{labels:e,row:l,single:n,selection:r,renderCard:o},l.id))}),Ur=({single:e})=>ve("div",{className:"enrol_apply-rview-cards"+(e?" enrol_apply-rview-cards--single":""),"aria-hidden":"true",children:Array.from({length:e?4:6},(t,n)=>Lt("div",{className:"enrol_apply-rview-card enrol_apply-rview-sk",children:[ve("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),ve("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"}),ve("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),ve("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"})]},n))});import{Fragment as Gr,jsx as We,jsxs as Nt}from"react/jsx-runtime";var Tt=({labels:e,onRetry:t})=>Nt("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",We("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:t,children:e.retry})]}),al=({labels:e,loaded:t,error:n,total:r,filtered:o,cards:l,narrow:s,skeleton:i,children:p,onRetry:a})=>{let c=We(Tt,{labels:e,onRetry:a});return n&&(!t||r===0)?c:t?r===0?Nt("div",{className:"enrol_apply-rview-empty",children:[We("p",{className:"enrol_apply-rview-empty-title",children:o?e.nomatch:e.empty}),o?We("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]}):Nt("div",{className:"enrol_apply-rview-dim",children:[n?c:null,p]}):Nt(Gr,{children:[l?We(Ur,{single:s}):We(Qr,{...i}),We("span",{className:"visually-hidden",role:"status",children:e.loading})]})},Ct=e=>Nt(Gr,{children:[Nt("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?We("div",{className:"enrol_apply-rview-progress"}):null,We(al,{...e})]}),e.dock??null]});var il="table",Me="methods",Jn="enrolApplyQueue",cl=e=>e.sort===""?!0:e.show===Me?e.sort==="awaiting"&&e.direction==="desc":e.sort==="wait"&&e.direction==="asc",ul=(e,t,n)=>{let r=[];return t.scope!=="all"&&r.push(["status",String(t.scope==="pending"?e.statuses.pending:e.statuses.deferred)]),t.search!==""&&r.push(["search",t.search]),Object.keys(t.filters).sort().forEach(o=>{t.filters[o]!==""&&r.push([o,t.filters[o]])}),n?(t.show===Me&&r.push(["show",Me]),cl(t)||r.push(["sort",t.sort],["dir",t.direction]),t.page>0&&r.push(["page",String(t.page)]),t.perpage!==e.perpage&&r.push(["perpage",String(t.perpage)])):r.push(["view",il]),r},At=(e,t,n)=>{let r=new URL(e.pageurl,window.location.href);return ul(e,t,n).forEach(([o,l])=>r.searchParams.set(o,l)),r.toString()},jr=e=>({scope:e.initial.scope,search:e.initial.search,filters:Object.fromEntries(e.initial.filters.map(t=>[t.name,t.value])),sort:e.initial.sort,direction:e.initial.direction,page:e.initial.page,perpage:e.initial.perpage,show:e.methods!==null?e.initial.show:""}),cn=(e,t,n)=>{let r=At(e,t,!0),o={[Jn]:t};try{n&&r!==window.location.href?window.history.pushState(o,"",r):window.history.replaceState(o,"",r)}catch{}document.querySelectorAll('[data-enrol-apply-queue="tablelink"]').forEach(l=>{l.href=At(e,t,!1)})},zr=e=>{if(e===null||typeof e!="object"||!(Jn in e))return null;let t=e[Jn];return{...t,show:t.show??""}};var un=e=>Object.fromEntries(e.filter(([,t])=>t!=="").map(([t,n])=>[t,[n]])),dn=(e,t)=>[...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,t[n]?.[0]??""]).filter(([n,r])=>r!==(e[n]?.[0]??"")),pn=(e,t)=>({catalogue:e.columns.map(n=>({key:n.key,label:n.title,fixed:n.fixed})),shown:e.columns.filter(n=>n.fixed||n.active).map(n=>n.key),sets:e.presets.map(n=>({name:n.name,label:t(n.name),active:n.active})),isDefault:e.usedefault,hasWidths:e.haswidths,onChange:n=>e.columns.filter(r=>!r.fixed&&r.active!==n.includes(r.key)).forEach(r=>e.onColumn(r.key,!r.active)),onSet:n=>e.presets.filter(r=>r.name===n).forEach(r=>e.onPreset(r)),onDefault:e.onDefaultColumns,onResetWidths:e.onResetWidths}),mn=(e,t,n,r)=>({value:e,automatic:!0,choices:[{value:"table"},{value:"cards"},...t.map(o=>({...o,separated:!0}))],links:[n],onChange:r});import{Fragment as wl,jsx as Zn,jsxs as yl}from"react/jsx-runtime";var Ft="all",St="group",dl=(e,t)=>{switch(t){case"everything":return e.preseteverything;case"glance":return e.presetglance;case"answers":return e.presetanswers;default:return t}},Yr=(e,t)=>{switch(t){case"course":return{label:e.searchcourses,nomatch:e.nocoursematch};case"category":return{label:e.searchcategories,nomatch:e.nocategorymatch};default:return{label:e.searchgroups,nomatch:e.nogroupmatch}}},pl=(e,t)=>t.omitted<=0?"":R(t.name==="category"?e.omittedcategories:e.omittedcourses,g(t.omitted)),ml=(e,t)=>[...t.facets.map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:Yr(e,n.name),note:pl(e,n),total:n.options.length+Math.max(0,n.omitted)})),...t.fieldfilters.filter(n=>n.control==="select").map(n=>({key:n.name,label:n.title,kind:"single",options:n.options,find:Yr(e,"")}))],fl=(e,t,n)=>n.map(r=>{let o=e.filters[r.key]??"",l=r.options.some(s=>s.value===o)||t.filters.some(s=>s.name===r.key&&s.value===o);return[r.key,l&&!(r.key===St&&o===Ft)?o:""]}),gl=(e,t,n)=>n==="appliedfrom"?e.appliedfrom:n==="appliedto"?e.appliedto:t.fieldfilters.find(r=>r.name===n)?.title??n,hl=({labels:e,rows:t,methods:n,narrow:r})=>{let o=t===null?null:t.total;if(n===void 0)return{total:o};if(n===null)return{total:o,text:""};let l=nn(e,"methods",n);return{total:o,text:r?g(n):l,spoken:l}},Jr=e=>{let{labels:t,assets:n,rows:r,query:o}=e,l=e.methods!==void 0,s=r===null?[]:ml(t,r),i=r===null?{}:un(fl(o,r,s)),p=r===null?[]:r.filters.filter(a=>!s.some(c=>c.key===a.name)).map(a=>({key:a.name,text:V(n.strings.facetchip,{facet:gl(t,r,a.name),value:a.value}),onRemove:()=>e.onFilter(a.name,"")}));return Zn(vt,{id:"enrol_apply-queuebar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:hl(e),scope:{label:t.scope,value:o.scope,cells:[{value:"all",label:t.all},{value:"pending",label:t.pending},{value:"deferred",label:t.deferred}],onChange:e.onScope},facets:s,values:i,onFacets:a=>dn(i,a).forEach(([c,u])=>e.onFilter(c,u)),panelNote:yl(wl,{children:[t.morefiltershelp," ",Zn("a",{href:e.tableurl,children:t.morefilters})]}),extraChips:p,aside:e.reporturl!==""?Zn("a",{className:"enrol_apply-qview-tolink",href:e.reporturl,children:t.openreport}):null,columns:l?void 0:pn(e,a=>dl(t,a)),view:mn(l?o.show:e.view,e.extraViews,{label:t.coretable,href:e.tableurl},e.onView),search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{memo as vl}from"react";import{Fragment as Rl,jsx as Xn}from"react/jsx-runtime";var Zr=(e,t)=>t?e.split(`
`).map(n=>n.trim()).filter(n=>n!==""):[e],bl=({html:e,name:t,title:n,decorative:r=!1,block:o=!1})=>Xn(o?"div":"span",{className:t,title:n,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:e}}),de=vl(bl),fn=({parts:e})=>Xn(Rl,{children:e.map((t,n)=>Xn(de,{name:n===0?"enrol_apply-rview-c":"enrol_apply-rview-sub",title:sn(t),html:t},n))});import{Fragment as Tl,jsx as D,jsxs as _t}from"react/jsx-runtime";var kl={applicant:320,course:240,wait:150,group:180,comment:260,details:260,history:130},El=180,Nl={applicant:200},Cl=80,Sl=800,gn=Rt(kl,El,Nl,Cl,Sl),_l={deferred:"enrol_apply-status--warning",key:"enrol_apply-status--info",appliedbefore:"enrol_apply-status--neutral",own:"enrol_apply-status--neutral",deciding:"enrol_apply-status--warning",full:"enrol_apply-status--neutral"},at=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",er=({html:e})=>D(fn,{parts:[e]}),Xr=({tag:e})=>{let t=_l[e.kind]??"enrol_apply-status--neutral",n=e.title!==""&&e.title!==e.text;return _t("span",{className:"enrol_apply-status "+t,title:n?e.title:void 0,children:[e.text,n?D("span",{className:"visually-hidden",children:" "+e.title}):null]})},xl=({row:e})=>e.applicant.profileurl===""?D("span",{className:"enrol_apply-qview-name",children:e.applicant.fullname}):D("a",{className:"enrol_apply-qview-name",href:e.applicant.profileurl,children:e.applicant.fullname}),Ml=({labels:e,row:t})=>D("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,"aria-label":R(e.reviewapplicant,t.applicant.fullname),children:e.review}),Pl=({row:e})=>_t(Tl,{children:[D(de,{decorative:!0,name:"enrol_apply-qview-picture",html:e.applicant.picture}),_t("div",{className:"enrol_apply-qview-whotext",children:[D("span",{className:"enrol_apply-rview-c",children:D(xl,{row:e})}),e.applicant.identity.map(t=>D("span",{className:"enrol_apply-rview-sub",title:t.value,children:t.value},t.name)),e.applicant.tags.length>0?D("span",{className:"enrol_apply-qview-tags",children:e.applicant.tags.map(t=>D(Xr,{tag:t},t.kind))}):null]})]}),tr=({labels:e,row:t})=>_t("div",{className:"enrol_apply-qview-who",children:[D(Pl,{row:t}),D(Ml,{labels:e,row:t})]}),nr=({labels:e,row:t})=>{let n=[];return t.method.deciding&&n.push({kind:"deciding",text:e.grantsdeciding,title:""}),t.method.full&&n.push({kind:"full",text:e.methodfull,title:e.methodfullwarn}),n.length===0?null:D("span",{className:"enrol_apply-qview-tags",children:n.map(r=>D(Xr,{tag:r},r.kind))})},Ll=({row:e})=>e.method.queueurl===""?D("span",{children:e.method.name}):D("a",{href:e.method.queueurl,children:e.method.name}),Bt=({labels:e,row:t})=>_t("div",{className:"enrol_apply-qview-course",children:[D("span",{className:"enrol_apply-rview-c",title:t.course.name,children:t.course.url===""?D("span",{className:"enrol_apply-qview-coursename",children:t.course.name}):D("a",{className:"enrol_apply-qview-coursename",href:t.course.url,children:t.course.name})}),_t("div",{className:"enrol_apply-qview-methodline",children:[D("span",{className:"enrol_apply-rview-sub",title:t.method.name,children:D(Ll,{row:t})}),D(nr,{labels:e,row:t})]})]});var Je=(e,t,n)=>{let r=document.createElement("input");r.type="hidden",r.name=t,r.value=n,e.appendChild(r)},eo=e=>{let t=document.createElement("form");t.method="post",t.action=e.action,t.hidden=!0,Je(t,"sesskey",e.sesskey),Je(t,"formaction",e.decision),e.userenrolments.forEach(n=>Je(t,"userenrolments[]",String(n))),Je(t,"outcomemessage",e.messages===null?e.message:""),Object.entries(e.messages??{}).forEach(([n,r])=>Je(t,`outcomemessages[${n}]`,r)),Je(t,"decisionnote",e.note),e.decision==="confirm"&&e.messages===null&&(e.groups?.forEach(n=>Je(t,"groups[]",String(n))),e.roleid!==null&&Je(t,"roleid",String(e.roleid))),document.body.appendChild(t),t.submit()};var to=(e,t)=>{let n=t.decision!==null&&e!==null&&e.candecide;return{decides:n,notingroup:!!e?.notingroup,narrowed:!!e?.narrowed,viewonly:e!==null&&!n,groupdefault:e?.groupdefault??"",allcolumns:e?.columns??[],usedefault:e?.preference.usedefault??!0,presets:e?.presets??[],total:e?.total??0,list:(e?.rows??[]).map(r=>({...r,id:r.userenrolmentid}))}},no=(e,t,n,r)=>{let{list:o,decides:l}=n,s=new Set(o.filter(y=>!y.selectable).map(y=>y.id)),i=o.filter(y=>e.has(y.id)),p=(y,v)=>t(d=>{let k=new Set(d);return v&&!s.has(y)?k.add(y):k.delete(y),k}),a=y=>t(()=>y?new Set(o.filter(v=>!s.has(v.id)).map(v=>v.id)):new Set),u=l?{selected:e,locked:s,label:y=>R(r.selectapplicant,y.applicant.fullname),pagelabel:r.selectpage,onSelect:p,onSelectPage:a}:void 0;return{locked:s,chosen:i,selection:u}};import{useCallback as Dl,useEffect as Ol,useRef as or,useState as wn}from"react";import{fetchOne as hn}from"@moodle/lms/core/ajax";var ro=(e,t)=>hn({methodname:"enrol_apply_queue_rows",args:{enrolid:e,scope:t.scope,search:t.search,filters:Object.entries(t.filters).map(([n,r])=>({name:n,value:r})),page:t.page,perpage:t.perpage,sort:t.sort,direction:t.direction}}),oo=e=>hn({methodname:"enrol_apply_queue_methods",args:{scope:e.scope,search:e.search,filters:Object.entries(e.filters).map(([t,n])=>({name:t,value:n})),page:e.page,perpage:e.perpage,sort:e.sort,direction:e.direction}}),so=e=>hn({methodname:"enrol_apply_queue_summary",args:{enrolid:e}}),lo=(e,t)=>hn({methodname:"enrol_apply_set_queue_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}});import{Fragment as co,jsx as W,jsxs as ct}from"react/jsx-runtime";var Al={method:4,site:4,mentees:2},Dt=(e,t)=>Math.min(100,Math.max(0,Math.round(e*100/t))),it=({label:e,value:t,sub:n,meter:r,warn:o})=>ct("div",{className:"enrol_apply-rview-tile"+(o?" enrol_apply-rview-tile--warn":""),role:"listitem",children:[W("div",{className:"enrol_apply-rview-tile-label",children:e}),W("div",{className:"enrol_apply-rview-tile-value",children:t}),r!==null?W("span",{className:"enrol_apply-qview-meter"+(o?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:W("span",{style:{width:`${r}%`}})}):null,n!==""?W("div",{className:"enrol_apply-rview-tile-sub",children:n}):null]}),rr=e=>{let t=document.documentElement.lang||void 0;try{return new Intl.DateTimeFormat(t,{dateStyle:"short"}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleDateString()}},ao=({labels:e,summary:t})=>{let n=t.awaiting>0?R(e.oldest,He(e,t.oldestwait)):"",r=t.late>0?R(e.late,g(t.late)):"";return W(it,{label:e.awaiting,value:g(t.awaiting),sub:[n,r].filter(o=>o!=="").join(" \xB7 "),meter:null,warn:t.late>0})},Fl=({labels:e,summary:t})=>ct("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[W(ao,{labels:e,summary:t}),W(it,{label:e.deferred,value:g(t.deferred),sub:t.awaiting>0?R(e.deferredshare,g(Dt(t.deferred,t.awaiting))):"",meter:null,warn:!1}),t.sitefigures?ct(co,{children:[W(it,{label:e.courses,value:g(t.courses),sub:t.methods===1?e.methods_one:R(e.methods,g(t.methods)),meter:null,warn:!1}),W(it,{label:e.methodsfull,value:g(t.methodsfull),sub:e.methodsfullsub,meter:null,warn:t.methodsfull>0})]}):null]}),Bl=({labels:e,summary:t})=>{let n=t.narrowed?e.methodnote:"";return ct("div",{className:"enrol_apply-rview-band",role:"list","data-region":"enrol_apply-tiles",children:[t.places>0?W(it,{label:e.placestaken,value:V(e.ofmany,{taken:g(t.placestaken),total:g(t.places)}),sub:n,meter:Dt(t.placestaken,t.places),warn:t.placestaken>=t.places}):null,t.applicantlimit>0?W(it,{label:e.held,value:V(e.ofmany,{taken:g(t.applicants),total:g(t.applicantlimit)}),sub:n,meter:Dt(t.applicants,t.applicantlimit),warn:t.applicants*5>=t.applicantlimit*4}):null,W(ao,{labels:e,summary:t}),W(it,{label:e.status,value:t.open?e.open:e.closed,sub:t.open&&t.closes>0?R(e.closes,rr(t.closes)):"",meter:null,warn:!1})]})},io=({labels:e,kind:t,summary:n,error:r,onRetry:o})=>{let l=r?W(Tt,{labels:e,onRetry:o}):null;return n===null&&l?l:n===null?ct("div",{className:"enrol_apply-rview-band","aria-busy":"true",children:[Array.from({length:Al[t]},(s,i)=>ct("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[W("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),W("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"})]},i)),W("span",{className:"visually-hidden",role:"status",children:e.loadsummary})]}):ct(co,{children:[l,t==="method"?W(Bl,{labels:e,summary:n}):W(Fl,{labels:e,summary:n})]})};import{Fragment as sr,jsx as A,jsxs as Ze}from"react/jsx-runtime";var Il={course:300,awaiting:170,deferred:120,oldest:150,places:220,status:190,queue:170},uo=Rt(Il,150,{course:160},80,800),po={course:"asc",awaiting:"desc",oldest:"asc"},Hl=e=>[["course",e.coursemethod],["awaiting",e.awaiting],["deferred",e.deferred],["oldest",e.oldestwait],["places",e.placestaken],["status",e.status],["queue",e.queue]].map(([t,n])=>({key:t,title:n,sortable:t in po,default:!0,active:!0,fixed:t==="course"})),mo=e=>{let[t,n]=wn(null),[r,o]=wn(!1),[l,s]=wn(!1),i=or(0),p=or(null),a=or(e);a.current=e;let c=Dl(u=>{let y=++i.current;p.current||(p.current=re("enrol_apply/queue:methods")),o(!0),oo(u).then(v=>{y===i.current&&(v.page!==u.page&&a.current(v.page),n(v),s(!1),o(!1))}).catch(()=>{y===i.current&&(s(!0),o(!1))})},[]);return Ol(()=>{!r&&p.current&&(p.current(),p.current=null)},[r,t,l]),{answer:t,loading:r,error:l,load:c}},fo=(e,t)=>e!==null&&e.sort===t?e.direction==="asc"?"desc":"asc":po[t]??"asc",Vl=({labels:e,row:t})=>t.capacityknown?t.places<=0?A("span",{className:"enrol_apply-rview-c",children:R(e.takennolimit,g(t.placestaken))}):Ze(sr,{children:[A("span",{className:"enrol_apply-rview-c",children:V(e.ofmany,{taken:g(t.placestaken),total:g(t.places)})}),A("span",{className:"enrol_apply-qview-meter"+(t.placesfull?" enrol_apply-qview-meter--warn":""),"aria-hidden":"true",children:A("span",{style:{width:`${Dt(t.placestaken,t.places)}%`}})})]}):Ze("span",{className:"enrol_apply-rview-c",children:[A("span",{"aria-hidden":"true",children:"\u2013"}),A("span",{className:"visually-hidden",children:e.capacityhidden})]}),Wl=({labels:e,row:t})=>t.capacityknown?t.placesfull||t.limitreached?Ze("span",{className:"enrol_apply-status enrol_apply-status--neutral",title:e.methodfullwarn,children:[e.methodfull,A("span",{className:"visually-hidden",children:" "+e.methodfullwarn})]}):t.open?Ze(sr,{children:[A("span",{className:"enrol_apply-rview-c",children:e.open}),t.closes>0?A("span",{className:"enrol_apply-rview-sub",children:R(e.closes,rr(t.closes))}):null]}):A("span",{className:"enrol_apply-rview-c",children:e.closed}):A("span",{className:"visually-hidden",children:e.capacityhidden}),go=({labels:e,row:t})=>t.method.queueurl===""?null:Ze("a",{className:"btn btn-sm btn-outline-secondary",href:t.method.queueurl,children:[e.openqueue,A("span",{className:"visually-hidden",children:" "+t.method.name})]}),ho=({labels:e,row:t})=>A(Bt,{labels:e,row:{course:t.course,method:{...t.method,full:!1}}}),wo=({labels:e,row:t,column:n})=>{switch(n){case"awaiting":return A("span",{className:"enrol_apply-qview-figure","data-figure":"awaiting",children:g(t.awaiting)});case"deferred":return A("span",{className:"enrol_apply-qview-figure","data-figure":"deferred",children:g(t.deferred)});case"oldest":return A("span",{className:"enrol_apply-rview-c",children:He(e,t.oldestwait)});case"places":return A(Vl,{labels:e,row:t});case"status":return A(Wl,{labels:e,row:t});default:return A(go,{labels:e,row:t})}},$l=({labels:e,columns:t,rows:n,single:r})=>A(Et,{labels:e,rows:n,single:r,renderCard:o=>({head:Ze("div",{className:"enrol_apply-qview-methodhead",children:[A(ho,{labels:e,row:o}),A(go,{labels:e,row:o})]}),lines:A("dl",{className:"enrol_apply-rview-card-list",children:t.filter(l=>!["course","queue"].includes(l.key)).map(l=>Ze("div",{className:"enrol_apply-rview-card-item",children:[A("dt",{children:l.title}),A("dd",{children:A(wo,{labels:e,row:o,column:l.key})})]},l.key))}),fields:[]})}),yo=e=>{let{labels:t,answer:n,narrow:r}=e,[o,l]=wn({}),s=Hl(t),i=n===null?[]:n.rows.map(a=>({...a,id:a.method.id})),p=(a,c)=>{let u={...o};c===null?delete u[a]:u[a]=c,l(u)};return Ze(sr,{children:[A(Ct,{labels:t,loading:e.loading,loaded:n!==null,error:e.error,total:n===null?0:n.total,filtered:e.filtered,cards:r,narrow:r,skeleton:{columns:s,lead:"course",widths:o,sizing:uo},onRetry:e.onRetry,children:r?A($l,{labels:t,columns:s,rows:i,single:r}):A(kt,{labels:t,columns:s,lead:"course",rows:i,widths:o,sizing:uo,sort:n?.sort??"",direction:n?.direction??"desc",renderLead:a=>A(ho,{labels:t,row:a}),renderCell:(a,c)=>A(wo,{labels:t,row:a,column:c.key}),onSort:e.onSort,onWidth:p,onWidthCommit:()=>{}})}),n!==null&&n.total>0?A(bt,{labels:t,page:n.page,perpage:n.perpage,perpages:e.perpages,total:n.total,shown:n.rows.length,narrow:r,onPage:e.onPage,onPerpage:e.onPerpage}):null]})};import{useLayoutEffect as ql,useRef as Kl}from"react";import{jsx as yn,jsxs as vo}from"react/jsx-runtime";var Ql=4,Ul=e=>{ql(()=>{let t=e.current;if(!t)return;let n=document.documentElement.style,r=n.scrollPaddingBottom,o=()=>{let s=parseFloat(window.getComputedStyle(t).bottom)||0,i=`${Math.ceil(t.offsetHeight+s)+Ql}px`;n.scrollPaddingBottom=i,t.style.setProperty("--enrol-apply-dock-room",i);let p=document.activeElement;if(!p?.closest('[data-region="enrol_apply-rows"]'))return;let a=t.getBoundingClientRect(),c=p.getBoundingClientRect();c.bottom>a.top&&c.top<a.bottom&&p.scrollIntoView({block:"nearest",inline:"nearest"})};o();let l=typeof ResizeObserver>"u"?null:new ResizeObserver(o);return l?.observe(t),()=>{l?.disconnect(),n.scrollPaddingBottom=r}},[e])},bo=({labels:e,count:t,methods:n})=>yn("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?R(e.selected,g(t))+(n>1?" "+R(e.dockmethods,g(n)):""):""}),Ro=({labels:e,count:t,methods:n,actions:r,onDecide:o})=>{let l=Kl(null);return Ul(l),vo("div",{className:"enrol_apply-qview-dock",ref:l,role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[vo("span",{className:"enrol_apply-qview-dockcount",children:[R(e.selected,g(t)),n>1?yn("span",{className:"enrol_apply-qview-dockmethods",children:" "+R(e.dockmethods,g(n))}):null]}),yn("div",{className:"enrol_apply-qview-dockactions",children:r.map(s=>yn("button",{type:"button",className:"btn "+s.classes,onClick:i=>o(s.value,i.currentTarget),children:s.label},s.value))})]})};import{useEffect as jl,useId as zl,useRef as So,useState as dt}from"react";import{Fragment as Co,jsx as oe,jsxs as ut}from"react/jsx-runtime";var ko=5,Eo=e=>{let t=[];return e.forEach(n=>{let r=t.find(o=>o.id===n.method.id);r?r.rows.push(n):t.push({id:n.method.id,rows:[n]})}),t},lr=({labels:e,rows:t})=>{let n=t.length-ko;return ut("ul",{className:"enrol_apply-qview-sheetwho",children:[t.slice(0,ko).map(r=>ut("li",{children:[oe(de,{decorative:!0,name:"enrol_apply-qview-picture",html:r.applicant.picture}),oe("span",{children:r.applicant.fullname})]},r.id)),n>0?oe("li",{className:"enrol_apply-qview-sheetmore",children:R(e.andmore,g(n))}):null]})},Gl=({labels:e,id:t,group:n,approval:r,message:o,onMessage:l})=>{let s=n.rows[0],i=n.rows.length;return ut("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${t}-head`,children:[ut("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${t}-head`,children:[oe("strong",{children:s.course.name}),oe("span",{children:" \xB7 "+s.method.name})," ",oe(nr,{labels:e,row:s})]}),oe("div",{className:"enrol_apply-qview-sheetline",children:i===1?e.count_one:R(e.count,g(i))}),r&&s.method.full?oe("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,oe(lr,{labels:e,rows:n.rows}),oe("label",{className:"form-label",htmlFor:`${t}-message`,children:e.sheetmessage}),oe("textarea",{className:"form-control",id:`${t}-message`,rows:2,value:o,"aria-describedby":`${t}-head`,onChange:p=>l(n.id,p.target.value)}),s.method.queueurl!==""?ut("p",{className:"enrol_apply-qview-sheetopen",children:[oe("a",{href:s.method.queueurl,children:e.openmethod}),r?ut(Co,{children:[" ",oe("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},No=({labels:e,id:t,groups:n,approval:r,messages:o,onMessage:l})=>ut(Co,{children:[oe("div",{className:"alert alert-info",children:R(e.spans,g(n.length))}),n.map((s,i)=>oe(Gl,{labels:e,id:`${t}-method${i}`,group:s,approval:r,message:o[s.id]??"",onMessage:l},s.id))]});import{Fragment as vn,jsx as F,jsxs as se}from"react/jsx-runtime";var Yl="button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]",Jl=(e,t,n)=>{let r=g(n);return t==="cancel"?[R(n===1?e.sheetcancelone:e.sheetcancel,r),R(e.sheetcancelcommit,r)]:t==="wait"?[R(n===1?e.sheetwaitone:e.sheetwait,r),R(e.sheetwaitcommit,r)]:[R(n===1?e.sheetconfirmone:e.sheetconfirm,r),R(e.sheetconfirmcommit,r)]},ar=({id:e,text:t})=>F("div",{className:"form-text",id:e,children:t}),_o=({id:e,label:t,help:n,value:r,last:o,onChange:l})=>se("div",{className:o?"mb-0":"mb-3",children:[F("label",{className:"form-label",htmlFor:e,children:t}),F("textarea",{className:"form-control",id:e,rows:3,value:r,"aria-describedby":`${e}help`,onChange:s=>l(s.target.value)}),F(ar,{id:`${e}help`,text:n})]}),Zl=({labels:e,decision:t,offer:n})=>se(vn,{children:[t==="cancel"?F("div",{className:"alert alert-danger",children:e.sheetcanceldanger}):null,t==="wait"?F("p",{className:"enrol_apply-qview-sheetline",children:e.sheetwaitline}):null,t==="confirm"&&n.placesfull!==""?F("div",{className:"alert alert-warning",children:n.placesfull}):null]}),Xl=({id:e,offer:t,groups:n,setGroups:r,roleid:o,setRoleid:l})=>se(vn,{children:[t.summary?se("div",{className:"enrol_apply-qview-sheetsummary",children:[se("dl",{className:"row mb-0",children:[F("dt",{className:"col-sm-4",children:t.summary.groupslabel}),F("dd",{className:"col-sm-8",children:t.summary.groups}),F("dt",{className:"col-sm-4",children:t.summary.rolelabel}),F("dd",{className:"col-sm-8",children:t.summary.role})]}),se("div",{className:"form-text",children:[t.summary.help,t.summary.note!==""?" "+t.summary.note:""]})]}):null,t.groups?se("div",{className:"mb-3",children:[F("label",{className:"form-label",htmlFor:`${e}-groups`,children:t.groups.label}),F("select",{className:"form-select",id:`${e}-groups`,multiple:!0,value:n,"aria-describedby":`${e}-groupshelp`,onChange:s=>r(Array.from(s.target.selectedOptions,i=>i.value)),children:t.groups.options.map(s=>F("option",{value:String(s.id),children:s.name},s.id))}),F(ar,{id:`${e}-groupshelp`,text:t.groups.help})]}):null,t.roles?se("div",{className:"mb-3",children:[F("label",{className:"form-label",htmlFor:`${e}-role`,children:t.roles.label}),se("select",{className:"form-select",id:`${e}-role`,value:o,"aria-describedby":`${e}-rolehelp`,onChange:s=>l(s.target.value),children:[F("option",{value:"0",children:t.roles.default}),t.roles.options.map(s=>F("option",{value:String(s.id),children:s.name},s.id))]}),F(ar,{id:`${e}-rolehelp`,text:t.roles.help})]}):null]}),ea=(e,t,n,r)=>e.some(o=>o!=="")||t!=="0"||n.length!==r.length||n.some(o=>!r.includes(o)),ta=(e,t,n)=>{if(!t)return;let r=Array.from(t.querySelectorAll(Yl));if(r.length===0){e.preventDefault();return}let o=r[0],l=r[r.length-1],s=document.activeElement;e.shiftKey&&(s===o||s===n)?(e.preventDefault(),l.focus()):!e.shiftKey&&(s===l||s===n)&&(e.preventDefault(),o.focus())},xo=({labels:e,decision:t,rows:n,offer:r,onClose:o,onCommit:l})=>{let s=zl(),i=So(null),p=So(null),[a,c]=dt(""),[u,y]=dt({}),[v,d]=dt(""),[k]=dt(()=>(r.groups?.options??[]).filter(h=>h.selected).map(h=>String(h.id))),[E,b]=dt(k),[_,S]=dt("0"),[$,O]=dt(!1),[X,J]=Jl(e,t,n.length),q=t==="confirm",ne=Eo(n),K=ne.length>1;jl(()=>(p.current?.focus(),document.body.classList.add("modal-open"),()=>document.body.classList.remove("modal-open")),[]);let Re=h=>{if(h.key==="Escape"){h.preventDefault(),h.stopPropagation(),$||o();return}h.key==="Tab"&&ta(h,i.current,p.current)},pe=()=>{if($)return;O(!0);let h=q&&!K;l({message:K?"":a,note:v,messages:K?Object.fromEntries(ne.map(L=>[L.id,u[L.id]??""])):null,groups:h&&r.groups?E.map(Number):null,roleid:h&&r.roles?Number(_):null})},w=ea([a,v,...Object.values(u)],_,E,k);return se(vn,{children:[F("div",{className:"modal-backdrop show"}),F("div",{className:"modal show d-block enrol_apply-qview-sheet",role:"presentation",onMouseDown:h=>{h.target===h.currentTarget&&!$&&!w&&o()},children:F("div",{className:"modal-dialog modal-lg modal-dialog-scrollable",children:se("div",{className:"modal-content",role:"dialog","aria-modal":"true","aria-labelledby":`${s}-title`,tabIndex:-1,ref:i,onKeyDown:Re,"data-region":"enrol_apply-sheet",children:[se("div",{className:"modal-header",children:[F("h5",{className:"modal-title",id:`${s}-title`,tabIndex:-1,ref:p,children:X}),F("button",{type:"button",className:"btn-close","aria-label":e.close,onClick:o,disabled:$})]}),se("div",{className:"modal-body",children:[F(Zl,{labels:e,decision:t,offer:r}),K?F(No,{labels:e,id:s,groups:ne,approval:q,messages:u,onMessage:(h,L)=>y(I=>({...I,[h]:L}))}):se(vn,{children:[F(lr,{labels:e,rows:n}),q?F(Xl,{id:s,offer:r,groups:E,setGroups:b,roleid:_,setRoleid:S}):null,F(_o,{id:`${s}-message`,label:r.message.label,help:r.message.help,value:a,last:!1,onChange:c})]}),F(_o,{id:`${s}-note`,label:r.note.label,help:r.note.help,value:v,last:!0,onChange:d})]}),se("div",{className:"modal-footer",children:[F("button",{type:"button",className:"btn btn-secondary",onClick:o,disabled:$,children:e.back}),F("button",{type:"button",className:"btn "+(t==="cancel"?"btn-danger":"btn-primary"),onClick:pe,disabled:$,children:J})]})]})})})]})};import{Fragment as ir,jsx as Y,jsxs as cr}from"react/jsx-runtime";var na=["applicant","course","wait","group"],ra=(e,t)=>e.filter(n=>!na.includes(n.key)&&at(t,n.key).trim()!=="").map(n=>({key:n.key,title:n.title,content:Y(er,{html:at(t,n.key)})})),Mo=({labels:e,narrowed:t,viewonly:n})=>cr(ir,{children:[t?Y("p",{className:"enrol_apply-rview-narrowed",children:e.narrowed}):null,n?Y("div",{className:"alert alert-info",role:"status",children:e.viewonly}):null]}),oa=({labels:e,row:t,column:n})=>n==="course"?Y(Bt,{labels:e,row:t}):Y(er,{html:at(t,n)}),sa=({labels:e,row:t,shown:n})=>{let r=o=>n.some(l=>l.key===o);return cr(ir,{children:[r("course")?Y("div",{className:"enrol_apply-rview-card-line",children:Y(Bt,{labels:e,row:t})}):null,r("wait")?Y(de,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--open",html:at(t,"wait")}):null,r("group")&&at(t,"group")!==""?Y(de,{block:!0,name:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",html:at(t,"group")}):null]})},Po=e=>{let{labels:t,list:n,shown:r,cards:o,narrow:l,selection:s}=e;return o?Y(Et,{labels:t,rows:n,single:l,selection:s,renderCard:i=>({head:Y(tr,{labels:t,row:i}),lines:Y(sa,{labels:t,row:i,shown:r}),fields:ra(r,i)})}):Y(kt,{labels:t,columns:r,lead:"applicant",rows:n,widths:e.widths,sizing:gn,sort:e.sort,direction:e.direction,selection:s,renderLead:i=>Y(tr,{labels:t,row:i}),renderCell:(i,p)=>Y(oa,{labels:t,row:i,column:p.key}),onSort:e.onSort,onWidth:e.onWidth,onWidthCommit:e.onWidthCommit})},Lo=(e,t,n,r,o)=>{if(t===null||!n)return null;let l=new Set(r.map(s=>s.method.id)).size;return cr(ir,{children:[Y(bo,{labels:e,count:r.length,methods:l}),r.length>0?Y(Ro,{labels:e,count:r.length,methods:l,actions:t.actions,onDecide:o}):null]})},To=(e,t,n,r,o,l)=>t!==null&&n!==null&&r.length>0?Y(xo,{labels:e,decision:n,rows:r,offer:t,onClose:o,onCommit:l}):null;import{Fragment as Bo,jsx as Xe,jsxs as ur}from"react/jsx-runtime";var la=300,aa=500,Ao="enrol_apply_queue_view",ia={method:["applicant","wait","group","comment"],site:["applicant","course","wait","details"],mentees:["applicant","course","wait","comment"]},ca="method",ua="course",da=(e,t)=>e.show===Me?{...e,sort:"",direction:"asc",page:0,perpage:t[0]}:e,Fo=e=>e.scope!=="all"||e.search!==""||Object.entries(e.filters).some(([t,n])=>n!==""&&!(t===St&&n===Ft)),pa=e=>{let t=G(e).current,{labels:n,enrolid:r}=t,o=G(null),l=Yt(o),[s,i]=he(()=>Jt(Ao)),[p]=he(()=>jr(t)),a=G(p),[c,u]=he(p),[y,v]=he(p.search),[d,k]=he(null),[E,b]=he(!0),[_,S]=he(!1),[$,O]=he(null),[X,J]=he(!0),[q,ne]=he(!1),[K,Re]=he({}),pe=G(0),w=G(0),h=G(0),L=G(!1),I=G(Promise.resolve()),j=G(0),Be=G(null),$e=G(null),ee=G(null),te=G(null),qe=G(!1),ae=G(null),Ke=G(null),nt=G(null),mt=G(()=>{}),[qt,De]=he(()=>new Set),[Le,ke]=he(null),Ee=G(null),me=Ot(m=>{a.current={...a.current,page:m},u(a.current),cn(t,a.current,!1)},[t]),ie=mo(me),Qe=Ot((m,M=!1)=>{if(w.current>0){L.current=!0;return}L.current=!1;let P=++pe.current;Be.current||(Be.current=re("enrol_apply/queue:rows")),b(!0),ro(r,da(m,t.perpages)).then(z=>{P===pe.current&&(qe.current||(qe.current=!0,Re(Object.fromEntries(z.preference.widths.map(ze=>[ze.key,ze.width])))),m.show!==Me&&z.page!==a.current.page&&me(z.page),k(z),De(ze=>{let Ln=new Set(z.rows.filter(Mt=>Mt.selectable).map(Mt=>Mt.userenrolmentid)),br=Array.from(ze).filter(Mt=>Ln.has(Mt));return br.length===ze.size?ze:new Set(br)}),S(M),b(!1))}).catch(()=>{P===pe.current&&(S(!0),b(!1))})},[r,t,me]),Te=ie.load,Ne=Ot(m=>{Qe(m),m.show===Me&&Te(m)},[Qe,Te]),rt=Ot(()=>{let m=++j.current;$e.current||($e.current=re("enrol_apply/queue:summary")),J(!0),so(r).then(M=>{m===j.current&&(O(M),ne(!1),J(!1))}).catch(()=>{m===j.current&&(ne(!0),J(!1))})},[r]),Q=Ot((m,M)=>{a.current={...a.current,...m},u(a.current),De(new Set),cn(t,a.current,M),Ne(a.current)},[Ne,t]);pt(()=>{!E&&Be.current&&(Be.current(),Be.current=null)},[E,d,_]),pt(()=>{!X&&$e.current&&($e.current(),$e.current=null)},[X,$,q]),pt(()=>{cn(t,a.current,!1),Ne(a.current),rt()},[Ne,rt,t]),pt(()=>{let m=M=>{let P=zr(M.state);P!==null&&(a.current=P,u(P),v(P.search),De(new Set),Ne(P))};return window.addEventListener("popstate",m),()=>window.removeEventListener("popstate",m)},[Ne]),pt(()=>()=>{ee.current!==null&&window.clearTimeout(ee.current),te.current?.(),mt.current()},[]);let Kt=m=>{i(m),Zt(Ao,m)},fe=c.show===Me,Ue=m=>{if(m===Me){fe||Q({show:Me,sort:"",direction:"asc",page:0},!0);return}Kt(m),fe&&Q({show:"",sort:"",direction:"asc",page:0},!0)},ge=()=>{ee.current!==null&&(window.clearTimeout(ee.current),ee.current=null),te.current?.(),te.current=null},Sn=m=>{v(m);let M=m.trim(),P=M.length>=t.searchmin?M:"";if(P===a.current.search){ge();return}if(m===""){ge(),Q({search:"",page:0},!1);return}ee.current!==null&&window.clearTimeout(ee.current),te.current||(te.current=re("enrol_apply/queue:search")),ee.current=window.setTimeout(()=>{ee.current=null,Q({search:P,page:0},!1),te.current?.(),te.current=null},la)},Ce=to(d,t),{groupdefault:Qt,allcolumns:Oe,usedefault:Ge,list:ft,decides:ot}=Ce,gt=(m,M)=>{let P={...a.current.filters};M!==""?P[m]=M:m===St&&Qt!==""?P[St]=Ft:delete P[m],m===ua&&delete P[ca],Q({filters:P,page:0},!0)},je=()=>Qt!==""?{[St]:Ft}:{},Se=(m,M)=>{let P=re("enrol_apply/queue:preference"),z=M?++h.current:0;M&&(w.current+=1,pe.current+=1,L.current=L.current||Be.current!==null);let ze=I.current.then(()=>lo(r,m)).then(()=>!0,()=>!1);I.current=ze.then(Ln=>{w.current-=M?1:0,M&&z===h.current&&(Ln?Qe(a.current):(S(!0),b(!1),L.current&&Qe(a.current,!0))),P()})},Ie=Oe.filter(m=>!m.fixed&&m.active).map(m=>m.key),ht=m=>Object.entries(m).map(([M,P])=>({key:M,width:P})),Ut=(m,M)=>{let P=M?[...Ie,m]:Ie.filter(z=>z!==m);d&&k({...d,columns:d.columns.map(z=>z.key===m?{...z,active:M}:z),preference:{...d.preference,usedefault:!1,columns:P}}),Se({usedefault:!1,columns:P,widths:ht(K)},!0)},_n=m=>{let M=new Set(m.columns);d&&k({...d,columns:d.columns.map(P=>P.fixed?P:{...P,active:M.has(P.key)||M.has("answers")&&P.key.startsWith("answer:")}),presets:d.presets.map(P=>({...P,active:P.name===m.name})),preference:{...d.preference,usedefault:!1,columns:m.columns}}),Se({usedefault:!1,columns:m.columns,widths:ht(K)},!0)},Gt=()=>{ae.current!==null&&(window.clearTimeout(ae.current),ae.current=null);let m=nt.current;nt.current=null,m!==null&&Se({usedefault:Ge,columns:Ge?[]:Ie,widths:ht(m)},!1),Ke.current?.(),Ke.current=null};mt.current=Gt;let xn=(m,M,P=!1)=>{let z={...K};if(M===null?delete z[m]:z[m]=M,Re(z),nt.current=z,!P){Gt();return}ae.current!==null&&window.clearTimeout(ae.current),Ke.current||(Ke.current=re("enrol_apply/queue:width")),ae.current=window.setTimeout(()=>mt.current(),aa)},Mn=m=>{let M=d!==null&&d.sort===m&&d.direction==="asc"?"desc":"asc";Q({sort:m,direction:M,page:0},!0)},Pn=Oe.filter(m=>m.active),jt=t.methods===null?[]:[{value:Me,label:t.methods.label,icon:"list"}],zt={...n,...t.methods??{}},xt=s==="cards"||s==="auto"&&l;pt(()=>{Le===null&&Ee.current&&(Ee.current.focus(),Ee.current=null)},[Le]);let st=t.decision,{chosen:lt,selection:f}=no(qt,De,Ce,n);pt(()=>{lt.length===0&&ke(null)},[lt.length]);let C=(m,M)=>{Ee.current=M,ke(m)},x=m=>{st===null||Le===null||eo({action:At(t,a.current,!0),sesskey:st.sesskey,decision:Le,userenrolments:lt.map(M=>M.id),...m})},H=d===null?null:Xe(Po,{labels:n,list:ft,shown:Pn,cards:xt,narrow:l,widths:K,sort:d.sort,direction:d.direction,selection:f,onSort:Mn,onWidth:xn,onWidthCommit:()=>mt.current()}),we=ia[t.kind].map(m=>({key:m,title:m==="applicant"?n.applicant:"",sortable:!1,default:!0,active:!0,fixed:m==="applicant"})),ye=ur(Bo,{children:[Xe(Ct,{labels:n,loading:E,loaded:d!==null,error:_,total:Ce.total,filtered:Fo(c),cards:xt,narrow:l,skeleton:{columns:we,lead:"applicant",widths:K,sizing:gn},dock:Lo(n,st,ot,lt,C),onRetry:()=>Qe(a.current),children:H}),d!==null&&d.total>0?Xe(bt,{labels:n,page:c.page,perpage:c.perpage,perpages:t.perpages,total:d.total,shown:d.rows.length,narrow:l,onPage:m=>Q({page:m},!0),onPerpage:m=>Q({perpage:m,page:0},!0)}):null]});return ur("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-queueview",children:[Xe(io,{labels:n,kind:t.kind,summary:$,error:q,onRetry:rt}),Ce.notingroup?Xe("p",{className:"enrol_apply-rview-narrowed",children:n.notingroup}):ur(Bo,{children:[Xe(Mo,{labels:n,narrowed:Ce.narrowed,viewonly:Ce.viewonly}),Xe(Jr,{labels:n,assets:t.assets,narrow:l,query:c,rows:d,columns:Oe,presets:Ce.presets,usedefault:Ge,haswidths:Object.keys(K).length>0,view:s,extraViews:jt,methods:fe?ie.answer?.total??null:void 0,search:y,searchmin:t.searchmin,searching:E,tableurl:At(t,c,!1),reporturl:t.reporturl,onScope:m=>Q({scope:m,page:0},!0),onSearch:Sn,onFilter:gt,onClearFilters:()=>Q({filters:je(),page:0},!0),onClearAll:()=>{v(""),ge(),Q({filters:je(),search:"",page:0},!0)},onColumn:Ut,onPreset:_n,onDefaultColumns:()=>{d&&k({...d,preference:{...d.preference,usedefault:!0,columns:[]}}),Se({usedefault:!0,columns:[],widths:ht(K)},!0)},onResetWidths:()=>{Re({}),Se({usedefault:Ge,columns:Ge?[]:Ie,widths:[]},!1)},onView:Ue}),fe?Xe(yo,{labels:zt,answer:ie.answer,loading:ie.loading,error:ie.error,filtered:Fo(c),narrow:l,perpages:t.perpages,onSort:m=>Q({sort:m,direction:fo(ie.answer,m),page:0},!0),onPage:m=>Q({page:m},!0),onPerpage:m=>Q({perpage:m,page:0},!0),onRetry:()=>Te(a.current)}):ye]}),To(n,st,Le,lt,()=>ke(null),x)]})},Do=pa;import{useCallback as yr,useEffect as Cn,useRef as B,useState as be}from"react";import{useState as dr}from"react";import{Fragment as mr,jsx as N,jsxs as Z}from"react/jsx-runtime";var pr=8,Oo=7,It=({label:e,value:t,sub:n,warn:r,link:o})=>Z("div",{className:"enrol_apply-rview-tile"+(r?" enrol_apply-rview-tile--warn":""),children:[N("div",{className:"enrol_apply-rview-tile-label",children:e}),N("div",{className:"enrol_apply-rview-tile-value",children:t}),N("div",{className:"enrol_apply-rview-tile-sub",children:n}),o??null]}),ma=({labels:e,ended:t})=>t>0?N(It,{label:e.ended,value:g(t),sub:e.endedsub}):null,Io=({label:e,share:t,figure:n,warn:r})=>Z("div",{className:"enrol_apply-rview-hrow",role:"listitem",children:[N("span",{className:"enrol_apply-rview-hrow-label",title:e,children:e}),N("span",{className:"enrol_apply-rview-track","aria-hidden":"true",children:N("span",{className:"enrol_apply-rview-fill"+(r?" enrol_apply-rview-fill--late":""),style:{width:`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}})}),N("span",{className:"enrol_apply-rview-hrow-n",children:n})]}),fa=({compact:e})=>Z("div",{"aria-hidden":"true",children:[N("div",{className:"enrol_apply-rview-band",children:Array.from({length:e?3:4},(t,n)=>Z("div",{className:"enrol_apply-rview-tile enrol_apply-rview-sk",children:[N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w60"}),N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--big"}),N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w80"})]},n))}),e?null:N("div",{className:"enrol_apply-rview-dist",children:[0,1].map(t=>Z("div",{className:"enrol_apply-rview-panel enrol_apply-rview-sk",children:[N("span",{className:"enrol_apply-rview-skb enrol_apply-rview-skb--w40"}),N("span",{className:"enrol_apply-rview-skb"}),N("span",{className:"enrol_apply-rview-skb"}),N("span",{className:"enrol_apply-rview-skb"})]},t))})]}),ga=({labels:e,bymethod:t,bygroup:n,methods:r})=>{let[o,l]=dr(r>1?"method":"group"),[s,i]=dr(!1),[p,a]=dr(""),c=o==="method"?t:n,u=Math.max(86400,...c.map(b=>b.median??0)),y=b=>N(Io,{label:b.name,share:(b.median??0)/u,figure:`${b.median===null?"\u2013":He(e,b.median)} (${g(b.count)})`,warn:(b.median??0)>Oo*86400},b.id),v=[...c].sort((b,_)=>_.count-b.count),d=o==="group"&&c.length>pr,k=p.trim().toLocaleLowerCase(),E=[...c].filter(b=>k===""||b.name.toLocaleLowerCase().includes(k)).sort((b,_)=>(_.median??0)-(b.median??0));return Z("div",{className:"enrol_apply-rview-panel",children:[Z("div",{className:"enrol_apply-rview-panel-title",children:[N("span",{children:e.medianby}),r>1?N(yt,{label:e.breakdown,value:o,cells:[{value:"method",label:e.bymethod},{value:"group",label:e.bygroup}],onChange:b=>l(b)}):N("span",{children:e.bygroup})]}),d?Z(mr,{children:[N("div",{className:"enrol_apply-rview-note",children:R(e.topgroups,g(pr))}),N("div",{role:"list",children:v.slice(0,pr).map(y)}),N("button",{type:"button",className:"btn btn-link btn-sm enrol_apply-rview-linkbtn","aria-expanded":s,onClick:()=>i(!s),children:s?e.hide:R(e.allgroups,g(c.length))}),s?Z(mr,{children:[N("input",{type:"search",className:"form-control form-control-sm enrol_apply-rview-input",placeholder:e.searchgroup,"aria-label":e.searchgroup,value:p,onChange:b=>a(b.target.value)}),N("div",{className:"enrol_apply-rview-scrolllist",role:"list",children:E.length?E.map(y):N("p",{className:"enrol_apply-rview-note",children:e.nogroupmatch})})]}):null]}):N("div",{role:"list",children:v.map(y)})]})},Ho=({labels:e,summary:t,loading:n,error:r,compactHint:o,measure:l,methods:s,queueurl:i,pendingstatus:p,onMeasure:a,onRetry:c})=>{let u=Z("div",{className:"enrol_apply-rview-bandhead",children:[N("span",{className:"enrol_apply-rview-bandtitle",children:e.turnaround}),N(yt,{label:e.measure,value:l,cells:[{value:"first",label:e.measurefirst},{value:"resolution",label:e.measureresolution}],onChange:d=>a(d)})]}),y=r?N(Tt,{labels:e,onRetry:c}):null,v;if(t===null&&y)v=y;else if(t===null)v=Z(mr,{children:[N(fa,{compact:o}),N("span",{className:"visually-hidden",role:"status",children:e.loadband})]});else{let d=t.measure==="resolution",k=t.median??null,E=t.p90??null,b=t.oldest??null,_=e.nothingopen;b!==null&&(_=R(e.oldest,He(e,b))+(t.late>0?" \xB7 "+R(e.late,g(t.late)):""));let S=i===""?null:N("a",{className:"enrol_apply-rview-tile-link",href:d?i:`${i}&status=${p}`,children:e.openqueue}),$=Math.max(1,...t.buckets.map(O=>O.count));v=Z("div",{className:"enrol_apply-rview-dim",children:[y,Z("div",{className:"enrol_apply-rview-band",children:[N(It,{label:d?e.medianresolution:e.medianfirst,value:k===null?"\u2013":He(e,k),sub:R(e.mediansub,g(t.decided))}),t.compact?null:N(It,{label:e.p90,value:E===null?"\u2013":He(e,E),sub:e.p90sub}),N(It,{label:e.open,value:g(t.open),sub:_,warn:t.late>0,link:S}),N(It,{label:e.withoutperson,value:g(t.withoutperson),sub:e.withoutpersonsub}),N(ma,{labels:e,ended:t.ended})]}),t.compact?null:Z("div",{className:"enrol_apply-rview-dist",children:[Z("div",{className:"enrol_apply-rview-panel",children:[Z("div",{className:"enrol_apply-rview-panel-title",children:[N("span",{children:d?e.distresolution:e.distfirst}),N("span",{className:"enrol_apply-rview-note",children:R(e.decisions,g(t.decided))})]}),N("div",{role:"list",children:t.buckets.map((O,X)=>{let J=g(O.todays??0),q=V(e.bucket,{from:g(O.fromdays),to:J});return X===0?q=R(e.bucketfirst,g(O.todays??0)):(O.todays??null)===null&&(q=R(e.bucketlast,g(O.fromdays))),N(Io,{label:q,share:O.count/$,figure:g(O.count),warn:O.fromdays>=Oo},O.fromdays)})})]}),N(ga,{labels:e,bymethod:t.bymethod,bygroup:t.bygroup,methods:s})]})]})}return Z("section",{className:"enrol_apply-rview-region enrol_apply-rview-bandregion","aria-label":e.turnaround,"aria-busy":n,"data-region":"enrol_apply-band",children:[n&&t!==null?N("div",{className:"enrol_apply-rview-progress"}):null,u,v]})};var Vo=e=>e.facet!==""&&e.options.length>0,Wo=e=>{try{let t=JSON.parse(e.values||"{}");return t!==null&&typeof t=="object"?t:{}}catch{return{}}},$o=e=>e.reduce((t,n)=>({...t,...Wo(n)}),{}),fr=e=>{if(!e.applied)return"";let t=Wo(e),n=t[`${e.name}_value`];if(n==null)return"";let r=Number(t[`${e.name}_operator`]??0);if(e.facet==="waited"){let o=Number(n)*Number(t[`${e.name}_unit`]??0)/86400;return r===2&&Number.isFinite(o)?String(o):""}return e.facet==="decider"?r===3?String(n):"":r===1?String(n):""},qo=(e,t,n)=>{let r=gr(e,t);return t.facet==="waited"?(r[`${t.name}_operator`]=n===""?0:2,r[`${t.name}_value`]=n===""?0:Number(n),r[`${t.name}_unit`]=86400):t.facet==="decider"?(r[`${t.name}_operator`]=n===""?0:3,r[`${t.name}_value`]=n):(r[`${t.name}_operator`]=n===""?0:1,r[`${t.name}_value`]=n),r},gr=(e,t)=>{let n={...e};for(let r of Object.keys(n))r.startsWith(`${t.name}_`)&&delete n[r];return n},hr=e=>{let t=fr(e);return e.facet===""||t===""?"":e.options.find(n=>n.value===t)?.label??(e.facet==="decider"?t:"")};import{Fragment as Ra,jsx as Ko,jsxs as ka}from"react/jsx-runtime";var ha=(e,t)=>t.facet==="waited"?e.waitedmore:t.facet==="decider"?e.decidedby:t.title,wa=(e,t)=>{switch(t){case"decisions":return e.presetdecisions;case"answers":return e.presetanswers;case"groups":return e.presetgroups;default:return t}},ya=(e,t,n)=>{let r={measure:e};return t!=="all"&&(r.scope=t),n!==""&&(r.search=n),encodeURIComponent(JSON.stringify(r))},va=(e,t)=>({key:t.name,label:ha(e,t),kind:"single",options:t.options.map(n=>n.count<0?{value:n.value,label:n.label}:n),groupings:t.groupings.map(n=>({id:String(n.id),name:n.name,options:n.groups.map(String)})),find:t.facet==="decider"?{label:e.searchdeciders,nomatch:e.nodecidermatch}:{label:e.searchgroups,nomatch:e.nogroupmatch}}),ba=(e,t)=>{let n=hr(t);return n===""?t.title:V(e.strings.facetchip,{facet:t.title,value:n})},Qo=e=>{let{labels:t,assets:n,filters:r}=e,o=e.measure==="resolution"?"submission:resolutiontime":"submission:waittime",l=u=>Vo(u)&&(u.facet!=="waited"||u.name===o),s=r.filter(l),i=un(s.map(u=>[u.name,hr(u)===""?"":fr(u)])),p=r.filter(u=>u.applied&&!i[u.name]).map(u=>({key:u.name,text:ba(n,u),onRemove:()=>e.onRemoveFilter(u)})),a=ya(e.measure,e.scope,e.appliedsearch),c=e.downloadurl!==""?e.formats.map(u=>({label:u.label,href:`${e.downloadurl}&parameters=${a}&download=${encodeURIComponent(u.value)}`})):[];return Ko(vt,{id:"enrol_apply-reportbar",label:t.bar,assets:n,words:{things:t.things,thingsOne:t.thing},narrow:e.narrow,count:{total:e.total},scope:{label:t.scope,value:e.scope,cells:[{value:"all",label:t.all},{value:"awaiting",label:t.awaiting},{value:"decided",label:t.decided}],onChange:e.onScope},facets:s.map(u=>va(t,u)),values:i,onFacets:u=>dn(i,u).forEach(([y,v])=>{let d=r.find(k=>k.name===y);d&&e.onFilter(d,v)}),panelNote:s.length<r.length?ka(Ra,{children:[t.morefiltershelp," ",Ko("a",{href:e.tableurl,children:t.morefilters})]}):null,extraChips:p,columns:pn(e,u=>wa(t,u)),view:mn(e.view,[],{label:t.coretable,href:e.tableurl},e.onView),downloads:c,search:{value:e.search,min:e.searchmin,placeholder:t.search,busy:e.searching,onChange:e.onSearch},onClearFilters:e.onClearFilters,onClearAll:e.onClearAll})};import{Fragment as Ma,jsx as bn}from"react/jsx-runtime";var Ea=["outcome","wait","decided","group"],Na={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},Ca=180,Sa={applicant:200,submitted:104,decided:104},_a=80,xa=800,Rn=Rt(Na,Ca,Sa,_a,xa),Pe=(e,t)=>e.cells.find(n=>n.key===t)?.html??"",kn=(e,t)=>Zr(t,Ea.includes(e)),Ht=({column:e,html:t})=>bn(fn,{parts:kn(e,t)}),En=({row:e,label:t})=>e.reviewurl===""?null:bn("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:e.reviewurl,children:t}),Nn=({row:e,identity:t})=>bn(Ma,{children:t.map(n=>{let r=Pe(e,n.key);return r===""?null:bn(de,{name:"enrol_apply-rview-sub",title:sn(r),html:r},n.key)})});import{Fragment as Uo,jsx as le,jsxs as Wt}from"react/jsx-runtime";var Pa=["applicant","outcome","submitted","wait","decided","group","method"],Vt=({row:e,column:t})=>{let n=kn(t,Pe(e,t))[0]??"";return n===""?null:le(de,{name:"enrol_apply-rview-inline",html:n})},La=(e,t,n,r)=>{let o=s=>t.some(i=>i.key===s),l=t.filter(s=>!Pa.includes(s.key)&&Pe(r,s.key).trim()!=="");return{head:Wt(Uo,{children:[Wt("div",{className:"enrol_apply-rview-card-who",children:[le(de,{name:"enrol_apply-rview-card-name",html:Pe(r,"applicant")}),o("outcome")?le(Vt,{row:r,column:"outcome"}):null,le(Nn,{row:r,identity:n})]}),le(En,{row:r,label:e.review})]}),lines:Wt(Uo,{children:[Wt("div",{className:"enrol_apply-rview-card-line"+(r.open?" enrol_apply-rview-card-line--open":""),children:[o("wait")?le(Vt,{row:r,column:"wait"}):null,o("wait")&&o("submitted")?le("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("submitted")?le(Vt,{row:r,column:"submitted"}):null]}),o("decided")?le("div",{className:"enrol_apply-rview-card-line",children:kn("decided",Pe(r,"decided")).map((s,i)=>le(de,{name:"enrol_apply-rview-inline",html:s},i))}):null,o("group")||o("method")?Wt("div",{className:"enrol_apply-rview-card-line enrol_apply-rview-card-line--muted",children:[o("group")?le(Vt,{row:r,column:"group"}):null,o("group")&&o("method")&&Pe(r,"group")!==""?le("span",{"aria-hidden":"true",children:" \xB7 "}):null,o("method")?le(Vt,{row:r,column:"method"}):null]}):null]}),fields:l.map(s=>({key:s.key,title:s.title,content:le(Ht,{column:s.key,html:Pe(r,s.key)})}))}},Go=({labels:e,columns:t,identity:n,rows:r,single:o})=>le(Et,{labels:e,rows:r,single:o,renderCard:l=>La(e,t,n,l)});import{Fragment as Aa,jsx as et,jsxs as wr}from"react/jsx-runtime";var Ta=({row:e,longest:t})=>!e.open&&!e.decidedbyperson?null:et("span",{className:"enrol_apply-rview-waitbar"+(e.open?" enrol_apply-rview-waitbar--open":""),"aria-hidden":"true",children:et("span",{style:{width:`${Math.min(100,Math.round(e.wait/t*100))}%`}})}),jo=({labels:e,columns:t,identity:n,rows:r,widths:o,sort:l,direction:s,onSort:i,onWidth:p,onWidthCommit:a})=>{let c=Math.max(86400,...r.filter(u=>u.open||u.decidedbyperson).map(u=>u.wait));return et(kt,{labels:e,columns:t,lead:"applicant",rows:r,widths:o,sizing:Rn,sort:l,direction:s,renderLead:(u,y)=>wr("div",{className:"enrol_apply-rview-applicant",children:[wr("div",{className:"enrol_apply-rview-applicant-text",children:[et(Ht,{column:y.key,html:Pe(u,y.key)}),et(Nn,{row:u,identity:n})]}),et(En,{row:u,label:e.review})]}),renderCell:(u,y)=>wr(Aa,{children:[et(Ht,{column:y.key,html:Pe(u,y.key)}),y.key==="wait"?et(Ta,{row:u,longest:c}):null]}),onSort:i,onWidth:p,onWidthCommit:a})};import{fetchOne as $t}from"@moodle/lms/core/ajax";var zo=(e,t,n)=>$t({methodname:"enrol_apply_report_rows",args:{enrolid:e,...t,facets:n}}),Yo=(e,t,n,r)=>$t({methodname:"enrol_apply_report_summary",args:{enrolid:e,measure:t,scope:n,search:r}}),Jo=(e,t)=>$t({methodname:"enrol_apply_set_report_preference",args:{enrolid:e,usedefault:t.usedefault,columns:t.columns,widths:t.widths}}),Zo=(e,t,n)=>$t({methodname:"core_reportbuilder_set_filters",args:{reportid:e,parameters:JSON.stringify({measure:t}),values:JSON.stringify(n)}}),Xo=(e,t)=>$t({methodname:"core_reportbuilder_filters_reset",args:{reportid:e,parameters:JSON.stringify({measure:t})}});import{Fragment as Ia,jsx as tt,jsxs as vr}from"react/jsx-runtime";var Fa=300,Ba=500,es="enrol_apply_report_view",Da=["applicant","outcome","submitted","wait","decided","group"],Oa=e=>{let{labels:t,enrolid:n,reportid:r}=e,o=B(null),l=Yt(o),[s,i]=be(()=>Jt(es)),p={measure:e.measure,scope:"all",search:"",page:0,perpage:e.perpage,sort:"",direction:"desc"},a=B(p),[c,u]=be(p),[y,v]=be(""),[d,k]=be(null),[E,b]=be(!0),[_,S]=be(!1),[$,O]=be(null),[X,J]=be(!0),[q,ne]=be(!1),[K,Re]=be(!1),pe=B(0),w=B(0),h=B(Promise.resolve()),L=B(null),I=B(!1),j=B(0),Be=B(0),$e=B(Promise.resolve()),ee=B(!1),te=B(!1),qe=B(!1),[ae,Ke]=be({}),[nt,mt]=be({}),qt=f=>f||K,De=B(0),Le=B(0),ke=B(null),Ee=B(null),me=B(null),ie=B(null),Qe=B(!1),Te=B(null),Ne=B(null),rt=B(null),Q=B(()=>{}),Kt=()=>{De.current+=1,ee.current=ee.current||ke.current!==null,te.current=te.current||ke.current!==null},fe=yr((f,C,x=!1)=>{if(ee.current=ee.current||C,pe.current>0||j.current>0){te.current=!0;return}te.current=!1;let H=ee.current,we=++De.current;ke.current||(ke.current=re("enrol_apply/report:rows")),b(!0),zo(n,f,H).then(ye=>{we===De.current&&(ee.current=!1,x||(L.current=null,I.current=!1),ye.counted&&mt(Object.fromEntries(ye.filters.map(m=>[m.name,m]))),Qe.current||(Qe.current=!0,Ke(Object.fromEntries(ye.preference.widths.map(m=>[m.key,m.width])))),ye.page!==a.current.page&&(a.current={...a.current,page:ye.page},u(a.current)),k(ye),S(x),b(!1))}).catch(()=>{we===De.current&&(S(!0),b(!1))})},[n]),Ue=yr(f=>{if(pe.current>0){qe.current=!0;return}qe.current=!1;let C=++Le.current;Ee.current||(Ee.current=re("enrol_apply/report:band")),J(!0),Yo(n,f.measure,f.scope,f.search).then(x=>{C===Le.current&&(O(x),ne(!1),J(!1))}).catch(()=>{C===Le.current&&(ne(!0),J(!1))})},[n]),ge=yr((f,C,x)=>{a.current={...a.current,...f},u(a.current),C&&fe(a.current,x),x&&Ue(a.current)},[fe,Ue]);Cn(()=>{!E&&ke.current&&(ke.current(),ke.current=null)},[E,d,_]),Cn(()=>{!X&&Ee.current&&(Ee.current(),Ee.current=null)},[X,$,q]),Cn(()=>{fe(a.current,!0),Ue(a.current)},[fe,Ue]),Cn(()=>()=>{me.current!==null&&window.clearTimeout(me.current),ie.current?.(),Q.current()},[]);let Sn=f=>{i(f),Zt(es,f)},Ce=()=>{me.current!==null&&(window.clearTimeout(me.current),me.current=null),ie.current?.(),ie.current=null},Qt=f=>{v(f);let C=f.trim(),x=C.length>=e.searchmin?C:"";if(x===a.current.search){Ce();return}if(f===""){Ce(),ge({search:"",page:0},!0,!0);return}me.current!==null&&window.clearTimeout(me.current),ie.current||(ie.current=re("enrol_apply/report:search")),me.current=window.setTimeout(()=>{me.current=null,ge({search:x,page:0},!0,!0),ie.current?.(),ie.current=null},Fa)},Oe=f=>{let C=f(L.current??$o(ft)),x=re("enrol_apply/report:filters"),H=++w.current;L.current=C,pe.current+=1,Re(!0),Kt(),Le.current+=1,qe.current=qe.current||Ee.current!==null,h.current=h.current.then(()=>{if(H!==w.current)return!0;let we=a.current.measure;return Object.keys(C).length>0?Zo(r,we,C):Xo(r,we)}).then(()=>!0,()=>!1).then(we=>{pe.current-=1,H===w.current&&(I.current=!we,Re(!1),we?ge({page:0},!0,!0):(S(!0),b(!1),ne(ye=>ye||qe.current),J(!1),te.current&&(a.current={...a.current,page:0},u(a.current),fe(a.current,!0,!0),Ue(a.current)))),x()})},Ge=f=>{I.current?Oe(C=>C):f()},ft=(d?.filters??[]).map(f=>nt[f.name]?{...f,options:nt[f.name].options,groupings:nt[f.name].groupings}:f),ot=d?.columns??[],gt=ot.filter(f=>!f.fixed&&f.active).map(f=>f.key),je=d?.preference.usedefault??!0,Se=(f,C)=>{let x=re("enrol_apply/report:preference"),H=C?++Be.current:0;C&&(j.current+=1,Kt());let we=$e.current.then(()=>Jo(n,f)).then(()=>!0,()=>!1);$e.current=we.then(ye=>{j.current-=C?1:0,C&&H===Be.current&&(ye?fe(a.current,!1):(S(!0),b(!1),te.current&&fe(a.current,!1,!0))),x()})},Ie=f=>Object.entries(f).map(([C,x])=>({key:C,width:x})),ht=(f,C)=>{let x=C?[...gt,f]:gt.filter(H=>H!==f);d&&k({...d,columns:d.columns.map(H=>H.key===f?{...H,active:C}:H),preference:{...d.preference,usedefault:!1,columns:x}}),Se({usedefault:!1,columns:x,widths:Ie(ae)},!0)},Ut=()=>{Te.current!==null&&(window.clearTimeout(Te.current),Te.current=null);let f=rt.current;rt.current=null,f!==null&&Se({usedefault:je,columns:je?[]:gt,widths:Ie(f)},!1),Ne.current?.(),Ne.current=null};Q.current=Ut;let _n=(f,C,x=!1)=>{let H={...ae};if(C===null?delete H[f]:H[f]=C,Ke(H),rt.current=H,!x){Ut();return}Te.current!==null&&window.clearTimeout(Te.current),Ne.current||(Ne.current=re("enrol_apply/report:width")),Te.current=window.setTimeout(()=>Q.current(),Ba)},Gt=f=>{let C=new Set(f.columns);d&&k({...d,columns:d.columns.map(x=>x.fixed?x:{...x,active:C.has(x.key)||C.has("answers")&&x.key.startsWith("answer:")}),presets:d.presets.map(x=>({...x,active:x.name===f.name})),preference:{...d.preference,usedefault:!1,columns:f.columns}}),Se({usedefault:!1,columns:f.columns,widths:Ie(ae)},!0)},xn=f=>{let x=(d?.sort??"")===f&&d?.direction==="asc"?"desc":"asc";ge({sort:f,direction:x,page:0},!0,!1)},Mn=f=>{let C=a.current,x=ot.some(H=>H.key==="wait"&&H.active);ge({measure:f},C.scope!=="all"||C.sort==="wait"||x,!0)},Pn=ft.some(f=>f.applied)||c.search!==""||c.scope!=="all",jt=ot.filter(f=>f.key.startsWith("identity:")),zt=ot.filter(f=>f.key==="applicant"||!f.fixed&&f.active),xt=s==="cards"||s==="auto"&&l,st=null;d!==null&&(st=xt?tt(Go,{labels:t,columns:zt,identity:jt,rows:d.rows,single:l}):tt(jo,{labels:t,columns:zt,identity:jt,rows:d.rows,widths:ae,sort:d.sort,direction:d.direction,onSort:xn,onWidth:_n,onWidthCommit:()=>Q.current()}));let lt=Da.map(f=>({key:f,title:f==="applicant"?t.applicant:"",sortable:!1,default:!0,active:!0,fixed:f==="applicant"}));return vr("div",{className:"enrol_apply-rview-root",ref:o,"data-region":"enrol_apply-reportview",children:[d?.narrowed?tt("p",{className:"enrol_apply-rview-narrowed",children:t.narrowed}):null,tt(Ho,{labels:t,summary:$,loading:qt(X),error:q,compactHint:d?.narrowed??!1,measure:c.measure,methods:e.methods,queueurl:e.queueurl,pendingstatus:e.pendingstatus,onMeasure:Mn,onRetry:()=>Ge(()=>Ue(a.current))}),tt(Qo,{labels:t,assets:e.assets,narrow:l,scope:c.scope,total:d===null?null:d.total,filters:ft,columns:ot.filter(f=>!f.key.startsWith("identity:")||f.active),presets:d?.presets??[],usedefault:je,haswidths:Object.keys(ae).length>0,view:s,measure:c.measure,search:y,appliedsearch:c.search,searchmin:e.searchmin,searching:E,tableurl:e.tableurl,downloadurl:e.downloadurl,formats:e.formats,onScope:f=>ge({scope:f,page:0},!0,!0),onSearch:Qt,onFilter:(f,C)=>Oe(x=>qo(x,f,C)),onRemoveFilter:f=>Oe(C=>gr(C,f)),onClearFilters:()=>Oe(()=>({})),onClearAll:()=>{v(""),Ce(),te.current=te.current||a.current.search!=="",a.current={...a.current,search:""},L.current!==null||ft.some(f=>f.applied)?Oe(()=>({})):ge({page:0},!0,!0)},onColumn:ht,onPreset:Gt,onDefaultColumns:()=>{d&&k({...d,preference:{...d.preference,usedefault:!0,columns:[]}}),Se({usedefault:!0,columns:[],widths:Ie(ae)},!0)},onResetWidths:()=>{Ke({}),Se({usedefault:je,columns:je?[]:gt,widths:[]},!1)},onView:Sn}),tt(Ct,{labels:t,loading:qt(E),loaded:d!==null,error:_,total:d?.total??0,filtered:Pn,cards:xt,narrow:l,skeleton:{columns:lt,lead:"applicant",widths:ae,sizing:Rn},onRetry:()=>Ge(()=>fe(a.current,!0)),children:st}),d!==null&&d.total>0?tt(bt,{labels:t,page:c.page,perpage:c.perpage,perpages:e.perpages,total:d.total,shown:d.rows.length,narrow:l,onPage:f=>ge({page:f},!0,!1),onPerpage:f=>ge({perpage:f,page:0},!0,!1)}):null,e.retention!==""?vr("p",{className:"enrol_apply-rview-retention","data-region":"enrol_apply-retention",children:[e.retention,e.retentionurl!==""?vr(Ia,{children:[" ",tt("a",{href:e.retentionurl,children:t.retentionchange})]}):null]}):null]})},ts=Oa;import{jsx as ns}from"react/jsx-runtime";var Ha=e=>e.mount===void 0||e.mount==="report"?ns(ts,{...e}):e.mount==="queue"?ns(Do,{...e}):null,rp=Ha;export{rp as default};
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
 * What the bar's three menus hold, from the props a surface gives: Columns, View and Download.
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
 * The bar's capsule of icon buttons: Filters, then Columns, View and Download, each menu under its own button.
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
 * The search in place: a button that opens into a field, and the eraser that empties the field and keeps it open.
 *
 * Its owner decides when it folds, since that moves what is around it; Escape alone folds it at once from here, the
 * text staying in force, and gives the keyboard back to the button.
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

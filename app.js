'use strict';
window.calendarWork66=(()=>{const off=new Set(["2026-1-1","2026-1-2","2026-1-3","2026-2-15","2026-2-16","2026-2-17","2026-2-18","2026-2-19","2026-2-20","2026-2-21","2026-2-22","2026-2-23","2026-4-4","2026-4-5","2026-4-6","2026-5-1","2026-5-2","2026-5-3","2026-5-4","2026-5-5","2026-6-19","2026-6-20","2026-6-21","2026-9-25","2026-9-26","2026-9-27","2026-10-1","2026-10-2","2026-10-3","2026-10-4","2026-10-5","2026-10-6","2026-10-7","2027-1-1","2027-1-2","2027-1-3","2027-2-5","2027-2-6","2027-2-7","2027-2-8","2027-2-9","2027-2-10","2027-2-11","2027-2-12","2027-2-13","2027-4-5","2027-4-6","2027-4-7","2027-5-1","2027-5-2","2027-5-3","2027-5-4","2027-5-5","2027-6-7","2027-6-8","2027-6-9","2027-9-15","2027-9-16","2027-9-17","2027-10-1","2027-10-2","2027-10-3","2027-10-4","2027-10-5","2027-10-6","2027-10-7","2028-1-1","2028-1-2","2028-1-3","2028-1-26","2028-1-27","2028-1-28","2028-1-29","2028-1-30","2028-1-31","2028-2-1","2028-2-2","2028-2-3","2028-4-4","2028-4-5","2028-4-6","2028-5-1","2028-5-2","2028-5-3","2028-5-4","2028-5-5","2028-5-28","2028-5-29","2028-5-30","2028-10-1","2028-10-2","2028-10-3","2028-10-4","2028-10-5","2028-10-6","2028-10-7","2028-10-8","2029-1-1","2029-1-2","2029-1-3","2029-2-13","2029-2-14","2029-2-15","2029-2-16","2029-2-17","2029-2-18","2029-2-19","2029-2-20","2029-2-21","2029-4-5","2029-4-6","2029-4-7","2029-5-1","2029-5-2","2029-5-3","2029-5-4","2029-5-5","2029-6-16","2029-6-17","2029-6-18","2029-9-24","2029-9-25","2029-9-26","2029-10-1","2029-10-2","2029-10-3","2029-10-4","2029-10-5","2029-10-6","2029-10-7"]),on=new Set(["2026-1-4","2026-2-14","2026-2-28","2026-5-9","2026-9-20","2026-10-10","2027-1-4","2027-2-14","2027-2-22","2027-5-8","2027-9-26","2027-10-10","2028-1-4","2028-1-8","2028-1-23","2028-2-7","2028-5-7","2028-9-30","2028-10-12","2029-1-5","2029-2-9","2029-2-23","2029-5-6","2029-9-29","2029-10-12"]);return i=>{const d=new Date(Date.UTC(2026,3,13+i)),k=d.getUTCFullYear()+'-'+(d.getUTCMonth()+1)+'-'+d.getUTCDate();return on.has(k)||(!off.has(k)&&d.getUTCDay()!==0&&d.getUTCDay()!==6)}})();
(function(){
// Real DOM stays in place and keyboard accessible. Only the spaces between objects are frosted.
;(()=>{
 'use strict'
 const doc=document,html=doc.documentElement
 if(!doc.body||typeof requestAnimationFrame!=='function'||window.VfxLens45)return
 function div(cls){
   const el=doc.createElement('div')
   if(cls)el.className=cls
   return el
 }
 const layer=div(),ink=div()
 for(const [el,id,z] of [[layer,'focusShade28',650],[ink,'focusLink45',651]]){
   el.id=id;el.setAttribute('aria-hidden','true')
   Object.assign(el.style,{position:'fixed',inset:'0',width:'100%',height:'100%',margin:'0',padding:'0',pointerEvents:'none',zIndex:z})
 }
 function part(name,span=false){
   const el=div(span?'run47':'plate47')
   el.dataset.glass47=name
   if(span)el.append(doc.createElement('i'),doc.createElement('b'))
   el.hidden=true
   ink.append(el)
   return el
 }
 const guard=div('guard47')
 guard.hidden=true;ink.append(guard)
 const face=part('identity'),subject=part('selection'),inlet=part('inlet',true),outlet=part('outlet',true)
 const rect=(r,p=0)=>({l:Math.floor(r.left)-p,t:Math.floor(r.top)-p,r:Math.ceil(r.right)+p,b:Math.ceil(r.bottom)+p})
 const crop=(a,b)=>({l:Math.max(a.l,b.l),r:Math.min(a.r,b.r),t:Math.max(a.t,b.t),b:Math.min(a.b,b.b)})
 const ok=x=>x&&x.r>x.l&&x.b>x.t
 const cut=(tiles,h)=>tiles.flatMap(a=>{
   const q=crop(a,h)
   if(!ok(q))return [a]
   return [{...a,b:q.t},{...a,t:q.b},{...q,l:a.l,r:q.l},{...q,l:q.r,r:a.r}].filter(ok)
 })
 const clamp=(x,l,r)=>Math.max(l,Math.min(r,x))
 const frame=n=>{
   const r=rect(n.getBoundingClientRect())
   if(n.clientWidth&&n.offsetWidth>n.clientWidth+3)r.r-=n.offsetWidth-n.clientWidth
   if(n.clientHeight&&n.offsetHeight>n.clientHeight+3)r.b-=n.offsetHeight-n.clientHeight
   return r
 }
 // Restore the four rounded outside corners after subtracting disjoint rectangles.
 // A shared corner stays clear when another visible object occupies its location.
 function rounds(box,holes){
   const {l,t,r,b}=box,d=Math.min(9,(r-l)/2,(b-t)/2)
   if(d<2)return ''
   let arcs=''
   for(const [x,y,dx,dy] of [[l,t,d,d],[r,t,-d,d],[r,b,-d,-d],[l,b,d,-d]]){
     const area={l:Math.min(x,x+dx),r:Math.max(x,x+dx),t:Math.min(y,y+dy),b:Math.max(y,y+dy)}
     if(holes.some(q=>q!==box&&ok(crop(q,area))))continue
     arcs+='M'+x+' '+y+'L'+(x+dx)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+dy)+'Z'
   }
   return arcs
 }
 const ease='cubic-bezier(.19,.78,.22,1)'
 const tier=()=>html.hasAttribute('data-reduce20')||html.dataset.fx23==='quiet'?'still':html.dataset.fx23==='bold'?'strong':'normal'
 const moving=()=>tier()!=='still'&&!doc.hidden
 const speed=out=>tier()==='strong'?(out?204:338):(out?146:238)
 const duration=(out,chain)=>Math.round((chain?(out?308:490):(out?225:355))*(tier()==='strong'?1:.66))
 const pieces=new Set()
 function animate(el,frames,ms,extra={}){
   if(!moving()||!el?.animate)return
   try{
     const a=el.animate(frames,{duration:ms,easing:ease,fill:'backwards',...extra})
     if(a){
       pieces.add(a)
       a.oncancel=()=>pieces.delete(a)
       if(extra.fill!=='forwards'&&extra.fill!=='both')a.onfinish=()=>pieces.delete(a)
     }
     return a
   }catch{}
 }
 function stop(){for(const a of pieces)a.cancel();pieces.clear()}
 let resolve=()=>null,raf=0,composite='',current=null,key='',lastTier='',lastEdge='',lastSrc=null,watching=[],after=0,resize=null,closing=null,chain=false
 function request(){if(!raf)raf=requestAnimationFrame(paint)}
 function follow(){after=performance.now()+620;request()}
 function clean(){
   stop()
   release49()
   guard.hidden=true
   layer.remove();ink.remove();resize?.disconnect();watching=[]
   composite='';key='';current=null;lastSrc=null;lastTier=lastEdge='';chain=false
 }
 function cancelExit(){
   if(!closing)return
   const old=closing;closing=null
   clearTimeout(old.timer);old.el.removeAttribute('data-closing45')
   stop()
   if(current===old.el)key=''
 }
 function finish(){
   if(!closing)return
   const job=closing
   cancelExit();clean()
   job.done()
   request()
 }
 function direction(c,p){
   if(c.edge)return c.edge
   return p.r-p.l>innerWidth*.68&&p.t>innerHeight*.16?'bottom':'right'
 }
 // Cache shape changes so scrolling doesn't restart a transition or rewrite every style.
 function place(el,left,top,width,height,keepHidden=false){
   const key=[left,top,width,height].join('/')
   if(!keepHidden&&el.hidden)el.hidden=false
   if(el.box47===key)return
   el.box47=key
   Object.assign(el.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'})
 }
 function plate(el,q){
   if(!ok(q)){if(!el.hidden)el.hidden=true;return}
   place(el,q.l,q.t,q.r-q.l,q.b-q.t)
 }
 // The two ends widen gently into the clear regions. Neighbouring or partially
 // hidden objects get a single small shared seam instead of a backwards path.
 function span(el,from,to,at,breadth,vertical=false){
   const distance=to-from
   const end=clamp(Math.round(breadth*.39),5,15)
   const seam=distance<8
   const overlap=seam?3:1
   const start=seam?Math.round((from+to)/2)-overlap:from-overlap
   const len=seam?Math.max(6,distance+overlap*2):distance+overlap*2
   const thickness=end*2
   const pos=seam?(from+to-len)*.5:start
   if(vertical)place(el,at-end,pos,thickness,len)
   else place(el,pos,at-end,len,thickness)
   const spec=[len,thickness,vertical,seam].join('/')
   if(spec===el.shape47)return
   el.shape47=spec
   el.dataset.axis=vertical?'y':'x'
   el.toggleAttribute('data-seam',seam)
   const shoulder=Math.min(len*.44,23),n=seam?1:Math.min(end*.48,shoulder*.43)
   const xy=(a,b)=>vertical?b+' '+a:a+' '+b
   const path=(d=0)=>'M'+xy(0,d)+'Q'+xy(shoulder*.22,n+d)+' '+xy(shoulder,n+d)+'L'+xy(len-shoulder,n+d)+'Q'+xy(len-shoulder*.22,n+d)+' '+xy(len,d)
   const area=path()+'L'+xy(len,thickness)+'Q'+xy(len-shoulder*.22,thickness-n)+' '+xy(len-shoulder,thickness-n)+'L'+xy(shoulder,thickness-n)+'Q'+xy(shoulder*.22,thickness-n)+' '+xy(0,thickness)+'Z'
   const lip=path()+'L'+xy(len,1.12)+'Q'+xy(len-shoulder*.22,n+1.12)+' '+xy(len-shoulder,n+1.12)+'L'+xy(shoulder,n+1.12)+'Q'+xy(shoulder*.22,n+1.12)+' '+xy(0,1.12)+'Z'
   el.style.setProperty('--cut47','path("'+area+'")')
   el.style.setProperty('--lip47','path("'+lip+'")')
   el.style.setProperty('--join47',Math.min(20,len*.34)+'px')
 }
 function join(src,label,p,edge,mid){
   plate(subject,src)
   plate(face,label)
   if(!src){inlet.hidden=outlet.hidden=true;return}
   const cy=mid==null?(src.t+src.b)*.5:clamp(mid,src.t+1,src.b-1)
   const cx=(src.l+src.r)*.5
   if(label&&cy>=label.t&&cy<=label.b)span(inlet,label.r,src.l,cy,Math.min(src.b-src.t,2*(cy-label.t),2*(label.b-cy)))
   else inlet.hidden=true
   if(edge==='bottom'){
     if(cx<p.l||cx>p.r){outlet.hidden=true;return}
     span(outlet,src.b,p.t,cx,src.r-src.l,true)
   }else{
     if(cy<p.t||cy>p.b){outlet.hidden=true;return}
     if(edge==='left')span(outlet,p.r,src.l,cy,src.b-src.t)
     else span(outlet,src.r,p.l,cy,src.b-src.t)
   }
 }
 // Open from the owner to the selection to the inspector. Exit travels back
 // through the same sequence. The panel remains mounted until the last stage.
 function play(el,edge,out,change=false,sampled=null){
   const triple=chain,ms=duration(out,triple)
   const bottom=edge==='bottom',left=edge==='left',overlay=el.tagName==='DIALOG'||getComputedStyle(el).position==='fixed'
   const stages=triple
     ?out?[[.66,1],[.43,.83],[.29,.64],[.07,.48],[0,.42]]
         :[[0,.24],[.09,.41],[.26,.59],[.42,.76],[.54,1]]
     :out?[[0,0],[0,0],[.54,1],[.2,.72],[0,.54]]
         :[[0,0],[0,0],[0,.4],[.17,.68],[.34,1]]
   const reverse='cubic-bezier(.36,0,.61,1)',reveal='cubic-bezier(.28,.12,.22,1)'
   const range=(n,from,to,[a,b],easing)=>{
     const extra={delay:Math.round(ms*a),easing:easing||(out?reverse:reveal)}
     if(out)extra.fill='forwards'
     if(out&&sampled?.has(n)){
       const previous=sampled.get(n)
       to=Object.fromEntries(Object.keys(to).map(k=>[k,previous[k]||to[k]]))
       extra.fill='both'
     }
     return animate(n,out?[to,from]:[from,to],Math.round(ms*(b-a)),extra)
   }
   const full='inset(0% 0% 0% 0% round 4px)'
   const wipe=(bottom,other)=>bottom?'inset(0% 0% 100% 0% round 4px)':other?'inset(0% 0% 0% 100% round 4px)':'inset(0% 100% 0% 0% round 4px)'
   const onPlate=(n,idx)=>range(n,{opacity:0,translate:'0 2px'},{opacity:1,translate:'0 0'},stages[idx])
   const onBand=(n,idx,v=false,rev=false)=>range(n,{opacity:.12,clipPath:wipe(v,rev)},{opacity:1,clipPath:full},stages[idx])
   if(triple){onPlate(face,0);onBand(inlet,1)}
   onPlate(subject,2)
   onBand(outlet,3,bottom,left)
   if(!change||out)range(layer,{opacity:0},{opacity:1},out?[.60,1]:[0,.32])
   const stage=stages[4],offset=(tier()==='strong'?48:24)*(change?.4:1)
   const blank={boxShadow:'none'},solid={boxShadow:getComputedStyle(el).boxShadow}
   guard.hidden=overlay||change
   if(!guard.hidden){
     blank.opacity=.02
     blank.clipPath=bottom?'inset(0% 0% 100% 0%)':left?'inset(0% 0% 0% 100%)':'inset(0% 100% 0% 0%)'
     solid.opacity=1;solid.clipPath='inset(0% 0% 0% 0%)'
     // Complement the sheet's wipe at the compositor. The reserved column stays
     // under the same veil until the contents actually occupy that part of it.
     const hidden=bottom?'inset(100% 0% 0% 0%)':left?'inset(0% 100% 0% 0%)':'inset(0% 0% 0% 100%)'
     // Blur on the same node as the opacity animation. An extra translucent
     // parent would isolate the backdrop and leave timeline text sharp.
     guard.style.clipPath=hidden
     const gate=range(guard,{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:hidden},stage,out?reverse:ease)
     range(guard,{opacity:0},{opacity:1},out?[.60,1]:[0,.32])
     if(!gate)guard.hidden=true
     else if(!out)gate.onfinish=()=>{if(pieces.delete(gate)&&!closing)guard.hidden=true}
   }
   if(out&&sampled?.has(el)){
     const previous=sampled.get(el)
     for(const k of Object.keys(solid))if(previous[k])solid[k]=previous[k]
   }
   // Fixed panels keep their opaque backing so foreground text never overlaps the list below.
   for(const child of el.children){
     if(child.hidden||child.tagName==='STYLE'||child.tagName==='DIALOG')continue
     const from={translate:bottom?'0 '+offset+'px':(left?-offset:offset)+'px 0',opacity:0}
     range(child,from,{translate:'0 0',opacity:1},stage,out?reverse:ease)
   }
   const frames=out?[{...solid,offset:0},{...blank,offset:stage[1]},{...blank,offset:1}]:
     [{...blank,offset:0},{...blank,offset:stage[0]},{...solid,offset:1}]
   // Keyframe offsets are real stage boundaries. Use local easing, not a time warp on the whole sequence.
   frames[0].easing=out?reverse:'linear';frames[1].easing=out?'linear':ease
   return animate(el,frames,ms,{easing:'linear',fill:out?'forwards':'backwards'})
 }
 function exit(el,done){
   if(!el||!el.isConnected||el.hidden||!el.animate||!moving())return false
   if(closing?.el===el)return true
   if(closing)finish()
   if(current!==el){
     if(raf)cancelAnimationFrame(raf)
     paint()
     if(current!==el)return false
   }
   const sampled=new Map()
   for(const a of pieces){
     const target=a.effect?.target
     if(!target||a.playState!=='running')continue
     const style=getComputedStyle(target)
     sampled.set(target,{opacity:style.opacity,clipPath:style.clipPath,boxShadow:style.boxShadow,translate:style.translate})
   }
   stop()
   const a=play(el,lastEdge,true,false,sampled)
   if(!a){stop();return false}
   el.setAttribute('data-closing45','')
   const job={el,done}
   closing=job
    request()
   const onEnd=()=>{if(job===closing)finish()}
   job.timer=setTimeout(onEnd,duration(true,chain)+65)
   a.onfinish=onEnd
   return true
 }
 function paint(){
   raf=0
   if(closing&&!moving()){finish();return}
   const c=doc.hidden?null:resolve()
   if(!c?.panel?.isConnected||c.panel.hidden){
     if(closing)finish()
     clean();return
   }
   const el=c.panel
   if(closing&&el!==closing.el){finish();return}
   const visible={l:0,t:0,r:doc.documentElement.clientWidth||innerWidth,b:doc.documentElement.clientHeight||innerHeight}
   const p=crop(rect(el.getBoundingClientRect()),visible)
   if(!ok(p)){if(closing)finish();clean();return}
   const edge=direction(c,p),holes=[rect(el.getBoundingClientRect(),2)]
   const opening=holes[0]
   place(guard,opening.l,opening.t,opening.r-opening.l,opening.b-opening.t,true)
   const outside={...visible}
   if(edge==='bottom')outside.b=p.t
   else if(edge==='left')outside.l=p.r
   else outside.r=p.l
   const nodes=[el],srcs=c.source||[]
   const clip=c.view?crop(frame(c.view),outside):outside
   if(c.view)nodes.push(c.view)
   if(c.top)clip.t=Math.max(clip.t,c.top)
   let primary=null,chosen=null,label=null,mid=null
   for(const thing of srcs){
     const n=thing?.node||thing
     if(!n?.isConnected)continue
     nodes.push(n)
     const r=n.getBoundingClientRect()
     if(!r.width||!r.height)continue
     let limit={...clip}
     if(thing.left)limit.l=Math.max(limit.l,thing.left)
     if(thing.node&&thing.scroll?.getBoundingClientRect)limit=crop(limit,frame(thing.scroll))
    const q=crop(rect(r,thing.onTrack47||thing.identity47?1:4),limit)
     if(!ok(q)||q.r-q.l<=6||q.b-q.t<=6)continue
     if(thing.identity47){
       q.r=Math.min(q.r,Math.ceil(r.right)+1)
       label=q
     }
     holes.push(q)
     if(!chosen&&thing.anchor!==false){
       const shown=crop(rect(r),limit)
       if(ok(shown)&&shown.r-shown.l>=3&&shown.b-shown.t>=3){
         primary=q;chosen=n
         if(thing.onTrack47)mid=(r.top+r.bottom)*.5
       }
     }
   }
   const tiles=holes.reduce(cut,[visible])
   const path=tiles.length?tiles.map(q=>'M'+q.l+' '+q.t+'H'+q.r+'V'+q.b+'H'+q.l+'Z').join(' ')+[holes[0],label,primary].filter(ok).map(q=>rounds(q,holes)).join(' '):''
   if(path&&path!==composite){
     composite=path
     layer.style.clipPath='path("'+path+'")'
   }
   if(path&&layer.style.clipPath){if(!layer.isConnected)doc.body.append(layer)}
   else layer.remove()
   if(!ink.isConnected)doc.body.append(ink)
   const t=tier(),night=html.dataset.night==='yes',radius=t==='strong'?3.5:t==='normal'?2.6:1.5
   const dark=night?(t==='strong'?.16:.13):(t==='strong'?.105:.08)
   const look=[night,t].join('-')
   if(lastTier!==look){
     const veil={background:'rgba(13,15,19,'+dark+')',backdropFilter:'blur('+radius+'px)',webkitBackdropFilter:'blur('+radius+'px)'}
     Object.assign(layer.style,veil);Object.assign(guard.style,veil)
     if(!moving()){stop();guard.hidden=true}
     lastTier=look
   }
   if(resize&&(nodes.length!==watching.length||nodes.some((n,i)=>n!==watching[i]))){
     resize.disconnect();for(const n of nodes)resize.observe(n)
     watching=nodes
   }
   const fresh=current!==el||key===''||edge!==lastEdge
   const changed=!fresh&&key!==(c.key||'panel')
   const appeared=!fresh&&!changed&&!lastSrc&&chosen
   chain=!!(label&&primary)
   join(primary,label,p,edge,mid)
   if(!closing&&(fresh||changed)){
     stop()
     if(moving())play(el,edge,false,changed)
     after=performance.now()+620
   }else if(!closing&&appeared&&moving()&&!pieces.size){
     for(const n of [inlet,subject,outlet])if(!n.hidden)animate(n,[{opacity:0},{opacity:1}],136)
   }
   current=el;key=c.key||'panel';lastEdge=edge;lastSrc=chosen
   isolate49(c,p,visible,holes.slice(1))
   if(performance.now()<after&&!raf)raf=requestAnimationFrame(paint)
 }
  // A real, transparent hit plane sits above the frost. Only the inspector is cut out.
 // The selected task remains the real element so screen readers, charts and drafts survive.
 const plane49=div()
 plane49.id='focusHit49'
 plane49.setAttribute('aria-hidden','true')
 Object.assign(plane49.style,{position:'fixed',inset:'0',zIndex:652,pointerEvents:'auto',touchAction:'pinch-zoom',userSelect:'none',cursor:'default',background:'transparent',webkitTapHighlightColor:'transparent'})
 let tap49=null,stance49=null,layout49='',lastPanel49=null
 function release49(){
   if(!stance49&&!plane49.isConnected)return
   plane49.remove()
   stance49?.release49?.()
   html.removeAttribute('data-focus49')
   stance49=lastPanel49=tap49=null;layout49=''
 }
 function isolate49(c,p,visible,boxes){
   const el=c.panel
   // Native modal dialogs own the top layer and their backdrop/cancel handler.
   if(!c.dismiss49||el.tagName==='DIALOG'){release49();return}
   if(lastPanel49!==el){
     release49()
     lastPanel49=el
     html.setAttribute('data-focus49','')
     c.begin49?.()
   }
   stance49=c
   const path=cut([visible],p).map(q=>'M'+q.l+' '+q.t+'H'+q.r+'V'+q.b+'H'+q.l+'Z').join(' ')
   const shape=closing?'all':path
   if(shape!==layout49||!plane49.isConnected){
     layout49=shape
     plane49.style.clipPath=closing?'none':path?'path("'+path+'")':'inset(50%)'
     if(!plane49.isConnected)doc.body.append(plane49)
   }
   c.mask49?.(boxes)
 }
 const valid49=()=>!!stance49&&current?.isConnected&&!current.hidden&&resolve()?.panel===current
 function under49(x,y){
   // Query the stack without moving the shield, synthesizing pointer events or activating
   // nested buttons. Use the open shadow's own hit test when its host is encountered.
   const at=scope=>{
     if(scope?.elementsFromPoint)return scope.elementsFromPoint(x,y).find(n=>n!==plane49)
     return scope?.elementFromPoint?.(x,y)
   }
   let node=at(doc)
   for(let i=0;i<4&&node?.shadowRoot;i++){
     const inside=at(node.shadowRoot)
     if(!inside||inside===node||!node.shadowRoot.contains(inside))break
     node=inside
   }
   return node===plane49?null:node
 }
 function slide49(x,y,dx,dy){
   if(!valid49()||closing)return
   const node=under49(x,y),els=new Set()
   for(let n=node;n&&n!==doc.body&&n!==html;n=n.parentElement||n.getRootNode?.()?.host)els.add(n)
   const view=stance49.view
   if(view)els.add(view)
   const canvas=doc.scrollingElement||html
   els.add(canvas)
   for(const el of els){
     if(el===plane49||current.contains(el))continue
     const style=getComputedStyle(el)
     for(const axis of ['y','x']){
       const hor=axis==='x',delta=hor?dx:dy
       if(!delta||el!==canvas&&!/auto|scroll|overlay/.test(style[hor?'overflowX':'overflowY']||style.overflow))continue
       const field=hor?'scrollLeft':'scrollTop'
       const max=hor?el.scrollWidth-el.clientWidth:el.scrollHeight-el.clientHeight
       if(max<=0)continue
       const start=el[field],end=clamp(start+delta,0,max)
       if(start===end)continue
       el[field]=end
       if(hor)dx=0;else dy=0
     }
     if(!dx&&!dy)break
   }
   request()
 }
 const block49=e=>{e.stopImmediatePropagation();if(e.cancelable)e.preventDefault()}
 plane49.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.metaKey)return
   block49(e)
   if(tap49)tap49.moved=true
   const k=e.deltaMode===1?16:e.deltaMode===2?innerHeight*.85:1
   const horizontal=e.shiftKey&&!e.deltaX
   slide49(e.clientX,e.clientY,k*(horizontal?e.deltaY:e.deltaX),horizontal?0:k*e.deltaY)
 },{passive:false})
 plane49.addEventListener('pointerdown',e=>{
   e.stopImmediatePropagation()
   if(e.button!==0||e.isPrimary===false){if(tap49)tap49.moved=true;return}
   tap49={x:e.clientX,y:e.clientY,l:e.clientX,t:e.clientY,id:e.pointerId,panel:current,key,moved:false}
   try{plane49.setPointerCapture(e.pointerId)}catch{}
 })
 plane49.addEventListener('pointermove',e=>{
   e.stopImmediatePropagation()
   const a=tap49
   if(!a||a.id!==e.pointerId||a.up)return
   if(Math.hypot(e.clientX-a.x,e.clientY-a.y)>6)a.moved=true
   if(a.moved&&e.pointerType!=='mouse')slide49(a.x,a.y,a.l-e.clientX,a.t-e.clientY)
   a.l=e.clientX;a.t=e.clientY
 })
 plane49.addEventListener('pointerup',e=>{
   e.stopImmediatePropagation()
   if(tap49)tap49.up=true
 })
 plane49.addEventListener('pointercancel',e=>{if(tap49)tap49.moved=true})
 for(const k of ['mousedown','mouseup','mousemove','dblclick','auxclick','contextmenu','dragstart'])plane49.addEventListener(k,block49)
 function within49(n,x,y){
   if(!n||n.hidden)return false
   const r=n.getBoundingClientRect()
   return x>=r.left&&x<r.right&&y>=r.top&&y<r.bottom
 }
 plane49.addEventListener('click',e=>{
   block49(e)
   const a=tap49,x=e.clientX,y=e.clientY,c=stance49
   tap49=null
   if(!valid49()||e.button!==0||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return
   if(a&&(a.moved||a.panel!==current||a.key!==key||Math.hypot(a.x-x,a.y-y)>6))return
   if(within49(current,x,y))return
   const seam=[inlet,outlet].some(n=>within49(n,x,y))
   if(!seam&&c.switch49?.(under49(x,y)))return
   if(!closing)c.dismiss49()
 })
 window.addEventListener('keydown',e=>{
   if(!stance49||e.defaultPrevented||e.isComposing||!valid49())return
   const path=e.composedPath(),t=path[0],inside=path.includes(current)
   if(path.some(n=>n!==current&&n?.matches?.('dialog[open],[aria-modal=true],[popover]')))return
   if(e.key==='Tab'){
     const items=[...current.querySelectorAll('button,a[href],input,textarea,select,summary,[tabindex],[contenteditable=true]')].filter(n=>n.tabIndex>=0&&!n.matches(':disabled')&&!n.closest('[hidden],[inert]')&&n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden')
     const i=items.indexOf(t)
     if(i<0||e.shiftKey&&i===0||!e.shiftKey&&i===items.length-1){
       block49(e)
       ;(e.shiftKey?items.at(-1):items[0])?.focus()
     }
     return
   }
   if(e.key==='Escape'&&!e.repeat&&!closing&&!t?.matches?.('input,textarea,select,[contenteditable=true]')){
     block49(e);stance49.dismiss49();return
   }
   if(!inside&&[' ','Enter','Delete','Backspace','F2','Escape','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End','PageUp','PageDown'].includes(e.key))block49(e)
 },true)

 function enter(el){
   if(closing?.el===el)cancelExit()
   else if(closing)finish()
   follow()
 }
 function attach(get,changes=[]){
   resolve=get
   if(typeof ResizeObserver==='function')resize=new ResizeObserver(request)
   const mo=new MutationObserver(request)
   mo.observe(html,{attributes:true,attributeFilter:['data-reduce20','data-fx23','data-night','data-menu23','data-rail23','data-page','data-studio']})
   for(const [n,opts] of changes)if(n)mo.observe(n,opts)
   for(const k of ['resize','pageshow','popstate'])window.addEventListener(k,follow,{passive:true})
   for(const k of ['click','focusin','keyup','transitionrun','animationstart'])doc.addEventListener(k,()=>{if(current||resolve()?.panel)follow()},true)
   window.visualViewport?.addEventListener('resize',follow,{passive:true})
   doc.addEventListener('scroll',()=>{if(current)request()},{capture:true,passive:true})
   window.addEventListener('scroll',()=>{if(current)request()},{passive:true})
   window.addEventListener('pagehide',()=>{if(closing)finish();clean()})
   doc.addEventListener('visibilitychange',()=>{if(doc.hidden){if(closing)finish();clean()}else follow()})
   request()
 }
 // Navigation is independent of the selected task. Its shade still receives outside clicks.
 const rails=new WeakMap()
 function navigation(el,shade,close){
   const prev=rails.get(el)
   if(prev){prev.a?.cancel();prev.b?.cancel();clearTimeout(prev.timer);rails.delete(el)}
   if(!el?.animate||!moving())return false
   const ms=speed(!!close),k=[{translate:'-100% 0'},{translate:'0% 0'}],opacity=[{opacity:0},{opacity:1}]
   const timing={duration:ms,easing:close?'cubic-bezier(.48,0,.7,.32)':ease,fill:close?'forwards':'backwards'}
   const a=el.animate(close?k.reverse():k,timing)
   const b=shade?.animate?.(close?opacity.reverse():opacity,timing)
   const job={a,b};rails.set(el,job)
   const end=()=>{
     if(rails.get(el)!==job)return
     clearTimeout(job.timer);rails.delete(el)
     close?.()
     if(close){a.cancel();b?.cancel()}
   }
   a.onfinish=end;job.timer=setTimeout(end,ms+70)
   return true
 }
 window.VfxLens45=Object.freeze({attach,request,enter,exit,follow,navigation,reset(){cancelExit();clean()}})
})()

 const ensure=(x,m)=>{if(!x)throw Error(m)}
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
 const id=x=>{ensure(typeof x==='string'&&/^[a-f0-9]{32}$/.test(x),'任务标识无效');return x}
 const iso=n=>new Date(Date.UTC(2026,3,13+n)).toISOString().slice(0,10)
 const di=s=>{ensure(typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s),'日期格式错误');const n=(Date.parse(s+'T00:00:00Z')-Date.UTC(2026,3,13))/86400000;ensure(Number.isInteger(n)&&n>=0&&n<3650&&iso(n)===s,'日期超出排期范围');return n}
 const str=(s,n=600)=>{ensure(typeof s==='string'&&s.length<=n&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s),'内容过长或格式有误');return s.trim()}
 const stats=r=>{ensure(Number.isInteger(r.progress)&&r.progress>=0&&r.progress<=100,'请填 0–100 的整数进度');ensure(Number.isFinite(r.hours)&&r.hours>=0&&r.hours<=9999&&Math.abs(100*r.hours-Math.round(100*r.hours))<1e-7,'请填 0–9999 的累计小时，最多两位小数');return {progress:r.progress,hours:r.hours}}
 const btn=(text,key,value='',style='')=>`<button type="button" data-key="${key}" data-ref="${esc(value)}" class="${style}">${esc(text)}</button>`
 const dateLabel=x=>new Date(x).toLocaleString('zh-CN',{hour12:false})
 const label=t=>`<b>${esc(t.title)}</b><small>${t.start} 至 ${t.end}　·　${esc(t.ref.slice(-5))}</small>`
 const info=t=>t?esc(t.progress)+'%　·　'+esc(t.hours)+' h':'尚无实报'
 globalThis.VFXWire={ensure,esc,stats,btn,dateLabel,info,iso,di}
})();
;(function(){
 const {btn,ensure,esc,stats,info,di,iso,dateLabel}=VFXWire
 const api='https://pwjowpkaypfwykejhosp.supabase.co/functions/v1/vfx-partner'
 const $=id=>document.getElementById(id),v=$('content'),nav=$('menu'),status=$('notice')
 const theme30=$('theme30'),themeKey30='vfx.ui.memberTheme30'
 function applyTheme30(night){
   document.documentElement.dataset.night=night?'yes':'no'
   theme30.title=night?'切换至钛银浅色':'切换至石墨深色'
   theme30.setAttribute('aria-label',theme30.title)
 }
 function readTheme30(){
   let night=false
   try{night=localStorage.getItem(themeKey30)==='graphite'}catch{}
   applyTheme30(night)
 }
 readTheme30()
 window.addEventListener('storage',ev=>{if(ev.key===themeKey30)readTheme30()})
 theme30.onclick=()=>{
   const dark=document.documentElement.dataset.night!=='yes'
   applyTheme30(dark)
   try{localStorage.setItem(themeKey30,dark?'graphite':'silver')}catch{}
 }
 let ticket='',items=[],user='',page='',busy=false,expires=0,epoch=0,invite=''
 // The server supplies the authorized roster and safe task titles for this PM.
 // A bar adjustment only opens a proposal. The single save path writes through move66.
 const schedule66=(()=>{
   const LAST=1399,live=()=>ticket&&pm55&&page==='schedule66'
   const statuses={pending:'待审批',applied:'直接生效',approved:'已批准',rejected:'已拒绝',stale:'已失效'}
   let data,people,tasks,editor,drag,seq=0,anchor=null,person='',days=14
   const title=p=>p.label+(p.user?' · 登录名 '+p.user:'')
   const label=t=>t.title||'未命名分段'
   const ref=x=>/^[a-f0-9]{32}$/i.test(x)
   const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&x>=iso(0)&&x<=iso(LAST)
   const clamp=n=>Math.max(0,Math.min(LAST,n))
   const today=()=>clamp(Math.floor((Date.parse(day26()+'T00:00:00Z')-Date.UTC(2026,3,13))/86400000))
   const weekday=d=>typeof window.calendarWork66==='function'?window.calendarWork66(d):d%7<5
   const num=n=>Math.round(100*n)/100
   const time=(s,e)=>s+' 至 '+e
   const plan=(p,s,e)=>title(p)+'　'+time(s,e)
   const type=t=>t.published?'已发布':t.order?'已下达':people.get(t.person)?.user?'关联同步':'待关联'
   const reason=t=>t.pending?'已有待审批调整，审批前仍执行原排期。':t.blocked
   const meta=t=>[type(t),t.started76?'已开工':'',t.request76?'待审含调期':t.report76?'填报待审':'',t.pending?'待审批':t.blocked?'不可调整':t.lock?'锁定':'',t.due?'交付节点 '+t.due:'未设交付节点'].filter(Boolean).join(' · ')
   function clear(){
     guide81.stop()
     seq++;finishDrag();editor=people=tasks=data=null;anchor=null;person=''
   }
   function validate(r){
     const ok=x=>x&&typeof x==='object'
     ensure(r&&typeof r.company==='string'&&r.company&&Array.isArray(r.people)&&Array.isArray(r.tasks)&&Array.isArray(r.history),'未收到完整的基地排期，请刷新。')
     const ids=new Set(r.people.map(p=>p.id))
     ensure(ids.size===r.people.length&&r.people.every(p=>ok(p)&&ref(p.id)&&p.label&&(p.user===null||typeof p.user==='string'))&&
       new Set(r.tasks.map(t=>t.key)).size===r.tasks.length&&r.tasks.every(t=>ok(t)&&ref(t.key)&&ref(t.rev)&&ids.has(t.person)&&
       date(t.start)&&date(t.end)&&di(t.end)>=di(t.start)&&(!t.due||typeof t.due==='string')&&Number.isFinite(t.load)&&t.load>=0&&
       typeof t.lock==='string'&&typeof t.blocked==='string'&&[t.pending,t.published,t.order].every(x=>typeof x==='boolean')),'排期人员或日期已变化，请刷新核对。')
     if(data&&data.company!==r.company){reset();throw Error('公司归属已变化，请重新登录。')}
   }
   function focusDay(list){
     const d=today()
     if(!list.length||list.some(t=>t.s<=d&&t.e>=d))return clamp(d-d%7)
     const nearest=list.find(t=>t.s>d)||list.at(-1)
     return clamp(nearest.s-nearest.s%7)
   }
   function adopt66(r){
     data={company:r.company,people:r.people,tasks:r.tasks,history:r.history,recipients69:r.recipients69,parents69:r.parents69,drafts77:r.drafts77||[]}
     people=new Map(r.people.map(p=>[p.id,{...p,rows:[]}]))
     tasks=new Map()
     for(const t of r.tasks.map(t=>({...t,s:di(t.start),e:di(t.end)})).sort((a,b)=>a.s-b.s||a.e-b.e)){
       tasks.set(t.key,t);people.get(t.person).rows.push(t)
     }
     if(!people.has(person))person=''
     if(anchor===null)anchor=focusDay([...tasks.values()])
   }
   const head=caption=>lead('基地甘特',caption,'<div class="buttons66">'+(data?'<button type="button" class="primary" id="newTask68" data-key="newTask68">新建并下达</button>'+btn('操作引导','guide81')+btn('待分派 · '+data.drafts77.length,'drafts77'):'')+btn('公司排期与分派','dispatch65')+btn('调整记录','records66')+btn('刷新','refresh66')+'</div>')
   const view=markup=>show('schedule66','<div id="schedule66">'+markup+'</div>')
   const option=(id,text,selected=false)=>'<option value="'+esc(id)+'"'+(selected?' selected':'')+'>'+esc(text)+'</option>'
   function history(){
     const rows=data.history.map(h=>'<article><div class="row"><b>'+esc(h.title)+'</b><strong data-result66="'+esc(h.status)+'">'+
       esc(Object.hasOwn(statuses,h.status)?statuses[h.status]:'待核对')+'</strong></div>'+
       '<small>'+esc(dateLabel(h.at))+'　·　'+esc(h.actor)+'</small><div class="delta66"><span>'+esc(h.from)+'　'+esc(time(h.oldStart,h.oldEnd))+
       '</span><strong aria-hidden="true">→</strong><span>'+esc(h.to)+'　'+esc(time(h.start,h.end))+'</span></div>'+
       (h.from===h.to&&h.oldStart?'<small>计划日期调整 · 工时和进度单独审核</small>':'')+(h.why?'<small>审批条件　'+esc(h.why)+'</small>':'')+(h.reason?'<small>调整理由　'+esc(h.reason)+'</small>':'')+
       (h.reply?'<small>处理意见　'+esc(h.reply)+'</small>':'')+'</article>').join('')
     return '<section class="panel" id="history66" tabindex="-1"><div class="row"><h2>调整记录 · '+data.history.length+'</h2>'+btn('回到甘特','top66','','bare')+'</div>'+
       (rows||empty('暂无调整记录。'))+'</section>'
   }
   function visiblePeople(){return person?[people.get(person)]:[...people.values()]}
   function controls(){
     const all=[...people.values()]
     const options=all.map(p=>option(p.id,title(p),p.id===person)).join('')
     const jump=visiblePeople().flatMap(p=>p.rows.map(t=>option(t.key,p.label+' · '+label(t)+' · '+time(t.start,t.end)))).join('')
     return '<div class="filters66"><div class="buttons66"><select id="person66" aria-label="筛选基地制作人">'+option('','全部基地人员（'+all.length+'）')+options+'</select>'+
       '<select id="jump66" aria-label="查找本公司排期">'+option('','查找任务 · 所有日期')+jump+'</select></div>'+
       '<div class="buttons66 shift66">'+btn('上一周','prev66')+btn('今天','now66')+btn('下一周','next66')+
       '<input type="date" aria-label="时间轴起始日期" id="anchor66" value="'+iso(anchor)+'" min="'+iso(0)+'" max="'+iso(LAST)+'">'+
       '<select id="days66" aria-label="显示天数">'+[7,14,28].map(n=>option(n,n+' 天',n===days)).join('')+'</select></div></div>'
   }
   function loads(p,s,e,except){
     const sums=Array(e-s+1).fill(0)
     for(const t of p.rows)if(t!==except)
       for(let d=Math.max(s,t.s);d<=Math.min(e,t.e);d++)if(weekday(d))sums[d-s]+=t.load
     return sums
   }
   function chart(){
     if(!people.size)return '<section id="gantt66" class="panel">'+empty('暂无在岗排期。已确认制作成员的 PM 可直接点「新建并下达」，无需等待旧档核实。')+'</section>'
     const rows=visiblePeople(),last=Math.min(anchor+days-1,LAST)
     const ticks=Array.from({length:last-anchor+1},(_,i)=>anchor+i)
     const day=day26(),classes=d=>(!weekday(d)?' weekend66':'')+(iso(d)===day?' today66':'')
     const header=ticks.map(d=>'<span class="day66'+classes(d)+'"><small>周'+'一二三四五六日'[d%7]+'</small>'+iso(d).slice(5).replace('-','/')+'</span>').join('')
     let total=0,conflicts=0,idle=0
     const body=rows.map(p=>{
       const visible=p.rows.filter(t=>t.s<=last&&t.e>=anchor),load=loads(p,anchor,last),levels=[]
       total+=visible.length
       if(!visible.length)idle++
       const cells=ticks.map((d,i)=>{
         const n=num(load[i]),over=load[i]>1.000001
         if(over)conflicts++
         return '<span class="load66'+classes(d)+(over?' over66':'')+'" data-date66="'+iso(d)+'" title="'+iso(d)+' · '+(weekday(d)?n+' 人天'+(over?' · 超载':''):'非工作日不计估算负荷')+'">'+
           (weekday(d)?n:'–')+'</span>'
       }).join('')
       const bars=visible.map(t=>{
         let level=levels.findIndex(e=>e<t.s)
         if(level<0)level=levels.length
         levels[level]=t.e
         const col=Math.max(t.s,anchor)-anchor+1,len=Math.min(last,t.e)-Math.max(t.s,anchor)+1
         const text=[title(p),label(t),time(t.start,t.end),meta(t),reason(t)||t.lock].filter(Boolean).join('　')
         const state=t.pending?'pending':t.blocked?'blocked':t.lock?'locked':t.published?'published':t.order?'order':'unpublished'
         const prefix=t.pending?'待批 · ':t.blocked?'只读 · ':t.lock?'锁定 · ':''
         return '<button type="button" class="bar66" data-started76="'+!!t.started76+'" data-report76="'+!!t.report76+'" data-key="edit66" data-ref="'+t.key+'" data-state66="'+state+'" aria-label="'+esc(text)+'" title="'+esc(text)+
           '" style="grid-column:'+col+' / span '+len+';grid-row:'+(level+1)+'">'+(t.s<anchor?'‹ ':'')+prefix+esc(label(t))+(t.e>last?' ›':'')+'</button>'
       }).join('')
       const subtitle=!visible.length?'本期空闲':visible.length+' 个分段'+(load.some(n=>n>1.000001)?' · 有超载':'')
       const first=p.rows.find(t=>t.s>last)||p.rows.at(-1)
       const locate=!visible.length&&first?btn('定位任务','locate66',first.key,'bare'):''
       return '<div class="person66" data-person66="'+p.id+'"><div class="name66"><b>'+esc(p.label)+'</b>'+
         (p.user?'<small>登录名 '+esc(p.user)+'</small>':'')+'<small>'+subtitle+'</small>'+locate+'</div>'+
         '<div class="cells66"><div class="tracks66">'+bars+'</div><div class="loads66">'+cells+'</div></div></div>'
     }).join('')
     return '<div class="facts66"><b>'+time(iso(anchor),iso(last))+'</b><span>'+rows.length+' 人　·　'+total+' 个分段　·　'+idle+' 人本期空闲</span>'+
       (conflicts?'<strong>超载 '+conflicts+' 人日</strong>':'<span>无超载</span>')+'</div>'+
       '<div id="gantt66" role="region" aria-label="基地人员与日期" tabindex="0" style="--days66:'+ticks.length+'"><div class="canvas66">'+
       '<div class="scale66"><div class="name66">制作人 / 负荷</div><div class="dates66">'+header+'</div></div>'+body+'</div></div>'+
       '<div class="legend66"><span>已发布</span><span>已下达</span><span>关联同步 / 待关联</span><span>锁定或待批</span><span>只读</span></div>'+
       '<small>按'+(typeof window.calendarWork66==='function'?'工作日历':'周一至周五')+'估算每日投入，超过 1 人天标红。点任务条可精确调整日期和制作人，拖动后先预览再确认。</small>'+
       '<small>同一制作人即使已开工，节点内改日期也直接生效。锁定、超节点和受限换人须审批。</small>'
   }
   function render(preserve=false){
     const y=scrollY,x=$('gantt66')?.scrollLeft||0,top=$('gantt66')?.scrollTop||0
     finishDrag();editor=null
     view(head(data.company+'　·　在岗基地人员　·　可外发排期自动同步，代填请到「代理工作区」')+
       '<div id="slot68"></div><section class="panel" id="planner66">'+controls()+chart()+'</section><div id="slot66"></div>'+history())
     const gantt=$('gantt66')
     if(preserve){scrollTo(0,y);gantt.scrollLeft=x;gantt.scrollTop=top}
     $('person66').onchange=e=>{
       if(busy||!allowReturn()){e.target.value=person;return}
       person=e.target.value
       if(person&&!people.get(person).rows.some(t=>t.s<anchor+days&&t.e>=anchor)&&people.get(person).rows.length)anchor=focusDay(people.get(person).rows)
       render()
     }
     $('jump66').onchange=e=>{
       const t=tasks.get(e.target.value)
       e.target.value=''
       if(t&&!busy&&allowReturn()){anchor=t.s;render();edit(t.key)}
     }
     $('anchor66').onchange=e=>{
       if(busy||!date(e.target.value)||!allowReturn()){e.target.value=iso(anchor);return}
       anchor=di(e.target.value);render()
     }
     $('days66').onchange=e=>{
       if(busy||!allowReturn()){e.target.value=String(days);return}
       days=Number(e.target.value);render()
     }
     gantt.onpointerdown=dragStart
     gantt.onpointermove=dragMove
     gantt.onpointerup=dragEnd
     gantt.onpointercancel=gantt.onlostpointercapture=()=>finishDrag()
   }
   function failed(msg){
     clear()
     view(head('请刷新核对最新排期')+'<section class="panel">'+empty(msg)+'</section>')
   }
   async function open(quiet=false){
     ensure(ticket&&pm55,'请使用已获批的外部 PM 账号。')
     if(quiet&&(editor?.manage||!live()||busy||!data||drag))return
     const same=live(),session=epoch,n=++seq
     if(!same){days=mobile()?7:14;view(head('正在读取基地排期…'))}
     const ok=()=>live()&&n===seq&&session===epoch&&(!quiet||!busy&&!drag&&!editor?.manage)
     try{
       const result=await remote({op:'schedule66',ticket})
       if(!ok())return
       validate(result)
       if(quiet&&!editor?.stale81&&JSON.stringify(data)===JSON.stringify({company:result.company,people:result.people,tasks:result.tasks,history:result.history,recipients69:result.recipients69,parents69:result.parents69,drafts77:result.drafts77||[]}))return
       if(quiet&&guide81.refresh(result))return
       // Preserve an in-progress adjustment on unrelated updates only. Never
       // transplant a draft onto a changed revision or an unavailable recipient.
       if(quiet&&tourPersonal82.active==='move'&&dirty&&editor?.key&&$('target66')){
         const t=result.tasks.find(x=>x.key===editor.key&&x.rev===editor.rev)
         const next={target:$('target66').value,start:$('start66').value,end:$('end66').value}
         if(t&&!reason(t)&&result.people.some(p=>p.id===next.target&&(!t.published||p.user||p.id===t.person))){
           const why=$('reason66').value,ext=$('title67')?.value,field=document.activeElement?.id
           adopt66(result);render(true);edit(t.key,next)
           $('reason66').value=why
           if(ext&&$('title67'))$('title67').value=ext
           preview()
           if(field&&$('editor66').contains($(field)))$(field).focus({preventScroll:true})
           toast('排期已刷新，保留了当前输入，请重新核对调整影响。')
           return
         }
       }
       const changed=quiet&&editor
       adopt66(result);render(same);guide81.sync()
       if(changed)toast('排期、成员或审批结果已更新，已关闭原预览。请重新核对。',true)
     }catch(e){
       if(ok()&&!(quiet&&guide81.stale()))failed(e.message)
       if(!quiet||!ticket)throw e
     }
   }
   function shift(d){
     if(!live()||!data||!allowReturn())return
     anchor=clamp(d);render()
   }
   function finishDrag(){
     if(!drag)return
     const d=drag;drag=null
     d.el.classList.remove('moving66')
     d.row?.classList.remove('drop66')
     d.hint?.remove()
     if(d.el.hasPointerCapture?.(d.id))d.el.releasePointerCapture(d.id)
   }
   function dragStart(e){
     const el=e.target.closest('.bar66')
     if(!el||busy||drag||!e.isPrimary||e.button!==0||!live()||!data)return
     const t=tasks.get(el.dataset.ref)
     if(!t||reason(t))return
     const width=el.closest('.person66').querySelector('.load66').getBoundingClientRect().width
     if(!width)return
     drag={el,t,id:e.pointerId,x:e.clientX,y:e.clientY,width,left:$('gantt66').scrollLeft}
     el.setPointerCapture(e.pointerId)
   }
   function dragMove(e){
     const d=drag
     if(!d||d.id!==e.pointerId)return
     if(!d.hint&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return
     if(!d.hint){
       d.hint=document.createElement('div')
       d.hint.id='dragHint66'
       $('schedule66').append(d.hint)
       d.el.classList.add('moving66')
     }
     const row=document.elementFromPoint(e.clientX,e.clientY)?.closest('.person66')
     if(row!==d.row){d.row?.classList.remove('drop66');d.row=row;row?.classList.add('drop66')}
     const offset=Math.round((e.clientX-d.x+$('gantt66').scrollLeft-d.left)/d.width)
     const p=row&&people.get(row.dataset.person66),s=d.t.s+offset,z=d.t.e+offset
     d.invalid=!p?'请拖到制作人所在行':s<0||z>LAST?'超出排期范围':d.t.published&&!p.user&&p.id!==d.t.person?'已发布任务请选择已关联账号的制作人':''
     d.next=d.invalid?null:{target:p.id,start:iso(s),end:iso(z)}
     d.hint.textContent=d.invalid||plan(p,iso(s),iso(z))
     const w=d.hint.offsetWidth,h=d.hint.offsetHeight
     d.hint.style.left=Math.max(8,Math.min(innerWidth-w-8,e.clientX-w/2))+'px'
     d.hint.style.top=Math.max(8,Math.min(innerHeight-h-8,e.clientY-h-15))+'px'
   }
   function dragEnd(e){
     if(!drag||drag.id!==e.pointerId)return
     dragMove(e)
     const d=drag
     finishDrag()
     if(!d.hint)return
     // Suppress only the synthetic click following this pointer-up, never a keyboard edit.
     const swallow=ev=>{if(ev.detail&&ev.target.closest('.bar66')===d.el){ev.preventDefault();ev.stopPropagation()}}
     d.el.addEventListener('click',swallow,{capture:true,once:true})
     setTimeout(()=>d.el.removeEventListener('click',swallow,true),350)
     if(d.invalid)return toast(d.invalid,true)
     if(!busy&&live())edit(d.t.key,d.next)
   }
   function close(){
     if(!editor)return
     if(editor.creating||editor.queue77){$('slot68').replaceChildren();editor=null;dirty=false;$('newTask68')?.focus({preventScroll:true});return}
     const key=editor.key
     $('slot66').replaceChildren();editor=null;dirty=false
     const button=$('gantt66').querySelector('[data-ref="'+key+'"]')
     button?.removeAttribute('aria-pressed')
     button?.focus({preventScroll:true})
     button?.scrollIntoView({block:'nearest',inline:'nearest'})
   }
   function edit(key,next){
     if(!live()||!data||!allowReturn())return
     const t=tasks.get(key)
     if(!t)return toast('任务已变化，请刷新排期。',true)
     close()
     editor=t
     $('gantt66').querySelector('[data-ref="'+key+'"]')?.setAttribute('aria-pressed','true')
     const choices=[...people.values()].filter(p=>!t.published||p.user||p.id===t.person)
       .map(p=>option(p.id,title(p),p.id===(next?.target||t.person))).join('')
     const note=reason(t),original=plan(people.get(t.person),t.start,t.end)
     const dateInput=(name,id,value)=>'<label>'+name+'<input type="date" id="'+id+'" min="'+iso(0)+'" max="'+iso(LAST)+'" value="'+value+'"></label>'
     $('slot66').innerHTML='<section class="panel" id="editor66" tabindex="-1"><div class="row"><h2>'+esc(label(t))+'</h2>'+btn('关闭','cancel66','','bare')+'</div>'+
       '<small>'+esc(meta(t))+(t.lock?'　·　锁定原因　'+esc(t.lock):'')+'</small><p>原排期　'+esc(original)+'</p>'+
       (note?'<p id="effect66">不可调整　'+esc(note)+'</p>':
       '<div class="fields66"><label>排期制作人<select id="target66">'+choices+'</select></label>'+
         dateInput('开始日期','start66',next?.start||t.start)+dateInput('结束日期（含）','end66',next?.end||t.end)+'</div>'+
       (t.published?'<small>已发布的任务只能转给已关联账号的制作人。</small>':'<small>正式排期生效后自动同步到已关联成员的工作台。换人后原成员不再可见。</small>')+
       '<div id="effect66" aria-live="polite"></div>'+
       '<label><span id="reasonLabel66">调整理由</span><textarea id="reason66" rows="2" maxlength="300" placeholder="请勿填写敏感信息"></textarea></label>'+
       '<div class="buttons66 editButtons66">'+btn('取消','cancel66')+btn('确认调整','save66','','primary')+'</div>'+outgoing67(t))+voidPanel78(t)+'</section>'
     const panel=$('editor66')
     if(!note){
       panel.oninput=panel.onchange=preview
       preview()
     }
     panel.focus({preventScroll:true})
     panel.scrollIntoView({block:'nearest'})
   }
   function proposal(){
     const t=editor,target=$('target66').value,p=people.get(target)
     const a=$('start66'),b=$('end66'),start=a.value,end=b.value
     if(!p||t.published&&!p.user&&target!==t.person)return {error:'请选择有效的制作人。'}
     if(!date(start)||!date(end))return {error:'请填写排期范围内的起止日期。'}
     if(start>end)return {error:'结束日期不能早于开始日期。'}
     const changed=target!==t.person||t.start!==start||t.end!==end
     const limits=target!==t.person?t.transfer76||t.lock:t.lock
     const approval=[limits?(target!==t.person?'换人需核对 · ':'任务锁定 · ')+limits:'',t.due&&end>t.due?'超过交付节点 '+t.due:''].filter(Boolean)
     const s=di(start),e=di(end),occupied=loads(p,s,e,t)
     const clashes=[]
     for(let d=s;d<=e;d++){
       if(!weekday(d))continue
       const n=occupied[d-s]+t.load
       if(n>1.000001)clashes.push(iso(d)+'（'+num(n)+' 人天）')
     }
     const warning=clashes.length?'调整后有 '+clashes.length+' 天超载　'+clashes.slice(0,3).join('、')+(clashes.length>3?' 等':''):''
     const transfer=target!==t.person?(t.published?'换人后原待审会关闭，已批工时保留在原制作人历史，不转给接手人。':''):['只改计划日期，已批工时和进度保留。',t.request76?'原填报含调期申请，仍由负责人核对原申请和新计划。':t.report76?'待审填报继续审核，无需重报。':''].join('')
     const why=approval.length?'需审批　'+approval.join('，')+'。批准后生效。':'确认后直接生效，无需审批。'
     return {changed,target,start,end,after:plan(p,start,end),why,approval:!!approval.length,warning,transfer}
   }
   function preview(){
     if(!editor||!live()||!$('target66'))return
     const p=proposal(),save=$('editor66').querySelector('[data-key=save66]')
     const reason=$('reason66')
     dirty=!!(p.error||p.changed||reason.value.trim()||$('title67')?.value.trim())
     const issue=$('editor66').querySelector('[data-key=issue67]')
     if(issue){
       issue.disabled=!!(p.error||p.changed||reason.value.trim())
       $('hint67').textContent=issue.disabled?'请先确认调整，或还原日期、制作人并清空调整理由。':'通常无需再发单。需要单独指定对外名时，可向当前制作人发单。'
     }
     $('effect66').innerHTML=p.error?'<strong>'+esc(p.error)+'</strong>':
       '<b>调整后　'+esc(p.after)+'</b><div class="'+(p.approval?'warn66':'ok66')+'">'+esc(p.why)+'</div>'+
       (p.warning?'<strong>'+esc(p.warning)+'</strong>':'')+(p.transfer?'<small>'+esc(p.transfer)+'</small>':'')
     reason.required=!!p.approval
     $('reasonLabel66').textContent='调整理由'+(p.approval?'（必填）':'（选填）')
     save.textContent=p.approval?'提交审批':'确认调整'
     save.disabled=!p.changed||!!p.error
   }
   // New work never takes a request ID, old slot, other tenant or approval flag.
   const sources70={auto:'已有排期',manual:'手动开放',pm:'本公司自建'}
   const scope70=x=>x.label+' · '+(sources70[x.source]||'手动开放')
   function newTask68(){
     if(!live()||!data||!allowReturn())return
     close()
     const options=(data.recipients69||[...people.values()].filter(p=>p.user)).map(p=>({...p,rows:people.get(p.id)?.rows||[]}))
     const parents=data.parents69||[]
     const choose=()=>{
       const filter=$('search69').value.normalize('NFKC').trim().toLowerCase()
       const found=parents.filter(x=>x.label.normalize('NFKC').toLowerCase().includes(filter))
       $('parent69').innerHTML=option('','独立任务（不关联）')+found.map(x=>option(x.id,scope70(x))).join('')+option('new70','＋ 新建大需求')
       $('nameField70').hidden=true
       $('hint69').textContent=!parents.length?'本公司暂无可关联的大需求。可选择「＋ 新建大需求」或直接下达独立任务。':!found.length?'没有匹配项，可选择「＋ 新建大需求」。':'可选 '+found.length+' 项。更改搜索词后请重新选择，原需求内容和排期保持不变。'
     }
     const box=$('slot68')
     editor={creating:true,recipients:new Map(options.map(p=>[p.id,p]))}
     const top='<div class="row"><h2>新建并下达</h2>'+btn('关闭','dismiss68','','bare')+'</div>'
     const input=(id,name,value)=>'<label>'+name+'<input type="date" id="'+id+'" min="'+iso(0)+'" max="'+iso(LAST)+'" value="'+value+'"></label>'
     const fields='<small>'+esc(data.company)+'　·　本公司已确认账号可直接收单，旧档待核实不影响新单。已有分段请点原任务条。</small>'+
       '<label>对外任务名<input id="title68" maxlength="100" autocomplete="off" placeholder="例如　云海 · 能量环起势"></label>'+
       '<div class="fields66"><label>制作成员（暂不分派可留空）<select id="maker68">'+option('','暂不选择')+
       options.map(p=>option(p.id,title(p)+(p.isolated?(p.pending?" · 旧档待核实":" · 独立排期"):""),p.id===person||options.length===1)).join('')+'</select></label>'+
       input('start68','开始日期',iso(today()))+input('end68','结束日期（含）',iso(today()))+'</div>'+
       '<div class="link69"><label>查找大需求（选填）<input type="search" id="search69" maxlength="100" placeholder="按对外名称查找" ></label><label>关联大需求<select id="parent69"></select></label></div><label id="nameField70" hidden>新大需求名称<input id="name70" maxlength="80" autocomplete="off" placeholder="填写可对外展示的名称，本公司可重复选用"></label><small id="hint69"></small>'+
       '<div id="error68" role="alert"></div><div class="buttons66"><button id="preview68" type="button" data-key="preview68" class="primary">预览下达</button><button type="button" data-key="saveDraft77">保存为待分派</button></div><small>待分派只进入本公司列表和内网需求看板，暂不占用负荷或通知成员。人员以分派时的选择为准。</small>'+
       '<div id="draft68" aria-live="polite"></div>'
     box.innerHTML='<section id="create68" class="panel" tabindex="-1">'+top+fields+(options.length?'':
       '<p>暂无可接单成员。可先保存为待分派，待确认成员后再分派。</p>'+btn('管理成员','start64','','primary'))+'</section>'
     const panel=$('create68')
     {choose();$('search69').oninput=choose}
     panel.oninput=panel.onchange=()=>{
       dirty=true
       if(!editor?.creating)return
       editor.pending=null
       const add=$('parent69').value==='new70'
       $('nameField70').hidden=!add
       if(add)$('hint69').textContent='保存或下达时一并创建，仅本公司 PM 可复用，不会取得同名旧档的权限。'
       else if($('parent69').value)$('hint69').textContent='新单关联所选大需求，原有排期不变。'
       else if(!$('search69').value)$('hint69').textContent='独立任务不关联大需求。可选择已有项或「＋ 新建大需求」。'
       $('draft68').replaceChildren();$('error68').textContent=''
       $('preview68').hidden=false
     }
     panel.focus({preventScroll:true})
     panel.scrollIntoView({block:'nearest'})
   }
   function info68(draft77=false){
     if(editor.stale81){guide81.stale();return null}
     const p=editor.recipients.get($('maker68').value),par=data.parents69?.find(x=>x.id===$('parent69').value)
     const name=$('title68').value.normalize('NFKC').trim().replace(/\s+/gu,' ')
     const s=$('start68').value,e=$('end68').value
     const bad=(id,msg)=>{const el=$(id);el.focus();$('error68').textContent=msg;return null}
     if(!name||name.length>100||!/[\p{L}\p{N}]/u.test(name)||/[<>"'&`\\\u0000-\u001f\u202a-\u202e\u2066-\u2069]/u.test(name))return bad('title68','请填写 100 字内的对外任务名，包含文字或数字，避免标记符号。')
     if(!draft77&&!p?.user)return bad('maker68','请先选择已确认的收件人。')
     if(!date(s))return bad('start68','请选择排期范围内的开始日期。')
     if(!date(e)||s>e)return bad('end68','结束日期不能早于开始日期，也不能超过排期范围。')
     if($('parent69').value==='new70'){
       const newGroup=$('name70').value.normalize('NFKC').trim().replace(/\s+/gu,' ')
       if(!newGroup||newGroup.length>80||!/[\p{L}\p{N}]/u.test(newGroup)||/[<>"'&\x60\\\u0000-\u001f\u202a-\u202e\u2066-\u2069]/u.test(newGroup))return bad('name70','请填写 80 字内的大需求名称，避免特殊标记。')
       if(data.parents69?.some(x=>x.label.normalize('NFKC').trim().replace(/\s+/gu,' ').toLowerCase()===newGroup.toLowerCase()))return bad('name70','已有同名大需求，请在上方选择已有项，或用批次区分。')
       return {op:'create68',target:p?.id,title:name,start:s,end:e,newGroup}
     }
     if($('parent69').value&&!par)return bad('parent69','请重新选择大需求。')
     return {op:'create68',...(par?{parent:par.id,parentRev:par.rev}:{}),target:p?.id,title:name,start:s,end:e}
   }
   function preview68(){
     if(!editor?.creating||!live()||!$('maker68'))return
     const draft=info68()
     if(!draft)return
     const p=editor.recipients.get(draft.target),s=di(draft.start),e=di(draft.end)
     const over=loads(p,s,e,null).filter((v,i)=>weekday(s+i)&&v>0).length
     const note=over?'其中 '+over+' 个工作日已有其他排期，新增后可能超载。':'工作日按每天 1 人天计入甘特负荷。'
     editor.scope=draft.newGroup?'新建大需求 · '+draft.newGroup:draft.parent?'关联大需求 · '+scope70(data.parents69.find(x=>x.id===draft.parent)):'独立任务'
     editor.pending=JSON.stringify(draft)
     dirty=true
     $('error68').textContent=''
     $('preview68').hidden=true
     $('draft68').innerHTML='<div class="summary68"><small>下达预览　·　'+esc(data.company)+'</small><h3>'+esc(draft.title)+'</h3>'+
       '<b>'+esc(title(p))+'</b><p>'+esc(editor.scope)+'</p><p>'+esc(time(draft.start,draft.end))+'</p><small class="'+(over?'warn66':'')+'">'+note+
       (p.isolated?' 新单独立排期，不继承旧档或历史。':'')+' 仅通过工作台通知负责人，无需批单。工时与进度仍需审核。</small></div>'+
       '<div class="buttons66">'+btn('返回修改','revise68')+btn('确认新建并下达','commit68','','primary')+'</div>'
     $('draft68').scrollIntoView({block:'nearest'})
   }
   function revise68(){
     if(!editor?.creating||!$('preview68'))return
     editor.pending=null;$('draft68').replaceChildren();$('preview68').hidden=false;$('title68').focus()
   }
   async function commit68(){
     if(!live()||!editor?.creating||!editor.pending)return
     const draft=info68()
     if(!draft||JSON.stringify(draft)!==editor.pending)return revise68()
     const target=editor.recipients.get(draft.target)
     if(!confirm(['确认新建并下达？',data.company,draft.title,editor.scope,plan(target,draft.start,draft.end),'任务会同步到正式甘特，制作成员可以立即填报。'].join('\n')))return
     const scope69=editor.scope,session=epoch,n=++seq,panel=$('create68')
     if(editor.last!==editor.pending){editor.last=editor.pending;editor.nonce=uuid55()}
     panel.inert=true
     try{
       const r=await remote({...draft,nonce:editor.nonce,ticket})
       if(!live()||session!==epoch||n!==seq)return
       validate(r)
       const t=r.tasks.find(x=>x.key===r.createdKey&&x.published&&x.order&&x.person===(r.deliveryTarget||target.id)&&x.title===draft.title)
       ensure(t,'未取得完整派单回执。请刷新并查看公司排期与分派。')
       adopt66(r)
       person='';anchor=di(t.start);selection.clear();maker55=kind=pickDay26=pickJob26=''
       render()
       $('slot68').innerHTML='<section class="panel row sent68"><div><b>已新建并下达　'+esc(t.title)+'</b><small>'+esc(plan(target,t.start,t.end))+'　·　'+esc(scope69)+'　·　已站内通知负责人</small></div>'+
        '<div class="buttons66">'+btn('查看任务','edit66',t.key)+btn('公司排期与分派','dispatch65')+'</div></section>'
       guide81.direct(t.key)
       const node=$('gantt66').querySelector('[data-ref="'+t.key+'"]')
       if(node)node.scrollIntoView({block:'nearest',inline:'nearest'})
     }catch(e){
       if(live()&&session===epoch&&n===seq){
         $('error68').textContent=(draft.newGroup?'请检查大需求名或任务名是否重复，刷新确认公司现有分组。':'')+e.message+' 如未收到回执，请先核对公司排期与分派。'
         $('error68').scrollIntoView({block:'nearest'})
       }else if(!ticket)throw e
     }finally{panel.inert=false}
   }

   async function send77(req,summary){
     const sending81=guide81.before(req)
     const panel=$('slot68'),session=epoch,n=++seq,stamp=JSON.stringify(req)
     if(editor.last77!==stamp){editor.last77=stamp;editor.nonce77=uuid55()}
     panel.inert=true
     try{
       const r=await remote({...req,ticket,nonce:editor.nonce77})
       if(!live()||session!==epoch||seq!==n)return
       validate(r)
       ensure(r.receipt77?.op===req.op&&r.receipt77.n===(req.items?.length||1),'回执不完整，请刷新核对。')
       if(req.items){person='';anchor=di(editor.first77)}
       dirty=false;adopt66(r);selection.clear();maker55=kind=pickDay26=pickJob26=''
       render()
       $('slot68').innerHTML='<section class="panel row sent68" role="status"><div><b>'+esc(summary)+'</b><small>'+
         (req.items?'已同步至公司排期和制作成员工作台。':'待分派不计入负荷，成员暂时看不到。')+'</small></div><div class="buttons66">'+
         btn('待分派 · '+data.drafts77.length,'drafts77')+btn('继续新建','newTask68')+'</div></section>'
       guide81.matches(sending81,r)
       $('slot68').scrollIntoView({block:'nearest'})
     }catch(e){
       if(live()&&session===epoch&&seq===n){
         const note=panel.querySelector('[role=alert]')
         if(note){note.textContent=e.message+' 请刷新核对待分派和公司排期。人员、关联或节点冲突会取消整批，未收到回执时请先核对结果。';note.scrollIntoView({block:'nearest'})}
       }else if(!ticket)throw e
     }finally{panel.inert=false}
   }
   async function saveDraft77(){
     if(!live()||!editor?.creating)return
     const fields=info68(true)
     if(!fields)return
     const {target,op,...request}=fields
     const group=request.newGroup?'新建大需求 · '+request.newGroup:data.parents69?.find(x=>x.id===request.parent)?.label||'独立任务'
     if(!confirm(['保存为待分派？',request.title,group,time(request.start,request.end),'仅本公司 PM 队列和内网需求看板可见。分派时再指定收件人。'].join('\n')))return
     await send77({op:'saveDraft77',...request},'已保存为待分派　'+request.title)
   }
   function drafts77(){
     if(!live()||!data||!allowReturn())return
     close()
     const contacts=data.recipients69||[],options=option('','选择制作成员')+contacts.map(p=>option(p.id,title(p))).join('')
     editor={queue77:true,contacts:new Map(contacts.map(x=>[x.id,x]))}
     const rows=data.drafts77.map(d=>'<article class="draftRow77"><label><input type="checkbox" data-pick77="'+esc(d.id)+'" '+(d.blocked?'disabled':'')+'><span><b>'+esc(d.title)+'</b><small>'+esc((d.parentLabel||'独立任务')+' · '+time(d.start,d.end))+'</small></span></label>'+
       (d.blocked?'<strong>关联已停止，请先核对大需求</strong>':'<select aria-label="'+esc(d.title)+' · 制作成员" data-maker77="'+esc(d.id)+'">'+options+'</select>')+rowTools78(d)+'</article>').join('')
     $('slot68').innerHTML='<section id="drafts77" class="panel" tabindex="-1"><div class="row"><h2>待分派 · '+data.drafts77.length+'</h2>'+btn('关闭','dismiss68','','bare')+'</div>'+
       '<div id="tools78"></div><div id="list78">'+(rows?'<small>勾选任务后可统一指定，也可逐项选人。每批最多 20 项，确认前不占用负荷。</small>'+
       (contacts.length?'<label class="mass77">为已选任务统一指定<select id="allMaker77">'+options+'</select></label>':'<p>本公司暂无可接单成员，请先在成员管理中确认申请。</p>')+
       rows+'<div class="buttons66"><span id="count77">已选 0 项</span>'+btn('批量修改','bulk78')+btn('预览分派','preview77','','primary')+'</div><div role="alert"></div><div id="batchPreview77" aria-live="polite"></div>':
       '<p>暂无待分派任务。新建时选择「保存为待分派」，稍后可在这里一起分派。</p>'+btn('新建任务','newTask68','','primary'))+'</div></section>'
     const area=$('drafts77')
     $('list78').onchange=e=>{
       if(!editor?.queue77)return
       const x=e.target
       if(x.id==='allMaker77'&&x.value)for(const c of area.querySelectorAll('[data-pick77]:checked'))c.closest('article').querySelector('select').value=x.value
       if(x.hasAttribute('data-maker77')&&x.value)x.closest('article').querySelector('input').checked=true
       if(x.id!=='allMaker77'&&$('allMaker77'))$('allMaker77').value=''
       const count=area.querySelectorAll('[data-pick77]:checked').length
       $('count77').textContent='已选 '+count+' 项'
       dirty=count>0;editor.preview77=null;$('batchPreview77').replaceChildren();area.querySelector('[role=alert]').textContent=''
     }
     area.focus({preventScroll:true});area.scrollIntoView({block:'start'})
   }
   function batchInfo77(){
     if(editor.stale81){guide81.stale();return}
     const area=$('drafts77'),alert=area.querySelector('[role=alert]')
     const rows=[...area.querySelectorAll('[data-pick77]:checked')].map(c=>{
       const d=data.drafts77.find(x=>x.id===c.dataset.pick77)
       const who=editor.contacts.get(c.closest('article').querySelector('select')?.value)
       return {d,who}
     })
     if(!rows.length||rows.length>20||rows.some(x=>!x.d||x.d.blocked||!x.who)){
       alert.textContent=rows.length>20?'每批最多 20 项，请分批处理。':'请勾选任务，并为每一项选择本公司制作成员。'
       return
     }
     const items=rows.map(({d,who})=>({id:d.id,rev:d.rev,target:who.id}))
     return {rows,items}
   }
   function preview77(){
     if(!live()||!editor?.queue77)return
     const x=batchInfo77()
     if(!x)return
     const totals=new Map()
     for(const {d,who} of x.rows){
       const v=totals.get(who.id)||loads(people.get(who.id)||{rows:[]},0,LAST)
       for(let i=di(d.start);i<=di(d.end);i++)if(weekday(i))v[i]+=1
       totals.set(who.id,v)
     }
     const html=x.rows.map(({d,who})=>{
       const hours=totals.get(who.id).slice(di(d.start),di(d.end)+1)
       const peak=num(Math.max(...hours)),over=hours.filter(u=>u>1.000001).length
       return '<article class="previewRow77"><b>'+esc(d.title)+' → '+esc(title(who))+'</b><small>'+esc((d.parentLabel||'独立任务')+' · '+time(d.start,d.end))+'</small><strong class="'+(over?'warn66':'ok66')+'">预计单日最高 '+peak+' 人天 · '+(over?'超载 '+over+' 个工作日':'无超载')+'</strong></article>'
     }).join('')
     editor.preview77=JSON.stringify(x.items);editor.first77=x.rows.map(({d})=>d.start).sort()[0]
     const box=$('batchPreview77')
     box.innerHTML='<h3>分派预览 · '+x.items.length+' 项</h3><small>包含当前可见排期与本批新增负荷。按工作日估算，不代表实报工时。</small>'+html+
       '<p>确认后同时下达。如有成员、权限、节点或任务冲突，整批不会生效。</p>'+btn('确认分派 '+x.items.length+' 项','assign77','','primary')
     box.scrollIntoView({block:'nearest'})
   }
   async function assign77(){
     if(!live()||!editor?.queue77)return
     const x=batchInfo77()
     if(!x||editor.preview77!==JSON.stringify(x.items))return preview77()
     if(!confirm(['确认分派 '+x.items.length+' 项？',data.company,...x.rows.map(({d,who})=>d.title+' → '+who.user+' · '+time(d.start,d.end)),'确认后立即下达给制作成员。'].join('\n')))return
     await send77({op:'assign77',items:x.items},'已分派 '+x.items.length+' 项')
   }

   const action78={copy:'复制为新任务',edit:'编辑待分派',delete:'删除待分派',bulk:'批量修改'}
   function cancel78(){
     if(!editor?.queue77)return
     $('tools78').replaceChildren();$('list78').inert=false
     editor.manage=null;dirty=!!$('list78').querySelector('[data-pick77]:checked')
     $('list78').scrollIntoView({block:'nearest'})
   }
   function panel78(action,id){
     if(!live()||!editor?.queue77||editor.manage)return
     const list=$('list78'),box=$('tools78'),bulk=action==='bulk',del=action==='delete'
     const ids=bulk?[...list.querySelectorAll('[data-pick77]:checked')].map(x=>x.dataset.pick77):[id]
     const rows=ids.map(k=>data.drafts77.find(d=>d.id===k))
     if(!rows.length||rows.length>20||rows.some(d=>!d))return toast('请选择 1 至 20 项待分派任务。',true)
     const d=rows[0]
     editor.preview77=null;$('batchPreview77').replaceChildren()
     editor.manage={rows,action};dirty=true
     list.inert=true
     const parents=(bulk?option('keep','不改关联',true):d.blocked?option('blocked','原关联已失效，请重新选择',true):'')+
       option('','独立任务（解除关联）',!bulk&&!d.parent&&!d.blocked)+(data.parents69||[]).map(g=>option(g.id,scope70(g),!bulk&&g.id===d.parent)).join('')
     const field=(name,id,val)=>'<label>'+name+'<input id="'+id+'" type="date" min="'+iso(0)+'" max="'+iso(LAST)+'" value="'+val+'"></label>'
     const form=del?'<p>仅移除此待分派任务。大需求和其他任务不受影响，操作将留痕。</p>':
       '<div class="fields66">'+(bulk?'<label>日期调整<select id="mode78">'+option('keep','不改日期')+option('shift','统一平移，保留跨度')+option('fixed','统一起止日')+'</select></label>'+
       '<label id="offset78" hidden>平移自然日（负数提前）<input type="number" min="-1399" max="1399" id="shift78" value="1"></label>':
       '<label>任务名<input id="name78" maxlength="100" value="'+esc(action==='copy'?(d.title.slice(0,95)+' · 副本'):d.title)+'"></label>')+
       '<label>大需求<select id="parent78">'+parents+'</select></label></div>'+
       '<div id="dates78" class="fields66" '+(bulk?'hidden':'')+'>'+field('开始日','start78',d.start)+field('结束日（含）','end78',d.end)+'</div>'+
       '<small>'+(action==='copy'?'保存为独立的新任务，不继承分派或填报。':'修改不会下达任务，不计入制作负荷。')+'</small>'
     box.innerHTML='<section class="manage78"><div class="row"><h3>'+action78[action]+(bulk?' · '+rows.length+' 项':'')+'</h3>'+btn('取消','cancel78')+'</div>'+
       (!bulk?'<b>'+esc(d.title)+'</b><small>'+esc(time(d.start,d.end)+' · '+(d.parentLabel||'独立任务'))+'</small>':'')+form+
       '<div role="alert"></div>'+(del?btn('删除任务','commit78','','danger78'):btn('预览修改','preview78','','primary'))+'<div id="review78"></div></section>'
     box.oninput=box.onchange=()=>{
       if(bulk){$('dates78').hidden=$('mode78').value!=='fixed';$('offset78').hidden=$('mode78').value!=='shift'}
       editor.manage.stamp='';$('review78').replaceChildren();box.querySelector('[role=alert]').textContent=''
     }
     box.scrollIntoView({block:'start'});$('name78')?.focus({preventScroll:true})
   }
   function change78(){
     const {action,rows}=editor.manage,patch={},bulk=action==='bulk'
     if(action!=='delete'){
       if(!bulk){
         patch.title=$('name78').value.trim()
         ensure(patch.title&&patch.title.length<=100&&!/[<>"'&\x60\\]/.test(patch.title),'请填写有效的任务名。')
         ensure(!data.drafts77.some(d=>(action==='copy'||d.id!==rows[0].id)&&d.title.toLowerCase()===patch.title.toLowerCase()),'待分派中已有同名任务，请更换名称。')
       }
       const mode=bulk?$('mode78').value:'fixed'
       if(mode==='shift'){
         patch.shift=Number($('shift78').value)
         ensure(Number.isInteger(patch.shift)&&patch.shift&&Math.abs(patch.shift)<=LAST,'请输入非零整数天数。')
       }else if(mode==='fixed'){
         patch.start=$('start78').value;patch.end=$('end78').value
         ensure(date(patch.start)&&date(patch.end)&&patch.start<=patch.end,'请检查开始日和结束日。')
       }
       const id=$('parent78').value
       if(id!=='keep'){
         patch.parent=id
         if(id){
           const g=data.parents69.find(g=>g.id===id)
           ensure(g,'请重新选择有效的大需求，或改为独立任务。')
           patch.parentRev=g.rev
         }
       }
       ensure(Object.keys(patch).length,'请先选择需要调整的日期或大需求。')
     }
     return {op:'manage78',action,items:rows.map(({id,rev})=>({id,rev})),patch,confirm:true}
   }
   function preview78(){
     if(!live()||!editor?.manage)return
     const msg=$('tools78').querySelector('[role=alert]')
     try{
       const req=change78(),x=req.patch
       const detail=editor.manage.rows.map(d=>{
         const s=di(d.start)+(x.shift||0),e=di(d.end)+(x.shift||0)
         ensure(s>=0&&e<=LAST,'平移后超出日期范围，请调整。')
         const after=x.parent===undefined?d.parentLabel:data.parents69.find(g=>g.id===x.parent)?.label
         return '<article><b>'+esc(d.title)+(x.title&&x.title!==d.title?' → '+esc(x.title):'')+'</b><small>原　'+esc(time(d.start,d.end)+' · '+(d.parentLabel||'独立任务'))+'</small><strong>新　'+esc(time(x.start||iso(s),x.end||iso(e))+' · '+(after||'独立任务'))+'</strong></article>'
       }).join('')
       $('review78').innerHTML=detail+btn(req.action==='copy'?'保存副本':'确认修改 '+req.items.length+' 项','commit78','','primary')
       editor.manage.stamp=JSON.stringify(req);msg.textContent=''
       $('review78').scrollIntoView({block:'nearest'})
     }catch(e){msg.textContent=e.message}
   }
   async function commit78(){
     if(!live()||!editor?.manage)return
     const req=change78(),m=editor.manage,d=m.rows[0]
     if(req.action!=='delete'&&m.stamp!==JSON.stringify(req))return preview78()
     const question=req.action==='delete'?['确认删除这项待分派任务？',d.title,time(d.start,d.end),'不会删除大需求。']:['确认'+action78[req.action]+'？',req.items.length+' 项 · '+data.company,'只修改待分派记录，不发单。']
     if(!confirm(question.join('\n')))return
     const carry=[...$('list78').querySelectorAll('article')].map(el=>[el.querySelector('input').dataset.pick77,el.querySelector('input').checked,el.querySelector('select')?.value])
     await request78(req,carry)
   }
   async function void78(){
     const t=editor
     if(!live()||!t?.void78||!tasks.has(t.key))return
     if(!confirm(['确认作废任务？',t.title,plan(people.get(t.person),t.start,t.end),'将从成员工作台、公司甘特和内网看板移除，并释放负荷。保留操作记录，不影响大需求和其他任务。此操作不可撤销。'].join('\n')))return
     await request78({op:'void78',key:t.key,rev:t.rev,confirm:true})
   }
   async function request78(req,carry){
     const session=epoch,n=++seq,stamp=JSON.stringify(req),panel=carry?$('drafts77'):$('editor66')
     if(editor.last78!==stamp){editor.last78=stamp;editor.nonce78=uuid55()}
     panel.inert=true
     try{
       const r=await remote({...req,ticket,nonce:editor.nonce78})
       if(!live()||session!==epoch||seq!==n)return
       validate(r)
       ensure(r.receipt77?.op===req.op&&r.receipt77.n===(req.items?.length||1),'回执不完整。')
       if(req.action==='bulk'||req.op==='void78')tourPersonal82.stop()
       dirty=false;editor=null;adopt66(r);render()
       if(carry){
         drafts77()
         for(const [id,checked,val] of carry){
           const el=$('drafts77').querySelector('[data-pick77="'+id+'"]')
           if(!el||el.disabled)continue
           const sel=el.closest('article').querySelector('select')
           el.checked=checked
           if(sel&&val&&editor.contacts.has(val))sel.value=val
         }
         if($('count77')){
           const count=$('list78').querySelectorAll('[data-pick77]:checked').length
           $('count77').textContent='已选 '+count+' 项';dirty=count>0
         }
         toast(({delete:'已删除',edit:'已修改',copy:'已保存副本',bulk:'已批量修改'})[req.action]+' · '+r.receipt77.n+' 项')
       }else{
         selection.clear();maker55=kind=pickDay26=pickJob26=''
         toast('已作废任务，成员分派和排期负荷已移除。')
       }
     }catch(e){
       if(live()&&session===epoch&&seq===n){
         const note=panel.querySelector('.manage78 [role=alert],.void78 [role=alert]')
         const msg=e.message+' 请刷新核对结果。任务、权限、填报或锁定状态变化时不会执行部分修改。'
         if(note){note.textContent=msg;note.scrollIntoView({block:'nearest'})}else toast(msg,true)
       }else if(!ticket)throw e
     }finally{panel.inert=false}
   }
   const voidPanel78=t=>'<div class="void78"><small>'+esc(t.void78?'作废将移除本任务的分派和负荷，保留操作记录。':'不可作废 · '+(t.voidReason78||'请刷新核对状态'))+'</small>'+
     (t.void78?btn('作废任务','void78','','danger78'):'')+'<div role="alert"></div></div>'
   const rowTools78=d=>'<div class="rowActions78">'+['edit','copy','delete'].map((k,i)=>'<button type="button" class="'+(i===2?'danger78':'')+'" data-key="'+k+'Draft78" data-ref="'+esc(d.id)+'" data-'+k+'78="'+esc(d.id)+'">'+['编辑','复制','删除'][i]+'</button>').join('')+'</div>'

   function outgoing67(t){
     if(t.published)return ''
     if(t.order)return '<div class="issue67">已有下达记录。'+btn('到公司排期与分派','dispatch65')+'</div>'
     if(!t.canIssue)return '<div class="issue67"><small>'+(!people.get(t.person).user?'请先到「成员管理 → 基地归属」核对并关联制作账号。':'请核对外发范围。已关联的可外发排期自动同步，无需重复发单。')+'</small></div>'
     return '<div class="issue67"><label>对外任务名<input id="title67" maxlength="100" autocomplete="off" placeholder="填写制作人能识别的名称，勿含内部信息"><small id="hint67"></small></label>'+btn('发给制作成员','issue67','','primary')+'</div>'
   }
   async function issue67(){
     const t=editor
     ensure(live()&&t?.canIssue&&!reason(t)&&$('title67'),'请刷新后重新核对。')
     const draft=proposal(),name=$('title67').value.trim()
     ensure(!draft.error&&!draft.changed&&!$('reason66').value.trim(),'请先处理排期调整。')
     if(!name){$('title67').focus();return toast('请填写对外任务名。',true)}
     if(!confirm(['发给制作成员？',data.company,plan(people.get(t.person),t.start,t.end),'对外任务名　'+name,'确认后成员即可查看并填报。工时、进度仍需审核。'].join('\n')))return
     const session=epoch,n=++seq
     const panel=$('editor66')
     panel.inert=true
     try{
       const r=await remote({op:'issue67',ticket,key:t.key,rev:t.rev,target:t.person,title:name,nonce:uuid55()})
       if(!live()||epoch!==session||n!==seq)return
       validate(r)
       ensure(r.tasks.some(x=>x.key===t.key&&x.person===t.person&&x.published&&x.title===name),'发单结果已变化，请刷新核对。')
       adopt66(r);selection.clear();maker55=kind=pickDay26=pickJob26=''
       render(true);toast('已发给制作成员。可到「公司排期与分派」查看。')
     }catch(e){
       if(live()&&epoch===session&&n===seq)failed(e.message+' 请刷新核对发单结果。')
       if(epoch===session||!ticket)throw e
     }finally{panel.inert=false}
   }
   async function save(){
     const t=editor
     ensure(live()&&t&&!reason(t)&&$('target66'),'请刷新后重新选择分段。')
     const p=proposal(),field=$('reason66'),why=field.value.trim()
     ensure(p.changed&&!p.error,p.error||'请先更改制作人或日期。')
     if(p.approval&&!why){
       field.focus()
       field.setCustomValidity('请填写调整理由，再提交审批。')
       field.reportValidity()
       field.setCustomValidity('')
       return
     }
     ensure(why.length<=300,'请填写 300 字以内的原因。')
     const confirmation=[label(t)+'　·　'+data.company,'原排期　'+plan(people.get(t.person),t.start,t.end),
       '调整后　'+p.after,p.why,p.warning,p.transfer,why?'理由　'+why:'',p.approval?'确认提交审批？原排期在批准前保持不变。':'确认直接更新正式排期？'].filter(Boolean).join('\n')
     if(!confirm(confirmation))return
     const session=epoch,n=++seq,ok=()=>live()&&session===epoch&&seq===n
     for(const el of $('editor66').querySelectorAll('input,select,textarea,button'))el.disabled=true
     try{
       const result=await remote({op:'move66',ticket,key:t.key,rev:t.rev,target:p.target,start:p.start,end:p.end,reason:why,nonce:uuid55()})
       if(!ok())return
       validate(result)
       const state=result.result?.status
       ensure(['pending','applied'].includes(state),'未能确认调整结果，请刷新后查看调整记录。')
       tourPersonal82.stop()
       adopt66(result)
       if(state==='applied'){
         anchor=di(p.start)
         if(person)person=p.target
       }
       selection.clear();maker55=kind=pickDay26=pickJob26=''
       render()
       toast(state==='pending'?'已提交审批，原排期保持不变。请在「调整记录」查看结果。':'正式排期已更新。'+(t.published?'可在「代理工作区」查看最新日期。':'已关联成员与 PM 的代理工作区自动同步。'))
     }catch(e){
       if(ok())failed(e.message+' 请先刷新核对调整记录，避免重复提交。')
       if(session===epoch||!ticket)throw e
     }
   }
   // The guide can focus or edit the open form. Business actions stay on the original buttons.
   const guide81=(()=>{
     let active=false,paused=false,stage='',current=0,card,marked,result=null,saved='',suggestion=null
     const s=sel=>$('schedule66')?.querySelector(sel)
     const key=k=>s('[data-key="'+k+'"]')
     const button=(op,text,primary=false)=>'<button type="button" data-g81="'+op+'" class="'+(primary?'primary':'')+'">'+esc(text)+'</button>'
     function unmark(){
       marked?.classList.remove('mark81');marked=null
       $('hint81')?.remove();suggestion=null
     }
     function stop(){
       unmark()
       $('content')?.classList.remove('walk81')
       card?.remove();card=null;stage='';current=0;result=null;saved='';active=paused=false
     }
     function reveal(target){
       if(!target)return
       target.scrollIntoView({block:'nearest',inline:'nearest'})
     }
     function locate(k){
       const t=tasks?.get(k)
       if(!t)return toast('排期已变化，请在基地甘特中刷新核对。',true)
       stop();anchor=t.s;person='';render()
       const bar=s('.bar66[data-ref="'+k+'"]')
       if(bar){bar.focus({preventScroll:true});bar.scrollIntoView({block:'center',inline:'center'})}
     }
     function matches(req,r){
       if(!active)return
       result=null
       if(!req.items){
         const same=data.drafts77.filter(d=>d.title===req.title&&d.start===req.start&&d.end===req.end)
         saved=same.length===1?same[0].id:''
         result={draft:true};return
       }
       const found=req.items.map(x=>{
         const a=x.d
         const rows=r.tasks.filter(t=>t.order&&t.published&&t.title===a.title&&t.start===a.start&&t.end===a.end&&
           (t.person===x.target||people.get(t.person)?.user===x.user))
         return rows.length===1?rows[0].key:null
       }).filter(Boolean)
       result={keys:found}
     }
     function before(req){
       return active&&req.items?{items:req.items.map(x=>({...x,d:data.drafts77.find(d=>d.id===x.id),user:editor.contacts.get(x.target)?.user}))}:req
     }
     function firstFree(a,b,rows){
       let n=0
       for(let d=a;d<=b;d++)if(weekday(d))n++
       if(!n||rows.some(t=>t.pending))return null
       const used=new Uint8Array(LAST+1)
       for(const t of rows)used.fill(1,t.s,t.e+1)
       let start=-1,run=0
       for(let d=a+1;d<=LAST;d++){
         if(used[d]){start=-1;run=0;continue}
         if(!weekday(d))continue
         if(start<0)start=d
         if(++run===n)return {start:iso(start),end:iso(d),n}
       }
       return null
     }
     function inspect(){
       suggestion=null
       const direct=editor?.creating,box=direct?$('create68'):$('list78')
       if(!box||editor?.manage||editor?.stale81)return
       const anchorEl=direct?$('error68'):s('#list78 .buttons66:has([data-key=preview77])')
       if(!anchorEl)return
       const rows=direct?[{who:editor.recipients.get($('maker68').value),start:$('start68').value,end:$('end68').value}]:
         [...box.querySelectorAll('[data-pick77]:checked')].map(c=>({...data.drafts77.find(d=>d.id===c.dataset.pick77),who:editor.contacts.get(c.closest('article').querySelector('select')?.value)}))
       const hints=[]
       let conflict=false
       if(rows.length>20)hints.push('请分批选择，每批最多 20 项。')
       else for(const row of rows){
         const {who,start,end}=row,prefix=direct?'':row.title+' · '
         if(!who)continue
         if(!date(start)||!date(end)||end<start){hints.push(prefix+'请先核对起止日期。');continue}
         const a=di(start),b=di(end),p=people.get(who.id)
         const complete=p&&p.user===who.user&&!who.isolated&&!who.pending
         const others=rows.filter(x=>x!==row&&x.who?.id===who.id).map(x=>({...x,s:di(x.start),e:di(x.end),batch:true}))
         const list=[...(p?.rows||[]),...others]
         const hits=list.filter(t=>t.s<=b&&t.e>=a)
         let msg=''
         if(hits.length){
           conflict=true
           msg='排期重叠 · '+hits.map(t=>(t.batch?'本批 · ':'')+label(t)+'（'+time(iso(Math.max(a,t.s)),iso(Math.min(b,t.e)))+'）').join('、')
           if(complete&&rows.length===1){
             const gap=firstFree(a,b,list)
             if(gap)suggestion={...gap,id:row.id,who:who.id,from:start,to:end}
             else msg+='。无法可靠顺延，请换人或手动改期。'
           }else if(rows.length>1)msg+='。请换人或单独编辑日期。'
         }else if(complete)msg='当前可见排期无重叠。'
         if(!complete)msg+=' 该成员的基地排期信息不完整，无法确认空档，请人工核对。'
         if(msg)hints.push(prefix+msg)
       }
       if(!hints.length)return
       const el=document.createElement('div')
       el.id='hint81';el.className=conflict?'conflict81':''
       el.innerHTML=hints.map(x=>'<div>'+esc(x)+'</div>').join('')+
         (suggestion?'<div>保留 '+suggestion.n+' 个工作日 · '+esc(time(suggestion.start,suggestion.end))+' '+button('shift',direct?'顺延至空档':'带入编辑，预览后保存')+'</div>':'')
       anchorEl.before(el)
       return conflict
     }
     function shiftLocal(){
       const old=suggestion
       if(!old||!active||paused||!live()||busy||editor?.stale81)return
       $('hint81')?.remove();inspect()
       if(JSON.stringify(old)!==JSON.stringify(suggestion))return sync()
       if(old.id)panel78('edit',old.id)
       const start=$(old.id?'start78':'start68'),end=$(old.id?'end78':'end68')
       if(!start||!end)return
       start.value=old.start;end.value=old.end
       start.dispatchEvent(new Event('input',{bubbles:true}))
       sync('shift',true)
     }
     function sync(action='',scroll=false){
       if(!active)return
       if(!live()||!data||!$('schedule66'))return stop()
       if(editor&&!editor.creating&&!editor.queue77)return stop()
       if(!card){
         card=document.createElement('section');card.id='guideCard';card.setAttribute('aria-label','新建并分配任务引导')
       }
       const area=$('schedule66')
       if(!card.isConnected)area.before(card)
       $('content').classList.toggle('walk81',!paused)
       unmark()
       if(editor?.creating||editor?.queue77)editor.guided81=true
       if(!s('.sent68'))result=null
       if(paused){
         card.innerHTML='<b>引导已暂停</b><div>'+button('resume','继续',true)+button('exit','退出')+'</div>'
         return
       }
       const steps=[],add=(target,title,note)=>{if(target)steps.push({target,title,note})}
       let mode='open',index=0,extra=''
       const err=s('#slot68 [role=alert]:not(:empty)')
       const conflict=inspect()
       if(editor?.stale81){
         mode='stale'
         add(key('refresh66'),'排期需要重新核对','已停用旧预览。刷新会重载页面，请先记下输入内容。')
       }else if(result&&s('.sent68')){
         mode='done'
         if(result.draft)add(s('.sent68 [data-key=drafts77]'),'已保存为待分派','打开待分派，勾选刚保存的任务，再指定成员。')
         else{
           add(s('.sent68'),'已下达',result.keys.length?'点「定位甘特」查看任务在排期中的位置。':'请在甘特中按任务名和日期核对。')
           if(result.keys.length)extra=button('locate',result.keys.length>1?'定位首项':'定位甘特',true)
         }
       }else if(editor?.creating&&$('title68')){
         const has=editor.recipients.size>0
         mode='form'
         add($('title68'),'填写对外任务名','输入成员能识别的任务名。已有分段请直接打开原任务。')
         add($('parent69').value==='new70'?$('name70'):$('parent69'),'关联大需求 · 选填','可搜索并选择已有大需求、新建大需求，或保留独立任务。')
         if(has)add($('maker68'),'选择制作成员','核对本公司收件人和登录名。也可暂不选人，先存待分派。')
         const dates=steps.length
         add($('start68').parentElement.parentElement,conflict?'核对排期重叠':'核对起止日期',conflict?'查看下方重叠明细，可换人或改期。有空档建议时，点顺延只改本表。':'结束日计入排期。'+(has?'请核对成员和日期。':'暂无可接单成员，可先存待分派。'))
         const ready=$('maker68').value
         add(ready?$('preview68'):key('saveDraft77'),ready?'预览下达':'保存为待分派',ready?'预览不会发单。暂不指定成员也可保存到待分派。':'保存前需确认。分派后成员才会收到任务。')
         if(editor.pending){
           steps.pop();add(key('commit68'),'确认前最后核对','核对任务、成员、大需求和日期。可返回修改，只有你确认后才会下达。')
           mode='preview';index=steps.length-1
         }else if($('title68').value.trim()){
           index=$('parent69').value==='new70'&&!$('name70').value.trim()?1:has&&!ready?2:dates
         }
       }else if(editor?.queue77&&$('drafts77')){
         const checked=[...area.querySelectorAll('[data-pick77]:checked')]
         mode='queue'
         if(editor.manage){
           mode='edit'
           add(s('#tools78 .manage78'),'核对待分派修改','按原流程预览并确认修改。修改日期不会下达任务。')
         }else if(!data.drafts77.length)add($('newTask68'),'暂无待分派任务','点「新建并下达」创建任务。')
         else if(!editor.contacts.size)add($('drafts77'),'暂无可接单成员','请在成员管理中确认本公司制作成员，再回来分派。')
         else{
           const pick=Array.from(area.querySelectorAll('[data-pick77]:not(:disabled)')).find(x=>x.dataset.pick77===saved)
           add((pick||s('[data-pick77]:not(:disabled)'))?.closest('article')||$('drafts77'),'勾选待分派任务','每批最多 20 项。关联已停止的任务需先编辑。')
           const missing=checked.find(x=>!x.closest('article').querySelector('select')?.value)
           add(missing?.closest('article').querySelector('select')||$('allMaker77'),'指定制作成员','为已选任务统一指定，或逐行选择本公司成员。')
           if(editor.preview77){
             add(key('assign77'),'核对分派预览','逐项核对人员、日期和负荷。更改选人会取消预览，确认后整批下达。')
             mode='batch';index=2
           }else{
             add(key('preview77'),conflict?'核对排期重叠':'预览分派',conflict?'可换人或编辑任务日期，再预览本批负荷。':'请先核对日期，再点「预览分派」。')
             index=!checked.length?0:missing?1:2
           }
         }
       }else add($('newTask68'),'打开新建表单','点击「新建并下达」。已存任务可从旁边的「待分派」继续。')
       if(!steps.length)return stop()
       if(stage!==mode||action==='resume'||action==='start'||action==='shift'||action==='revise68'||action==='commit78')current=index
       else if(action==='back')current--
       else if(action==='next')current++
       else if(action==='change'&&['form','queue'].includes(mode))current=index
       stage=mode
       current=Math.max(0,Math.min(steps.length-1,current))
       const step=steps[current]
       marked=err||step.target
       marked.classList.add('mark81')
       const caption=err?'请核对页面提示':step.title
       const note=err?err.textContent:step.note
       card.innerHTML='<div class="copy81" aria-live="polite"><b><span>'+(steps.length>1?(current+1)+' / '+steps.length:'操作引导')+'</span>'+esc(caption)+'</b><small>'+esc(note)+'</small></div><div class="tools81">'+
         (current?button('back','上一项'):'')+(current<steps.length-1?button('next','下一项',true):extra)+button('pause','暂停')+button('exit','退出')+'</div>'
       if(scroll){
         card.scrollIntoView({block:'nearest'})
         reveal(marked)
         if(conflict&&current>=steps.length-2&&!err&&!editor?.pending&&!editor?.preview77)reveal($('hint81'))
       }
     }
     // On a fresh schedule, rebuild from authorized options only. Never carry a preview
     // or substitute another user, even if the new list contains just one recipient.
     function refresh(r){
       if(!editor?.guided81||editor.manage)return false
       const previous=editor,focused=document.activeElement?.id,create=previous.creating
       const fields=create?['title68','search69','parent69','name70','maker68','start68','end68'].map(id=>[id,$(id).value]):[]
       const selected=create?[]:[...$('list78').querySelectorAll('[data-pick77]:checked')].map(x=>{
         const d=data.drafts77.find(item=>item.id===x.dataset.pick77)
         return {id:d.id,rev:d.rev,target:x.closest('article').querySelector('select').value}
       })
       adopt66(r);render(true)
       if(create){
         newTask68()
         for(const [id,value] of fields){
           const el=$(id)
           el.value=value
           if(id==='search69')el.oninput()
         }
         $('nameField70').hidden=$('parent69').value!=='new70'
         if(!$('parent69').value)$('parent69').value=''
         if(!$('maker68').value)$('maker68').value=''
         editor.last=previous.last;editor.nonce=previous.nonce
       }else{
         drafts77()
         let n=0
         for(const x of $('list78').querySelectorAll('[data-pick77]:not(:disabled)')){
           const d=data.drafts77.find(y=>y.id===x.dataset.pick77)
           const old=selected.find(v=>v.id===d.id&&v.rev===d.rev)
           if(!old)continue
           const select=x.closest('article').querySelector('select')
           x.checked=true;n++
           if(editor.contacts.has(old.target))select.value=old.target
         }
         if($('count77'))$('count77').textContent='已选 '+n+' 项'
       }
       editor.last77=previous.last77;editor.nonce77=previous.nonce77
       editor.guided81=true;dirty=true
       if(focused&&$('slot68').contains($(focused)))$(focused)?.focus({preventScroll:true})
       const alert=s('#slot68 [role=alert]')
       if(alert)alert.textContent='排期或可选项已更新。原预览已失效，请核对人员、关联和日期后重新预览。'
       sync('start',true)
       return true
     }
     function stale(){
       if(!editor?.guided81)return false
       editor.stale81=true
       editor.pending=editor.preview77=null
       $('draft68')?.replaceChildren();$('batchPreview77')?.replaceChildren()
       if($('preview68'))$('preview68').hidden=false
       const alert=s('#slot68 [role=alert]')
       if(alert)alert.textContent='排期或成员信息有变化，或读取失败。请记下输入内容并刷新甘特后重新核对。'
       sync()
       return true
     }
     async function start(){
       if(!ticket||!pm55)return
       if(live()&&editor&&!editor.creating&&!editor.queue77)return toast('请先完成或取消当前调期，再开启引导。')
       if(!live()){
         if(!allowReturn())return
         await open()
       }
       if(!live()||!data)return
       active=true;paused=false;sync('start',true)
     }
     document.addEventListener('click',e=>{
       if(!active||!live()||busy)return
       const b=e.target.closest?.('[data-g81]')
       if(!b||(!card.contains(b)&&!$('hint81')?.contains(b)))return
       const action=b.dataset.g81
       if(action==='exit')return stop()
       if(action==='locate'&&result?.keys?.length)return locate(result.keys[0])
       if(action==='shift')return shiftLocal()
       if(action==='pause'||action==='resume')paused=action==='pause'
       sync(action,true)
     })
     function input(e){
       if(!active||!live()||paused||busy||!$('schedule66')?.contains(e.target))return
       if(['text','search','textarea'].includes(e.target.type))return
       sync(e.type,false)
     }
     document.addEventListener('input',input)
     document.addEventListener('change',input)
     return {start,sync,stale,stop,before,refresh,matches,direct:k=>{if(active)result={keys:[k]}}}
   })()

   return {open,clear,sync81:guide81.sync,
    batch82:()=>{drafts77();if(editor?.queue77)editor.guided81=true},
    find82:remove=>tasks&&[...tasks.values()].find(t=>remove?t.void78:!reason(t))?.key,
    actions:{guide81:async()=>{tourPersonal82.stop();await guide81.start()},
     void78,cancel78,preview78,commit78,bulk78:()=>panel78('bulk'),editDraft78:k=>panel78('edit',k),copyDraft78:k=>panel78('copy',k),deleteDraft78:k=>panel78('delete',k),
     newTask68,preview68,revise68,commit68,saveDraft77,drafts77,preview77,assign77,dismiss68:()=>{if(allowReturn())close()},
     schedule66:()=>exitTo('schedule66'),refresh66:()=>exitTo('schedule66'),
     prev66:()=>shift(anchor-7),next66:()=>shift(anchor+7),now66:()=>shift(today()),
     locate66:k=>{if(live()&&tasks?.has(k))shift(tasks.get(k).s)},
     edit66:k=>edit(k),cancel66:close,save66:save,issue67,
     top66:()=>{$('planner66')?.scrollIntoView({block:'start'})},
     records66:()=>{$('history66')?.focus({preventScroll:true});$('history66')?.scrollIntoView({block:'start'})}
   }}
 })()

// Kept under the member route. This screen never loads a global roster or a raw member ID.
 const claims67=(()=>{
   const panels=new WeakMap(),active=()=>teamPage64()&&$('affiliation67')
   const labels={new:'新增基地人员',check:'提交归属核实',include:'设为本公司基地',pause:'暂停排期管理',resume:'恢复排期管理'}
   const statuses={open:'待设置',pending:'等待核实',blocked:'需负责人核对',active:'排期管理已生效',paused:'已暂停排期管理'}
   const sources72={scope:'负责人已确认公司归属',order:'本公司有效下达',history:'本公司历史合作记录'}
   function draw(result){
     const {company,accounts}=result
     const bucket=a=>a.match72?.via==='unclaimed'?'free':a.match72||a.state==='active'&&!a.temporary?'company':'todo'
     const filters=[['all','全部'],['company','本公司人员'],['free','未归属人员'],['todo','待处理']].map(([k,t])=>'<button type="button" data-filter73="'+k+'" aria-pressed="'+(k==='all')+'">'+t+' '+accounts.filter(a=>k==='all'||bucket(a)===k).length+'</button>').join('')
     const tiles=accounts.map((a,i)=>{
       const action=k=>btn(labels[k],k+'67',String(i),['new','resume'].includes(k)?'primary':'')
       const title='<div class="row"><div><h2>'+esc(a.name)+'</h2><small>登录名　'+esc(a.user)+(a.label?'　·　基地档案　'+esc(a.label):'')+'</small></div><span class="tag">'+statuses[a.state]+'</span></div>'
       let choices=''
       const pending=a.state==='pending'||a.pending69
       const needs=a.state==='open'||a.state==='pending'||a.temporary&&a.state==='active'
       if(needs){
         const m=a.match72
         if(a.reply)choices+='<p class="reply67">上次核实意见　'+esc(a.reply)+'</p>'
         if(a.temporary)choices+='<p>已接新单独立排期。关联后保留原单和已批工时。</p>'
         if(m?.via==='unclaimed'){
           choices+='<div class="claim73"><b>未归属人员 · 可认领</b><p>仅显示与此账号唯一匹配的在岗基地人员。'+(pending?'确认后将办结原申请，无需重提。':'无需提供历史任务。')+'</p>'+
             '<label for="person73_'+i+'">选择未归属人员</label><select id="person73_'+i+'"><option value="">请选择本人档案</option><option value="yes">'+esc(m.label)+' · 基地 · 未归属</option></select>'+
             '<label class="accept73"><input type="checkbox" id="agree73_'+i+'"><span>我已核对本人及完整登录名「'+esc(a.user)+'」，确认其归属「'+esc(company)+'」，并对本次认领负责。</span></label>'+
             '<div class="row"><small>认领后可外发排期自动同步到「代理工作区」和成员「我的任务」。未完可代填，已完成只读，无需另发单。负责人将收到站内通知。</small>'+btn('认领并关联','claim73',String(i),'primary')+'</div></div>'
         }else if(m){
           choices+='<div class="set67 choice72"><div><b>已匹配 1 位本公司人员</b><small>'+esc(sources72[m.via])+(pending?' · 直接办结原申请':'')+'</small>'+
             '<label for="person72_'+i+'">匹配人员</label><select id="person72_'+i+'"><option value="">请选择本人档案</option><option value="yes">'+esc(m.label+' · '+company)+'</option></select></div>'+
             btn('确认关联','bind72',String(i),'primary')+'</div><small>请核对本人和登录名。确认后公司 PM 可管理有效排期，PM 和成员自动看到可外发排期，未完可直接代填，已完成只读。</small>'
         }else{
           choices+='<div class="set67"><div><b>暂无可直接关联的人员</b><small>未找到可安全关联的唯一档案。'+(pending?'原申请已保留，可在这里继续核实。':'可用两项原排期核实旧档。')+'</small></div></div>'
           if(a.state==='open')choices+='<div class="set67"><div><b>首次加入基地</b><small>仅限没有旧档的新人，创建后不继承历史排期。</small></div>'+action('new')+'</div>'
         }
         choices+=(m?.via==='unclaimed'?'':'<details class="fallback72"><summary>用两项历史排期核实</summary><div class="form71"></div></details>')+
          '<details class="help72"><summary>资料不足或匹配有误，请负责人协助</summary>'+
          (pending?'<p>原申请已在负责人「归属核实」中，无需重提。可通过工作台助手补充情况，请勿发送密码或个人证件。</p>':
           '<div class="set67"><label>补充说明<input id="note67_'+i+'" maxlength="300" placeholder="请填写可核对的项目代号或合作记录"></label>'+action('check')+'</div>')+'</details>'
       }
       if(a.state==='blocked')choices='<small>此档案暂不可由 PM 操作，请联系负责人核对。</small>'
       else if(a.fixed)choices+='<small>负责人已指定本公司管理。变更指定需联系负责人。</small>'
       else if(a.state==='active'||a.state==='paused')choices+='<div class="tools">'+(a.state==='paused'?action('resume'):(a.managed?'':action('include'))+action('pause'))+'</div>'
       return '<section class="panel acct67" data-bucket73="'+bucket(a)+'" data-idx="'+i+'">'+title+choices+'</section>'
     }).join('')
     show('members55',lead('基地归属',company+'　·　只显示本公司已确认的制作账号',btn('返回成员管理','members55')+btn('刷新','claims67'))+
       '<div id="affiliation67"><div class="panel row"><div><b>核对归属，选择本人档案</b><small>未归属人员可由 PM 认领。重名或资料不足时可核实原排期或请负责人协助。</small></div>'+scheduleEntry66+'</div>'+
       '<div class="filters73" role="group" aria-label="按归属筛选">'+filters+'</div><div id="empty73" hidden>该分类暂无人员</div>'+
       (tiles||'<section class="panel">'+empty('请先在成员管理添加成员，私发个人申请码，等本人注册后确认其申请。')+'</section>')+'</div>')
     const box=active()
     panels.set(box,result)
     for(const item of box.querySelectorAll('[data-filter73]'))item.onclick=()=>{
       const filter=item.dataset.filter73
       for(const btn of box.querySelectorAll('[data-filter73]'))btn.setAttribute('aria-pressed',String(item===btn))
       for(const card of box.querySelectorAll('.acct67'))card.hidden=filter!=='all'&&card.dataset.bucket73!==filter
       $('empty73').hidden=!accounts.length||!!box.querySelector('.acct67:not([hidden])')
     }
     for(const select of box.querySelectorAll('[id^=person73_]'))select.onchange=()=>{$('agree73_'+select.closest('.acct67').dataset.idx).checked=false}
     for(const details of box.querySelectorAll('.fallback72'))details.ontoggle=()=>{
       if(details.open&&box===active()&&!details.querySelector('.form71').childElementCount)evidence(details.closest('.acct67').dataset.idx)
     }
     box.oninput=box.onchange=()=>{dirty=[...box.querySelectorAll('input,select')].some(x=>x.type==='checkbox'?x.checked:x.value.trim())}
   }
   async function open(quiet=false){
     if(!ticket||!pm55||!teamPage64()||quiet&&(busy||!active()))return
     if(!quiet&&!allowReturn())return
     const before=active(),n=++revision55,session=epoch
     const r=await remote({op:'claims67',ticket})
     if(session!==epoch||!teamPage64()||n!==revision55||quiet&&busy)return
     if(quiet&&JSON.stringify(panels.get(before))===JSON.stringify(r))return
     draw(r)
     if(quiet)toast('成员或归属有变化，请重新核对。',true)
   }
   async function commit(action,i){
     const box=active(),result=panels.get(box),a=result?.accounts[i]
     ensure(a,'请刷新后重新选择。')
     let token=a.token||'',note='',detail=''
     if(action==='check'){
       token=''
       note=$('note67_'+i).value.trim()
       ensure(note.length>=2,'请填写能区分本人的核实依据。')
       detail='核实依据　'+note
     }else detail=action==='new'?'确认是全新人员？将新建在岗基地档案，不继承旧排期。':action==='pause'?'本公司所有 PM 暂停管理此人的排期。账号和已派任务仍保留。':'本公司 PM 将可维护此人的基地排期。'
     if(!confirm([labels[action]+'？',result.company,a.name+' · 登录名 '+a.user,detail].join('\n')))return
     const n=++revision55,session=epoch,cmd={op:'claim67',app:a.app,appRev:a.appRev,action,token,note},key=JSON.stringify(cmd)
     if(!attempts64.has(key))attempts64.set(key,uuid55())
     box.inert=true
     try{
       const r=await remote({...cmd,nonce:attempts64.get(key),ticket})
       if(n!==revision55||session!==epoch||box!==active())return
       attempts64.delete(key);draw(r)
       const found=r.accounts.find(x=>x.app===a.app)
       toast(found?'已更新 · '+a.user+' · '+statuses[found.state]:'成员状态已变化，请刷新核对。',!found)
     }finally{box.inert=false}
   }
   async function bind72(i,claim=false){
     const box=active(),model=panels.get(box),a=model?.accounts[i],m=a?.match72
     ensure(m&&claim===(m.via==='unclaimed')&&$((claim?'person73_':'person72_')+i)?.value==='yes','请先选择匹配人员，并核对本人身份。')
     if(claim)ensure($('agree73_'+i).checked,'请先勾选确认本人、完整登录名和公司归属。')
     if(!confirm([claim?'确认认领这名未归属人员并关联账号？':'确认是本人并关联旧档？',model.company+' · '+m.label,'登录名　'+a.user,claim?'我已核对本人及公司，愿意承担本次认领责任。':sources72[m.via],
       '确认后公司 PM 可维护有效排期，原有新单和已批填报保留。可外发排期自动同步，PM 可直接代填未完任务，已完成只读。负责人将收到站内通知。'].join('\n')))return
     const cmd={op:claim?'claim73':'bind72',...(claim?{accept:true,login:a.user}:{}),app:a.app,appRev:a.appRev,token:m.token,confirm:true},key=JSON.stringify(cmd)
     if(!attempts64.has(key))attempts64.set(key,uuid55())
     const n=++revision55,session=epoch
     box.inert=true
     try{
       const r=await remote({...cmd,ticket,nonce:attempts64.get(key)})
       if(n!==revision55||session!==epoch||box!==active())return
       attempts64.delete(key);dirty=false;draw(r)
       const ok=r.accounts.some(x=>x.app===a.app&&x.state==='active'&&!x.temporary)
       if(ok)tourPersonal82.stop()
       toast(ok?'已关联 · '+a.user+' 的有效排期可在基地甘特查看。':'请刷新核对最新归属。',!ok)
     }finally{box.inert=false}
   }
   const proofs=new WeakMap()
   function evidence(i){
     const box=active(),a=panels.get(box)?.accounts[i],el=box?.querySelector('.acct67[data-idx="'+i+'"] .form71')
     ensure(a&&el,'请刷新后重新选择。')
     for(const other of box.querySelectorAll('.form71'))if(other!==el&&other.childElementCount){
       if(!confirm('切换账号将清空当前核实内容，继续吗？')){el.closest('details').open=false;return}
       other.closest('details').open=false;other.replaceChildren();proofs.delete(other)
     }
     proofs.delete(el)
     el.innerHTML='<div class="proof71"><b>核对两项不同的历史任务</b><p>请按原排期填写该成员的完整任务名和个人起止日期，含结束当天。两项均须在你和成员注册前已结束。PM 自建、后改的排期不能作为依据。</p>'+
      [0,1].map(j=>'<div class="item71"><label>任务 '+(j+1)+' · 完整名称<input autocomplete="off" maxlength="200" placeholder="按原排期填写" id="oldTitle71_'+j+'"></label>'+
       '<label>开始日期<input type="date" id="oldStart71_'+j+'"></label><label>结束日期<input type="date" id="oldEnd71_'+j+'"></label></div>').join('')+
      '<div class="row"><small>仅核验两项是否共同匹配，不展示候选名单。每个账号半小时内最多核对 5 次。</small>'+btn('核对记录','match71',i,'primary')+'</div><p role="status" class="result71"></p></div>'
     el.scrollIntoView({block:'nearest'})
     $('oldTitle71_0').focus({preventScroll:true})
   }
   async function verify71(i,bind){
     const box=active(),model=panels.get(box),a=model?.accounts[i],el=box?.querySelector('.acct67[data-idx="'+i+'"] .form71')
     ensure(a&&el,'请刷新后重新选择。')
     const cmd={op:bind?'bind71':'match71',app:a.app,appRev:a.appRev}
     if(bind){
       const proof=proofs.get(el)
       ensure(proof&&$('same71')?.checked,'请先确认本人和公司归属。')
       if(!confirm(['确认将旧档关联到以下制作账号？',model.company,a.name+' · 登录名 '+a.user,'公司 PM 可管理此人排期。保留已有新单和填报，可外发排期自动同步给双方，未完可直接代填，已完成只读。负责人将收到站内通知。'].join('\n')))return
       Object.assign(cmd,proof,{confirm:true})
     }else{
       for(const j of [0,1]){
         const title=$('oldTitle71_'+j).value.trim(),start=$('oldStart71_'+j).value,end=$('oldEnd71_'+j).value
         ensure(title.length>=2&&start&&end&&start<=end,'请补全任务 '+(j+1)+' 的名称和有效起止日期。')
         cmd['title'+(j+1)]=title;cmd['start'+(j+1)]=start;cmd['end'+(j+1)]=end
       }
       ensure(cmd.title1!==cmd.title2,'请填写两个不同的任务名称。')
     }
     const n=++revision55,session=epoch
     box.inert=true
     try{
       const r=await remote({...cmd,ticket})
       if(n!==revision55||session!==epoch||box!==active())return
       if(bind){
         proofs.delete(el);dirty=false;draw(r)
         const done=r.accounts.some(x=>x.app===a.app&&x.state==='active'&&!x.temporary)
         if(done)tourPersonal82.stop()
         toast(done?'已关联 · '+a.user+' 的有效排期可在基地甘特查看。':'请刷新核对最新归属。',!done)
       }else if(!r.matched){
         el.querySelector('.result71').textContent=r.limited?'核对次数已达上限，请 30 分钟后再试。':'未能唯一核实。请检查原始记录。资料不足或有冲突时请联系负责人，原状态保留。'
       }else{
         proofs.set(el,{proof:r.proof,nonce:uuid55()})
         el.innerHTML='<div class="proof71"><b>两项排期已匹配同一份旧档</b><p>'+esc(model.company+'　·　'+a.name+'　·　登录名 '+a.user)+'</p><p>关联后可管理有效排期，保留新单和已批填报。可外发排期自动同步，PM 可直接代填未完任务，已完成只读。请在 10 分钟内确认。</p>'+
           '<label class="same71"><input type="checkbox" id="same71">我已确认是本人，且归属本公司</label><div class="row">'+btn('重新核对','proof71',i)+btn('确认关联','bind71',i,'primary')+'</div></div>'
         el.scrollIntoView({block:'nearest'})
       }
     }finally{box.inert=false}
   }
   const actions={bind72:i=>bind72(i),claim73:i=>bind72(i,true),claims67:()=>open(),proof71:evidence,match71:i=>verify71(i,false),bind71:i=>verify71(i,true)}
   for(const name of Object.keys(labels))actions[name+'67']=i=>commit(name,i)
   return {actions,open}
 })()

// Role and scope are always derived from the server response, never from the registration form.
 const access55=api.replace(/vfx-partner$/,'vfx-access')
 let pm55=false,maker55='',checking55=false
 const retries55=new Map()
 let members64=null,revision55=0,revoke64=null
 const attempts64=new Map()
 const ref64=s=>'识别号 '+s.seat.slice(-6).toUpperCase()
 const teamPage64=()=>ticket&&pm55&&page==='members55'
 function clearMembers55(){
   revision55++;members64=null;revoke64=null;attempts64.clear()
 }
 const scheduleEntry66='<button id="scheduleEntry66" type="button" class="primary" data-key="schedule66">基地甘特</button>'
 const dispatchEntry65='<button id="dispatchEntry65" type="button" data-key="dispatch65">公司排期与分派</button>'+scheduleEntry66
 function firstSteps64(){
   show('list',lead('代理工作区','外部 PM　'+user,btn('协作中心'+(load79?' · '+load79+' 待看':''),'hub79')+btn('成员月报','month79','','primary')+btn('刷新','reload'))+
    '<section class="panel welcome64"><div><small>公司协作</small><h2>关联成员，查看排期和代填工时</h2>'+
    '<p>确认申请后，到「成员管理 → 基地归属」关联本人。可外发排期会自动同步到这里，无需另发单。</p></div>'+
    '<div class="entry65"><button id="start64" type="button" data-key="start64">管理成员</button>'+dispatchEntry65+'</div>'+
    '<ol><li><b>添加成员</b><small>填写成员本人的中文姓名，生成个人申请码。</small></li>'+
    '<li><b>确认申请</b><small>私发申请码及公司全称，等对方注册后核实身份。</small></li>'+
    '<li><b>核对基地归属</b><small>已有排期在这里代填。改期或新建任务请进「基地甘特」。</small></li></ol></section>')
 }
 function draft64(){
   const notes=new Map()
   for(const el of v.querySelectorAll('.app55 textarea'))notes.set(el.dataset.application,el.value)
   return {notes,name:$('memberName64')?.value||'',removal:revoke64,reason:$('reason64')?.value||''}
 }
 function dirty64(){
   dirty=[...v.querySelectorAll('.onboard55 textarea,#memberName64')].some(el=>el.value.trim())
 }
 function codes64(result){
   const taken=new Set(result.applications.map(a=>a.seat))
   return result.seats.map((s,i)=>{
     const pending=taken.has(s.seat)
     return '<div class="seatRow55"><div class="row"><div><b>'+esc(s.label)+'</b><small>'+esc(ref64(s))+'</small></div>'+
      '<div class="tools">'+(pending?'<span class="tag">待确认</span>':btn('查看申请码','code55',i))+
      (s.managed&&result.team64?btn('撤销','revoke64',i,'bare risk64'):'')+'</div></div>'+
      (pending?'':'<div hidden class="code55"><input type="text" aria-label="成员申请码" autocomplete="off" readonly><div class="row">'+
      '<small>仅私发给 '+esc(s.label)+' 本人</small>'+btn('复制申请码','copy64',i,'bare')+'</div></div>')+'</div>'
   }).join('')
 }
 function approvals64(result,draft){
   return result.applications.map((a,i)=>'<article class="app55"><div class="row"><b>'+esc(a.user)+'</b><small>'+esc(dateLabel(a.created))+'</small></div>'+
    '<div class="bind55"><small>申请公司</small><span>'+esc(a.company)+'</span><small>中文姓名</small><span>'+esc(a.name)+'</span>'+
    '<small>对应成员</small><strong>'+esc(a.label)+' · '+esc(ref64(a))+'</strong></div>'+
    '<label>拒绝原因 <small>仅拒绝时填写，申请人可见</small><textarea data-application="'+esc(a.id)+'" rows="2" maxlength="300" autocomplete="off" placeholder="请勿填写内部信息、密码和申请码。">'+esc(draft.notes.get(a.id)||'')+'</textarea></label>'+
    '<div class="tools right sp">'+btn('拒绝','reject55',i)+btn('确认成员','confirm55',i,'primary')+'</div></article>').join('')
 }
 function roster64(active){
   return '<section class="panel" id="roster64"><h2>已开通成员 · '+active.length+'</h2>'+
    '<small>已确认账号可直接在「基地甘特」新建并下达。需要关联旧档时再点「基地归属」。</small>'+
    '<div class="sp">'+dispatchEntry65+'</div>'+
    (active.map((a,i)=>'<div class="active64 row"><div><b>'+esc(a.name)+'</b><small>登录名　'+esc(a.user)+'</small></div>'+
     '<div class="tools"><span class="tag">'+(a.linked?'已关联排期':'待关联排期')+'</span>'+btn('停用','remove64',i,'bare risk64')+'</div></div>').join('')||empty('暂无已开通的成员。'))+'</section>'
 }
 function mountMembers55(result,draft=draft64()){
   const team=result?.team64===true
   ensure(Array.isArray(result?.seats)&&Array.isArray(result?.applications)&&(!team||result.company&&Array.isArray(result.active)),'暂时无法读取公司成员，请刷新重试。')
   members64=result;revoke64=null
   const add=team?'<div id="create64"><label for="memberName64">成员中文姓名</label><div class="row"><input required autocomplete="off" maxlength="40" id="memberName64" name="name" placeholder="如李明" value="'+esc(draft.name)+'"><button class="primary" type="button" data-key="add64">添加成员</button></div>'+
    '<small>请私发公司全称和个人申请码。对方注册时填写的公司及本人中文姓名须与这里一致。</small></div>':''
   const heading=team?result.company+'　·　请先核实本人身份，再确认成员申请。':'请核实本人身份，再确认成员申请。'
   show('members55',lead('成员管理',heading,(team?'<button id="claimEntry67" data-key="claims67" type="button" class="primary">基地归属</button>':'')+btn('刷新','members55'))+
    '<div class="onboard55"><section id="seats55" class="panel"><h2>'+(team?'添加制作成员':'成员申请码')+'</h2>'+add+
     (team?'<div class="codeTitle64">个人申请码 · '+result.seats.length+'</div>':'')+
     (codes64(result)||empty(team?'添加成员后，在这里查看申请码。':'暂无可分发的申请码。'))+'</section>'+
    '<div class="manage64"><section id="applications55" class="panel"><h2>等待确认 · '+result.applications.length+'</h2>'+
     '<small>同名时核对完整登录名与申请码对应的识别号。</small>'+(approvals64(result,draft)||empty('成员提交注册后，申请会显示在这里。'))+'</section>'+
    (team?roster64(result.active):'')+'</div></div>')
   v.querySelector('.onboard55').oninput=dirty64
   if(team)$('memberName64').onkeydown=e=>{
     if(e.key==='Enter'&&!e.isComposing){e.preventDefault();v.querySelector('[data-key=add64]').click()}
   }
   if(team&&draft.removal)openRemoval64(draft.removal,draft.reason)
   dirty64()
 }
 function revealCode55(i,copy=false){
   if(!teamPage64())return
   const s=members64.seats[i],row=v.querySelectorAll('.seatRow55')[i],box=row?.querySelector('.code55')
   ensure(box&&s&&/^[a-f0-9]{32}$/i.test(s.code),'此申请码已不可用，请刷新。')
   const field=box.querySelector('input')
   if(copy){
     ensure(!box.hidden&&field.value===s.code,'请先查看申请码。')
     field.focus();field.select()
     const manual='申请码已选中，请手动复制。'
     if(!navigator.clipboard?.writeText)return toast(manual)
     return navigator.clipboard.writeText(field.value).then(()=>toast('已复制，请仅私发给 '+s.label+' 本人。'),()=>toast(manual))
   }
   box.hidden=!box.hidden
   const button=row.querySelector('[data-key=code55]')
   button.textContent=box.hidden?'查看申请码':'收起申请码'
   button.setAttribute('aria-expanded',String(!box.hidden))
   field.value=box.hidden?'':s.code
   if(!box.hidden){field.focus();field.select()}
 }
 async function fetchMembers55(quiet=false){
   ensure(ticket&&pm55,'请使用已获批的外部 PM 账号。')
   if($('affiliation67')){
     if(quiet)return claims67.open(true)
     if(!allowReturn())return
   }
   const same=page==='members55',n=++revision55
   if(!same)show('members55',lead('成员管理','正在核对所属公司…'))
   try{
     const result=await remote({op:'members',ticket})
     if(!teamPage64()||n!==revision55||quiet&&busy)return
     if(quiet&&JSON.stringify(result)===JSON.stringify(members64))return
     const top=scrollY
     mountMembers55(result)
     if(same)scrollTo(0,top)
   }catch(e){
     if(n===revision55&&teamPage64()&&!$('seats55'))show('members55',lead('成员管理','无法连接注册服务，请重试。',btn('刷新','members55')))
     throw e
   }
 }
 async function changeMembers64(cmd,message){
   ensure(teamPage64()&&members64,'请先刷新公司成员。')
   const n=++revision55,key=JSON.stringify(cmd),draft=draft64()
   if(!attempts64.has(key))attempts64.set(key,uuid55())
   const fields=[...v.querySelectorAll('.onboard55 textarea,#memberName64')]
   fields.forEach(el=>el.readOnly=true)
   try{
     const result=await remote({...cmd,ticket,nonce:attempts64.get(key)})
     if(n!==revision55||!teamPage64())return
     if(cmd.op==='addMember')draft.name=''
     if(['disableMember','revokeSeat'].includes(cmd.op))draft.removal=null
     const top=scrollY,old=new Set(members64.seats.map(s=>s.seat))
     mountMembers55(result,draft)
     attempts64.delete(key)
     scrollTo(0,top)
     if(cmd.op==='addMember'){
       const i=result.seats.findIndex(s=>s.label===cmd.name&&!old.has(s.seat))
       const row=v.querySelectorAll('.seatRow55')[i]
       if(row){
         row.classList.add('new64')
         row.querySelector('[data-key=code55]')?.focus({preventScroll:true})
         row.scrollIntoView({block:'nearest'})
       }
     }
     toast(message)
   }finally{fields.forEach(el=>el.readOnly=false)}
 }
 function addMember64(){
   ensure(teamPage64()&&members64?.team64,'请刷新成员管理后再试。')
   const name=$('memberName64').value.normalize('NFKC').trim()
   ensure(name.length<=40&&/^\p{Script=Han}+(?:·\p{Script=Han}+)*$/u.test(name),'请填写本人中文姓名，可包含间隔号「·」，无需自行加编号。')
   const same=members64.seats.some(s=>s.label===name)||members64.active.some(a=>a.name===name)
   const warning=same?'本公司已有同名成员或申请码。仅在确认是另一人时继续，新成员有独立的申请码和登录名。\n\n':''
   if(!confirm(warning+'向「'+members64.company+'」添加制作成员 '+name+'？\n这将生成个人申请码，不会绑定现有排期或开通账号。'))return
   return changeMembers64({op:'addMember',name},'已添加 '+name+'。请查看申请码并私发给本人。')
 }
 function decideMember55(i,approve){
   const a=members64?.applications[i]
   ensure(teamPage64()&&a,'未找到申请，请刷新。')
   const reason=v.querySelectorAll('.app55 textarea')[i].value.trim()
   ensure(approve?!reason:reason&&reason.length<=300,approve?'请先清空拒绝原因，再确认成员。':'请填写 1 至 300 字拒绝原因。')
   const detail=a.company+' · 登录名 '+a.user+'\n对应成员　'+a.label+' · '+ref64(a)
   const result=members64.team64?'原申请码将失效。如需再次申请，请私发新码。':''
   if(!confirm(approve?'确认已核实本人，并开通以下制作成员？\n'+detail+'\n获批后可直接登录。':'确定拒绝以下申请？\n'+detail+'\n申请人将看到此原因\n'+reason+'\n'+result))return
   const cmd={op:approve?'confirmMember':'rejectMember',id:a.id,rev:a.rev,...(!approve?{reason}:{})}
   return changeMembers64(cmd,approve?'已确认成员，申请人可用原登录名登录。':'已拒绝该申请。'+result)
 }
 function cancelRemoval64(){
   $('removal64')?.remove();revoke64=null;dirty64()
 }
 function openRemoval64(target,restore){
   if(!teamPage64()||!members64?.team64)return
   const invite=target.op==='revokeSeat'
   const i=invite?members64.seats.findIndex(s=>s.managed&&s.seat===target.seat):
    members64.active.findIndex(a=>a.id===target.id&&a.rev===target.rev)
   if(i<0)return
   const s=invite?members64.seats[i]:members64.active[i],row=v.querySelectorAll(invite?'.seatRow55':'.active64')[i]
   const prompt=invite?'撤销 '+s.label+' 的申请码 · '+ref64(s):'停用成员 '+s.name+' · 登录名 '+s.user
   const impact=invite?'此码将失效，使用此码的待审申请也会一并取消。':'该账号将不能再登录或填报，相关访问权限将被收回。'
   if($('reason64')?.value.trim()&&!confirm('放弃正在填写的原因？'))return
   cancelRemoval64()
   const section=document.createElement('div')
   section.id='removal64'
   section.innerHTML='<b>'+esc(prompt)+'</b><small>'+impact+'</small><label>原因<textarea id="reason64" rows="2" maxlength="300" autocomplete="off" placeholder="请勿填写内部信息、密码和申请码。">'+esc(restore)+'</textarea></label>'+
     '<div class="tools right sp">'+btn('取消','cancel64')+btn(invite?'确认撤销':'确认停用','commit64','','risk64')+'</div>'
   row.append(section)
   if(restore===undefined)$('reason64').focus()
   revoke64={...target,prompt,impact}
 }
 function commitRemoval64(){
   ensure(teamPage64()&&members64?.team64&&revoke64,'请重新选择成员。')
   const reason=$('reason64').value.trim()
   ensure(reason&&reason.length<=300,'请填写 1 至 300 字原因。')
   const {prompt,impact,...cmd}=revoke64
   if(!confirm('确认在「'+members64.company+'」'+prompt+'？\n'+impact+'\n原因　'+reason))return
   return changeMembers64({...cmd,reason},cmd.op==='revokeSeat'?'已撤销申请码。':'已停用成员账号。')
 }
 // Only render the company's explicit projection. Never match a member by display name.
 const dispatch65=(()=>{
   const phrases={unlinked:'待关联',waiting:'待分派',assigned:'已分派',stale:'异常'}
   const page65=()=>!!ticket&&pm55&&page==='dispatch65'
   let data=null,seq=0,person='',phase65='',editor=null
   const clear=()=>{seq++;data=editor=null;person=phase65=''}
   const command=o=>o.state==='unlinked'?'关联并分派':o.state==='assigned'?'转派':'分派'
   const updateKey=o=>o.app?'app/'+o.app:'label/'+o.label
   const maker=o=>o.label+(o.user?' · 登录名 '+o.user:'')
   const span=o=>o.start+' 至 '+o.end
   const eligible=(o,a)=>!o.locked&&o.state!=='stale'&&(o.state==='unlinked'?!a.linked:
      a.linked&&(o.state!=='assigned'||a.id!==o.app)&&(!o.fixed||a.id===o.app))
   const header=title=>lead('公司排期与分派',title,'<div class="tools65">'+scheduleEntry66+btn('返回代填','proxy65')+btn('管理成员','start64')+btn('刷新','refresh65')+'</div>')
   const view=body=>show('dispatch65','<div id="dispatch65">'+body+'</div>')
   function validate(result){
     const ok=x=>x&&typeof x.id==='string'&&x.id&&Number.isSafeInteger(x.rev)&&x.rev>0
     ensure(result&&typeof result.company==='string'&&result.company&&Array.isArray(result.orders)&&Array.isArray(result.members)&&
       result.orders.every(o=>ok(o)&&Object.hasOwn(phrases,o.state)&&typeof o.title==='string'&&typeof o.label==='string'&&
         typeof o.locked==='boolean'&&di(o.start)<=di(o.end))&&result.members.every(a=>ok(a)&&a.name&&a.user&&typeof a.linked==='boolean')&&
       [result.members,result.orders].every(rows=>new Set(rows.map(r=>r.id)).size===rows.length),'排期或成员清单不完整，请刷新核对。')
     if(data&&result.company!==data.company){reset();throw Error('公司归属已变化，请重新登录。')}
     return result
   }
   function controls(){
     const choices=new Map(data.orders.map(o=>[updateKey(o),maker(o)]))
     if(!choices.has(person))person=''
     const entries=[...choices].sort((a,b)=>a[1].localeCompare(b[1],'zh-CN')).map(([id,name])=>'<option value="'+esc(id)+'" '+(person===id?'selected':'')+'>'+esc(name)+'</option>')
     const rows=data.orders.filter(o=>!person||updateKey(o)===person)
     const buttons=[['','全部'],...Object.entries(phrases)].map(([k,label])=>'<button type="button" data-key="phase65" data-ref="'+k+'" aria-pressed="'+(phase65===k)+'">'+
       label+'<b>'+rows.filter(o=>!k||o.state===k).length+'</b></button>').join('')
     return '<div class="controls65"><div class="counts65" role="group" aria-label="分派状态">'+buttons+'</div>'+
       '<select id="person65" aria-label="按排期制作人筛选"><option value="">全部排期制作人</option>'+entries.join('')+'</select></div>'
   }
   function timeline(){
     const rows=data.orders.filter(o=>(!person||updateKey(o)===person)&&(!phase65||o.state===phase65))
       .sort((a,b)=>a.start.localeCompare(b.start)||a.end.localeCompare(b.end)||a.title.localeCompare(b.title,'zh-CN'))
     if(!rows.length)return '<section class="panel" id="gantt65">'+
       (data.orders.length?'<div class="empty">此筛选下暂无任务。'+btn('显示全部','clear65','','bare')+'</div>':
       empty('暂无下达给本公司的任务。可先在「成员管理」添加制作成员，或稍后刷新。'))+'</section>'
     const min=di(rows[0].start),max=rows.reduce((hi,o)=>Math.max(hi,di(o.end)),min)
     const unit=Math.ceil((max-min+1)/6),len=unit*6
     const labels=Array.from({length:6},(_,i)=>'<span>'+iso(min+unit*i).slice(5).replace('-','/')+'</span>').join('')
     const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'})
     const offset=(Date.parse(today+'T00:00:00Z')-Date.parse(iso(min)+'T00:00:00Z'))/864e5
     const line=offset>=0&&offset<len?'<i class="today65" style="left:'+((offset+.5)*100/len)+'%"></i>':''
     const lane='<i class="tick65"></i>'.repeat(6)
     return '<section id="gantt65" aria-label="公司任务甘特图"><div class="axis65"><span>任务与排期制作人</span><div>'+labels+'</div><span>分派状态</span></div>'+
       rows.map(o=>{
         const start=di(o.start),end=di(o.end),x=(start-min)*100/len,w=(end+1-start)*100/len
         const off=o.state==='stale'||o.locked||o.state==='assigned'&&o.fixed
         const why=o.reason||(o.state==='stale'?'排期已变更，请联系负责人核对。':off?'不可转派，如需调整请联系负责人。':'')
         const action=off?'':btn(command(o),'choose65',o.id,o.state==='assigned'?'':'primary')
         return '<article class="order65" data-phase="'+o.state+'"><div><b>'+esc(o.title)+'</b><small>'+esc(maker(o))+'</small><small>'+esc(span(o))+'</small></div>'+
           '<div class="track65" aria-hidden="true">'+lane+'<i class="band65" style="left:'+x+'%;width:'+w+'%"></i>'+line+'</div>'+
           '<div class="action65"><div class="tools65"><b>'+phrases[o.state]+'</b>'+action+'</div>'+(why?'<small>'+esc(why)+'</small>':'')+'</div></article>'
       }).join('')+'</section><small class="legend65">计划区间　'+iso(min)+' 至 '+iso(min+len-1)+'　每格 '+unit+' 天'+
       (line?'　<i></i>今天 '+esc(today):'')+'</small>'
   }
   function render(){
     editor=null
     const toolbar=controls()
     const title=data.company+'　·　只显示下达给本公司的任务'
     view(header(title)+toolbar+timeline())
     $('person65').onchange=e=>{
       if(busy||!allowReturn()){e.target.value=person;return}
       person=e.target.value;phase65='';render();$('person65').focus({preventScroll:true})
     }
   }
   function failed(message){
     data=editor=null
     view(header('暂时无法核对公司排期')+'<section class="panel">'+empty(message)+'</section>')
   }
   async function open(quiet=false){
     ensure(ticket&&pm55,'请使用已获批的外部 PM 账号。')
     if(quiet&&(!page65()||busy||!data))return
     if(!page65())view(header('正在核对公司和分段…'))
     const n=++seq,session=epoch
     const live=()=>n===seq&&session===epoch&&page65()&&(!quiet||!busy)
     try{
       const result=await remote({op:'dispatch65',ticket})
       if(!live())return
       validate(result)
       if(quiet&&JSON.stringify(result)===JSON.stringify(data))return
       const top=scrollY,interrupted=quiet&&editor
       data=result;render()
       if(interrupted)toast('成员或排期已更新，请重新核对后提交。',true)
       else if(quiet)scrollTo(0,top)
     }catch(e){
       if(live())failed(e.message)
       if(!quiet||!ticket)throw e
     }
   }
   function cancel(focus=true){
     const el=$('editor65'),row=el?.previousElementSibling
     row?.classList.remove('current65')
     el?.remove();editor=null;dirty=false
     if(focus)row?.querySelector('[data-key=choose65]')?.focus()
   }
   function choose(id){
     const o=data?.orders.find(x=>x.id===id)
     ensure(page65()&&o&&!o.locked&&o.state!=='stale','排期已变化，请刷新核对。')
     if(!allowReturn())return
     const control=[...v.querySelectorAll('[data-key=choose65]')].find(el=>el.dataset.ref===id)
     const row=control?.closest('.order65')
     ensure(row,'请刷新排期后重试。')
     cancel(false)
     const candidates=data.members.filter(a=>eligible(o,a)),first=o.state==='unlinked',change=o.state==='assigned'
     editor={o,candidates}
     row.classList.add('current65')
     const preferred=!change&&!first&&candidates.find(a=>a.id===o.app)
     const options=candidates.map(a=>'<option value="'+esc(a.id)+'" '+(a===preferred?'selected':'')+'>'+esc(a.name)+' · 登录名 '+esc(a.user)+'</option>').join('')
     const instruction=first?'关联后，同一制作人的其他分段也会使用这个账号。遇到同名，请核实完整登录名和任务日期。无法区分时请先联系负责人。':
       change?'仅可转给本公司已关联排期的成员。转派后原成员将不再看到这个分段。':
       o.fixed?'此任务须分派给已关联的制作成员，请核对完整登录名。':'核对登录名后分派。选择其他已关联成员时，此分段的排期制作人将随之变更。'
     const none=first?'暂无待关联的成员。请先在「成员管理」确认申请，已有账号关联不符请联系负责人。':'没有可选的已关联成员，请先核对其他排期的人员关联，或联系负责人。'
     const panel=document.createElement('section')
     panel.id='editor65'
     panel.innerHTML='<h2>'+command(o)+' · '+esc(o.title)+'</h2><p>'+esc(data.company)+'　·　排期制作人　'+esc(maker(o))+'</p>'+
       '<small>'+esc(span(o))+'</small>'+(options?'<label>选择本公司制作成员<select id="assignee65"><option value="">请选择完整登录名</option>'+options+'</select></label>'+
       '<small>'+instruction+'</small><div class="prompt65" id="preview65" aria-live="polite"></div>'+
       (first?'<label class="check65"><input type="checkbox" id="same65">我已核实所选账号和排期制作人是同一人</label>':''):'<p>'+none+'</p>')+
       '<div class="tools65">'+btn('取消','cancel65')+(options?btn('确认'+command(o),'commit65','','primary'):btn('管理成员','start64'))+'</div>'
     row.after(panel)
     const select=$('assignee65')
     if(select){
       function sync(){
         const a=candidates.find(x=>x.id===select.value)
         if($('same65'))$('same65').checked=false
         $('preview65').textContent=a?'收件人　'+a.name+'　·　登录名 '+a.user:''
         dirty=!!a
       }
       if($('same65'))$('same65').onchange=()=>toast()
       select.onchange=()=>{toast();sync()};sync()
       select.focus({preventScroll:true})
     }
     panel.scrollIntoView({block:'nearest'})
   }
   async function commit(){
     ensure(page65()&&editor&&data,'请刷新后重新选择。')
     const {o,candidates}=editor,select=$('assignee65'),check=$('same65')
     const a=candidates.find(x=>x.id===select?.value)
     ensure(a&&eligible(o,a),'请选择可分派的成员。')
     const first=o.state==='unlinked',moving=o.app&&o.app!==a.id
     ensure(!first||check?.checked,'请核对账号和排期制作人，勾选确认是同一人。')
     const effect=first?'确认关联为同一人并发布这个分段？':moving?'确认将这个分段的制作人改为所选成员并发布？':'确认将这个分段分派给所选成员？'
     if(!confirm(data.company+'　·　'+o.title+'\n'+span(o)+'\n排期制作人　'+maker(o)+'\n收件人　'+a.name+'　·　登录名 '+a.user+'\n\n'+effect))return
     select.disabled=true;if(check)check.disabled=true
     const session=epoch,n=++seq,live=()=>n===seq&&session===epoch&&page65()
     try{
       const result=await remote({op:'assign65',ticket,id:o.id,rev:o.rev,app:a.id,appRev:a.rev,nonce:uuid55()})
       if(!live())return
       validate(result)
       ensure(result.orders.some(x=>x.id===o.id&&x.state==='assigned'&&x.app===a.id),'分派状态已变化，请刷新确认最新收件人。')
       data=result;phase65=person=maker55=kind=pickDay26=pickJob26='';selection.clear();render()
       toast('已分派给 '+a.user+'。点「返回代填」查看最新任务。')
     }catch(e){
       if(live())failed(e.message+' 请刷新核对分派结果。')
       if(live()||!ticket)throw e
     }
   }
   return {open,clear,actions:{
     dispatch65:()=>exitTo('dispatch65'),refresh65:()=>exitTo('dispatch65'),
     proxy65:()=>{maker55=kind=pickDay26=pickJob26='';return exitTo('list')},
     phase65:k=>{if(page65()&&data&&allowReturn()){phase65=k;render()}},
     clear65:()=>{if(page65()&&data){phase65=person='';render()}},
     choose65:choose,cancel65:()=>cancel(),commit65:commit
   }}
 })()
 const memberActions55={
   ...claims67.actions,
   ...schedule66.actions,
   ...dispatch65.actions,
   members55:()=>exitTo('members55'),start64:()=>exitTo('members55'),
   code55:i=>revealCode55(i),copy64:i=>revealCode55(i,true),add64:addMember64,
   revoke64:i=>openRemoval64({op:'revokeSeat',seat:members64.seats[i].seat}),
   remove64:i=>{const a=members64.active[i];openRemoval64({op:'disableMember',id:a.id,rev:a.rev})},
   cancel64:cancelRemoval64,commit64:commitRemoval64,
   confirm55:i=>decideMember55(i,true),reject55:i=>decideMember55(i,false)
 }
 function uuid55(){
   if(crypto.randomUUID)return crypto.randomUUID()
   const s=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
   return [s.slice(0,8),s.slice(8,12),'4'+s.slice(13,16),(8+(parseInt(s[16],16)&3)).toString(16)+s.slice(17,20),s.slice(20)].join('-')
 }
 function nonce55(body){
   const t=items.find(item=>item.job===body.job)
   const key=JSON.stringify([body.revision,t?.last?.id,t?.last?.submitted,t?.last?.state,body.progress,body.hours,body.note,body.start,body.end])
   const memo=retries55.get(body.job)
   if(memo?.key===key)return memo.nonce
   const nonce=uuid55()
   retries55.set(body.job,{key,nonce})
   return nonce
 }
 function newAccount55(){
   if(ticket)return
   const entry='<div class="hero join55"><div><h1>加入工作台</h1><p>制作成员请向本公司 PM 领取个人申请码。<br>外部 PM 直接提交，由负责人核实所属公司和 PM 身份。</p>'+artwork+'</div>'+
     '<form id="register55" class="panel" autocomplete="off"><div class="row"><h2>申请注册</h2>'+btn('返回登录','signin','','bare')+'</div>'+
     '<small>本人中文名就是登录名。遇到重名，系统会在姓名后加四位数字。</small>'+
     '<div class="fields55"><label>中文姓名<input name="name" required maxlength="40" placeholder="本人中文名，如李明"></label>'+
     '<label>所属公司<input name="company" required maxlength="80" placeholder="请填写公司全称"></label></div>'+
     '<label>申请角色<select name="role" required><option value="member">制作成员</option><option value="pm">外部 PM</option></select></label>'+
     '<small id="role55"></small><label><span id="codeLabel55"></span><input required name="code" maxlength="32" minlength="32" pattern="[a-fA-F0-9]{32}" placeholder="粘贴 32 位申请码" autocapitalize="none" spellcheck="false" autocomplete="off"></label>'+

     '<label>设置独立密码<input type="password" name="password" required minlength="10" autocomplete="new-password" placeholder="至少 10 位，请勿使用公司密码"></label>'+
     '<label>再次输入密码<input type="password" name="confirm" required minlength="10" autocomplete="new-password" placeholder="请再次输入"></label>'+
     '<button class="primary" type="submit">提交申请</button></form></div>'
   show('login',entry)
   const form=$('register55')
   const refresh=()=>{
     const pm=form.elements.role.value==='pm'
     $('role55').textContent=pm?'无需申请码。请填公司全称，由负责人核实并审批。':'请使用本公司 PM 私发的申请码。公司全称及本人中文姓名须与 PM 登记的一致。'
     const code=form.elements.code
     code.value=''
     code.disabled=pm
     code.required=!pm
     code.closest('label').hidden=pm
     code.closest('label').style.display=pm?'none':''
     $('codeLabel55').textContent='成员申请码'
     delete form.dataset.attempt
   }
   form.elements.role.onchange=refresh
   form.oninput=()=>{delete form.dataset.attempt}
   refresh()
   form.elements.name.focus({preventScroll:true})
 }
 function state55(userId,app){
   const wording={
     pending:['申请待审核','请稍后用申请账号登录查看结果。制作成员由本公司 PM 确认，外部 PM 由负责人审批。'],
     rejected:['申请未通过','请联系本公司 PM 或负责人核对申请信息。'],
     disabled:['账号已停用','如需继续使用，请联系负责人。']
   }
   ensure(Object.hasOwn(wording,app?.state),'暂时无法确认申请状态，请稍后重试。')
   const [heading,explanation]=wording[app.state]
   show('login','<div class="hero"><div><h1>申请进度</h1><p>通过审批后，可用原账号和密码直接登录。</p>'+artwork+'</div>'+
     '<section class="panel" id="status55" role="status" data-state="'+app.state+'"><h2>'+heading+'</h2><div class="loginName56"><small>你的登录名</small><b id="loginName56">'+esc(userId)+'</b>'+
     (/[^0-9a-z_][0-9]{4}$/i.test(userId)?'<small>姓名有重复，已自动加上四位编号。请记下完整登录名，登录时保留编号。</small>':'')+'</div>'+
     '<p>'+explanation+'</p>'+(app.reason?'<p class="notice">审核说明　'+esc(app.reason)+'</p>':'')+
     btn('返回登录','back55',userId,'primary')+'</section></div>')
 }
 async function apply55(form,x){
   const name=x.name.normalize('NFKC').trim(),company=x.company.trim(),code=(x.code||'').trim().toLowerCase()
   ensure(name&&name.length<=40&&company&&company.length<=80&&['member','pm'].includes(x.role),'请填写姓名、公司并选择角色。')
   if(x.role==='member')ensure(/^[a-f0-9]{32}$/.test(code),'请粘贴对应的 32 位申请码。')
   ensure(/^\p{Script=Han}+(?:·\p{Script=Han}+)*$/u.test(name),'请填写本人中文姓名，可包含间隔号「·」，无需自行加编号。')
   ensure(x.password===x.confirm,'两次输入的密码不一致。')
   ensure(Array.from(x.password).length>=10&&new TextEncoder().encode(x.password).length<=72,readable.password)
   const nonce=form.dataset.attempt||uuid55()
   form.dataset.attempt=nonce
   const fields=[...form.elements].filter(el=>!el.disabled)
   fields.forEach(el=>el.disabled=true)
   try{
     const a=await remote({op:'register',password:x.password,name,company,...(x.role==='member'?{code}:{}),role:x.role,nonce})
     ensure(a.accepted===true&&typeof a.user==='string'&&a.user,'未确认申请结果，请原样重试以取回登录名。')
     if(form.isConnected)state55(a.user,{state:'pending'})
   }finally{
     fields.forEach(el=>el.disabled=false)
     if(!form.isConnected)form.reset()
   }
 }
 function authenticated55(z){
   const pm=z.role==='pm'
   if(ticket&&(user!==z.user||pm55!==pm)){
     reset()
     throw Error('账号或权限已变化，请重新登录。')
   }
   ensure((z.role===undefined||z.role==='member'||pm)&&(!pm||z.items.every(t=>typeof t.maker==='string'&&t.maker.trim())),'没有收到完整的授权信息。')
   pm55=pm
   if(maker55&&![...z.items,...completed74].some(t=>t.maker===maker55)){
     maker55='';kind='';pickDay26=pickJob26=''
   }
   for(const key of retries55.keys())if(!z.items.some(t=>t.job===key))retries55.delete(key)
   return pm?z.items.map(t=>({...t,title:t.maker+' · '+t.title})):z.items
 }
 const scoped55=()=>pm55&&maker55?items.filter(t=>t.maker===maker55):items
 const mine55=t=>t?.mine===true||(!pm55&&!t?.proxy&&t?.mine==null)
 const by55=t=>!t.last?'':t.last.proxy?'代填人　'+t.last.proxy:'制作人本人填报'
 function identity55(t){
   const text=[pm55?'制作人　'+t.maker:'',by55(t),t.last?.moved76&&t.last.state==='pending'?(t.last.request76?'计划已调整，原调期申请仍待负责人核对。':'计划已调整，原填报继续审核，无需重报。'):t.last?.request76&&t.last.state==='approved'?t.last.reason:''].filter(Boolean)
   return text.length&&(pm55||t.last?.proxy||t.last?.moved76)?'<small class="by55">'+esc(text.join('　·　'))+'</small>':''
 }
 function scopeBar55(){
   if(!pm55)return ''
   const group=new Map()
   for(const t of [...items,...completed74])group.set(t.maker,1+(group.get(t.maker)||0))
   const choices=[...group].sort(([a],[b])=>a.localeCompare(b)).map(([maker,n])=>'<option value="'+esc(maker)+'" '+(maker===maker55?'selected':'')+'>'+esc(maker)+'（'+n+'）</option>').join('')
   return '<div class="pm55"><div><b>外部 PM　'+esc(user)+'</b><small>选制作人，代填未完排期的工时和进度。与成员共用一份填报，由负责人审核。日常改期请到「基地甘特」。</small></div>'+dispatchEntry65+
     '<label>制作人<select id="maker55"><option value="">全部制作人（'+group.size+'）</option>'+choices+'</select></label></div>'
 }
 function bind55(){
   const picker=$('maker55')
   if(!picker)return
   picker.onchange=()=>{
     maker55=picker.value;kind=pickDay26=pickJob26='';selection.clear()
     if(page==='updates')updates();else list()
     $('maker55')?.focus({preventScroll:true})
   }
 }
 async function reconcile55(){
   if(checking55||!ticket)return
   const before=epoch
   checking55=true
   try{
     const z=await remote({op:'list',ticket})
     if(before!==epoch||!ticket||busy||!['detail','batch'].includes(page))return
     if(!Array.isArray(z.items))return
     const current=new Map(z.items.map(t=>[t.job,t]))
     if(user===z.user&&pm55===(z.role==='pm')&&items.every(t=>current.has(t.job)&&(page!=='detail'||chosen!==t.job||current.get(t.job).revision===t.revision)&&(!pm55||current.get(t.job).maker===t.maker)))return
     adopt(z);batch49=null;chosen='';selection.clear();step=0;dirty=false;goingBack=false
     list()
     toast('排期、审核或授权已变化，已关闭旧填报页。请核对最新任务。',true)
   }catch(e){if(before===epoch||!ticket)toast(e.message,true)}
   finally{checking55=false}
 }

 const readable={taken:'该申请无法继续。已申请请用完整登录名查询，或联系审批人核对。',stale:'任务或授权已变化，请刷新核对。',denied:'账号或密码错误、登录尝试过多或账号已停用。请核对后稍候再试。',password:'请设置至少 10 位且不超过 72 字节的独立密码，建议同时使用字母、数字和符号。',unavailable:'服务暂不可用，请稍后重试。',limited:'操作过于频繁，请过几分钟再试。',invite:'邀请已过期、已用过或已撤销。已设置密码可直接登录，未激活请联系负责人。',already_pending:'此任务已有待审提交，请返回任务查看。',job_changed:'排期或授权已变更，请返回任务刷新后核对。',reason_required:'申请调期需要填写原因。',invalid:'请核对进度、工时和日期后重试。'}
 function toast(t='',bad=false){status.className=bad?'error':'';status.textContent=t;if(t)window.scrollTo(0,0)}

 // Keep identifiers, account information and form contents out of the URL and browser history.
 const selection=new Map()
 let originPage='list',originY=0,chosen='',dirty=false,kind='',serial=0,step=0,goingBack=false,sort26='start'
 const stateName=t=>t.last?.state||'todo'
 const layouts26=[['manage','管理优先'],['focus','焦点优先'],['cards','作品卡片优先']]
 const layoutKey26='vfx.ui.memberLayout26'
 let layout26='manage',pickDay26='',pickJob26=''
 try{const saved=localStorage.getItem(layoutKey26);if(layouts26.some(([k])=>k===saved))layout26=saved}catch{}
 const routeName=k=>k==='schedule66'?'基地甘特':k==='dispatch65'?'公司排期与分派':k==='members55'?'成员管理':k==='support54'?'工作台助手':k==='batch'?'批量填报':k==='updates'?'审核动态':pm55?'代理工作区':'我的任务'
 // Keep the navigation mounted during live list refreshes. Only changing
 // screens resets its desktop width. No menu preference leaves this tab.
 const rail=$('rail'),toggle=$('railToggle'),opener=$('menuOpen'),shade=$('railShade')
 const narrowScreen=window.matchMedia?.('(max-width:760px)')
 let compact=false,drawer=false
 const mobile=()=>narrowScreen?.matches??(window.innerWidth<=760)
 const tab=(name,key,short,path)=>'<button type="button" data-key="'+key+'" title="'+name+'" aria-label="'+name+'" data-short="'+short+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg><span>'+name+'</span></button>'
 function renderRail(){
   const small=mobile(),open=!!ticket&&small&&drawer
   const fx=$('fxSwitch23'),top=$('theme30')
   if(fx&&ticket&&fx.parentElement!==rail)rail.append(fx)
   if(fx&&!ticket&&fx.parentElement===rail)top.before(fx)
   if(ticket)document.body.dataset.rail=small?(open?'open':'closed'):(compact?'narrow':'wide')
   else delete document.body.dataset.rail
   rail.hidden=!ticket||small&&!open;shade.hidden=!open;opener.hidden=!ticket||!small
   document.querySelector('.bar').toggleAttribute('inert',open)
   document.querySelector('.sheet').toggleAttribute('inert',open)
   $('memberPane45')?.toggleAttribute('inert',open)
   opener.setAttribute('aria-expanded',String(open))
   toggle.title=small?'关闭侧栏':compact?'展开侧栏':'收起侧栏'
   toggle.setAttribute('aria-label',toggle.title)
   toggle.setAttribute('aria-expanded',String(small?open:!compact))
 }
 function closeDrawer(now=false){
   if(!drawer)return
   if(now!==true&&window.VfxLens45?.navigation(rail,shade,()=>closeDrawer(true)))return
   drawer=false;renderRail();opener.focus({preventScroll:true})
 }
 opener.onclick=()=>{
   if(!ticket||!mobile())return
   drawer=true;renderRail();window.VfxLens45?.navigation(rail,shade);toggle.focus({preventScroll:true})
 }
 toggle.onclick=()=>{if(mobile())closeDrawer();else{compact=!compact;renderRail()}}
 shade.onclick=closeDrawer
 nav.addEventListener('click',e=>{if(e.target.closest('[data-key]'))closeDrawer()})
 document.addEventListener('keydown',e=>{
   if(!drawer||$('fxPanel23')?.hidden===false)return
   if(e.key==='Escape'){e.preventDefault();closeDrawer()}
   if(e.key==='Tab'){
     const last=$('fxSwitch23')||nav.lastElementChild
     if(e.shiftKey&&document.activeElement===toggle){e.preventDefault();last.focus()}
     else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();toggle.focus()}
   }
 })
 const resizeRail=()=>{drawer=false;renderRail()}
 if(narrowScreen)narrowScreen.addEventListener?.('change',resizeRail)
 else window.addEventListener('resize',resizeRail)
 function updateRail(name,changed){
   if(changed||!ticket){compact=name==='list'||name==='batch';drawer=false}
   if(!ticket){nav.replaceChildren();$('account').replaceChildren()}
   else{
     if(!nav.firstElementChild){
       nav.innerHTML=tab(pm55?'代理工作区':'我的任务','list','任务','M3 3v18h18 M7 6h8v2H7z M11 12h9v2h-9z M7 17h7')+
         (pm55?tab('基地甘特','schedule66','甘特','M3 4h18v16H3z M3 8h18 M7 2v4 M17 2v4 M6 12h5 M10 16h8'):'')+
         (pm55?tab('公司排期与分派','dispatch65','分派','M3 4h9v3H3z M7 11h14v3H7z M4 18h10v3H4z'):'')+
         tab('审核动态','updates','审核','M9 5H6a2 2 0 0 0-2 2v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a2 2 0 0 0-2-2h-3 M9 3h6v4H9z M8 14l3 3 5-6')+
         (pm55?tab('成员管理','members55','成员','M15 20v-3a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v3 M9 3a4 4 0 1 0 0 8a4 4 0 0 0 0-8 M16 8h6 M19 5v6'):'')+
         tab('工作台助手','support54','问答','M20 3H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3v4l5-4h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z M7 8h10 M7 13h6')
       $('account').innerHTML='<span class="handle"></span>'+btn('退出','logout','','xbutton')
     }
     $('account').querySelector('.handle').textContent=user
     for(const button of nav.children){
       const current=button.dataset.key===(name==='detail'?originPage:name==='batch'?'list':name)
       button.classList.toggle('active',current)
       if(current)button.setAttribute('aria-current','page')
       else button.removeAttribute('aria-current')
     }
   }
   renderRail()
 }
 // Animate paint layers only. Buttons, approval state, labels and hit areas never move.
 const visual25=new Set()
 function stopVisual25(){
   for(const effect of visual25)effect.cancel?.()
   visual25.clear()
 }
 function animate25(node,frames,duration,delay=0){
   if(!node?.animate)return
   const effect=node.animate(frames,{duration,delay,easing:'cubic-bezier(.23,.82,.34,1)',fill:'backwards'})
   if(!effect)return
   visual25.add(effect)
   effect.onfinish=effect.oncancel=()=>visual25.delete(effect)
 }
 function drawVisual25(selected){
   stopVisual25()
   const html=document.documentElement,mode=html.dataset.fx23
   if(document.hidden||html.hasAttribute('data-reduce20')||!mode||mode==='quiet')return
   const bold=mode==='bold'
   const focus=selected||v.querySelector('.plan')
   const grow=[{transform:'scaleX(0)'},{transform:'scaleX(1)'}]
   if(focus){
     animate25(focus,[{boxShadow:'inset 3px 0 #008dd0, inset 0 0 0 2px #56cfffaa'},{boxShadow:'inset 3px 0 #52bbdc, inset 0 0 0 1px #56cfff24',offset:.64},{}],bold?460:290)
     animate25(focus.querySelector('.approved25'),grow,bold?610:320)
     return
   }
   const lines=v.querySelectorAll('.track25,.art i')
   let index=0
   for(const line of lines){
     const r=line.getBoundingClientRect()
     if(r.bottom<0)continue
     if(r.top>window.innerHeight||index>=32)break
     const at=Math.min(index++,8)*(bold?39:17)
     animate25(line,[{clipPath:'inset(0 99% 0 0 round 5px)'},{clipPath:'inset(0 0% 0 0 round 5px)'}],bold?520:320,at)
     animate25(line.querySelector('.approved25'),grow,bold?540:290,at+(bold?125:65))
     if(bold)animate25(line.querySelector('.shine25'),[{transform:'translateX(-100%)'},{transform:'translateX(100%)'}],580,at+85)
   }
 }
 window.addEventListener('vfx:motion25',stopVisual25)
 window.addEventListener('vfx:replay25',()=>drawVisual25())
// Keep the real list mounted while inspecting a task. The inspector, list,
 // scroll record and unsaved values belong to this signed-in view only.
 const lens45=window.VfxLens45,main45=v.parentElement,area45=main45.parentElement,bar45=document.querySelector('.bar')
 let panel45=null,scene45=null,origin45=null,scroll45=null,action45=null,clicked45=null
 const matching45=(base,key=chosen)=>[...base.querySelectorAll('[data-key="detail"],[data-open26]')].filter(x=>(x.dataset.ref||x.dataset.open26)===key)
 function lead45(){
   if(!scene45)return
   for(const n of scene45.querySelectorAll('[aria-controls="memberPane45"]')){
     n.removeAttribute('aria-controls');n.removeAttribute('aria-expanded')
   }
   origin45?.classList.remove('source45')
   const choices=matching45(scene45)
   const el=choices.includes(clicked45)?clicked45:choices.find(x=>x.matches('.job'))||choices[0]
   clicked45=null
   action45=el
   for(const n of choices){n.setAttribute('aria-expanded','true');n.setAttribute('aria-controls','memberPane45')}
   origin45=el?.closest('.item,.updateGroup26 .panel')||el
   origin45?.classList.add('source45')
   for(const item of scene45.querySelectorAll('.item'))item.classList.toggle('picked26',item===origin45)
   for(const n of scene45.querySelectorAll('button,select,input,summary,a')){
     if(n.matches('[data-key="detail"],[data-open26]')||n.inert)continue
     n.setAttribute('inert','')
   }
 }
 function align45(){
   if(!panel45||!origin45?.isConnected)return
   const a=origin45.getBoundingClientRect(),b=panel45.getBoundingClientRect()
   if(!a.height||!b.height)return
   const top=bar45.getBoundingClientRect().bottom+12
   const bottom=(b.left<a.right&&b.top>top?b.top:innerHeight)-14
   let delta=0
   if(a.top<top||a.height>bottom-top)delta=a.top-top
   else if(a.bottom>bottom)delta=a.bottom-bottom
   if(Math.abs(delta)>.5)window.scrollTo(0,Math.max(0,scrollY+delta))
 }
 function mount45(body){
   if(!panel45){
     scroll45={x:window.scrollX,y:originY}
     scene45=document.createElement('div');scene45.id='source45'
     while(v.firstChild)scene45.appendChild(v.firstChild)
     main45.append(scene45)
     panel45=document.createElement('aside');panel45.id='memberPane45'
     panel45.setAttribute('role','region');panel45.setAttribute('aria-label','任务详情与填报')
     area45.before(panel45)
     panel45.append(status,v)
   }
   v.innerHTML=body
   v.querySelector('h1')?.setAttribute('tabindex','-1')
   panel45.scrollTop=0
   lead45()
   lens45?.enter(panel45)
   requestAnimationFrame(()=>{if(panel45){align45();lens45?.follow()}})
 }
 function remove45(){
   if(!panel45)return
   lens45?.reset()
   main45.prepend(status,v);scene45.remove();panel45.remove()
   panel45=scene45=origin45=action45=clicked45=scroll45=null
 }
 function close45(done){
   const el=panel45,auth=epoch
   return !!el&&!!lens45?.exit(el,()=>{if(auth===epoch&&el===panel45&&page==='detail')done()})
 }
 function switch45(ref){
   const same=matching45(scene45,ref)
   if(!same.length||goingBack||ref===chosen||!allowReturn()){clicked45=null;return}
   if(originPage==='list')pickJob26=ref
   chosen=ref
   if(step)selection.set(step,{ref,from:originPage,y:originY,filter:kind})
   detail(ref)
 }
 document.addEventListener('click',ev=>{
   const b=ev.target.closest?.('[data-key=detail],[data-open26]')
   if(b&&!b.disabled&&ticket&&!busy){
     clicked45=b
     if(page==='detail'&&scene45?.contains(b)){
       ev.preventDefault();ev.stopImmediatePropagation()
       run(b,()=>switch45(b.dataset.ref||b.dataset.open26))
     }
   }
 },true)
 document.addEventListener('keydown',ev=>{
   if(ev.defaultPrevented||ev.key!=='Escape'||ev.isComposing||!ticket||busy||drawer||page!=='detail'||$('fxPanel23')?.hidden===false)return
   ev.preventDefault()
   exitTo(originPage)
 })
 window.addEventListener('resize',()=>{if(panel45)requestAnimationFrame(align45)})
 lens45?.attach(()=>{
   if(!ticket||page!=='detail'||!panel45||drawer||$('fxPanel23')?.hidden===false)return null
   return {panel:panel45,source:[origin45],key:chosen,view:scene45,top:bar45.getBoundingClientRect().bottom,
     dismiss49:()=>{if(!busy&&!goingBack)exitTo(originPage)},
     switch49:hit=>{
       if(!scene45?.contains(hit))return false
       const pick='[data-key=detail],[data-open26]'
       const el=hit.closest(pick)||hit.closest('.item,.updateGroup26 .panel')?.querySelector(pick)
       if(!el||el.disabled||(el.dataset.ref||el.dataset.open26)===chosen)return false
       if(!busy&&!goingBack)el.click()
       return true
     }}
 },[[$('rail'),{attributes:true,attributeFilter:['hidden']}],[document.body,{attributes:true,attributeFilter:['data-rail','data-view']}]])


 // This view only works from the member's authenticated job projection.
 let batch49=null,lastDay49=''
 const needs49=(t,today=day26())=>plan26(t)&&t.start<=today&&!t.report&&!['pending','approved','rejected'].includes(t.last?.state)
 const editable49=(t,today=day26())=>plan26(t)&&t.start<=today&&t.last?.state!=='pending'&&
   t.last?.state!=='rejected'&&(!t.report||t.report.progress<100)&&!(t.last?.state==='approved'&&!t.report)
 const matches49=(t,k)=>!k||(k==='catch49'?needs49(t):stateName(t)===k)
 const tag49=t=>needs49(t)?(t.end<day26()?'过期需补报':'需补报'):plan26(t)&&t.start>day26()?'未开始':t.report?'有实报':plan26(t)?'待填报':'待核对'
 function batchLink49(rows){
   const items=scoped55()
   const today=day26(),due=items.filter(t=>needs49(t,today)),n=rows.filter(t=>editable49(t,today)).length
   const late=due.filter(t=>t.end<today).length
   const filter=due.length||kind==='catch49'?'<button type="button" data-status26="catch49" aria-pressed="'+(kind==='catch49')+'" class="needLink49">需补报 '+due.length+(late?' · 过计划日 '+late:'')+'</button>':''
   return '<div class="batchLink49">'+filter+(n?btn('批量填报','batch49','','primary'):'')+'</div>'
 }
 function enterBatch49(){
   const today=day26(),rows=queue26().filter(t=>editable49(t,today))
   if(!rows.length){list();toast('当前筛选没有可以批量填报的任务。');return}
   const due=t=>needs49(t,today)?t.end<today?0:1:2
   rows.sort((a,b)=>due(a)-due(b)||a.end.localeCompare(b.end))
   batch49={epoch,user,y:scrollY,mode:'edit',message:'',waiting:false,stopped:false,
     rows:rows.map((t,i)=>({i,t,selected:false,progress:'',hours:'',note:'',status:'',error:'',due:due(t)}))}
   step=++serial;selection.clear()
   try{history.pushState({personalStep:step},'',location.pathname)}catch{step=0}
   paintBatch49()
 }
 function leaveBatch49(target='list'){
    const sy=batch49?.y??0
    batch49=null;step=0;goingBack=false;dirty=false
    if(target==='schedule66')return schedule66.open().catch(e=>toast(e.message,true))
    if(target==='dispatch65')return dispatch65.open().catch(e=>toast(e.message,true))
    if(target==='members55')return fetchMembers55().catch(e=>toast(e.message,true))
    if(target==='support54')return support54.open()
    if(target==='updates')updates()
    else{list();window.scrollTo(0,sy);v.querySelector('[data-key=batch49]')?.focus({preventScroll:true})}
    void load(target,true).catch(err=>{if(ticket&&page===target)toast(err.message,true)})
 }
 function returnBatch49(target){
    if(goingBack||!allowReturn())return
    if(history.state?.personalStep===step&&step){
       goingBack=target;history.back()
    }else leaveBatch49(target)
 }
 const raw49=r=>!!(r.progress!==''||r.hours!==''||r.note)
 const picked49=b=>b.rows.filter(r=>!r.status&&r.selected)
 const active49=b=>b===batch49&&b.epoch===epoch&&ticket&&page==='batch'&&b.user===user
 function value49(r){
   ensure(r.progress!==''&&r.hours!=='','进度和累计工时都要填写，没投入可明确填 0。')
   ensure(/^\d+$/.test(r.progress),'进度请填 0–100 的整数。')
   ensure(/^(?:\d+|\d*\.\d{1,2})$/.test(r.hours),'累计工时请填非负数，最多两位小数。')
   ensure(r.note.length<=1200&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(r.note),'请核对问题说明，不超过 1200 字。')
   return {...stats({progress:Number(r.progress),hours:Number(r.hours)}),note:r.note.trim()}
 }
 function paintBatch49(){
   const b=batch49
   if(!b||!ticket||epoch!==b.epoch)return
   const review=b.mode==='preview',finished=b.mode==='receipt',sending=b.mode==='sending'
   const active=b.rows.filter(x=>!x.status),picked=picked49(b),gaps=active.filter(x=>x.due<2)
   const rowHtml=r=>{
      const t=r.t,title=esc(t.title),before=t.report?info(t.report):'暂无已批'
      const reason=r.due===0?'过计划日 · 需补报':r.due===1?'需补报':'可更新'
      const top='<span><b>'+title+'</b><small>'+esc(t.start)+' 至 '+esc(t.end)+'</small></span>'
      if(!review&&!sending)return `<div class="batchRow49" data-idx49="${r.i}" data-selected49="${r.selected}">
       <label class="batchName49"><input type="checkbox" aria-label="选择 ${title}" data-field49="selected" ${r.selected?'checked':''}>${top}</label>
       <div class="batchBefore49"><strong data-due49="${r.due}">${reason}</strong><small>${before}</small></div>
       <label><span>进度 %</span><input type="text" inputmode="numeric" data-field49="progress" aria-label="${title} 进度百分比" maxlength="3" autocomplete="off" placeholder="0–100" value="${esc(r.progress)}"></label>
       <label><span>累计工时 h</span><input type="text" inputmode="decimal" data-field49="hours" aria-label="${title} 累计实际工时" maxlength="7" autocomplete="off" placeholder="小时" value="${esc(r.hours)}"></label>
       <label class="batchNote49"><span>问题说明</span><textarea aria-label="${title} 问题说明" data-field49="note" rows="1" maxlength="1200" autocomplete="off" placeholder="选填">${esc(r.note)}</textarea></label>
       <small class="batchErr49" role="alert" ${r.error?'':'hidden'}>${esc(r.error)}</small></div>`
      const less=t.report&&(Number(r.progress)<t.report.progress||Number(r.hours)<t.report.hours)
      return `<div class="batchCompare49" data-idx49="${r.i}">${top}
       <div><small>上次已批</small>${before}</div>
       <div><small>本次累计</small><b>${Number(r.progress)}%　${Number(r.hours)} h</b>${less?'<small class="batchWarn49">比已批值低，请确认</small>':Number(r.progress)===100?'<small>仍需验收</small>':''}</div>
       <div class="batchText49">${esc(r.note.trim())||'—'}</div></div>`
   }
   const result=b.rows.filter(r=>r.status)
   const receipt=result.map(r=>`<div class="batchResult49" data-state49="${r.status}">
    <span>${r.t?esc(r.t.title):'此项已不可见'}${r.status==='sent'?'<small>'+esc(r.progress)+'%　'+esc(r.hours)+' h</small>':''}</span>
    <strong>${esc(r.message)}</strong></div>`).join('')
   const marks=finished?'<div class="batchRoll49" role="status">'+esc(b.message)+'</div>':''
   const total=picked.reduce((n,r)=>n+(Number.isFinite(+r.hours)?Math.round(+r.hours*100):0),0)/100
   const title=finished?'批量填报回执':sending?'正在逐段提交':review?'提交前核对':'批量填报'
   const sub=finished?'负责人逐段审核，通过后更新进度和工时。':review||sending?'每段单独审核。工时按累计值替换，日期不变，进度 100% 仍需验收。':'填入内容即选中。请按每段累计工时填写，退回修改和调期请进单条详情。'
   const toolbar=`<div class="batchTools49">
    <label class="all49"><input type="checkbox" id="batchAll49">全选 ${active.length} 段</label>
    ${gaps.length?'<button type="button" class="bare" data-key="chooseGaps49">只选需补报 '+gaps.length+' 段</button>':''}
    <div class="batchQuick49">
    <label><span>统一进度 %</span><input type="text" id="batchProgress49" maxlength="3" inputmode="numeric" placeholder="选填" autocomplete="off"></label>
    <label><span>每段累计 h</span><input type="text" id="batchHours49" maxlength="7" inputmode="decimal" placeholder="选填" autocomplete="off"></label>
    <button type="button" data-key="apply49">应用到已选</button></div></div>`
   const buttons=finished?
      (b.waiting?btn('重新核对回执','recheck49','','primary'):'')+
      (!b.waiting&&active.length?btn('继续填写 '+active.length+' 段','edit49','','primary'):'')+btn('审核动态','updates')+btn('返回任务','list'):
      sending?'<small id="progress49" aria-live="polite">正在核对最新授权…</small><button type="button" id="stop49">停止后续提交</button>':
      review?btn('返回修改','edit49')+btn('确认提交 '+picked.length+' 段','commit49','','primary'):btn('核对已选','preview49','','primary')
   const headline=!sending?'<div class="trail">'+btn(pm55?'← 返回代理工作区':'← 返回我的任务','list','','bare')+'</div>':''
   const left=review?'已选 '+picked.length+' 段 · 所选累计工时 '+total+' h':''
   show('batch',headline+lead(title,(pm55?'代填人　'+user+'　·　工时归各分段制作人。':'')+sub)+'<section class="panel batch49">'+marks+
      (finished?receipt:(review||sending?'':toolbar)+'<div id="batchGrid49">'+(review||sending?picked:active).map(rowHtml).join('')+'</div>')+
      '<div class="batchFoot49"><span id="count49" aria-live="polite">'+left+'</span><div>'+buttons+'</div></div></section>')
   if(sending)$('stop49').onclick=()=>{b.stopped=true;$('stop49').disabled=true;$('stop49').textContent='等待当前回执…'}
   if(!review&&!sending&&!finished){
      const grid=$('batchGrid49')
      grid.oninput=ev=>{
        const t=ev.target,row=t.closest('[data-idx49]'),key=t.dataset.field49
        if(!row||!key)return
        const r=b.rows[+row.dataset.idx49]
        if(key==='selected')r.selected=t.checked
        else{r[key]=t.value;r.selected=true}
        r.error='';row.querySelector('.batchErr49').hidden=true
        summary49(b)
      }
      $('batchAll49').onchange=()=>{for(const r of active)r.selected=$('batchAll49').checked;summary49(b)}
   }
   summary49(b)
   v.querySelector('h1')?.focus({preventScroll:true})
 }
 function summary49(b){
    const chosen=picked49(b),n=chosen.length
    dirty=b.rows.some(r=>(!r.status||r.status==='unknown')&&raw49(r))
    if(b.mode!=='edit')return
    const active=b.rows.filter(x=>!x.status)
    const all=$('batchAll49')
    all.checked=n===active.length
    all.indeterminate=n>0&&n<active.length
    const ready=chosen.filter(r=>{try{value49(r);return true}catch{return false}})
    $('count49').textContent='已选 '+n+' 段 · 已填齐 '+ready.length+' 段'+(ready.length===n&&n?' · 累计 '+ready.reduce((a,r)=>a+Math.round(r.hours*100),0)/100+' h':'')
    v.querySelector('[data-key=preview49]').disabled=!n
    v.querySelector('[data-key=apply49]').disabled=!n
    for(const el of v.querySelectorAll('[data-idx49]')){
       const r=b.rows[Number(el.dataset.idx49)]
       el.dataset.selected49=String(r.selected)
       el.querySelector('[data-field49=selected]').checked=r.selected
    }
 }
 function applyBatch49(){
   const b=batch49,rows=picked49(b)
   const p=$('batchProgress49').value.trim(),h=$('batchHours49').value.trim()
   ensure(rows.length,'请先选择任务。')
   ensure(p||h,'请填写统一进度或每段累计工时。')
   value49({progress:p||'0',hours:h||'0',note:''})
   if(rows.some(r=>(p&&r.progress!==''&&r.progress!==p)||(h&&r.hours!==''&&r.hours!==h))&&!confirm('所选任务已填有不同数值。确认替换本次填写的对应字段？'))return
   for(const r of rows){
     const el=v.querySelector('[data-idx49="'+r.i+'"]')
     for(const [key,value] of [['progress',p],['hours',h]])if(value){r[key]=value;el.querySelector('[data-field49="'+key+'"]').value=value}
     r.error='';el.querySelector('.batchErr49').hidden=true
   }
   $('batchProgress49').value='';$('batchHours49').value=''
   summary49(b)
 }
 function previewBatch49(){
    const b=batch49,rows=picked49(b)
    ensure(rows.length,'请先选择任务。')
    let first
    for(const r of b.rows.filter(x=>!x.status)){
       r.error=''
       if(r.selected)try{value49(r)}catch(err){r.error=err.message}
       const row=v.querySelector('[data-idx49="'+r.i+'"]'),label=row.querySelector('.batchErr49')
       label.textContent=r.error;label.hidden=!r.error
       if(r.error&&!first)first=row
    }
    if(first){first.querySelector('[data-field49=progress]').focus();first.scrollIntoView?.({block:'center'});return}
    b.mode='preview';paintBatch49()
 }

 // A batch is a sequence of ordinary member submissions, never an approval.
 // Require the same account, task, schedule revision and last receipt before each write.
 const previous49=t=>JSON.stringify([t.job,t.title,t.revision,t.start,t.end,
   t.report?.progress,t.report?.hours,t.last?.id,t.last?.state,t.last?.submitted,t.last?.decided,
   t.last?.start,t.last?.end,t.last?.progress,t.last?.hours,t.last?.note])
 function received49(r,current){
   const l=current?.last
   if(!r.t||!current||r.t.job!==current.job||!l||!mine55(l)||!['pending','approved','rejected'].includes(l.state))return false
   if(l.id&&r.t.last?.id===l.id)return false
   const z=value49(r)
   return l.progress===z.progress&&l.hours===z.hours&&(l.note||'').trim()===z.note&&l.start===r.t.start&&l.end===r.t.end
 }
 function syncBatch49(b,z){
    if(!active49(b))return false
    if(z?.user&&z.user!==b.user){reset();throw Error('登录状态已变化，请重新登录。')}
    ensure(z?.user===b.user&&Array.isArray(z.items)&&z.items.every(x=>x&&x.job)&&
      new Set(z.items.map(x=>x.job)).size===z.items.length,'未取得完整的任务回执，请重新核对。')
    adopt(z)
    const map=new Map(items.map(t=>[t.job,t]))
    for(const r of b.rows){
       if(!r.t)continue
       const current=map.get(r.t.job)
       if(!current){
          Object.assign(r,{t:null,progress:'',hours:'',note:'',selected:false,status:'hidden',message:'任务已移出，未确认结果'})
          const old=v.querySelector('[data-idx49="'+r.i+'"]')
          if(old)old.replaceChildren()
          continue
       }
       if((r.status==='unknown'||r.status==='sent')&&received49(r,current)){
          r.selected=false;r.status='sent'
          r.message=({pending:'已提交 · 待审核',approved:'已通过',rejected:'已退回 · 请到详情修改'})[current.last.state]
          continue
       }
       if(!['','unknown'].includes(r.status))continue
       if(current.last?.state==='pending'){
          r.status='conflict';r.message='已有待审核记录，已跳过'
       }else if(!editable49(current)||previous49(current)!==previous49(r.t)){
          r.status='conflict';r.message='任务或回执已变化，请从我的任务重新核对'
       }else if(r.status==='unknown'){
          r.status='';r.message='未查到新回执，可重新核对后提交'
       }
       if(r.status==='conflict'){r.selected=false;r.note='';r.progress='';r.hours='';r.t=current}
    }
    return true
 }
 async function commitBatch49(checkOnly=false){
   const b=batch49
   if(!b||!active49(b)||b.mode!==(checkOnly?'receipt':'preview'))return
   const selected=picked49(b)
   if(!checkOnly){
      ensure(selected.length,'请先核对要提交的任务。')
      selected.forEach(value49)
   }
   const epochAt=b.epoch
   b.stopped=false;b.mode='sending';paintBatch49()
   let extra='',sent=0
   try{
     if(Date.now()>=expires){reset();throw Error('登录时间已到，请重新登录。')}
     if(!syncBatch49(b,await remote({op:'list',ticket})))return
     if(!checkOnly){
        for(const r of selected){
           if(!active49(b)||b.stopped)break
           if(r.status||!r.t)continue
           if(Date.now()>=expires){reset();throw Error('登录时间已到，请重新登录。')}
           const t=r.t
           const current=items.find(x=>x.job===t.job)
           if(!current||previous49(current)!==previous49(t)||!editable49(current)){
             r.status='conflict';r.message='任务已变化，请重新核对';continue
           }
           const body={op:'submit',ticket,job:t.job,revision:t.revision,...value49(r),start:t.start,end:t.end}
           $('progress49').textContent='正在提交 '+(++sent)+' / '+selected.length
           r.status='unknown';r.message='尚未核实回执，请重新核对'
           try{
             const z=await remote(body)
             if(!syncBatch49(b,z))return
             if(!r.status)throw Error('未收到对应回执。')
           }catch(err){
             if(!active49(b))return
             r.status='unknown';r.message='尚未核实回执，请重新核对'
             try{
               if(!syncBatch49(b,await remote({op:'list',ticket})))return
             }catch{
               if(!active49(b))return
               extra='连接中断。先核对回执，已确认的分段不会重发。';break
             }
             if(!r.status){
               extra='提交中断。未确认提交的内容已保留，请核对后继续。'
               r.error=err.message;break
             }
           }
        }
     }
     if(b.stopped)extra='已停止后续提交。'
   }catch(err){
      if(!active49(b)){if(epoch===epochAt+1&&!ticket)toast('登录已失效或访问已被收回，请重新登录。',true);return}
      extra=err.message
   }finally{
     if(active49(b)){
       const count=x=>b.rows.filter(r=>r.status===x).length
       b.waiting=!!count('unknown')
       b.mode='receipt'
       b.message=['已核对提交 '+count('sent')+' 段',count('conflict')+count('hidden')?'已跳过或变更 '+(count('conflict')+count('hidden'))+' 段':'',
         b.waiting?'待查回执 '+count('unknown')+' 段':'',picked49(b).length?'选中未提交 '+picked49(b).length+' 段':'',extra].filter(Boolean).join(' · ')
       paintBatch49()
     }else if(!ticket&&epoch===epochAt+1)toast('登录已失效或访问已被收回，请重新登录。',true)
   }
 }
 const batchActions49={
    batch49:enterBatch49,
    chooseGaps49:()=>{for(const r of batch49.rows)if(!r.status)r.selected=r.due<2;summary49(batch49)},
    apply49:applyBatch49,preview49:previewBatch49,edit49:()=>{if(batch49&&!batch49.waiting){batch49.mode='edit';paintBatch49()}},
    commit49:()=>commitBatch49(),recheck49:()=>commitBatch49(true)
 }
 document.addEventListener('keydown',ev=>{
   if(page==='batch'&&ev.key==='Escape'&&!ev.defaultPrevented&&!ev.isComposing&&!busy&&!drawer&&$('fxPanel23')?.hidden!==false){
     ev.preventDefault()
     if(batch49.mode==='preview')batchActions49.edit49()
     else returnBatch49('list')
   }
 })

 // One signed-in support surface. No message, selected job, id or nonce is stored outside this tab.
 const support54=(()=>{
   const endpoint=api.replace(/vfx-partner$/,'vfx-support')
   const states={private:'仅自己可见',open:'等待回复',replied:'负责人已回复',resolved:'已解决'}
   const roles={member:'我',guide:'工作台助手',owner:'负责人'}
   const suggestions=['累计工时怎么填？','看不到任务怎么办？','如何申请调期？']
   const messages={
     sensitive:'请移除网址、密码、激活码等信息，再发送。',
     invalid:'请核对内容和关联分段，再发送。',limited:'操作比较频繁，请稍后再试。',
     stale:'对话有更新。请先刷新并核对内容，再继续。',
     job_changed:'分段或授权有变化。请刷新并重新选择，也可不关联分段。',
     denied:'当前无权查看这条对话。请刷新后重试。'
   }
   let session=0,request=0,thread=null,preview=null,retry=null,rows=null
   const live=s=>s===session&&ticket&&page==='support54'
   function badge(n){
     const button=nav.querySelector('[data-key=support54]')
     const label='工作台助手'+(n?'，'+n+' 条新消息':'')
     for(const el of [opener,button])if(el)el.toggleAttribute('data-unread54',n>0)
     opener.setAttribute('aria-label',n?'打开侧栏，有新消息':'打开侧栏')
     if(button){button.title=label;button.setAttribute('aria-label',label)}
   }
   function clear(){
     leave82();session++;request++;thread=preview=retry=rows=null
     if(!ticket)badge(0)
   }
   async function call(data){
     const auth=epoch
     if(!ticket||endpoint===api)throw Error('问答服务暂时不可用。')
     let r,z
     try{
       r=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
         headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(22000),body:JSON.stringify({...data,ticket})})
       z=await r.json()
     }catch{throw Error('连接中断，请检查网络。')}
     if(auth!==epoch||!ticket)throw Error('登录状态已更新。')
     if(data.op!=='unread'&&z?.error==='denied'&&(r.status===401||data.op==='list')){
       reset();toast('登录已失效或访问已被收回，请重新登录。',true)
       throw Error('登录状态已更新。')
     }
     if(!r.ok||!z||z.error){
       const code=z?.error
       throw Object.assign(Error(Object.hasOwn(messages,code)?messages[code]:'问答服务暂不可用，请稍后再试。'),{code})
     }
     return z
   }
   const time=at=>at&&Number.isFinite(Date.parse(at))?new Date(at).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}):''
   const current=()=>rows?.find(r=>r.id===thread?.id)
   function historyList(){
     const zone=$('history54')
     if(!zone)return
     const n=rows?.filter(r=>r.unread).length||0
     $('count54').textContent=n?n+' 条新消息':rows?'共 '+rows.length+' 条':''
     $('jump54').textContent=n?'新消息 '+n:'查看记录'
     const markup=!rows?'<small class="none54">正在读取…</small>':!rows.length?'<small class="none54">还没有对话。提问后可在这里查看答复或继续联系。</small>':
       rows.map(r=>'<button type="button" data-key="thread54" data-ref="'+esc(r.id)+'"'+(thread?.id===r.id?' aria-current="true"':'')+'>'+
         '<b>'+(r.unread?'<i>新</i>':'')+esc(r.preview)+'</b><small><span>'+esc(states[r.state])+'</span><time>'+time(r.updated)+'</time></small></button>').join('')
     if(zone.innerHTML!==markup){
       const focus=zone.contains(document.activeElement)&&document.activeElement.dataset.ref
       zone.innerHTML=markup
       if(focus)Array.from(zone.children).find(el=>el.dataset.ref===focus)?.focus({preventScroll:true})
     }
     $('changed54').hidden=!thread||!rows||current()?.rev===thread.rev
   }
   function forget(id){
     if(rows)rows=rows.filter(item=>item.id!==id)
     if(thread?.id===id){
       thread=preview=retry=null
       draw()
       notice('这条对话已不可用。可刷新记录，或新建不关联分段的提问。',true)
     }else historyList()
   }
   function notice(text='',bad=false){
     const el=$('status54')
     if(el){el.textContent=text;el.classList.toggle('warn',bad)}
   }
   async function tick(){
     if(page==='support54')void recommend82()
     const stamp=++request
     try{
       const full=page==='support54'
       const z=await call({op:full?'list':'unread'})
       if(stamp!==request)return
       if(!full){badge(Number(z.unread)||0);return}
       if(!Array.isArray(z.threads))throw Error('暂时无法读取对话。')
       badge(Number(z.unread)||0)
       if(page==='support54'){
         rows=z.threads
         if(thread&&!current())forget(thread.id)
         else historyList()
       }
     }catch(e){
       if(stamp!==request||page!=='support54')return
       if(!rows)$('history54').innerHTML='<small class="none54">未能读取记录，请点刷新重试。</small>'
       if(!$('status54')?.textContent)notice(e.message,true)
     }
   }
   function open(){
     clear()
     selection.clear()
     show('support54',lead('工作台助手','查操作指南，或单独联系负责人。这里的消息不会变更排期或审核结果。',
       '<div class="tools54"><button type="button" data-key="jump54" id="jump54">查看记录</button>'+btn('刷新','refresh54')+btn('新提问','new54')+'</div>')+
       '<section class="presets82" id="presets82" aria-label="操作引导">正在读取可用引导…</section>'+
       '<div id="support54"><aside class="panel past54"><div class="row"><h2 tabindex="-1" id="past54">我的对话</h2><small id="count54"></small></div><div id="history54"></div></aside>'+
       '<section class="panel chat54"><div id="changed54" role="status" hidden>对话有更新，请刷新后核对。</div><div id="main54"></div><div role="status" id="status54"></div></section></div>')
     draw();void tick()
   }
   function renderMessages(t){
     return '<div class="log54" role="log" aria-label="对话内容">'+t.messages.map(m=>
       '<div data-role54="'+esc(m.role)+'"><small><b>'+esc(roles[m.role])+'</b><time>'+time(m.at)+'</time></small><p dir="auto">'+esc(m.text)+'</p></div>'
     ).join('')+'</div>'
   }
   const buttons=body=>'<div class="tools54 end54">'+body+'</div>'
   const context=t=>'<small class="context54">'+(t?'关联分段 · '+esc(t):'未关联分段')+'</small>'
   function composer(){
     const fresh=!thread
     return (fresh?'<div class="suggest54">'+suggestions.map((q,i)=>btn(q,'suggest54',i)).join('')+'</div>':'')+
       '<label for="text54">'+(fresh?'你的问题':'继续追问')+'</label>'+
       '<textarea id="text54" rows="'+(fresh?4:3)+'" autocomplete="off" maxlength="1000" aria-describedby="hint54" placeholder="'+(fresh?'描述你遇到的问题，也可以提出建议':'写下要发给负责人的补充内容')+'"></textarea>'+
       '<small id="hint54">请勿填写密码、激活码、网址、个人信息或项目机密。</small>'+
       (fresh?(pm55?'<small id="pmHelp55">此对话仅使用你的 PM 账号。添加成员请到「成员管理」，请勿将申请码或成员隐私发到这里。</small>':'<label for="job54">关联分段 <small>选填</small></label><select id="job54"><option value="">不关联分段</option>'+
         items.filter(t=>!t.sync74).map(t=>'<option value="'+esc(t.job)+'">'+esc(t.title)+' · '+esc(t.start)+' 至 '+esc(t.end)+'</option>').join('')+'</select>')+
         buttons(btn('直接联系负责人','contact54')+btn('提问','ask54','','primary')):
         buttons(btn('预览追问','follow54','','primary')))
   }
   function draw(focus=false){
     const el=$('main54')
     const privateMode=thread?.state==='private'
     const p=preview
     const isShare=p?.op==='share'
     const title=p?'确认发给负责人':thread?states[thread.state]:'工作台使用答疑'
     const header='<h2 tabindex="-1">'+esc(title)+'</h2>'
     const privacy='<small class="privacy54">助手根据操作指南答疑。提问保存在你的账号中，只有确认转交后，负责人才能看到。</small>'
     const shared=thread?context(thread.title)+renderMessages(thread):''
     if(p){
       el.innerHTML=header+'<small class="privacy54">'+(isShare?'以下完整问答、账号和关联分段将发给负责人。':thread?'追问将添加到这条对话，负责人可查看。':'以下内容、账号和关联分段将发给负责人。')+'其他成员看不到。确认后无法撤回。</small>'+
         '<small class="context54">发送账号 · '+esc(user)+'</small>'+
         (isShare?shared:context(thread?.title||items.find(t=>t.job===p.job)?.title)+'<p class="out54" dir="auto">'+esc(p.text)+'</p>')+
         buttons(btn(isShare?'取消':'返回修改','cancel54')+btn(isShare?'确认转交':'确认发送','send54','','primary'))
     }else if(thread){
       el.innerHTML=header+shared+(privateMode?'<small class="privacy54">仍需帮助？可将本条完整问答转交给负责人，发送前可预览。</small>'+
         buttons(btn('转交负责人','share54','','primary')):'<small class="privacy54">'+(thread.state==='resolved'?'发送追问会重新打开对话。':'仅你和负责人可见。')+'</small>'+composer())
     }else el.innerHTML=header+privacy+composer()
     const input=$('text54'),select=$('job54')
     const log=el.querySelector('.log54')
     if(log&&!p)log.scrollTop=log.scrollHeight
     const change=()=>{dirty=!!(input.value||select?.value)}
     if(input)input.oninput=change
     if(select)select.onchange=change
     dirty=!!p
     notice()
     historyList()
     if(focus){
       const h=el.querySelector('h2')
       h.focus({preventScroll:true});h.scrollIntoView?.({block:'nearest'})
     }
   }
   function form(op){
     const data={op}
     if(thread)Object.assign(data,{id:thread.id,rev:thread.rev})
     if(op!=='share'){
       data.text=$('text54').value.trim()
       if(!data.text||data.text.length>1000){notice('请输入 1 到 1000 个字符。',true);$('text54').focus();return}
     }
     if(!pm55&&!thread&&$('job54').value)data.job=$('job54').value
     return data
   }
   function previewSend(op){
     const data=form(op)
     if(data){preview=data;draw(true)}
   }
   function cancel(){
     const old=preview;preview=null;draw()
     if(old.text){
       $('text54').value=old.text
       if(old.job)$('job54').value=old.job
       dirty=true;$('text54').focus()
     }else v.querySelector('[data-key=share54]')?.focus()
   }
   function adoptThread(t,focus=true){
     ensure(t?.id&&Array.isArray(t.messages)&&Object.hasOwn(states,t.state),'没有收到完整的对话，请刷新后核对。')
     request++
     thread=t;preview=retry=null
     rows=[thread,...(rows||[]).filter(r=>r.id!==t.id)]
     draw(focus)
   }
   async function readThread(id,refresh=false){
     if(!refresh&&!allowReturn())return
     request++
     const s=session,draft=refresh&&($('text54')?.value||preview?.text)
     const priorRev=thread?.rev,attempt=refresh&&retry
     const field=$('text54')
     if(field)field.disabled=true
     try{
       notice('正在读取…')
       const {thread:t}=await call({op:'get',id})
       if(!live(s))return
       adoptThread(t,!refresh)
       if(attempt&&priorRev===t.rev)retry=attempt
       if(draft&&$('text54')){
         const member=t.messages.filter(m=>m.role==='member').at(-1)
         if(attempt&&priorRev!==t.rev&&member?.text===draft.trim()){
           notice('最新对话里已有相同内容，请核对后再继续。')
         }else{$('text54').value=draft;dirty=true;notice('已保留草稿，请核对最新对话。')}
       }
       if(t.unread)await call({op:'seen',id:t.id,rev:t.rev})
     }catch(e){
       if(live(s)){
         if(e.code==='denied'||e.code==='stale')forget(id)
         else notice(e.message,true)
       }
     }finally{if(field)field.disabled=false}
     if(live(s))await tick()
   }
   async function send(data){
     if(!data)return
     request++
     const s=session
     const key=JSON.stringify(data)
     if(retry?.key!==key)retry={key,nonce:crypto.randomUUID()}
     const field=$('text54'),job=$('job54')
     if(field)field.disabled=true
     if(job)job.disabled=true
     notice(data.op==='ask'?'正在查找答案…':'正在发送…')
     try{
       const result=await call({...data,nonce:retry.nonce})
       if(!live(s))return
       adoptThread(result.thread)
       notice(data.op==='ask'?'已保存到我的对话，尚未共享。':'已发给负责人，可在我的对话中查看进展。')
       void tick()
     }catch(e){
       if(!live(s))return
       if(data.id&&['denied','job_changed','stale'].includes(e.code))void tick()
       notice(e.message+(!e.code||e.code==='unavailable'?' 结果待确认，可用原内容重试，或刷新记录核对。':''),true)
     }finally{
       if(field)field.disabled=false
       if(job)job.disabled=false
     }
   }
   async function refresh(){
     if(thread)return readThread(thread.id,true)
     const s=session
     notice()
     await tick()
     if(!live(s))return
     if(preview)cancel()
     try{
       const z=await remote({op:'list',ticket})
       if(!live(s))return
       adopt(z)
       if(pm55)return
       const old=$('job54'),job=old.value,next=document.createElement('select')
       next.innerHTML='<option value="">不关联分段</option>'
       for(const t of items)next.add(new Option(t.title+' · '+t.start+' 至 '+t.end,t.job))
       old.replaceChildren(...next.children)
       old.value=job
       if(job&&!old.value){old.value='';notice('原分段已不可用，已取消关联。请重新核对。',true)}
       dirty=!!(old.value||$('text54').value)
     }catch(e){if(live(s))notice('分段列表未更新，请稍后重试。',true)}
   }
   return {clear,open,tick,actions:{
     support54:()=>exitTo('support54'),
     jump54:()=>{$('past54').focus();$('past54').scrollIntoView?.({block:'start'})},
     thread54:id=>readThread(id),
     new54:()=>{if(allowReturn()){thread=preview=retry=null;draw();$('text54').focus()}},
     suggest54:i=>{const n=$('text54');if(n.value&&!allowReturn())return;n.value=suggestions[i];n.focus();dirty=true},
     ask54:()=>send(form('ask')),contact54:()=>previewSend('contact'),share54:()=>previewSend('share'),
     follow54:()=>previewSend('follow'),cancel54:cancel,send54:()=>send(preview),refresh54:refresh
   }}
 })()

 function show(name,body){
   if(!ticket||page==="support54"&&name!==page)support54.clear()
   if(!ticket||page==='members55'&&name!==page)clearMembers55()
   if(!ticket||page==='dispatch65'&&name!==page)dispatch65.clear()
   if(!ticket||page==='schedule66'&&name!==page)schedule66.clear()
   const changed=page!==name
   const fromPane=page==='detail'
   page=name;toast();dirty=false
   if(name==='detail')mount45(body)
   else{remove45();v.innerHTML=body;window.scrollTo(0,0)}
   if(!ticket){batch49=null;selection.clear();step=0;chosen='';kind='';originPage='list';goingBack=false;sort26='start';pickDay26='';pickJob26=''}
   updateRail(name,changed&&name!=='detail'&&(!fromPane||name!==originPage))
   document.body.dataset.view=name
   document.title=(name==='login'?'登录':name==='detail'?'任务详情':routeName(name))+' · VFX 个人工作台 v10.45.0'
   document.getElementById('brand').disabled=!ticket
   const form=$('report')
   if(form){
     const update=()=>{$('effort26').textContent=delta26(find(form.dataset.job),form.elements.hours.valueAsNumber)}
     update()
     form.addEventListener('input',()=>{dirty=true;update()})
   }
   if(name==='detail')v.querySelector('h1')?.focus({preventScroll:true})
   if(name==='detail'||(changed&&name==='list'&&!chosen))drawVisual25()
   else stopVisual25()
 }
 function allowReturn(){return !dirty||confirm(page==='schedule66'?'放弃未提交的排期调整？':page==='dispatch65'?'放弃尚未提交的分派修改？':page==='members55'?'离开将放弃尚未提交的姓名或处理原因。确定离开？':page==='support54'?'还有未发送的内容，确定放弃？':'填报内容还未提交。确定放弃修改并离开？')}
 function leaveDetail(target=originPage,now=false){
   if(!now&&close45(()=>leaveDetail(target,true))){goingBack=target;return}
   const ax=scene45?matching45(scene45).indexOf(action45):-1
   const where=scroll45
   dirty=false
   if(target==='schedule66'){chosen='';step=0;goingBack=false;return schedule66.open().catch(e=>toast(e.message,true))}
   if(target==='dispatch65'){chosen='';step=0;goingBack=false;return dispatch65.open().catch(e=>toast(e.message,true))}
   if(target==='members55'){chosen='';step=0;goingBack=false;return fetchMembers55().catch(e=>toast(e.message,true))}
   if(target==='support54'){chosen='';step=0;goingBack=false;return support54.open()}
   if(target==='updates')updates();else list()
   if(target===originPage)window.scrollTo(where?.x||0,where?.y??originY)
   const actions=matching45(v)
   const match=actions[ax]||actions.find(x=>x.matches('.job'))||actions[0]
   if(match&&target===originPage){
     match.focus({preventScroll:true})
     drawVisual25(match.closest('.item,.panel'))
   }
   chosen='';step=0;goingBack=false
 }
 function exitTo(target){
   if(page==='batch')return returnBatch49(target)
   if(page!=='detail'){
     if(page==='members55'&&target!==page&&!allowReturn())return
     if(page==='support54'&&(target===page||!allowReturn()))return
     if(page==='dispatch65'&&!allowReturn())return
     if(page==='schedule66'&&!allowReturn())return
     if(target==='schedule66')return schedule66.open()
     if(target==='dispatch65')return dispatch65.open()
     if(target==='members55')return fetchMembers55()
     if(target==='support54')return support54.open()
     return load(target)
   }
   if(goingBack||!allowReturn())return
   if(history.state?.personalStep===step&&step){
     goingBack=target;history.back();return
   }
   leaveDetail(target)
 }
 function openTask(ref){
   find(ref)
   if(page==='list')pickJob26=ref
   originPage=page==='updates'?'updates':'list';originY=window.scrollY;chosen=ref;step=++serial
   try{
     history.pushState({personalStep:step},'',location.pathname)
     selection.clear();selection.set(step,{ref,from:originPage,y:originY,filter:kind})
   }catch{step=0}
   detail(ref)
 }
 window.addEventListener('popstate',()=>{
   if(!ticket)return
   if(history.state?.personalStep===step&&step){
     if(goingBack&&panel45?.hasAttribute('data-closing45')){goingBack=false;lens45?.enter(panel45)}
     return
   }
   if(page==='batch'){
     if(busy||!goingBack&&!allowReturn()){
       try{history.pushState({personalStep:step},'',location.pathname)}catch{step=0}
       return
     }
     leaveBatch49(goingBack||'list')
     return
   }
   if(page==='detail'){
     if(busy||!goingBack&&!allowReturn()){
       try{history.pushState({personalStep:step},'',location.pathname)}catch{step=0}
       return
     }
     leaveDetail(goingBack||originPage)
   }else if(history.state?.personalStep){
     const request=selection.get(history.state.personalStep)
     if(!busy&&request&&items.some(t=>t.job===request.ref)){
       originPage=request.from;originY=request.y;kind=request.filter
       step=history.state.personalStep;chosen=request.ref
       detail(chosen)
     }else history.replaceState(null,'',location.pathname)
   }
 })
 window.addEventListener('beforeunload',e=>{if(dirty||busy&&(page==='detail'||page==='batch')){e.preventDefault();e.returnValue=''}})
 async function remote(body){
   const endpoint=['activate','logout'].includes(body.op)?api:access55
   if(body.op==='submit')body={...body,nonce:nonce55(body)}
   const revision=epoch
   let res,obj
   try{
    res=await fetch(endpoint,{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(22000)})
    obj=await res.json()
   }catch{throw Error(body.op==='register'?'未确认是否送达。请先用申请账号登录查询，或原样重试。':'连接中断，请检查网络。若刚提交，请先刷新当前页面核对结果。')}
   ensure(revision===epoch,'登录状态已变化，请重新登录。')
   if((res.status===401||res.status===403||obj?.error==='denied')&&ticket){reset();throw Error('登录已失效或访问已被收回，请重新登录。')}
   if(body.op==='collab79'&&!res.ok)throw Object.assign(Error(obj.error==='taken'?'已有同名任务，请从我的任务填报或更换标题。':obj.error==='limited'?'视频空间或当前上传数已达上限。':obj.error==='bad_input'||obj.error==='invalid'?'请检查所填内容及日期。':'操作未完成，记录或授权可能已变化。请刷新后核对。'),{code:obj.error})
   if(body.op==='create68'&&!res.ok){
     if(obj.error==='taken')throw Error('本公司已有同名记录，请核对派单和历史任务，避免重复下达。')
     if(res.status===409)throw Error('人员、权限或任务状态已变化，请先刷新甘特核对。')
     if(res.status===400)throw Error('请核对任务名、收件人及起止日期。')
   }
   if(body.op==='claim67'&&!res.ok&&res.status===409)throw Error('暂不能设置，请刷新核对。已有档案、重名或不确定时请提交归属核实。')
   if(body.op==='issue67'&&!res.ok&&res.status===409)throw Error('该分段暂不能发单，请刷新核对成员、下达状态及审批限制。')
   if(body.op==='move66'&&!res.ok){
     if(res.status===409)throw Error('排期、人员或审批状态有变化，本次操作未能确认，请刷新后核对。')
     if(res.status===400)throw Error('请核对人员、计划日期和调整原因。')
   }
   if(body.op==='assign65'&&!res.ok){
     if(res.status===409)throw Error('成员、分段或填报状态已变化，无法按原选择分派。')
     if(res.status===400)throw Error('请重新核对分段和本公司制作成员。')
   }
   if(body.op==='register'&&['invalid','bad_input'].includes(obj.error))throw Error(body.role==='pm'?'请核对本人中文姓名和公司全称，刷新页面后再试。':'请核对本人中文姓名和公司全称是否与 PM 登记的一致，并使用 PM 私发的最新申请码。')
   if(['addMember','revokeSeat','disableMember','confirmMember','rejectMember'].includes(body.op)&&!res.ok){
     if(obj.error==='stale')throw Error('成员或申请状态已变化。请刷新后重新核对。')
     if(['invalid','bad_input','taken'].includes(obj.error))throw Error('请核对成员信息和当前状态，刷新后再试。')
   }
   if(body.op==='submit'&&!res.ok&&['job_changed','stale'].includes(obj.error)&&page==='detail'){
     const z=await remote({op:'list',ticket})
     if(ticket&&page==='detail'&&Array.isArray(z.items)&&!z.items.some(t=>t.job===body.job)){
       adopt(z);chosen='';selection.clear();step=0;goingBack=false;dirty=false;list()
     }
   }
   ensure(res.ok&&!obj.error,readable[obj.error]||'暂时无法完成操作，请稍后重试。')
   return obj
 }
 const artwork='<div class="art" aria-hidden="true">'+[[0,42],[29,49],[59,36],[12,42],[44,47]].map(([a,b])=>'<i style="margin-left:'+a+'%;width:'+b+'%"></i>').join('')+'</div>'
 function signin(activate=false,id=''){
   activate=activate&&!!invite
   if(!activate)invite=''
   const fields=activate?('<label>设置个人密码<input name="password" type="password" required minlength="10" autocomplete="new-password" placeholder="至少 10 位"></label><label>再次输入密码<input type="password" required name="confirm" autocomplete="new-password"></label>'):
    '<label>登录名<input name="user" required value="'+esc(id)+'" autocapitalize="none" autocomplete="username" placeholder="中文名、带编号的中文名或原账号"></label><label>密码<input type="password" required name="password" autocomplete="current-password" placeholder="请输入个人密码"></label>'
   show('login','<div class="hero"><div><h1>个人排期与填报</h1><p>在甘特图上查看任务、填报进度和工时。<br>需要调期时，随填报一起提交申请。</p>'+artwork+'</div><form class="panel" id="'+(activate?'activate':'login')+'"><h2>'+(activate?'激活账号':'账号登录')+'</h2><small>'+(activate?'仅使用负责人单独发给你的邀请。请勿使用公司账号密码。':'用中文名登录，重名请带四位编号。原账号照常使用。')+'</small>'+fields+'<button class="primary" type="submit">'+(activate?'设置密码并激活':'登录')+'</button><div class="row sp">'+(activate?btn('返回登录','signin','','bare'):btn('申请注册','register55','','bare'))+'<small>'+(activate?'一人一号':'忘记密码请联系负责人')+'</small></div></form></div>')
 }
 function reset(){
   leave82();tourPersonal82.stop();collab79.close();clearTimeout(timer79);load79=0
   pm55=false;maker55='';retries55.clear()
   epoch++;ticket='';items=[];completed74=[];refresh74++;user='';expires=0;invite='';signin()
 }
 let completed74=[],refresh74=0
 function archive74(){
   const historyRows=completed74.filter(t=>!pm55||!maker55||t.maker===maker55)
   const withHours=historyRows.filter(t=>Number.isFinite(t.report?.hours))
   const historyTotal=withHours.reduce((n,t)=>n+Math.round(t.report.hours*100),0)/100
   const caption=withHours.length?'已批 '+historyTotal+' h'+(historyRows.length>withHours.length?' · '+(historyRows.length-withHours.length)+' 项暂无记录':''):'暂无已批工时'
   const rows=historyRows.map(t=>{
     const data=t.report&&Number.isFinite(t.report.hours)?'<span>已批 '+esc(t.report.hours)+' h</span>':'<span>暂无已批工时</span>'
     return '<li data-sync74="history"><strong>'+esc(pm55?t.maker+' · '+t.title:t.title)+'</strong><time>'+esc(t.start)+' 至 '+esc(t.end)+'</time>'+data+'<small>已完成 · 只读</small></li>'
   }).join('')
   return '<div class="sync74"><span>'+(pm55?'已关联成员的可外发排期自动同步，无需另发单。':'本人可外发排期自动同步。')+'前台每 30 秒检查一次，切回时更新。过期未完成仍可补报。</span>'+
     (rows?'<details id="history74"><summary>已完成历史 · '+historyRows.length+' 项 <small>只读</small><span class="total75">'+caption+'</span></summary><ul>'+rows+'</ul></details>':'')+'</div>'
 }

 function adopt(z){
   refresh74++;completed74=Array.isArray(z.history74)?z.history74:[]
   ensure(Array.isArray(z.items)&&z.user,'没有收到完整的任务清单，请重试。')
   items=authenticated55(z).sort((a,b)=>String(a.start||'9999').localeCompare(String(b.start||'9999')));user=z.user
 }

 const phase=t=>({pending:'待审核',approved:'已通过',rejected:'待修改',closed:'上次已关闭'})[t.last?.state]||'待填报'
 const badge=t=>'<span class="tag '+(t.last?.state==='rejected'?'warn':t.last?.state==='pending'?'sent':t.last?.state==='approved'?'good':'')+'">'+phase(t)+'</span>'
 const lead=(title,desc,extra='')=>'<div class="row heading"><div><h1 tabindex="-1">'+esc(title)+'</h1>'+(desc?'<small>'+esc(desc)+'</small>':'')+'</div>'+extra+'</div>'
 const empty=t=>'<div class="empty">'+esc(t)+'</div>'
 const itemTitle=t=>'<b>'+esc(t.title)+'</b><small>'+esc(t.start)+' 至 '+esc(t.end)+'</small>'
 const currentProgress=t=>t.report&&Number.isFinite(t.report.progress)?Math.max(0,Math.min(100,t.report.progress)):0
 function delta26(t,hours){
   const old=t.report?.hours
   const base=Number.isFinite(old)?old+' 小时':'暂无已批工时'
   if(!Number.isFinite(hours)||hours<0||hours>9999)return base+' · 填写累计值，审核通过后覆盖上次记录'
   if(!Number.isFinite(old))return base+' · 本次累计 '+hours+' 小时'
   const diff=(Math.round(100*hours)-Math.round(100*old))/100
   return '累计 '+old+' → '+hours+' 小时 · 本次 '+(diff>0?'+':'')+diff+' 小时'
 }
 const day26=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'})
 const valid26=d=>{try{di(d);return true}catch{return false}}
 const plan26=t=>valid26(t.start)&&valid26(t.end)&&t.end>=t.start
 function dayStrip26(rows){
   const holder=$('days26'),today=day26(),groups=new Map(),months=new Map()
   for(const t of rows)if(valid26(t.end)){
     const m=t.end.slice(0,7)
     if(!months.has(m))months.set(m,[])
     months.get(m).push(t)
   }
   const days=t=>Math.round((Date.parse(t.end)-Date.parse(today))/864e5)
   const rank=t=>stateName(t)==='rejected'?0:stateName(t)==='todo'?(days(t)<0?1:days(t)<=7?2:3):stateName(t)==='pending'?4:5
   const priority=(a,b)=>rank(a)-rank(b)||a.end.localeCompare(b.end)||String(a.job).localeCompare(String(b.job))
   const reason=t=>rank(t)===1?'已过计划日':rank(t)===2?(days(t)===0?'今天到期':'距交付 '+days(t)+' 天'):phase(t)
   const name=t=>[typeof t.mod==='string'?t.mod.trim():'',t.title].filter(Boolean).join(' · ')
   for(const [m,set] of months){
     const dense=new Set(set.map(t=>t.end)).size>2||months.size>4
     for(const t of set.sort(priority)){
       const key=dense?m:t.end
       if(!groups.has(key))groups.set(key,[])
       groups.get(key).push(t)
     }
   }
   if(!groups.size){pickDay26='';holder.hidden=true;return}
   const dates=[...groups.keys()].sort()
   const focus=dates.slice().sort((a,b)=>priority(groups.get(a)[0],groups.get(b)[0]))[0]
   if(!groups.has(pickDay26))pickDay26=''
   const nodes=dates.map(d=>{
     const set=groups.get(d),t=set[0],warning=rank(t)<=2
     const stamp=t.end.slice(0,4)===today.slice(0,4)?t.end.slice(5):t.end
     const count=set.length>1?'　'+(d.length===7?'当月':'同日')+' '+set.length+' 项':''
     const text='<time datetime="'+t.end+'">'+stamp.replaceAll('-','.')+count+'</time><span>'+esc(name(t))+'</span><em>'+esc(reason(t))+'</em>'
     const cls=' class="day26'+(t.end===today?' now26':'')+(d===focus?' next26':'')+(warning?' alert26':'')+'"'
     return '<button type="button"'+cls+' title="'+esc(t.end+' '+name(t)+' · '+reason(t))+'" data-day26="'+d+'" aria-expanded="'+(d===pickDay26)+'" aria-controls="dateList26">'+text+'</button>'
   }).join('')
   holder.innerHTML='<div class="nodeHead29"><b>'+(pm55?'团队交付节点':'我的关键需求节点')+'</b><small>计划交付 · '+months.size+' 个月有安排</small></div><div class="dateRail26">'+nodes+'</div><div id="dateList26" hidden></div>'
   const rail=holder.querySelector('.dateRail26'),box=$('dateList26')
   function selectDay(){
     const selected=groups.get(pickDay26)||[]
     for(const b of holder.querySelectorAll('[data-day26]'))b.setAttribute('aria-expanded',String(b.dataset.day26===pickDay26))
     for(const line of v.querySelectorAll('.item'))line.classList.toggle('onDay26',!!pickDay26&&line.dataset.due26.startsWith(pickDay26))
     box.hidden=!selected.length
     box.innerHTML=selected.length?'<b>'+pickDay26+' · '+selected.length+' 项</b>'+selected.map(t=>'<button type="button" data-open26="'+esc(t.job)+'">'+t.end.slice(5).replace('-','.')+' '+esc(name(t))+'<small>'+esc(reason(t))+'</small></button>').join(''):''
   }
   holder.onclick=ev=>{
     const day=ev.target.closest('[data-day26]'),job=ev.target.closest('[data-open26]')
     if(day){pickDay26=day.dataset.day26===pickDay26?'':day.dataset.day26;selectDay()}
     if(job)run(job,()=>openTask(job.dataset.open26))
   }
   selectDay()
   return ()=>{
     const target=rail.querySelector('[aria-expanded=true]')||rail.querySelector('.next26')
     if(!target)return
     rail.scrollLeft=target.offsetLeft-rail.clientWidth*.22
     rail.scrollTop=target.offsetTop-rail.clientHeight*.22
   }
 }
 function chart(rows,receipt){
   const items=scoped55()
   if(!items.length)return '<section class="panel">'+empty(pm55?'暂无可代填的未完排期。可查看已完成历史，或在「成员管理」核对基地归属。':'暂无可填报任务。请向本公司 PM 核对登录名和基地归属，关联后有效排期会自动出现。')+'</section>'
   const valid=items.filter(plan26)
   const min=valid.length?Math.min(...valid.map(t=>di(t.start))):0,end=valid.length?Math.max(...valid.map(t=>di(t.end)))+1:0,unit=Math.max(1,Math.ceil((end-min)/8)),len=8*unit
   const ticks=valid.length?Array.from({length:8},(_,i)=>'<b>'+iso(min+unit*i).slice(5).replace('-','/')+'</b>').join(''):''
   const today=day26()
   const offset=(Date.parse(today+'T00:00:00Z')-Date.parse(iso(min)+'T00:00:00Z'))/864e5
   const marker=offset>=0&&offset<len?'<i class="today" aria-hidden="true" style="left:'+((offset+.5)*100/len)+'%"></i>':''
   const controls=[['','全部任务'],['catch49','需补报'],['todo','未填报'],['rejected','待修改'],['pending','待审核'],['approved','已通过'],['closed','上次已关闭']]
   const filter=items.length>=5||kind?'<select id="kind" aria-label="筛选任务状态">'+controls.map(([id,name])=>'<option value="'+id+'" '+(kind===id?'selected':'')+'>'+name+' ('+(id?items.filter(t=>matches49(t,id)):items).length+')</option>').join('')+'</select>':'<b>任务 / 计划日期</b>'
   return '<section class="schedule" aria-label="'+(pm55?'团队甘特排期':'我的甘特排期')+'"><div class="grid axisRow"><div class="axis">'+filter+'</div><div class="scale">'+ticks+marker+'</div><div class="fact">已批进度 / 工时</div><div class="act">状态与填报</div></div>'+
   (rows.map((t,i)=>{
     const pending=stateName(t)==='pending',revise=stateName(t)==='rejected'
     const title=esc(t.title),pct=currentProgress(t),dated=plan26(t),track=dated?(di(t.start)-min)*100/len:0,width=dated?(di(t.end)+1-di(t.start))*100/len:0
     const cmd=pending?'查看':revise?'修改':needs49(t)?'补报':t.report?'更新':'填报'
     return (receipt?.at===i?receipt.line:'')+'<div data-sync74="'+(t.sync74?'auto':'issued')+'" data-due26="'+(valid26(t.end)?t.end:'')+'" class="grid item'+(receipt?.job===t.job?' sent26':'')+(pickJob26===t.job?' picked26':'')+'"><div class="axis"><button class="job" type="button" data-key="detail" data-ref="'+esc(t.job)+'">'+title+'</button><small>'+(t.sync74?'<span class="sync74Tag">同步 · </span>':'')+(dated?t.start+' 至 '+t.end:'计划日期待核对')+'</small></div>'+
      (dated?'<div class="lane">'+marker+'<button type="button" class="strip '+(width<10?'short ':'')+(t.report?'confirmed ':'')+(pending?'pending':revise?'revise':pct===100?'finished':'')+'" title="'+title+' · '+cmd+'" aria-label="'+title+'，'+cmd+'" tabindex="-1" data-key="detail" data-ref="'+esc(t.job)+'" style="left:'+track+'%;width:'+width+'%;--fill:'+pct+'%"><i class="track25" aria-hidden="true">'+(pct?'<i class="approved25"></i>':'')+'<i class="shine25"></i></i><b>'+title+'</b></button></div>':'<div class="lane"></div>')+
      '<div class="fact'+(t.report?' reported':'')+'">'+(t.report?'<strong>'+pct+'%</strong><span>'+esc(t.report.hours)+' h</span>':'<small>'+(pending?'待审 · 暂无已批':'暂无实报')+'</small>')+'</div>'+
      '<div class="act">'+(needs49(t)&&!revise||!t.last?'<span class="tag state49" data-state49="'+(needs49(t)?t.end<today?'late':'due':'later')+'">'+tag49(t)+'</span>':badge(t))+btn(cmd,'detail',t.job,pending?'quiet':'text-action')+'</div></div>'
   }).join('')||'<div class="empty">'+(receipt?'已处理完当前筛选的任务。':'此状态下没有任务。')+btn('显示全部','all','','bare')+'</div>')+
   (receipt?.at===rows.length?receipt.line:'')+
   '<footer class="chart-foot"><span>条长为计划日期 · 底线为已批进度 · 100% 仍需验收</span>'+(marker?'<span><i></i>今天 '+esc(today.slice(5).replace('-','/'))+'</span>':'')+'</footer></section>'
 }
 function queue26(){
   const items=scoped55()
   const rows=items.filter(t=>matches49(t,kind))
   const rank=t=>({rejected:0,todo:1,pending:2,approved:3,closed:4})[stateName(t)]??5
   const due=(a,b)=>String(a.end||'9999').localeCompare(String(b.end||'9999'))
   if(sort26==='action')rows.sort((a,b)=>rank(a)-rank(b)||due(a,b))
   if(sort26==='end'||kind==='catch49'&&sort26==='start')rows.sort(due)
   return rows
 }
 function list(receipt){
   refresh79()
   const items=scoped55()
   lastDay49=day26()
   if(pm55&&!items.length&&!completed74.length)return firstSteps64()
   const rows=queue26()
   const total=items.reduce((s,t)=>s+Math.round((t.report?.hours||0)*100),0)/100
   const parts=[['rejected','待修改','#b74611'],['todo','未填报','#d28b41'],['pending','待审核','#70839a'],['approved','已通过','#639078'],['closed','已关闭','#a6a598']].map(([id,label,color])=>({id,label,color,n:items.filter(t=>stateName(t)===id).length})).filter(q=>q.n)
   const distribution=parts.map(s=>'<i style="flex:'+s.n+';background:'+s.color+'"></i>').join('')
   const metrics='<div class="summary"><span>共 <b>'+items.length+'</b> 项</span>'+(parts.length?'<div class="distribution26" aria-hidden="true">'+distribution+'</div>':'')+parts.map(s=>'<button type="button" data-status26="'+s.id+'" aria-pressed="'+(s.id===kind)+'" style="--tone:'+s.color+'">'+s.label+' '+s.n+'</button>').join('')+'<span data-hours75="active">未完任务 · '+(items.some(t=>Number.isFinite(t.report?.hours))?'已批累计 <b>'+total+'</b> 小时':'暂无已批工时')+'</span>'+batchLink49(rows)+'</div>'
   const order=items.length>1?'<select id="sort26" aria-label="任务排序">'+[['start','按开始日'],['end','交付日优先'],['action','待修改优先']].map(([id,label])=>'<option value="'+id+'" '+(sort26===id?'selected':'')+'>'+label+'</option>').join('')+'</select>':''
   const modes='<div class="layouts26" role="group" aria-label="首页排版">'+layouts26.map(([id,n])=>'<button type="button" data-layout26="'+id+'" aria-pressed="'+(layout26===id)+'">'+n+'</button>').join('')+'</div>'
   show('list','<div class="row heading task-head"><h1>'+(pm55?'代理工作区':'我的任务')+'</h1>'+btn('协作中心'+(load79?' · '+load79+' 待看':''),'hub79')+(pm55?btn('成员月报','month79','', 'primary'):btn('小任务提报','small79','','primary'))+modes+order+btn('刷新','reload')+'</div>'+scopeBar55()+archive74()+'<div id="work26" data-view26="'+layout26+'">'+metrics+'<section id="days26" aria-label="'+(pm55?'团队交付节点':'我的关键需求节点')+'"></section>'+chart(rows,receipt)+'</div>')
   bind55()
   const center=dayStrip26(rows)
   center?.()
   const controls=v.querySelectorAll('[data-layout26]')
   for(const b of controls)b.onclick=()=>{
     layout26=b.dataset.layout26
     try{localStorage.setItem(layoutKey26,layout26)}catch{}
     $('work26').dataset.view26=layout26
     for(const c of controls)c.setAttribute('aria-pressed',String(c===b))
     center?.();drawVisual25()
   }
   for(const b of v.querySelectorAll('[data-status26]'))b.onclick=()=>{
     const k=b.dataset.status26;kind=k===kind?'':k;list();v.querySelector('[data-status26="'+k+'"]')?.focus({preventScroll:true});drawVisual25()
   }
   if($('sort26'))$('sort26').onchange=ev=>{sort26=ev.target.value;list();$('sort26')?.focus({preventScroll:true});drawVisual25()}
   if($('kind'))$('kind').onchange=e=>{kind=e.target.value;list();$('kind')?.focus({preventScroll:true});drawVisual25()}
 }
 const details=(t,inline=false)=>t.last?'<div class="entry"><div class="row">'+(inline?'':badge(t))+'<small>'+esc(dateLabel(t.last.decided||t.last.submitted))+'</small></div>'+identity55(t)+'<p>本次提交　'+info(t.last)+'　·　'+esc(t.last.start)+' 至 '+esc(t.last.end)+'</p><p class="note">'+esc(t.last.note)+'</p>'+(t.last.reason?'<p class="notice note">审核意见　'+esc(t.last.reason)+'</p>':'')+'</div>':''
 function updates(){
   const items=scoped55()
   const rows=items.filter(t=>t.last).sort((a,b)=>Date.parse(b.last.decided||b.last.submitted)-Date.parse(a.last.decided||a.last.submitted))
   const groups=[['rejected','需要修改'],['pending','等待审核'],['done','已处理']].map(([state,label])=>{
     const group=rows.filter(t=>state==='done'?!['rejected','pending'].includes(stateName(t)):stateName(t)===state)
     return group.length?'<section class="updateGroup26 '+state+'"><h2>'+label+' <small>'+group.length+' 项</small></h2><div>'+group.map(t=>'<section class="panel"><div class="row"><div>'+itemTitle(t)+'</div>'+btn(state==='rejected'?'去修改':'查看任务','detail',t.job)+'</div><div class="progress26" aria-hidden="true"><i style="width:'+Math.min(100,Math.max(0,Number(t.last.progress)||0))+'%"></i></div>'+details(t)+'</section>').join('')+'</div></section>':''
   }).join('')
   show('updates',lead('审核动态','每项任务显示最近一次提交，按处理状态分组。',btn('刷新','reload'))+scopeBar55()+(groups||empty('提交后可在这里查看审核进展。')))
   bind55()
 }
 const find=id=>{const t=items.find(x=>x.job===id);ensure(t,'任务已变更，请先刷新。');return t}
 function detail(id){
   const t=find(id),d=t.last?.state==='rejected'?t.last:t.report||{},moving=d.start&&(d.start!==t.start||d.end!==t.end)
   const head='<div class="trail">'+btn('← 返回'+routeName(originPage),'back','','bare')+'<span>任务详情</span>'+(!pm55?btn('提交视频','video79',t.job,'primary'):'')+'</div>'+lead(t.title,[pm55?'制作人　'+t.maker+'　·　本次代填　'+user:'',by55(t)].filter(Boolean).join('　·　'))
   const meter=currentProgress(t)?'<i class="approved25" aria-hidden="true" style="--fill:'+currentProgress(t)+'%"></i>':''
   const desc='<div class="row plan"><div><b>计划日期　'+esc(t.start)+' 至 '+esc(t.end)+'</b><small>'+(t.report?'已批　'+info(t.report):'暂无已批准的实报')+'</small></div>'+badge(t)+meter+'</div>'
   if(t.last?.state==='pending'){show('detail',head+'<section class="panel">'+desc+details(t,true)+'<p class="notice">已提交，等待审核。</p></section>');return}
   show('detail',head+'<form id="report" data-job="'+esc(id)+'" class="panel">'+desc+
   (t.last?.reason?'<p class="notice note">审核意见　'+esc(t.last.reason)+'</p>':'')+
   '<div class="pair sp"><label>'+(pm55?'制作进度':'个人进度')+'（%）<input required inputmode="numeric" type="number" name="progress" min="0" max="100" step="1" placeholder="0–100" value="'+(d.progress??'')+'"></label><label>累计实际工时（小时）<input required aria-describedby="effort26" inputmode="decimal" type="number" name="hours" min="0" max="9999" step="0.01" placeholder="例如 7.5" value="'+(d.hours??'')+'"></label></div><small id="effort26" aria-live="polite"></small>'+
   '<label>问题说明 / 调期原因<textarea rows="4" name="note" maxlength="1200" placeholder="进展、需要协助的事项，或申请调期的原因">'+esc(d.note)+'</textarea></label>'+
   '<details '+(moving?'open':'')+'><summary>申请调整排期</summary><div class="pair sp"><label>开始日<input required type="date" name="start" value="'+esc(d.start||t.start)+'"></label><label>结束日（含）<input required type="date" name="end" value="'+esc(d.end||t.end)+'"></label></div><small>如需调期，请注明原因并保留原工作日数。</small></details>'+
   '<div class="tools right sp">'+'<button class="primary" type="submit">'+(pm55?'代填并提交审核':'提交审核')+'</button></div></form>')
 }
 async function load(target=page,quiet=false){
   const turn=++refresh74,keep=$('history74')?.open
   const z=await remote({op:'list',ticket})
   if(quiet&&(turn!==refresh74||busy||page!==target||!ticket||page==='detail'||page==='batch'))return
   const before=JSON.stringify([items,completed74]);adopt(z)
   if(quiet&&JSON.stringify([items,completed74])===before&&(target!=='list'||lastDay49===day26()))return
   const y=scrollY
   if(target==='updates')updates();else list()
   if(quiet){if(keep&&$('history74'))$('history74').open=true;scrollTo(0,y)}
 }
 async function login(name,password){
   const z=await remote({op:'login',user:name.trim().toLowerCase(),password})
   if(z.application)return state55(name.normalize('NFKC').trim().toLowerCase(),z.application)
   ensure(z.ticket,'请重新登录。');adopt(z)
   ticket=z.ticket;expires=Date.now()+(Number(z.seconds)||3600)*1000;epoch++;list();support54.tick()
 }
 async function submit(form){
   const x=Object.fromEntries(new FormData(form))
   if(form.id==='register55')return apply55(form,x)
   if(form.id==='login')return login(x.user,x.password)
   if(form.id==='activate'){
    const code=invite
    ensure(/^[0-9a-f]{64}$/.test(code),readable.invite)
    ensure(x.password===x.confirm,'两次输入的密码不一致。')
    ensure(new TextEncoder().encode(x.password).length<=72,readable.password)
    const a=await remote({op:'activate',password:x.password,code})
    ensure(a.activated&&a.user,readable.invite)
    invite='';signin(false,a.user)
    try{await login(a.user,x.password);toast('激活成功。请记住个人账号 '+a.user+'，下次用此账号和密码登录。')}
    catch{signin(false,a.user);toast('已激活。请使用账号 '+a.user+' 和刚设置的密码登录。')}
    return
   }
   const t=find(form.dataset.job)
   const values=stats({progress:+x.progress,hours:+x.hours})
   ensure(di(x.end)>=di(x.start),'结束日期不能早于开始日期。')
   ensure((x.start===t.start&&x.end===t.end)||x.note.trim(),readable.reason_required)
   const queue=queue26(),pos=queue.findIndex(r=>r.job===t.job)
   const fields=Array.from(form.elements).filter(f=>!f.disabled)
   fields.forEach(f=>f.disabled=true)
   form.setAttribute('aria-busy','true')
   toast('正在提交「'+t.title+'」…')
   let z
   try{
     z=await remote({op:'submit',ticket,job:t.job,revision:t.revision,...values,start:x.start,end:x.end,note:x.note.trim()})
     if(!form.isConnected)return
     const result=z?.items?.find(r=>r.job===t.job)
     ensure(result?.last?.state==='pending'&&mine55(result.last)&&result.last.progress===values.progress&&result.last.hours===values.hours&&result.last.start===x.start&&result.last.end===x.end,'未能核对回执。请先检查审核动态，再决定是否重试。')
     adopt(z)
   }finally{
     form.removeAttribute('aria-busy');fields.forEach(f=>f.disabled=false)
   }
   dirty=false
   if(tourPersonal82.active==='report')tourPersonal82.stop()
   const sentEpoch45=epoch
   if(panel45&&panel45.animate){
     await new Promise(resolve=>{if(!close45(resolve))resolve()})
     if(sentEpoch45!==epoch||!ticket)return
   }
   selection.clear();step=0;goingBack=false
   const rest=queue26()
   const back=originPage==='updates'
   const at=kind&&pos>=0?Math.min(pos,rest.length):-1
   const line='<div class="receipt26">✓ '+esc(t.title)+' · 已提交 · 待审</div>'
   if(back)updates();else list({at,line,job:t.job})
   chosen=''
   toast('✓ 「'+t.title+'」已在线提交，等待审核。'+delta26(t,values.hours))
   window.scrollTo(0,originY)
   const buttons=[...v.querySelectorAll(back?'.panel [data-key=detail]':'.job')]
   const next=buttons.find(b=>b.dataset.ref===t.job)||buttons[Math.min(Math.max(0,at),buttons.length-1)]||$('kind')
   next?.focus({preventScroll:true})
   next?.scrollIntoView?.({block:'nearest'})
   const marker=v.querySelector('.receipt26,.sent26')||next?.closest('.panel')
   if(marker)drawVisual25(marker)
 }
// The same server-authorized panel is used in the personal document and the manager's shadow root.
function createCollab79({root,api,video,refresh,locate,onReceipt}){
  const doc=root.ownerDocument||root, win=doc.defaultView
  const clean=x=>String(x??'').trim()
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
  const arr=x=>Array.isArray(x)?x:[]
  const count=x=>Number.isFinite(+x)?+x:0
  const num=x=>String(Math.round(count(x)*100)/100)
  const pct=x=>x==null?'未报':num(x)+'%'
  const hours=x=>x==null?'未报':num(x)+' h'
  const span=x=>x.start&&x.end?x.start+' 至 '+x.end:'暂无排期'
  const fmt=x=>{
    if(!x)return ''
    if(/^\d{4}-\d\d-\d\d( \d\d:\d\d)?$/.test(x))return x
    return Number.isFinite(Date.parse(x))?new Date(Date.parse(x)+28800000).toISOString().slice(0,16).replace('T',' '):''
  }
  const today=()=>new Date(Date.now()+28800000).toISOString().slice(0,10)
  const role=()=>home.role==='owner'?'内网负责人':home.role==='pm'?'公司 PM':home.isLead?'制作成员 · 组长':'制作成员'
  const manager=()=>home.role==='pm'||home.role==='owner'
  const member=()=>home.role==='member'
  const mine=x=>member()&&!!home.self&&x.app===home.self
  const display=x=>[x.name||x.maker,x.user&&x.user!==(x.name||x.maker)?'登录名 '+x.user:'',x.company].filter(Boolean).join(' · ')
  const labels={pending:'待审',approved:'已通过',rejected:'已退回',revoked:'已撤权',accepted:'已排期',returned:'已退回',closed:'已关闭',awaiting:'待 PM 确认'}
  const tabs={inbox:'待处理',lead:'组长管理',small:'小任务',video:'视频审阅',month:'成员月报'}
  const state=(s,text)=>'<span class="c79-state" data-state79="'+esc(s)+'">'+esc(text||labels[s]||s||'未报')+'</span>'
  const btn=(op,s,kind='',extra='')=>'<button type="button" data-act79="'+op+'" class="'+kind+'" '+extra+'>'+esc(s)+'</button>'
  const hint=s=>'<p class="c79-hint">'+esc(s)+'</p>'
  const note=(head,s)=>clean(s)?'<p class="c79-note"><b>'+esc(head)+'</b>'+esc(s)+'</p>':''
  const empty=s=>'<div class="c79-empty">'+esc(s)+'</div>'
  const tools=x=>'<div class="c79-tools">'+x+'</div>'
  const line=(x,y)=>'<div class="c79-line">'+x+y+'</div>'
  const heading=(title,detail='')=>'<div class="c79-head"><h3>'+esc(title)+'</h3>'+esc(detail&&' · '+detail)+'</div>'
  const info=(name,x)=>'<div><small>'+esc(name)+'</small><strong>'+esc(x)+'</strong></div>'
  const comment=(title,key,max=300)=>'<label>'+esc(title)+'<textarea rows="2" maxlength="'+max+'" name="'+key+'" autocomplete="off" placeholder="请勿填写敏感信息"></textarea></label>'
  const pendingFirst=items=>items.map((x,i)=>({x,i})).sort((a,b)=>Number(b.x.state==='pending')-Number(a.x.state==='pending'))
  let panel=null,home=null,tab='inbox',job=null,month='',summary=null,dirty=false,running=false,sequence=0
  let fileURL='',player=null,expiry=0,checkTimer=0,focusOrigin=null
  const nonces=new Map()
  const q=s=>panel?.querySelector(s)
  const el=id=>q('#'+id)
  const nonce=cmd=>{
    const signature=JSON.stringify(cmd)
    if(!nonces.has(signature))nonces.set(signature,win.crypto.randomUUID())
    return nonces.get(signature)
  }
  const live=token=>panel?.open&&token===sequence
  function toast(text='',error=false){
    const box=el('collabStatus79')
    if(!box)return
    box.textContent=text;box.hidden=!text;box.setAttribute('role',error?'alert':'status')
  }
  function finishPlay(){
    win.clearTimeout(expiry);win.clearTimeout(checkTimer)
    if(player){
      player.pause();player.removeAttribute('src');player.load()
      player.parentNode?.replaceChildren();player=null
    }
    if(fileURL)win.URL.revokeObjectURL(fileURL)
    fileURL=''
  }
  function close(){
    sequence++;finishPlay()
    if(panel){const modal=panel;panel=null;if(modal.open)modal.close();modal.remove()}
    doc.removeEventListener('visibilitychange',hideVideo)
    home=summary=job=null;tab='inbox';month='';running=dirty=false;nonces.clear()
    if(focusOrigin?.isConnected)focusOrigin.focus({preventScroll:true})
    focusOrigin=null
  }
  function hideVideo(){if(doc.hidden&&player){finishPlay();toast('已关闭私有预览。需要时请重新播放。')}}
  function discard(){return !dirty||win.confirm('放弃当前未提交的内容？')}
  function dismiss(){
    if(running){toast('正在处理，请稍候再关闭。');return}
    if(discard())close()
  }
  function busy(value){
    running=value
    if(!panel)return
    panel.setAttribute('aria-busy',String(value))
    if(value){const n=sequence;queueMicrotask(()=>{if(live(n)&&running)el('collabBody79').inert=true})}
    else el('collabBody79').inert=false
    el('collabTabs79').inert=value
    q('[data-act79=reload]').disabled=value
  }
  function validHome(x){
    if(!x||!['pm','member','owner'].includes(x.role)||!['leads','members','small','videos'].every(k=>Array.isArray(x[k])))throw Error('协作信息不完整，请刷新核对。')
    return x
  }
  function ping(){
    try{Promise.resolve(refresh?.(home?.unread)).catch(()=>{})}catch{}
  }
  function changeDisplay(){
    finishPlay()
    dirty=false
    if(tab==='month'&&!manager())tab='inbox'
    el('identity79').textContent=role()
    const elements=Object.keys(tabs).filter(x=>x!=='month'||manager())
    el('collabTabs79').innerHTML=elements.map(x=>'<button type="button" data-tab79="'+x+'" aria-pressed="'+(tab===x)+'">'+esc(x==='lead'&&member()?'组长身份':x==='video'&&member()&&!home.isLead?'我的视频':tabs[x])+(x==='inbox'&&home.unread>0?'<b>'+count(home.unread)+'</b>':'')+'</button>').join('')
    const body=el('collabBody79')
    body.innerHTML=({inbox,lead,small,video:videos,month:monthly})[tab]()
    body.scrollTop=0
    if(tab==='month'&&summary)filterMonth()
  }
  function showError(err){
    const code=String(err?.code||'')
    const text=clean(err?.message)
    const denied=/denied|forbidden|unauthor|expired/i.test(code)||/重新登录|权限已撤|授权已变化|登录已失效/.test(text)
    const message=tab==='small'&&(code==='taken'||/已有同名|同名任务/.test(text))?'已有同名任务，请从「我的任务」填报或更换标题。':/[\u3400-\u9fff]/.test(text)&&text.length<220?text:'未取得可靠回执，请先刷新核对结果。'
    if(denied){
      finishPlay();home=summary=job=null;nonces.clear();dirty=false
      el('collabTabs79').replaceChildren();el('collabBody79').innerHTML=empty('当前权限已变化，请重新核对账号。')
    }
    toast(message,true)
  }
  async function run(operation){
    if(!panel||running)return
    const token=++sequence
    busy(true);toast()
    try{await operation(token)}
    catch(e){if(live(token))showError(e)}
    finally{if(live(token))busy(false)}
  }
  async function load(token,next=tab,where,guided=false){
    finishPlay()
    const data=validHome(await api({op:'home'}))
    if(!live(token))return
    home=data
    if(next==='month'&&manager()){
      const result=await api({op:'month',month})
      if(!live(token))return
      summary=validateMonth(result)
    }else summary=null
    tab=next;changeDisplay()
    if(next==='small'&&!guided)await readSmall(token)
    if(!live(token))return
    if(where){
      const target=q(where)
      if(target){target.classList.add('c79-focus');target.scrollIntoView({block:'start'})}
      else toast('这条记录已变化，请看最新列表。')
    }
  }
  async function open(next='inbox',task=null,guided=false){
    if(panel){if(running||!discard())return;close()}
    tab=Object.hasOwn(tabs,next)?next:'inbox';job=task?.job?task:null
    month=today().slice(0,7)
    focusOrigin=root.activeElement||doc.activeElement
    const modal=doc.createElement('dialog')
    modal.id='collab79';modal.setAttribute('aria-labelledby','collabTitle79')
    modal.innerHTML='<header class="c79-bar"><div><h2 id="collabTitle79">协作中心</h2><small id="identity79"></small></div>'+
      tools(btn('reload','刷新')+btn('close','关闭'))+'</header><div id="collabTabs79" aria-label="协作栏目"></div>'+
      '<div id="collabStatus79" hidden role="status" aria-live="polite"></div><div id="collabBody79" tabindex="-1">'+empty('正在读取协作信息…')+'</div>'
    modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
    modal.addEventListener('close',()=>{if(panel===modal)close()})
    modal.addEventListener('keydown',e=>e.stopPropagation())
    modal.addEventListener('click',click)
    modal.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation()})
    modal.addEventListener('input',input)
    modal.addEventListener('change',input)
    panel=modal;(root.body||root).appendChild(modal)
    modal.showModal()
    doc.addEventListener('visibilitychange',hideVideo)
    await run(token=>load(token,tab,null,guided))
    if(panel===modal&&!home)el('collabBody79').innerHTML=empty('请刷新重试。')
  }
  async function send(token,cmd,label){
    const response=await api({...cmd,nonce:nonce(cmd)})
    if(!live(token))return
    home=validHome(response);nonces.delete(JSON.stringify(cmd));changeDisplay();toast(label);ping();if(cmd.op==='smallAdd')onReceipt?.()
  }
  function inbox(){
    const sections=[]
    const add=(key,label,rows)=>{
      const body=rows.map(({x,i})=>'<button type="button" class="c79-link" data-go79="'+key+'" data-index79="'+i+'">'+
        '<span><strong>'+esc(x.title||display(x))+'</strong><small>'+esc([x.title&&display(x),key==='lead'?'申请组长':span(x),key==='video'?'V'+x.version:'',fmt(x.submitted||x.at)].filter(Boolean).join(' · '))+'</small></span>'+
        state(x.state,key==='small'?x.state!=='pending'?labels[x.state]:arr(x.conflicts).length?'排期重叠':'待 PM 确认':key==='lead'?'待审批':'待审阅')+'</button>').join('')
      if(body)sections.push('<section class="c79-card">'+heading(label,rows.length+' 项')+body+'</section>')
    }
    if(manager())add('lead','组长申请',pendingFirst(home.leads).filter(({x})=>x.state==='pending'))
    add('small','小任务提醒',pendingFirst(home.small).filter(({x})=>x.unread||x.state==='pending'&&(manager()||home.isLead&&!mine(x))))
    add('video','待审视频',pendingFirst(home.videos).filter(({x})=>x.state==='pending'&&x.canReview&&!x.mine))
    return hint('小任务待公司 PM 确认。视频审阅独立进行，进度、工时和最终验收仍由负责人审批。')+
      (sections.join('')||empty('目前没有待处理的协作事项。'))+
      (member()?tools(btn('startSmall','填报小任务','c79-primary')+btn('myVideos','查看视频记录')):'')
  }
  function lead(){
    const canApply=member()&&!home.isLead&&!home.leads.some(x=>mine(x)&&['pending','approved'].includes(x.state))
    const help=member()?'组长可查看获批组员的小任务、审阅交付视频。派单和公司管理仍由公司 PM 负责。':'请核对申请人姓名和登录名，可先批准空组，稍后再添加同公司已确认成员。同一成员可由多位组长负责。组长不能自行扩权或终审业务。'
    const rows=pendingFirst(home.leads).map(({x,i})=>{
      const approved=x.state==='approved',pending=x.state==='pending',edit=manager()&&(approved||pending)
      const users=home.members.filter(m=>m.org===x.org&&m.id!==x.app)
      const options=users.map(m=>'<label class="c79-option"><input type="checkbox" name="scope" value="'+esc(m.id)+'" '+(arr(x.scope).includes(m.id)?'checked':'')+'><span>'+esc(m.name)+'<small>'+esc(m.user)+'</small></span></label>').join('')
      const detail=arr(x.scope).map(id=>users.find(m=>m.id===id)).filter(Boolean).map(m=>m.name===m.user?m.name:m.name+'（'+m.user+'）')
      return '<article class="c79-card" data-lead79="'+esc(x.id)+'">'+
        line('<h3>'+esc(display(x))+'</h3>',state(x.state,approved?'任职中':pending?'待审批':x.state==='rejected'?'已驳回':undefined))+
        hint([fmt(x.at),x.by?'处理人 '+x.by:''].filter(Boolean).join(' · '))+note('处理说明',x.note)+
        (approved&&!arr(x.scope).length?hint('已批准，暂无组员。'+(edit?'稍后勾选组员并保存负责范围。':'目前仅可查看本人的任务和视频。')):'')+
        (edit?'<fieldset><legend>负责组员 · '+users.length+' 人可选</legend><div class="c79-options">'+(options||hint('暂时没有其他已确认成员。'))+'</div></fieldset>'+
          comment('处理说明（驳回或撤权时必填）','note',500)+
          tools(btn(approved?'revoke':'reject',approved?'撤销权限':'驳回申请','c79-danger')+
          (pending?btn('empty80','先批准空组',users.length?'':'c79-primary'):'')+
          (users.length?btn('approve',approved?'保存负责范围':'批准组长','c79-primary'):'')) :
          (detail.length?note('负责组员',detail.join('、')):approved&&arr(x.scope).length?hint('已授权 '+arr(x.scope).length+' 位组员。'):''))+'</article>'
    }).join('')
    return hint(help)+(canApply?'<section class="c79-card">'+line('<h3>申请组长身份</h3>',btn('leadApply','申请组长','c79-primary'))+hint('使用当前已确认的制作账号申请，由负责人或本公司 PM 审批。')+'</section>':'')+
      (rows||empty(member()?'暂无申请记录。':'暂无组长申请。'))
  }
  function leadDecision(token,box,decision){
    const x=home.leads.find(row=>row.id===box.dataset.lead79)
    if(!manager()||!x||!['pending','approved'].includes(x.state))throw Error('申请状态已变化，请刷新。')
    const field=box.querySelector('[name=note]'),message=field.value.trim()
    const empty=decision==='empty80'
    if(empty)decision='approve'
    const group=decision==='approve'?[...box.querySelectorAll('[name=scope]:checked')].map(el=>el.value):[]
    if(empty&&(x.state!=='pending'||group.length))throw Error('已勾选组员，请使用「批准组长」。')
    if(!empty&&decision==='approve'&&(!group.length||group.length>100))return invalid(box.querySelector('[name=scope]')||field,!group.length&&x.state==='pending'?'请选择组员，或点「先批准空组」。':'请指定 1 至 100 名组员。')
    if(decision!=='approve'&&!message)return invalid(field,'请填写驳回或撤权原因。')
    const members=group.map(id=>home.members.find(m=>m.id===id&&m.org===x.org&&m.id!==x.app)?.user)
    if(members.some(y=>!y))throw Error('组员信息已变化，请刷新核对。')
    const title=empty?'先批准空组':decision==='approve'?x.state==='approved'?'调整组员范围':'批准组长申请':decision==='reject'?'驳回组长申请':'撤销组长权限'
    if(!win.confirm(['确认'+title+'？',display(x),empty?'暂不授予任何组员的数据权限。稍后可添加组员。':members.length?'组员 · '+members.join('、'):'',message].filter(Boolean).join('\n')))return
    return send(token,{op:'leadDecide',id:x.id,rev:x.rev,decision,scope:group,note:message,...(empty?{emptyGroup:true}:{})},empty?'已批准空组，可稍后添加组员。':'组长申请记录已更新。')
  }
  function smallForm(){
    const date=(id,name)=>'<label>'+name+'<input required type="date" name="'+id+'" min="2026-04-13" max="'+new Date(Date.UTC(2026,3,13+1399)).toISOString().slice(0,10)+'" value="'+today()+'"></label>'
    return '<form id="smallForm79" class="c79-card" autocomplete="off">'+heading('填报小任务')+
      hint('仅用于尚未排期的任务。已有任务请从「我的任务」进入原任务填报，避免重复计时。')+
      '<label>任务名<input required name="title" maxlength="100" placeholder="填写具体制作内容"></label>'+
      '<div class="c79-pair">'+date('start','开始日')+date('end','结束日（含）')+
      '<label>累计工时（小时）<input required type="number" name="hours" step="0.01" min="0" max="9999" inputmode="decimal" placeholder="0.00"></label>'+
      '<label>制作进度（%）<input required type="number" name="progress" min="0" max="100" step="1" inputmode="numeric" placeholder="0–100"></label></div>'+
      comment('制作说明（选填）','note',1200)+hint('提交后提醒组长、负责人和公司 PM 检查冲突。公司 PM 确认前不计负荷，确认后原填报进入负责人待审。')+
      tools(btn('smallAdd','提交小任务','c79-primary'))+'</form>'
  }
  function conflicts(x){
    const rows=arr(x.conflicts),over=count(x.peak)>1
    if(!rows.length&&!over)return hint('未发现同人排期重叠。')
    return '<div class="c79-alert">'+line('<b>'+(over?'单日负荷冲突':'同人日期重叠')+'</b>','<strong>最高 '+num(x.peak)+' 人天</strong>')+
      rows.map((r,i)=>line('<div><b>'+esc(r.title)+'</b><small>'+esc(span(r))+' · '+num(r.load)+' 人天</small></div>',
        (locate&&(home.role==='pm'&&r.key||home.role==='owner'&&r.req))?btn('overlap','定位甘特','','data-overlap79="'+i+'"'):'')).join('')+'</div>'
  }
  function small(){
    const rows=pendingFirst(home.small).map(({x})=>{
      const pending=x.state==='pending',active=x.state==='accepted'
      return '<article class="c79-card" data-small79="'+esc(x.id)+'">'+line('<h3>'+esc(x.title)+'</h3>',state(x.state,(x.unread?'新 · ':'')+(pending?'待 PM 确认':labels[x.state])))+
        hint(display(x))+'<div class="c79-metrics">'+info('任务日期',span(x))+info('累计工时',hours(x.hours))+info('进度',pct(x.progress))+'</div>'+
        note('制作说明',x.note)+(pending?conflicts(x):'')+
        hint([fmt(x.at),x.by?'处理人 '+x.by:'',active?'正式排期，工时和进度另行审批':''].filter(Boolean).join(' · '))+
        note('处理说明',x.reason)+(pending&&home.role==='pm'?comment('核对说明（退回时必填）','reason',500)+
        tools(btn('decline','退回','c79-danger')+btn('accept','确认排期','c79-primary')):'')+
        (active&&x.job&&locate&&(mine(x)||home.role==='pm')?tools(btn('locate','打开正式任务')):'')+'</article>'
    }).join('')
    return (member()?smallForm():hint('请核对同一成员的日期和负荷。仅本公司 PM 可确认排期或退回，待确认任务不计正式负荷。'))+
      heading('提报记录',home.small.length+' 项')+(rows||empty('暂无小任务提报。'))
  }
  function invalid(field,message){
    if(field){field.scrollIntoView({block:'nearest'});field.focus({preventScroll:true})}
    toast(message,true)
  }
  function smallAdd(token){
    if(!member())return
    const f=el('smallForm79')
    if(!f.reportValidity())return
    const value=k=>f.elements.namedItem(k).value.trim()
    const cmd={op:'smallAdd',title:value('title'),start:value('start'),end:value('end'),hours:+value('hours'),progress:+value('progress'),note:value('note')}
    if(!cmd.title||/[<>"'&\x60\\]/.test(cmd.title))return invalid(f.elements.namedItem('title'),'请填写有效的任务名，避免引号、尖括号等特殊字符。')
    if(cmd.start>cmd.end)return invalid(f.elements.namedItem('end'),'结束日不能早于开始日。')
    if(home.small.some(x=>mine(x)&&['pending','accepted'].includes(x.state)&&clean(x.title).toLowerCase()===cmd.title.toLowerCase()))return invalid(f.elements.namedItem('title'),'已有同名提报，请先核对记录。')
    if(!win.confirm(['提交小任务？',cmd.title,span(cmd),hours(cmd.hours)+' · '+pct(cmd.progress),'公司 PM 确认后进入正式排期。'].join('\n')))return
    return send(token,cmd,'已提交小任务，等待公司 PM 确认。')
  }
  function decideSmall(token,box,op,b){
    const x=home.small.find(d=>d.id===box.dataset.small79)
    if(!x)throw Error('请刷新后核对小任务。')
    if(op==='locate'||op==='overlap'){
      const target=op==='locate'?x:x.conflicts[+b.dataset.overlap79]
      if(!target||!locate||!discard())return
      const args=[target.job,target.key,target.req]
      close();return locate(...args)
    }
    if(home.role!=='pm'||x.state!=='pending')return
    const field=box.querySelector('[name=reason]'),reason=field.value.trim()
    const approve=op==='accept'
    if(!approve&&!reason)return invalid(field,'请填写退回原因。')
    if(!win.confirm([approve?'确认加入正式排期？':'退回此小任务？',display(x),x.title,span(x),hours(x.hours)+' · '+pct(x.progress),
      approve&&(x.peak>1||arr(x.conflicts).length)?'存在日期重叠或负荷冲突，请核对。':'',
      approve?'原填报将提交负责人审批，无需重新填报。':reason].filter(Boolean).join('\n')))return
    return send(token,{op:'smallDecide',decision:approve?'accept':'reject',id:x.id,rev:x.rev,reason},approve?'已确认排期，原填报送负责人待审。':'已退回小任务。')
  }
  function fileSize(bytes){
    const mb=count(bytes)/(1024*1024)
    return mb>=1?num(mb)+' MiB':Math.ceil(count(bytes)/1024)+' KiB'
  }
  const maxBytes=()=>video?.maxBytes||33554432
  function fileCheck(file){
    if(!file)return '请先选择视频文件。'
    if(!file.size||file.size>maxBytes())return '请选择非空且不超过 '+fileSize(maxBytes())+' 的视频。'
    if(!/\.(mp4|webm)$/i.test(file.name)||!['video/mp4','video/webm'].includes(file.type))return '仅支持 MP4 和 WebM 视频文件。'
    if(file.type&&file.type!==(/\.mp4$/i.test(file.name)?'video/mp4':'video/webm'))return '文件扩展名与视频格式不一致。'
    return ''
  }
  function videoForm(){
    if(!job||!member())return ''
    const newest=home.videos.find(x=>x.mine&&x.job===job.job)
    const canUpload=!newest||newest.canUpload
    const progress=job.last?.progress??job.report?.progress??job.progress
    return '<section class="c79-card">'+line('<h3>'+esc(job.title)+'</h3>',btn('allVideos','全部记录'))+
      hint('计划 '+span(job)+' · 上报进度 '+pct(progress))+
      (canUpload?'<label>选择交付视频<input id="videoFile79" type="file" accept=".mp4,.webm,video/mp4,video/webm"></label>'+
        '<small id="videoHint79">仅 MP4 或 WebM，单个文件不超过 '+fileSize(maxBytes())+'。请上传本人任务的交付文件。</small>'+
        '<div id="uploadMeter79" hidden><progress max="100" value="0" aria-label="视频上传进度"></progress><strong aria-live="polite"></strong></div>'+
        tools(btn('upload',newest?'提交新版本':'上传并提交','c79-primary','disabled')):
        hint(newest.state==='approved'?'此任务的视频已通过审阅。':'已有待审视频，退回后可以重交。'))+'</section>'
  }
  function videos(){
    const rows=pendingFirst(home.videos).filter(({x})=>!member()||!job||x.job===job.job)
    return hint('请对照排期和上报进度审阅视频。视频通过不代表工时、进度或最终验收通过。')+
      videoForm()+(member()&&!job?hint('上传或重交视频，请先打开「我的任务」中的任务详情。'):'')+
      heading(job&&member()?'本任务版本':'视频交付',rows.length+' 个版本')+
      (rows.map(({x})=>'<article class="c79-card" data-video79="'+esc(x.id)+'">'+line('<h3>'+esc(x.title)+' <span class="c79-version">V'+count(x.version)+'</span></h3>',state(x.state))+
        hint(display(x)+' · '+fmt(x.submitted)+' · '+fileSize(x.bytes))+
        '<div class="c79-metrics">'+info('任务日期',span(x))+info('上报进度',pct(x.progress))+info('累计工时',hours(x.hours))+info('填报状态',labels[x.reportState]||'未报')+'</div>'+
        '<div class="c79-screen"></div>'+tools(btn('play','播放视频'))+
        (x.reviewer?hint('审阅人 '+x.reviewer+' · '+fmt(x.decided)):'')+note('审阅反馈',x.reason)+
        (x.canReview&&!x.mine&&x.state==='pending'?comment('审阅反馈（退回时必填）','feedback')+
          tools(btn('return','退回重交','c79-danger')+btn('pass','通过视频','c79-primary')):'')+'</article>').join('')||empty('暂无视频记录。'))
  }
  async function upload(token){
    const field=el('videoFile79'),file=field?.files?.[0],message=fileCheck(file)
    if(!job||!member()||message)return invalid(field,message||'请从任务详情重新进入。')
    if(!win.confirm(['提交视频审阅？',job.title,span(job),file.name+' · '+fileSize(file.size),'仅授权的协作人员可查看。'].join('\n')))return
    const meter=el('uploadMeter79')
    meter.hidden=false;toast('正在上传，请保留此页面。')
    const update=raw=>{
      if(!live(token))return
      const value=Math.min(100,Math.max(0,Math.round(count(raw))))
      meter.querySelector('progress').value=value
      meter.querySelector('strong').textContent=value===100?'100% · 正在核对提交':'已上传 '+value+'%'
    }
    update(0)
    try{
      const reply=await video.upload(job,file,update)
      if(!live(token))return
      if(!reply?.ok)throw Error('未取得上传回执，请刷新后核对版本。')
      onReceipt?.();field.value='';q('[data-act79=upload]').disabled=true;dirty=false;ping()
      await load(token,'video')
      if(live(token))toast('视频 V'+count(reply.version)+' 已上传，等待审阅。')
    }finally{meter.hidden=true}
  }
  async function play(token,x,box){
    finishPlay()
    toast('正在核对视频权限并读取文件…')
    const blob=await video.read(x.id)
    if(!live(token))return
    if(doc.hidden)throw Error('页面已隐藏，请重新播放。')
    if(!blob?.size||blob.size>maxBytes())throw Error('未能读取完整视频，请刷新核对。')
    const screen=box.querySelector('.c79-screen')
    const media=doc.createElement('video')
    media.controls=true;media.playsInline=true;media.disablePictureInPicture=true
    media.setAttribute('controlslist','nodownload noremoteplayback')
    media.setAttribute('aria-label',x.title+' V'+x.version)
    fileURL=win.URL.createObjectURL(blob);player=media
    screen.innerHTML=tools(btn('stop','关闭预览'))
    screen.prepend(media)
    media.onerror=()=>{
      if(player===media){finishPlay();toast('浏览器无法播放此文件，请检查视频编码或联系制作人。',true)}
    }
    media.src=fileURL
    media.play().catch(()=>{})
    screen.scrollIntoView({block:'nearest'})
    toast('已打开私有预览。关闭、离开或 5 分钟后释放。')
    expiry=win.setTimeout(()=>{if(player===media){finishPlay();toast('预览已过期，请重新播放。')}},300000)
    const verify=async()=>{
      if(player!==media)return
      try{
        const status=validHome(await api({op:'home'}))
        if(player!==media)return
        if(!status.videos.some(v=>v.id===x.id))throw Error('权限已变更')
        checkTimer=win.setTimeout(verify,45000)
      }catch{
        if(player===media){
          finishPlay();home=summary=job=null;dirty=false
          el('collabBody79').innerHTML=empty('视频访问状态已变化，请刷新后核对权限。')
          toast('已关闭私有预览。',true)
        }
      }
    }
    checkTimer=win.setTimeout(verify,45000)
  }
  async function videoAction(token,b,op){
    if(op==='stop'){finishPlay();return}
    const box=b.closest('[data-video79]'),x=home.videos.find(v=>v.id===box.dataset.video79)
    if(!x)throw Error('交付版本已变化，请刷新。')
    if(op==='play')return play(token,x,box)
    if(!x.canReview||x.mine||x.state!=='pending')return
    const approve=op==='pass',field=box.querySelector('[name=feedback]'),reason=field.value.trim()
    if(!approve&&!reason)return invalid(field,'请填写需要修改的内容。')
    if(!win.confirm([approve?'通过此版视频？':'退回此版视频？',display(x),x.title+' · V'+x.version,span(x),reason,'本次审阅只处理视频。'].filter(Boolean).join('\n')))return
    finishPlay()
    const reply=await video.review(x,approve,reason)
    if(!live(token))return
    if(!reply?.ok)throw Error('审阅回执不完整，请刷新后核对该版本。')
    onReceipt?.();dirty=false;ping();await load(token,'video')
    if(live(token))toast(approve?'已通过此版视频，工时和进度仍需单独审批。':'已退回，制作成员可以提交新版本。')
  }
  function validateMonth(r){
    if(typeof r?.month!=='string'||!Array.isArray(r.people)||!r.people.every(p=>Array.isArray(p.items)))throw Error('月报不完整，请重新查询。')
    return r
  }
  function reportItem(x){
    const records=arr(x.reports).map(r=>'<div class="c79-entry">'+
      line('<b>'+esc(fmt(r.at))+'</b>',state(r.state))+
      hint([r.by,r.start&&r.end?span(r):'',pct(r.progress),'累计 '+hours(r.hours),'本次有效增量 '+hours(r.delta)].filter(Boolean).join(' · '))+
      note('说明',r.note)+'</div>').join('')
    const versions=arr(x.videos).map(v=>'<div class="c79-entry">'+line('<b>V'+count(v.version)+' · '+esc(fmt(v.at))+'</b>',state(v.state))+
      (v.by?hint(v.by):'')+note('审阅反馈',v.feedback)+'</div>').join('')
    return '<section class="c79-item">'+line('<h4>'+esc(x.title)+'</h4>',state(x.done?'approved':x.unreported?'none':'active',x.done?'已完结':x.unreported?'当月未报':'未完结'))+
      hint(span(x)+' · 进度 '+pct(x.progress))+
      '<div class="c79-metrics">'+info('已批',hours(x.approvedHours))+info('待审',hours(x.pendingHours))+info('待 PM 确认',hours(x.awaitingHours))+'</div>'+
      '<div class="c79-pair"><div><b>任务提报 · '+arr(x.reports).length+'</b>'+(records||hint('当月无提报。'))+'</div>'+
      '<div><b>视频交付 · '+arr(x.videos).length+'</b>'+(versions||hint('当月无交付。'))+'</div></div></section>'
  }
  function monthly(){
    if(!manager()||!summary)return empty('暂无月报。')
    const rows=summary.people
    const picker='<div class="c79-controls">'+btn('prevMonth','上月')+'<label><span>统计月份</span><input type="month" aria-label="统计月份" id="month79" required value="'+esc(summary.month)+'"></label>'+
      btn('nextMonth','下月')+btn('month','查询月报','c79-primary')+'</div>'
    return '<section class="c79-card">'+picker+'<div id="stats79" class="c79-metrics"></div>'+
      hint(summary.rule||'按北京时间自然月统计。进度达到 100% 不代表已通过最终验收。')+
      '<label class="c79-search">筛选成员<input id="monthSearch79" type="search" placeholder="姓名、登录名或公司" autocomplete="off"></label></section>'+
      '<div id="people79">'+rows.map((person,i)=>
        '<details class="c79-card" data-person79="'+i+'"><summary><b>'+esc(display(person))+'</b>'+
        (person.companyEnabled===false?state('closed','公司已停用'):person.enabled===false?state('closed','成员已停用'):'')+
        (person.items.length?'':' '+state('none','当月零记录'))+
        '<small>任务 '+count(person.total)+' · 已完结 '+count(person.done)+' · 未报 '+count(person.unreported)+' · 视频 '+count(person.videos)+' 版</small>'+
        '<span class="c79-numbers">已批 '+hours(person.approvedHours)+' · 待审 '+hours(person.pendingHours)+' · 待 PM 确认 '+hours(person.awaitingHours)+'</span></summary>'+
        '<div class="c79-items">'+(person.items.map(reportItem).join('')||hint('当月没有排期、任务提报或视频交付。'))+'</div></details>').join('')+'</div>'+
      '<div id="monthEmpty79" class="c79-empty" hidden>没有匹配的成员。</div>'
  }
  function filterMonth(){
    const query=el('monthSearch79').value.trim().toLowerCase()
    const rows=summary.people.filter((p,i)=>{
      const show=[p.name,p.user,p.company].join(' ').toLowerCase().includes(query)
      q('[data-person79="'+i+'"]').hidden=!show
      return show
    })
    const sum=k=>rows.reduce((a,b)=>a+count(b[k]),0)
    el('stats79').innerHTML=info('成员',rows.length+' 人')+info('任务',sum('total')+' 项')+
      info('已批',hours(sum('approvedHours')))+info('待审',hours(sum('pendingHours')))+
      info('待 PM 确认',hours(sum('awaitingHours')))+info('视频交付',sum('videos')+' 版')
    el('monthEmpty79').hidden=rows.length>0
  }
  async function readMonth(token,offset){
    if(!manager())return
    const raw=el('month79').value
    if(!/^[12]\d{3}-(0[1-9]|1[012])$/.test(raw))return invalid(el('month79'),'请选择统计月份。')
    const [year,mo]=raw.split('-').map(Number)
    const requested=new Date(Date.UTC(year,mo-1+offset,1)).toISOString().slice(0,7)
    if(!/^[12]\d{3}-/.test(requested))return invalid(el('month79'),'月份超出可查询范围。')
    const result=validateMonth(await api({op:'month',month:requested}))
    if(live(token)){month=result.month;summary=result;changeDisplay()}
  }
  async function readSmall(token){
    const ids=home.small.filter(x=>x.unread).slice(0,200).map(x=>x.id)
    if(!ids.length)return
    try{
      const reply=await api({op:'seenSmall',ids})
      if(!live(token))return
      if(!reply?.ok)throw Error('未能确认已读。')
      if(reply.ok){
        const seen=new Set(ids)
        for(const x of home.small)if(seen.has(x.id))x.unread=false
        home.unread=Math.max(0,count(home.unread)-ids.length)
        const badge=q('[data-tab79=inbox] b')
        if(badge){if(home.unread)badge.textContent=home.unread;else badge.remove()}
        ping()
      }
    }catch(e){
      if(live(token))toast('已展示小任务，未确认已读状态。请稍后刷新。',true)
    }
  }
  function input(e){
    const t=e.target
    if(t.name==='scope'){
      const card=t.closest('[data-lead79]'),empty=card?.querySelector('[data-act79=empty80]')
      if(empty)empty.disabled=!!card.querySelector('[name=scope]:checked')
    }
    if(t.id==='monthSearch79'){filterMonth();return}
    if(t.id==='month79')return
    if(t.id==='videoFile79'){
      const file=t.files?.[0],message=fileCheck(file)
      el('videoHint79').textContent=file?(message||file.name+' · '+fileSize(file.size)):'请先选择视频文件。'
      q('[data-act79=upload]').disabled=!!message
      toast(file?message:'',!!file&&!!message)
    }
    if(t.matches('input,textarea,select'))dirty=true
  }
  function click(e){
    e.stopPropagation()
    const b=e.target.closest?.('button')
    if(!b||b.disabled)return
    const op=b.dataset.act79,next=b.dataset.tab79||b.dataset.go79
    if(op==='close'){dismiss();return}
    if(running||(!home&&op!=='reload'))return
    if(op==='reload'||next||['startSmall','myVideos','allVideos'].includes(op)){
      if(!discard())return
      const dest=next||(op==='startSmall'?'small':op==='reload'?tab:'video')
      const x=b.dataset.go79&&({lead:home.leads,small:home.small,video:home.videos})[dest]?.[+b.dataset.index79]
      if(dest!=='video'||op==='myVideos'||op==='allVideos'||b.dataset.go79)job=null
      return run(token=>load(token,dest,x?'[data-'+dest+'79="'+win.CSS.escape(String(x.id))+'"]':null))
    }
    run(token=>{
      if(op==='leadApply'){
        if(member()&&win.confirm('确认使用当前已核实的制作账号申请组长？'))return send(token,{op},'已提交组长申请。')
      }else if(['approve','empty80','reject','revoke'].includes(op))return leadDecision(token,b.closest('[data-lead79]'),op)
      else if(op==='smallAdd')return smallAdd(token)
      else if(['accept','decline','locate','overlap'].includes(op))return decideSmall(token,b.closest('[data-small79]'),op,b)
      else if(op==='upload')return upload(token)
      else if(['play','stop','pass','return'].includes(op))return videoAction(token,b,op)
      else if(['month','prevMonth','nextMonth'].includes(op))return readMonth(token,op==='month'?0:op==='prevMonth'?-1:1)
    })
  }
  return {open,close,canReviewTour:()=>home?.isLead===true&&(home.members.length>0||home.videos.some(v=>v.canReview&&!v.mine))}
}

// The business API grants a short-lived, single-use ticket. Never put it in a URL.
function createVideo79(api,endpoint){
  const maxBytes=32*1024*1024
  const nonce=()=>globalThis.crypto.randomUUID()
  const errors={
    denied:'授权已变化，请刷新工作台。',stale:'任务或视频版本已变化，请刷新核对。',invalid:'文件格式不符，请使用可正常播放的 MP4 或 WebM 视频。',
    limited:'可用视频空间不足或有上传尚未结束，请稍后再试或联系负责人。',
    unavailable:'私有视频服务暂不可用，请刷新核对提交结果。',job_changed:'任务信息已变化，请重新进入任务。'
  }
  const fail=code=>new Error(errors[code]||errors.unavailable)
  const check=r=>{
    if(!r||typeof r.token!=='string'||!/^[a-f0-9]{64}$/.test(r.token))throw fail('denied')
    return r.token
  }
  function receipt(v){
    if(v?.ok!==true||!v.id||!Number.isInteger(v.version))throw fail(v?.error)
    return v
  }
  async function upload(task,file,onProgress){
    const mime=file?.type?.toLowerCase()
    if(!file||!['video/mp4','video/webm'].includes(mime)||!file.name.toLowerCase().endsWith(mime==='video/mp4'?'.mp4':'.webm'))throw fail('invalid')
    if(!file.size||file.size>maxBytes)throw Error('请选择非空且不超过 32 MiB 的视频。')
    const start=await api({op:'videoBegin',job:task.job,revision:task.revision,mime,bytes:file.size,nonce:nonce()})
    if(start?.ok)return receipt(start)
    const token=check(start)
    return new Promise((resolve,reject)=>{
      const xhr=new XMLHttpRequest()
      xhr.open('POST',endpoint)
      xhr.timeout=150000
      xhr.withCredentials=false
      xhr.setRequestHeader('Content-Type',mime)
      xhr.setRequestHeader('X-Vfx-Video',token)
      xhr.responseType='json'
      xhr.upload.onprogress=e=>onProgress?.(Math.min(99,Math.floor(e.loaded/file.size*100)))
      xhr.onerror=xhr.onabort=xhr.ontimeout=()=>reject(fail('unavailable'))
      xhr.onload=()=>{
        try{
          if(xhr.status!==200)throw fail(xhr.response?.error)
          const result=receipt(xhr.response)
          onProgress?.(100)
          resolve(result)
        }catch(e){reject(e)}
      }
      xhr.send(file)
    })
  }
  async function read(id){
    const token=check(await api({op:'videoRead',id,nonce:nonce()}))
    const r=await fetch(endpoint,{method:'POST',credentials:'omit',headers:{'X-Vfx-Video':token},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(120000)})
    if(!r.ok)throw fail((await r.json().catch(()=>null))?.error)
    if(!['video/mp4','video/webm'].includes(r.headers.get('content-type')?.split(';')[0]))throw fail('invalid')
    const b=await r.blob()
    if(!b.size||b.size>maxBytes)throw fail('invalid')
    return b
  }
  async function review(video,approve,reason=''){
    const note=reason.trim()
    if(!approve&&!note)throw Error('退回重交前请填写修改意见。')
    if(note.length>300)throw Error('审阅意见最多 300 字。')
    return receipt(await api({op:'videoReview',id:video.id,version:video.version,approve,reason:note,nonce:nonce()}))
  }
  return {maxBytes,upload,read,review}
}

 const api79=cmd=>remote({op:'collab79',cmd,ticket})
 let timer79,load79=0
 function refresh79(){
   clearTimeout(timer79)
   const session=epoch
   timer79=setTimeout(async()=>{
     if(!ticket||session!==epoch||document.hidden)return
     try{
       const r=await api79({op:'badge'})
       if(session!==epoch)return
       load79=Number(r.unread)||0
       for(const b of document.querySelectorAll('[data-key="hub79"]'))b.textContent='协作中心'+(load79?' · '+load79+' 待看':'')
     }catch{}
   },450)
 }
 const collab79=createCollab79({onReceipt:()=>{tourPersonal82.stop();if(active82())void recommend82()},root:document,api:api79,video:createVideo79(api79,access55),refresh:refresh79,locate:async(job,key)=>{
    if(!ticket||!allowReturn())return
    if(pm55&&key){
      await schedule66.open()
      if(page==='schedule66'){schedule66.actions.locate66(key);schedule66.actions.edit66(key)}
      return
    }
    if(!job)return toast('请按任务名和日期在基地甘特核对。')
    await load('list')
    if(!items.some(t=>t.job===job))return toast('请刷新核对任务是否仍可查看。')
    openTask(job)
 }})
 const open79=(name,id)=>{if(!ticket)return;return collab79.open(name,id?find(id):undefined)}
 const actions79={hub79:()=>open79('inbox'),small79:()=>open79('small'),video79:id=>open79('video',id),month79:()=>open79('month')}

// Only use current, role-scoped read models. Buttons open existing views. No write or form APIs.
function choices82(role,{team,plan,jobs,home,pending,needs}={}){
 const pm=role==='pm',owner=role==='owner',member=role==='member'
 const entries=[],list=Array.isArray(jobs)?jobs:[],videos=home?.role===role&&Array.isArray(home.videos)?home.videos:[]
 const add=(id,title,score,why,extra=[])=>entries.push({id,title,score,why,extra})
 const videoReturn=videos.find(x=>x.mine&&x.canUpload&&list.some(j=>j.job===x.job))
 const review=videos.some(x=>x.canReview&&!x.mine&&x.state==='pending')
 const returned=list.find(t=>t.last?.state==='rejected'),due=list.find(t=>needs?.(t))
 if(pm){
   const empty=team?.active?.length===0,apply=team?.applications?.length>0,invites=team?.seats?.length>0
   const drafts=plan?.drafts77?.some(t=>!t.blocked),any=plan?.drafts77?.length>0
   const movable=plan?.tasks?.length>0,voidable=plan?.tasks?.some(t=>t.void78)
   add('members',team?.team64===false?'确认成员申请':'添加成员与认领旧档',empty||apply?100:23,
     apply?'有成员申请待确认':empty?(invites?'等待成员注册，核对申请码':'还没有成员，先添加制作人'):'为新人开通或接续旧排期',
     team?.team64===false?[]:[['claim','认领旧档']])
   add('create','新建并分配任务',drafts?98:empty?54:56,drafts?'有待分派任务，可继续分派':any?'待分派中有关联需核对':empty?'可先保存待分派，成员加入后再分配':'安排制作人和起止日期',any?[['waiting','继续待分派']]:[])
   add('move','调整制作排期',movable?40:12,movable?'已有排期，可核对调期影响':'在基地甘特查看调整条件')
   add('batch','批量修改与作废任务',drafts?50:21,voidable?'有已派任务符合当前作废条件':'批改待分派，核对已派任务状态',[['void','作废已派任务']])
 }
 if(pm||member){
   add('report',pm?'代理填报工时与进度':'填报工时与进度',returned?93:due?81:list.some(t=>t.last?.state!=='pending')?49:16,
      returned?'有填报被退回，请核对意见':due?'有已开始的任务尚未填报':pm?'在代理工作区核对制作人':'从我的任务查看进度和累计工时')
 }
 if(member){
   add('small','提报临时小任务',jobs?.length===0?45:24,'仅用于没有排期的工作')
   add('upload','提交视频与修改重交',videoReturn?97:list.length?38:10,videoReturn?'有视频已退回，请先看审阅反馈':'从自己的任务详情提交版本')
 }
 if(pm||owner||member&&home?.role==='member'&&home.isLead===true&&(home.members?.length>0||review)){
   add('review','审阅成员视频',review?91:20,review?'有你可以审阅的待审视频':'在授权范围内查看交付版本')
 }
 if(pm||owner)add('month','查看成员月报',owner?30:27,'按月份查看任务和工时明细')
 if(owner||role==='paired')add('approve','审批工时与交付',pending?97:45,pending?'在线审核有待处理的提交':'核对进度、工时和最终交付',[['delivery','交付验收']])
 return {entries:entries.sort((a,b)=>b.score-a.score),report:returned?.job||due?.job,upload:videoReturn?.job}
}
function cards82(box,result,role,partial=false){
 const open=!!box.querySelector('details[open]'),label=({pm:'公司 PM',owner:'负责人',paired:'在线审核',member:'制作成员',lead:'制作成员 · 组长'})[role]
 const action=(key,name)=>'<button type="button" data-key="'+(key==='create'?'guide81':'start82')+'" data-ref="'+key+'" data-tour82="'+key+'">'+name+'</button>'
 const card=({id,title,why,extra})=>'<div class="item82" data-flow82="'+id+'"><div><b>'+title+'</b><small>'+why+'</small></div><div class="cta82">'+extra.map(([k,l])=>action(k,l)).join('')+(id==='create'?'<span id="launch81">':'')+action(id,({members:extra.length?'添加成员':'查看申请',create:'新建并分配任务',batch:'批量修改',approve:'审核填报'})[id]||'开始引导')+(id==='create'?'</span>':'')+'</div></div>'
 const more=result.entries.slice(2)
 const body='<div class="header82"><b>操作引导</b><span>'+label+' · 为你推荐</span><button type="button" data-key="refresh82">刷新推荐</button></div>'+
   (partial?'<small role="status">部分信息暂不可用，先按已知权限展示。请刷新核对。</small>':'')+
   '<div class="grid82">'+result.entries.slice(0,2).map(card).join('')+'</div>'+
   (more.length?'<details><summary>全部可用引导 · '+result.entries.length+'</summary><div class="grid82">'+more.map(card).join('')+'</div></details>':'')
 if(box.dataset.signature===body)return
 box.dataset.signature=body
 box.innerHTML=body
 if(open&&more.length)box.querySelector('details').open=true
}
function tourEngine82(resolve){
 let key='',pos=0,paused=false,stage='',mark=null,observer=null,frame=0,ref='',context=null,held=null,lastStep=''
 const panel=document.createElement('section')
 panel.className='walk82'
 panel.setAttribute('aria-label','操作引导')
 function clear(){if(mark)mark.classList.remove('mark82');mark=null}
 function stop(){
   if(frame)cancelAnimationFrame(frame)
   frame=0;observer?.disconnect();observer=null
   if(context){window.removeEventListener('resize',resized);context.removeEventListener('change',schedule,true);context.removeEventListener('click',pick,true)}
   context=null;key=stage=lastStep=ref='';held=null;paused=false;pos=0
   clear();panel.remove()
 }
 function schedule(){if(key&&!frame)frame=requestAnimationFrame(()=>{frame=0;sync()})}
 let width=0
 function resized(){
   if(width===innerWidth)return
   width=innerWidth
   if(key&&!paused)sync(true)
 }
 function pick(e){
   if(paused||panel.contains(e.target))return
   const card=e.target.closest?.('.acct67,[data-video79],.approvalRow18')
   if(card&&card.contains(mark)){held=card;return}
   if(card&&card!==held){held=card;pos=0;lastStep='';schedule()}
 }
 function begin(id,base,preferred='',extra=[]){
   stop()
   key=id;ref=preferred;context=base
   if(typeof MutationObserver!=='undefined'){
    observer=new MutationObserver(records=>{
      if(records.some(r=>!panel.contains(r.target)))schedule()
    })
    observer.observe(base===document?document.body:base,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open','aria-busy','aria-pressed']})
    for(const node of extra)if(node)observer.observe(node,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','data-page']})
   }
   width=innerWidth;window.addEventListener('resize',resized)
   base.addEventListener('change',schedule,true);base.addEventListener('click',pick,true)
   sync(true)
 }
 function sync(locate=false){
   if(!key)return
   const model=resolve(key,ref,held)
   if(!model)return stop()
   if(model.wait){clear();panel.remove();return}
   const {host,title,steps,phase}=model
   if(!host?.isConnected||!steps?.length)return stop()
   const changed=stage!==phase
   if(changed){pos=0;stage=phase;lastStep=''}
   if(lastStep&&steps.some(t=>t[0]===lastStep))pos=steps.findIndex(t=>t[0]===lastStep)
   pos=Math.min(pos,steps.length-1)
   const [name,note,target]=steps[pos]
   lastStep=name
   const step=target?.isConnected&&!target.closest('[hidden]')?target:null
   if(!panel.isConnected||panel.parentNode!==host){
     if(host.id==='collab79')host.querySelector('#collabBody79').before(panel)
     else host.prepend(panel)
     locate=true
   }
   if(paused||mark!==step){clear();if(!paused&&step){mark=step;mark.classList.add('mark82')}}
   panel.dataset.tour=key;panel.dataset.phase=phase;panel.dataset.paused=String(paused)
   const btn=(op,text)=>'<button type="button" data-nav82="'+op+'">'+text+'</button>'
   const html='<div class="copy82" aria-live="polite"><b>'+title+' · '+(paused?'已暂停':(pos+1)+' / '+steps.length+'　'+name)+'</b>'+
     (paused?'':'<span>'+note+'</span>')+'</div><div class="tools82">'+
     (paused?btn('resume','继续'):(pos?btn('prev','上一步'):'')+(mark?btn('locate','定位'):'')+(pos+1<steps.length?btn('next','下一步'):'')+btn('pause','暂停'))+btn('exit','退出')+'</div>'
   if(panel.innerHTML!==html)panel.innerHTML=html
   if((locate||changed)&&!paused){
     const target=mark||panel
     target.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'})
     if(mark&&panel.getBoundingClientRect().top>=innerHeight)panel.scrollIntoView?.({block:'nearest'})
     if(mark&&panel.getBoundingClientRect().bottom>mark.getBoundingClientRect().top&&
        panel.getBoundingClientRect().top<mark.getBoundingClientRect().bottom&&mark.offsetHeight<innerHeight/2)
       mark.scrollIntoView?.({block:'end',inline:'nearest',behavior:'instant'})
   }
 }
 panel.addEventListener('click',e=>{
   const b=e.target.closest('[data-nav82]')
   if(!b)return
   e.preventDefault();e.stopPropagation()
   if(b.dataset.nav82!=='exit'&&panel.closest('[aria-busy=true]'))return
   const cmd=b.dataset.nav82
   if(cmd==='exit')return stop()
   if(cmd==='pause'||cmd==='resume')paused=cmd==='pause'
   if(cmd==='prev'||cmd==='next'){pos=Math.max(0,pos+(cmd==='prev'?-1:1));lastStep=''}
   sync(cmd!=='pause')
   if(!b.isConnected)(panel.querySelector('[data-nav82="'+cmd+'"]')||panel.querySelector('button'))?.focus({preventScroll:true})
 })
 return {begin,stop,sync,get active(){return key}}
}
function modalTour82(modal,key,chosen){
 if(modal.getAttribute('aria-busy')==='true'&&!modal.querySelector('[aria-pressed=true]'))return {wait:true}
 const q=s=>modal.querySelector(s),chosenTab=q('[data-tab79][aria-pressed=true]')?.dataset.tab79
 const flow={upload:'提交视频与修改重交',month:'查看成员月报',review:'审阅成员视频',small:'提报临时小任务'}
 const title=flow[key],tab=key==='month'?'month':key==='small'?'small':'video'
 if(!title||chosenTab&&tab!==chosenTab)return null
 const page=(phase,...steps)=>({host:modal,title,phase,steps:steps.filter(Boolean)})
 if(!chosenTab)return page('retry',['暂时无法读取','刷新协作中心，核对网络和账号权限。',q('[data-act79=reload]')])
 if(key==='month'){
   if(!q('#month79'))return null
   const person=q('[data-person79]:not([hidden]) summary')
   return page(tab,['选择月份','按自然月统计，可切换上月、下月或指定月份。',q('#month79')],
     ['查询月报','更改月份后点查询，核对汇总中的已批和待审工时。',q('[data-act79=month]')],
     ['筛选成员','输入姓名、登录名或公司，清空搜索可查看授权范围内全部成员。',q('#monthSearch79')],
     person?['查看明细','展开成员，逐项核对任务、工时、进度和交付记录。',person]:
      ['没有匹配的成员','清空筛选或换个月份，仍为空请核对成员范围。',q('#monthSearch79')])
 }
 if(key==='small'){
   const f=q('#smallForm79')
   if(!f)return null
   const field=n=>f.querySelector('[name='+n+']')
   return page(tab,['写明工作内容','仅提报没有排期的工作。已有任务请从任务详情填报。',field('title')],
    ['核对日期','填写实际开始日和结束日，含结束当天。',field('start')],
    ['填写工时与进度','填累计实际小时和制作进度百分比，可补充制作说明。',field('hours')],
    ['核对后手动提交','提交后由 PM 检查冲突并确认排期，工时和进度仍需负责人审核。',q('[data-act79=smallAdd]')])
 }
 if(key==='upload'){
   const file=q('#videoFile79'),history=q('[data-video79]')
   if(!file)return page('history',['核对版本状态','待审或已通过时不可重复提交。要重交，请从对应任务详情进入。',history||q('[data-tab79=video]')])
   return page('version',history&&['先看退回意见','核对任务和版本，按审阅反馈修改后再选文件。',history],
     ['选择本人任务视频','手动选择 MP4 或 WebM 文件，核对页面标注的大小限制。',file],
     ['手动提交版本','核对文件后点提交，等待上传与提交回执。未确认前先刷新记录核对。',q('[data-act79=upload]')])
 }
 const card=chosen?.isConnected&&chosen.querySelector('[data-act79=pass]')?chosen:q('[data-act79=pass]')?.closest('[data-video79]')
 if(!card)return page('emptyReview',['暂无可审视频','请核对当前身份和管理范围。成员提交后可刷新查看。',q('[data-act79=reload]')])
 return page('screen',['核对任务和版本','仅审阅授权范围内他人的待审版本。可点其他待审卡片切换。',card.querySelector('h3')],
    ['播放视频','播放并对照制作要求、排期和上报进度检查效果。',card.querySelector('[data-act79=play]')],
    ['填写反馈','退回重交时写清需要修改的位置、原因和要求。',card.querySelector('[name=feedback]')],
    ['手动决定','选择退回重交或通过视频，再按提示确认。视频通过不代表工时批准或最终验收。',card.querySelector('[data-act79=pass]').parentElement])
}

// No recommendations before an explicit visit to the assistant. Do not adopt a
// second snapshot into a live list or editor. Ignore stale, partial or foreign reads.
let round82=0,choicesPersonal82=null,loading82=false
const active82=()=>ticket&&page==='support54'&&$('presets82')
function leave82(){
 round82++;choicesPersonal82=null;loading82=false
}
async function recommend82(){
 const box=active82()
 if(!box||loading82)return
 const auth=epoch,session=ticket,pm=pm55,turn=++round82,role=pm?'pm':'member'
 loading82=true
 const read=op=>remote({op,ticket:session}).catch(()=>null)
 try{
   const [home,work,plan,team]=await Promise.all([api79({op:'home'}).catch(()=>null),read('list'),pm&&read('schedule66'),pm&&read('members')])
   if(auth!==epoch||turn!==round82||active82()!==box||ticket!==session||pm!==pm55)return
   if(home&&home.role!==role||work&&(work.user!==user||(work.role||'member')!==role)){
     reset();toast('账号或权限已变化，请重新登录。',true);return
   }
   const jobs=Array.isArray(work?.items)&&work.items.every(t=>t&&typeof t.job==='string')?work.items:null
   const result=choices82(role,{team,plan,jobs,home,needs:t=>needs49(t)})
   choicesPersonal82=result
   cards82(box,result,home?.isLead&&role==='member'?'lead':role,!jobs||!Array.isArray(home?.videos)||pm&&(!Array.isArray(plan?.tasks)||!Array.isArray(team?.active)))
 }catch{
   if(auth===epoch&&turn===round82&&active82()===box){
     choicesPersonal82=choices82(role)
     cards82(box,choicesPersonal82,role,true)
   }
 }finally{if(round82===turn)loading82=false}
}
async function startPersonal82(key){
 const info=choicesPersonal82,pm=pm55,auth=epoch
 if(!active82()||!info?.entries.some(row=>row.id===key||row.extra.some(([id])=>id===key)))return
 if(['small','month','review'].includes(key)){
   await collab79.open(key==='review'?'video':key,null,true)
   if(key==='review'&&!pm&&!collab79.canReviewTour())return
 }else{
   if(!allowReturn())return
   if(key==='waiting'){
      await schedule66.actions.guide81()
      if(ticket&&auth===epoch&&page==='schedule66'&&$('jump66'))schedule66.actions.drafts77()
      return
   }
   if(key==='report'||key==='upload'){
     maker55=kind=pickDay26=pickJob26=chosen=''
     await load('list')
   }else if(pm&&['members','claim'].includes(key)){
     await fetchMembers55()
     if(key==='claim'&&$('claimEntry67'))await claims67.open()
   }else if(pm&&['move','batch','void'].includes(key)){
     await schedule66.open()
     if(key==='batch'&&ticket&&auth===epoch&&page==='schedule66'&&$('jump66'))schedule66.batch82()
   }else return
 }
 if(auth===epoch&&ticket&&pm===pm55)tourPersonal82.begin(key,document,info[key])
}
const tourPersonal82=tourEngine82((id,prefer,current)=>{
 if(!ticket)return
 const modal=$('collab79')
 if(modal){
   if(id==='review'&&!pm55&&!collab79.canReviewTour())return
   return modalTour82(modal,id,current)
 }
 if(['small','review','month'].includes(id))return
 const q=s=>v.querySelector(s),k=name=>q('[data-key="'+name+'"]')
 const model=(title,phase,...steps)=>({host:v,title,phase,steps:steps.filter(Boolean)})
 if(id==='report'||id==='upload'){
   const vid=id==='upload',title=vid?'提交视频与修改重交':pm55?'代理填报工时与进度':'填报工时与进度'
   if(vid&&pm55)return
   if(page==='list'){
     const available=items.filter(t=>vid||t.last?.state!=='pending')
     const visible=[...v.querySelectorAll('.job[data-key=detail]')],target=job=>visible.find(b=>b.dataset.ref===job)
     const jobs=new Set(available.map(t=>t.job)),link=jobs.has(prefer)&&target(prefer)||visible.find(b=>jobs.has(b.dataset.ref))
     return model(title,'list',link?['打开任务',vid?'点本人任务名，退回重交请选择原任务。':pm55?'核对制作人和任务名，打开要代填的任务。':'点任务名称，有退回时先看审核意见。',link]:
       ['暂无可选任务','核对任务筛选和待审状态，或联系 PM 确认排期后刷新。',k('reload')])
   }
   if(page!=='detail')return
   if(vid)return model(title,'detail',['核对任务','核对任务标题和计划日期，避免上传到其他任务。',q('.plan')],
     ['打开提交视频','点「提交视频」进入本任务版本记录。',k('video79')])
   if(!q('#report'))return model(title,'readonly',['当前不可填报','待审期间不能重复提交。请返回核对任务或等待审核。',k('back')])
   return model(title,'form',['确认进度','核对计划、已批值和审核意见，按实际完成比例填写 0 至 100。',q('#report [name=progress]')],
    ['填写累计工时','填写这项任务截至目前的累计实际小时，避免只填本次增量。',q('#report [name=hours]')],
    ['补充说明','说明进展或遇到的问题。需要改期时请展开下方申请并说明原因。',q('#report [name=note]')],
    ['手动提交审核',pm55?'核对制作人和代填内容后提交，保留双方身份。':'核对工时和日期后提交。以页面回执和审核状态为准。',q('#report [type=submit]')])
 }
 if(!pm55)return
 if(page==='members55'&&['members','claim'].includes(id)){
   if(q('#affiliation67')){
     const a=current?.isConnected&&!current.hidden?current:q('.acct67:not([hidden]):has(.claim73),.acct67:not([hidden]):has([data-key=bind72])')||q('.acct67:not([hidden]):has(.help72)')
     const inCard=s=>a?.querySelector(s),match=inCard('select[id^=person73_],select[id^=person72_]')
     const proof=inCard('.fallback72[open]'),help=inCard('.help72[open]')
     return model('认领旧档','claim'+(a?.dataset.idx||'')+(help?'help':proof?'proof':''),
      ['核对本人账号','按归属筛选，点对应成员卡片。核对完整登录名、公司与旧档，不能仅凭同名认领。',inCard('h2')||q('.filters73')],
      ...(help?[['请求协助','提供可核对的信息再手动提交。已有待核实申请请勿重复提交。',inCard('.help72 [data-key=check67]')||help]]:
       proof?[['核对两项排期','按原记录填写两项任务的完整名称和日期。',inCard('.item71 input')||proof],
          ['核对后关联','先验证。资料匹配后由你确认本人及归属，再手动关联。',inCard('[data-key=bind71],[data-key=match71]')||proof]]:
       match?[['选择档案','选择经本人核实的对应档案。匹配有误请联系负责人。',match],
        inCard('[id^=agree73_]')&&['确认归属','本人、登录名和公司一致后，手动勾选确认。',inCard('[id^=agree73_]')],
        ['手动关联','核实无误再点击确认。关联后可外发的历史和后续排期将同步。',inCard('[data-key=claim73],[data-key=bind72]')]]:
       [['没有直接匹配',inCard('.help72')?'可用两项历史排期核实，资料不足请展开协助入口。':'请先确认成员已注册获批，再核对筛选和归属。',inCard('.fallback72 summary,.help72 summary')||q('.filters73')]]))
   }
   if(id==='claim')return model('认领旧档','entry',['核对成员','在成员管理打开基地归属。如无入口，请刷新核对权限。',q('#claimEntry67')||k('members55')])
   return model('添加制作成员','members',q('#memberName64')&&['填写中文姓名','先查已有成员和未用申请码，避免重复添加。',q('#memberName64')],
    k('add64')&&['确认添加','核对本人和公司，点添加成员并手动确认。',k('add64')],
    ['私发个人申请码','生成后查看对应的个人申请码，仅私发给本人，请对方在个人端申请注册。',k('code55')||q('#seats55')],
    ['等待并确认申请','收到申请后核对姓名和登录名，手动确认。已有旧档请再核对基地归属。',k('confirm55')||q('#applications55')||k('members55')])
 }
 if(page!=='schedule66'||!['batch','void','move'].includes(id))return
 if(id==='batch'){
   if(q('#mode78'))return model('批量修改待分派','edit',
    ['选择日期规则','可保留原日期、统一平移或指定起止日，核对所有选中任务。',q('#mode78')],
    !q('#offset78').hidden&&['填写平移量','按自然日平移，提前请填负数。',q('#shift78')],
    !q('#dates78').hidden&&['统一日期','填写新的起止日期。',q('#start78')],
    ['核对大需求','保持关联或选择新的归属，注意不要误解除关联。',q('#parent78')],
    ['预览修改','先点预览，逐项核对修改前后内容和冲突。',k('preview78')],
    k('commit78')&&['手动确认','确认预览无误再提交。待分派任务仍需另行分派。',k('commit78')])
   if(q('.manage78')||q('#editor66'))return
   if(!q('#drafts77'))return model('批量修改待分派','drafts',['打开待分派','已有待分派任务可在这里批量修改。',k('drafts77')||k('refresh66')])
   const pick=q('[data-pick77]:not(:disabled)')
   return model('批量修改待分派','pick',pick?['勾选任务','选择需一并修改的待分派任务，受限项先单独核对关联。',pick]:['没有可改项','可先新建并保存待分派，或核对不可选项的原因。',k('newTask68')],
     pick&&['打开批量修改','点击批量修改，检查已选范围。',k('bulk78')])
 }
 const remove=id==='void',title=remove?'作废已派任务':'调整制作排期'
 if(q('#drafts77,.manage78,#create68,#title68'))return
 if(!q('#editor66')){
    const valid=schedule66.find82(remove),jump=q('#jump66')
    return model(title,'choose',!valid?['暂无可操作任务',remove?'当前没有满足作废条件的任务。请刷新核对，不能强制作废。':'请刷新核对人员范围、锁定或审批状态。',k('refresh66')]:
      ['选择任务',remove?'查找已派任务。仅符合条件的任务会显示作废按钮。':'用查找框选排期，或点甘特条打开调整面板。',q('.bar66[data-ref="'+valid+'"]')||jump])
 }
 if(remove)return model(title,'void',k('void78')?['核对影响','确认制作人和任务。作废会移除分派和负荷，保留记录。',q('#editor66 h2')]:
   ['不可作废','查看当前限制，关闭面板后重新选择。',q('.void78')],
   k('void78')&&['手动确认作废','仅在确定取消任务时点作废并再次确认，以操作回执为准。',k('void78')])
 if(!q('#start66'))return model(title,'locked',['不可调整','查看限制原因，关闭面板后重新选择。',q('#effect66')])
 return model(title,'dates',['核对制作人','确认原排期和制作人，换人时核对接收账号。',q('#target66')],
   ['设置起止日','按实际安排调整开始日、结束日，结束日计入排期。',q('#start66')],
   ['查看调整影响','核对负荷和生效方式。锁定或超节点等情况按页面提示走审批。',q('#effect66')],
   ['填写理由','按页面要求说明原因，避免填写敏感信息。',q('#reason66')],
   ['手动确认','核对后再确认调整。提交审批不表示排期已生效。',k('save66')])
})

 const actions={start82:startPersonal82,refresh82:recommend82,...actions79,...memberActions55,register55:newAccount55,back55:id=>signin(false,id),...support54.actions,...batchActions49,list:()=>exitTo('list'),updates:()=>exitTo('updates'),back:()=>exitTo(originPage),all:()=>{kind='';list()},reload:()=>load(),detail:openTask,signin:()=>signin(),logout:()=>{if(!allowReturn())return;const token=ticket;reset();if(token)remote({op:'logout',ticket:token}).catch(()=>{})}}
 async function run(button,fn){
   if(busy)return
   busy=true;toast()
   const old=button?.textContent
   if(button&&button.id!=='brand'){button.disabled=true;if(button.type==='submit'||button.dataset.key==='reload')button.textContent=button.form?.id==='report'?'提交中…':'处理中…'}
   try{await fn()}catch(e){toast(e.message,true)}
   finally{busy=false;if(page==='schedule66')schedule66.sync81(button?.dataset.key,true);if(button&&button.id!=='brand'){button.disabled=false;if(button.type==='submit'||button.dataset.key==='reload')button.textContent=old}}
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(b&&!b.disabled)run(b,()=>actions[b.dataset.key](b.dataset.ref))})
 document.addEventListener('submit',e=>{e.preventDefault();run(e.submitter,()=>submit(e.target))})
 function sweep(){
   if(busy||!ticket)return
   if(Date.now()>=expires){reset();toast('登录时间已到，请重新登录。',true);return}
   if(!document.hidden&&['detail','batch'].includes(page))void reconcile55()
   if(!document.hidden&&page==='schedule66')void schedule66.open(true).catch(e=>toast(e.message,true))
   if(!document.hidden&&page==='dispatch65')void dispatch65.open(true).catch(e=>toast(e.message,true))
   if(!document.hidden&&page==='members55')void fetchMembers55(true).catch(e=>toast(e.message,true))
   if(!document.hidden&&['list','updates','support54'].includes(page))support54.tick()
   if(!document.hidden&&['list','updates'].includes(page))load(page,true).catch(e=>toast(e.message,true))
 }
 setInterval(sweep,30000)
 window.addEventListener('pageshow',e=>{if(e.persisted)reset()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sweep()})
 function start(){
   const s=location.hash.match(/^#activate=([0-9a-f]{64})$/)
   if(location.hash||history.state?.personalStep)history.replaceState(null,'',location.pathname)
   reset()
   if(s){invite=s[1];signin(true)}
 }
 window.addEventListener('hashchange',start);start()
 queueMicrotask(()=>{if(page==='login'&&!mobile())drawVisual25()})
})()

/* Shared motion control */
/* Visual feedback only. No form actions or personal values are observed. */
;(()=>{
 'use strict'
 const doc=document,html=doc.documentElement,button=doc.getElementById('fxSwitch23')
 if(!button||doc.getElementById('fxPanel23'))return
 const prefs=window.matchMedia?.('(prefers-reduced-motion: reduce)')
 const modes=[['bold','强化酷炫版','扫光、图表展开、选中高光'],['normal','柔和自然版','轻按回弹，图表柔和过渡'],['quiet','微弱简单版','仅保留短暂的明暗反馈']]
 const valid=x=>modes.some(m=>m[0]===x)
 const saved=k=>{try{return localStorage.getItem(k)}catch{return null}}
 const keep=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
 const key='vfx.ui.fx23',safety='vfx.ui.motion.20',system=null
 let mode=saved(key)
 if(!valid(mode))mode='bold'
 let applied=''
 const box=doc.createElement('section')
 box.id='fxPanel23';box.hidden=true;box.setAttribute('aria-label','动效方案');box.setAttribute('role','dialog')
 box.innerHTML='<div class="fxHead23"><b>动效方案</b><button type="button" aria-label="关闭动效方案">×</button></div>'+
  '<div class="fxList23">'+modes.map(([k,n,d],i)=>'<button type="button" data-profile="'+k+'" aria-label="'+n+'"><i aria-hidden="true">'+
   '<svg viewBox="0 0 24 24"><path d="'+['M13 2 4 13h7l-1 9L20 9h-8z','M3 10q4-6 9 0t9 0M3 16q4-6 9 0t9 0','M5 12h14'][i]+'"/></svg></i><span><b>'+n+'</b><small>'+d+'</small></span><em aria-hidden="true">✓</em></button>').join('')+'</div>'+
  '<div class="fxPlay23"><div class="fxTrack23" aria-hidden="true"><i></i></div><button type="button" id="fxTry23"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 10 7-10 7z"/></svg>重播动效</button></div>'+
  '<label>减少动态效果<select aria-label="动效方案的减少动态效果"><option value="auto">跟随系统</option><option value="yes">始终减少</option><option value="no">完整动效</option></select></label><p role="status"></p>'
 doc.body.append(box)
 const choices=[...box.querySelectorAll('[data-profile]')],limit=box.querySelector('select'),message=box.querySelector('p')
 const play=box.querySelector('#fxTry23'),track=box.querySelector('.fxTrack23'),icon=play.querySelector('svg')
 const cached=system?.value||saved(safety)
 if(['yes','auto','no'].includes(cached))limit.value=cached
 const reduced=()=>limit.value==='yes'||(limit.value==='auto'&&!!prefs?.matches)
 function apply(){
   html.dataset.fx23=mode
   html.dataset.motion23=limit.value
   const off=reduced()
   html.toggleAttribute('data-reduce20',off)
   choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.profile===mode)))
   const title=modes.find(m=>m[0]===mode)[1]
   button.title='动效方案 · '+title+(off?' · 已减少动态效果':'')
   message.textContent=off?'已减少动态效果。选「完整动效」可体验三档。':title+' · 仅在此浏览器生效'
   const next=mode+'-'+off
   if(applied!==next){
     applied=next
     window.dispatchEvent(new Event('vfx:motion25'))
   }
 }
 const ease='cubic-bezier(.22,.8,.36,1)'
 const animate=(node,frames,duration)=>node?.animate?.(frames,{duration,easing:ease})
 // Draw in a detached, non-interactive layer. A route change or a label
 // replacement cannot truncate click feedback, or change the click target.
 function pulse(target,point){
   if(!target?.animate||reduced()||!target.isConnected)return
   const r=target.getBoundingClientRect()
   if(r.width<4||r.height<4||r.width>360||r.height>120)return
   const strong=mode==='bold',quiet=mode==='quiet'
   const layer=doc.createElement('span')
   layer.setAttribute('aria-hidden','true');layer.className='tapLayer23'
   const x=point?.detail?Math.max(0,Math.min(r.width,point.clientX-r.left)):r.width/2
   const y=point?.detail?Math.max(0,Math.min(r.height,point.clientY-r.top)):r.height/2
   const radius=Math.ceil(Math.hypot(Math.max(r.width-x,x),Math.max(r.height-y,y)))
   const color=getComputedStyle(target).borderRadius||'7px'
   Object.assign(layer.style,{position:'fixed',pointerEvents:'none',overflow:'hidden',display:'block',zIndex:'2147483600',margin:'0',padding:'0',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:color==='0px'?'7px':color})
   const rails=target.closest('#rail')
   if(rails){
     // Side controls move with the panel. Anchor to the icon instead of
     // leaving a detached flash at the old width.
     const graphic=target.querySelector('svg')
     if(!quiet&&graphic)animate(graphic,strong?[{transform:'scale(.78) rotate(-9deg)'},{transform:'scale(1.22) rotate(5deg)',offset:.44},{transform:'none'}]:[{transform:'scale(.85)'},{transform:'scale(1.06)',offset:.55},{transform:'none'}],strong?480:300)
     if(quiet)animate(target,[{opacity:.68},{opacity:1}],130)
     return
   }
   doc.body.append(layer)
   if(quiet)layer.style.background='#229e8f30'
   else {
     const wash=doc.createElement('i')
     Object.assign(wash.style,{display:'block',position:'absolute',top:(y-radius)+'px',left:(x-radius)+'px',width:radius*2+'px',height:radius*2+'px',borderRadius:'50%',background:strong?'radial-gradient(circle,#9feeff33 52%,#69dbff88 86%,#06aeed99 94%,transparent 100%)':'#46c9fb4a'})
     layer.append(wash)
     animate(wash,[{transform:'scale(.03)'},{transform:'scale(1.04)'}],strong?440:285)
     if(strong){
       const sweep=doc.createElement('i')
       Object.assign(sweep.style,{display:'block',position:'absolute',inset:'0',background:'linear-gradient(110deg,transparent 18%,#77e6ff55 34%,#fff9 49%,#72cdff4a 63%,transparent 79%)'})
       layer.append(sweep)
       animate(sweep,[{transform:'translateX(-90%)'},{transform:'translateX(110%)'}],465)
       layer.style.boxShadow='inset 0 0 0 1.5px #25bffd,0 0 14px #1499e566'
     }else layer.style.boxShadow='inset 0 0 0 1px #1694b977'
   }
   const fade=animate(layer,[{opacity:1},{opacity:.93,offset:.33},{opacity:0}],quiet?135:strong?555:355)
   fade.onfinish=fade.oncancel=()=>layer.remove()
 }
 function preview(){
   track.classList.toggle('end23')
   if(reduced())return
   window.dispatchEvent(new Event('vfx:replay25'))
   pulse(play)
   if(mode==='quiet')return
   animate(icon,mode==='bold'?[{transform:'translateX(-2px) scale(.7)'},{transform:'translateX(3px) scale(1.25)',offset:.44},{transform:'none'}]:[{transform:'scale(.84)'},{transform:'scale(1.06)',offset:.6},{transform:'none'}],mode==='bold'?500:300)
 }
 function visible(show,restore=false){
   box.hidden=!show;button.setAttribute('aria-expanded',String(show))
   if(show){apply();choices.find(b=>b.dataset.profile===mode).focus({preventScroll:true})}
   else if(restore)button.focus({preventScroll:true})
 }
 doc.addEventListener('click',ev=>{
   const path=ev.composedPath()
   const target=path.find(el=>el?.matches?.('button,[role=button]'))
   if(!box.hidden&&!path.includes(box)&&!path.includes(button))visible(false)
   if(!target||target.matches(':disabled,[aria-disabled=true],[draggable=true],.drag15,.strip,[data-profile],#fxTry23')||target.closest('.bar-task'))return
   pulse(target,ev)
 },true)
 button.addEventListener('click',()=>visible(box.hidden,true))
 box.querySelector('.fxHead23 button').onclick=()=>visible(false,true)
 choices.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.profile;keep(key,mode);apply();preview()}))
 play.onclick=preview
 limit.onchange=()=>{
   if(system){system.value=limit.value;system.dispatchEvent(new Event('change',{bubbles:true}))}
   else keep(safety,limit.value)
   apply();preview()
 }
 system?.addEventListener('change',()=>{limit.value=system.value;apply()})
 prefs?.addEventListener?.('change',apply)
 window.addEventListener('keydown',ev=>{
   if(box.hidden)return
   if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();visible(false,true)}
   else if(ev.key==='Tab'){
     const first=box.querySelector('button')
     if(ev.shiftKey&&doc.activeElement===first){ev.preventDefault();limit.focus()}
     if(!ev.shiftKey&&doc.activeElement===limit){ev.preventDefault();first.focus()}
   }
 },true)
 apply()
})()

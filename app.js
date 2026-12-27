'use strict';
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
 const speed=out=>tier()==='strong'?(out?252:394):(out?174:264)
 const duration=(out,chain)=>Math.round((chain?(out?384:552):(out?288:418))*(tier()==='strong'?1:.66))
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
     const q=crop(rect(r,4),limit)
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
   for(const n of c.keep||[]){
     if(n?.isConnected){const q=rect(n.getBoundingClientRect());if(ok(q))holes.push(q)}
   }
   const f=c.focus
   if(f&&f!==doc.body&&!el.contains(f)&&f.matches(':focus-visible')&&f.matches('input,select,button,textarea,a')){
     const r=f.getBoundingClientRect()
     if(r.width&&r.height)holes.push(rect(r,3))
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
   const dark=night?(t==='strong'?.21:.16):(t==='strong'?.14:.105)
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
   if(performance.now()<after&&!raf)raf=requestAnimationFrame(paint)
 }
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
 const readable={denied:'账号或密码错误、登录尝试过多或账号已停用。请核对后稍候再试。',password:'请设置至少 10 位且不超过 72 字节的独立密码，建议同时使用字母、数字和符号。',unavailable:'服务暂不可用，请稍后重试。',limited:'操作过于频繁，请过几分钟再试。',invite:'邀请已过期、已用过或已撤销。已设置密码可直接登录，未激活请联系负责人。',already_pending:'此任务已有待审提交，请返回任务查看。',job_changed:'排期或授权已变更，请返回任务刷新后核对。',reason_required:'申请调期需要填写原因。',invalid:'请核对进度、工时和日期后重试。'}
 function toast(t='',bad=false){status.className=bad?'error':'';status.textContent=t;if(t)window.scrollTo(0,0)}

 // Keep identifiers, account information and form contents out of the URL and browser history.
 const selection=new Map()
 let originPage='list',originY=0,chosen='',dirty=false,kind='',serial=0,step=0,goingBack=false,sort26='start'
 const stateName=t=>t.last?.state||'todo'
 const layouts26=[['manage','管理优先'],['focus','焦点优先'],['cards','作品卡片优先']]
 const layoutKey26='vfx.ui.memberLayout26'
 let layout26='manage',pickDay26='',pickJob26=''
 try{const saved=localStorage.getItem(layoutKey26);if(layouts26.some(([k])=>k===saved))layout26=saved}catch{}
 const routeName=k=>k==='updates'?'审核动态':'我的任务'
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
   if(changed||!ticket){compact=name==='list';drawer=false}
   if(!ticket){nav.replaceChildren();$('account').replaceChildren()}
   else{
     if(!nav.firstElementChild){
       nav.innerHTML=tab('我的任务','list','任务','M3 3v18h18 M7 6h8v2H7z M11 12h9v2h-9z M7 17h7')+
         tab('审核动态','updates','审核','M9 5H6a2 2 0 0 0-2 2v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a2 2 0 0 0-2-2h-3 M9 3h6v4H9z M8 14l3 3 5-6')
       $('account').innerHTML='<span class="handle"></span>'+btn('退出','logout','','xbutton')
     }
     $('account').querySelector('.handle').textContent=user
     for(const button of nav.children){
       const current=button.dataset.key===(name==='detail'?originPage:name)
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
   const keep=[]
   const focus=document.activeElement
   for(const area of [bar45,rail])if(area.contains(focus)&&focus.matches(':focus-visible')||area.matches(':hover'))keep.push(area)
   return {panel:panel45,source:[origin45],key:chosen,view:scene45,top:bar45.getBoundingClientRect().bottom,keep,focus}
 },[[$('rail'),{attributes:true,attributeFilter:['hidden']}],[document.body,{attributes:true,attributeFilter:['data-rail','data-view']}]])
 for(const el of [bar45,rail])for(const ev of ['pointerenter','pointerleave'])el.addEventListener(ev,()=>{if(panel45)lens45?.request()})


 function show(name,body){
   const changed=page!==name
   const fromPane=page==='detail'
   page=name;toast();dirty=false
   if(name==='detail')mount45(body)
   else{remove45();v.innerHTML=body;window.scrollTo(0,0)}
   if(!ticket){selection.clear();step=0;chosen='';kind='';originPage='list';goingBack=false;sort26='start';pickDay26='';pickJob26=''}
   updateRail(name,changed&&name!=='detail'&&(!fromPane||name!==originPage))
   document.body.dataset.view=name
   document.title=(name==='login'?'登录':name==='detail'?'任务详情':routeName(name))+' · VFX 个人工作台 v10.19.1'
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
 function allowReturn(){return !dirty||confirm('填报内容还未提交。确定放弃修改并离开？')}
 function leaveDetail(target=originPage,now=false){
   if(!now&&close45(()=>leaveDetail(target,true))){goingBack=target;return}
   const ax=scene45?matching45(scene45).indexOf(action45):-1
   const where=scroll45
   dirty=false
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
   if(page!=='detail')return load(target)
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
 window.addEventListener('beforeunload',e=>{if(dirty||busy&&page==='detail'){e.preventDefault();e.returnValue=''}})
 async function remote(body){
   const revision=epoch
   let res,obj
   try{
    res=await fetch(api,{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(22000)})
    obj=await res.json()
   }catch{throw Error('连接中断，请检查网络。若刚提交，请先刷新任务确认结果。')}
   ensure(revision===epoch,'登录状态已变化，请重新登录。')
   if(res.status===401&&ticket){reset();throw Error('登录已失效或访问已被收回，请重新登录。')}
   ensure(res.ok&&!obj.error,readable[obj.error]||'暂时无法完成操作，请稍后重试。')
   return obj
 }
 const artwork='<div class="art" aria-hidden="true">'+[[0,42],[29,49],[59,36],[12,42],[44,47]].map(([a,b])=>'<i style="margin-left:'+a+'%;width:'+b+'%"></i>').join('')+'</div>'
 function signin(activate=false,id=''){
   if(!activate)invite=''
   const fields=activate?((invite?'':'<label>邀请链接或激活码<input required name="code" autocomplete="off" placeholder="粘贴负责人发来的链接"></label>')+'<label>设置个人密码<input name="password" type="password" required minlength="10" autocomplete="new-password" placeholder="至少 10 位"></label><label>再次输入密码<input type="password" required name="confirm" autocomplete="new-password"></label>'):
    '<label>个人账号<input name="user" required value="'+esc(id)+'" autocapitalize="none" autocomplete="username" placeholder="请输入开通时的账号"></label><label>密码<input type="password" required name="password" autocomplete="current-password" placeholder="请输入个人密码"></label>'
   show('login','<div class="hero"><div><h1>个人排期与填报</h1><p>在甘特图上查看任务、填报进度和工时。<br>需要调期时，随填报一起提交申请。</p>'+artwork+'</div><form class="panel" id="'+(activate?'activate':'login')+'"><h2>'+(activate?'激活账号':'账号登录')+'</h2><small>'+(activate?'仅使用负责人单独发给你的邀请。请勿使用公司账号密码。':'首次使用请先打开负责人发来的邀请链接。')+'</small>'+fields+'<button class="primary" type="submit">'+(activate?'设置密码并激活':'登录')+'</button><div class="row sp">'+btn(activate?'返回登录':'首次激活',activate?'signin':'activate','','bare')+'<small>'+(activate?'一人一号':'忘记密码请联系负责人')+'</small></div></form></div>')
 }
 function reset(){
   epoch++;ticket='';items=[];user='';expires=0;invite='';signin()
 }
 function adopt(z){
   ensure(Array.isArray(z.items)&&z.user,'没有收到完整的任务清单，请重试。')
   items=z.items.sort((a,b)=>String(a.start||'9999').localeCompare(String(b.start||'9999')));user=z.user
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
   holder.innerHTML='<div class="nodeHead29"><b>我的关键需求节点</b><small>计划交付 · '+months.size+' 个月有安排</small></div><div class="dateRail26">'+nodes+'</div><div id="dateList26" hidden></div>'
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
   if(!items.length)return '<section class="panel">'+empty('暂无已分配的任务。请联系负责人发布，或稍后刷新。')+'</section>'
   const valid=items.filter(plan26)
   const min=valid.length?Math.min(...valid.map(t=>di(t.start))):0,end=valid.length?Math.max(...valid.map(t=>di(t.end)))+1:0,unit=Math.max(1,Math.ceil((end-min)/8)),len=8*unit
   const ticks=valid.length?Array.from({length:8},(_,i)=>'<b>'+iso(min+unit*i).slice(5).replace('-','/')+'</b>').join(''):''
   const today=day26()
   const offset=(Date.parse(today+'T00:00:00Z')-Date.parse(iso(min)+'T00:00:00Z'))/864e5
   const marker=offset>=0&&offset<len?'<i class="today" aria-hidden="true" style="left:'+((offset+.5)*100/len)+'%"></i>':''
   const controls=[['','全部任务'],['todo','待填报'],['rejected','待修改'],['pending','待审核'],['approved','已通过'],['closed','上次已关闭']]
   const filter=items.length>=5||kind?'<select id="kind" aria-label="筛选任务状态">'+controls.map(([id,name])=>'<option value="'+id+'" '+(kind===id?'selected':'')+'>'+name+' ('+(id?items.filter(t=>stateName(t)===id):items).length+')</option>').join('')+'</select>':'<b>任务 / 计划日期</b>'
   return '<section class="schedule" aria-label="我的甘特排期"><div class="grid axisRow"><div class="axis">'+filter+'</div><div class="scale">'+ticks+marker+'</div><div class="fact">已批进度 / 工时</div><div class="act">状态与填报</div></div>'+
   (rows.map((t,i)=>{
     const pending=stateName(t)==='pending',revise=stateName(t)==='rejected'
     const title=esc(t.title),pct=currentProgress(t),dated=plan26(t),track=dated?(di(t.start)-min)*100/len:0,width=dated?(di(t.end)+1-di(t.start))*100/len:0
     const cmd=pending?'查看':revise?'修改':t.last?.state==='approved'?'更新':'填报'
     return (receipt?.at===i?receipt.line:'')+'<div data-due26="'+(valid26(t.end)?t.end:'')+'" class="grid item'+(receipt?.job===t.job?' sent26':'')+(pickJob26===t.job?' picked26':'')+'"><div class="axis"><button class="job" type="button" data-key="detail" data-ref="'+esc(t.job)+'">'+title+'</button><small>'+(dated?t.start+' 至 '+t.end:'计划日期待核对')+'</small></div>'+
      (dated?'<div class="lane">'+marker+'<button type="button" class="strip '+(width<10?'short ':'')+(t.report?'confirmed ':'')+(pending?'pending':revise?'revise':pct===100?'finished':'')+'" title="'+title+' · '+cmd+'" aria-label="'+title+'，'+cmd+'" tabindex="-1" data-key="detail" data-ref="'+esc(t.job)+'" style="left:'+track+'%;width:'+width+'%;--fill:'+pct+'%"><i class="track25" aria-hidden="true">'+(pct?'<i class="approved25"></i>':'')+'<i class="shine25"></i></i><b>'+title+'</b></button></div>':'<div class="lane"></div>')+
      '<div class="fact'+(t.report?' reported':'')+'">'+(t.report?'<strong>'+pct+'%</strong><span>'+esc(t.report.hours)+' h</span>':'<small>'+(pending?'待审 · 暂无已批':'暂无实报')+'</small>')+'</div>'+
      '<div class="act">'+(t.last?badge(t):'')+btn(cmd,'detail',t.job,pending?'quiet':'text-action')+'</div></div>'
   }).join('')||'<div class="empty">'+(receipt?'已处理完当前筛选的任务。':'此状态下没有任务。')+btn('显示全部','all','','bare')+'</div>')+
   (receipt?.at===rows.length?receipt.line:'')+
   '<footer class="chart-foot"><span>条长为计划日期 · 底线为已批进度 · 100% 仍需验收</span>'+(marker?'<span><i></i>今天 '+esc(today.slice(5).replace('-','/'))+'</span>':'')+'</footer></section>'
 }
 function queue26(){
   const rows=items.filter(t=>!kind||stateName(t)===kind)
   const rank=t=>({rejected:0,todo:1,pending:2,approved:3,closed:4})[stateName(t)]??5
   const due=(a,b)=>String(a.end||'9999').localeCompare(String(b.end||'9999'))
   if(sort26==='action')rows.sort((a,b)=>rank(a)-rank(b)||due(a,b))
   if(sort26==='end')rows.sort(due)
   return rows
 }
 function list(receipt){
   const rows=queue26()
   const total=items.reduce((s,t)=>s+Math.round((t.report?.hours||0)*100),0)/100
   const parts=[['rejected','待修改','#b74611'],['todo','待填报','#d28b41'],['pending','待审核','#70839a'],['approved','已通过','#639078'],['closed','已关闭','#a6a598']].map(([id,label,color])=>({id,label,color,n:items.filter(t=>stateName(t)===id).length})).filter(q=>q.n)
   const distribution=parts.map(s=>'<i style="flex:'+s.n+';background:'+s.color+'"></i>').join('')
   const metrics='<div class="summary"><span>共 <b>'+items.length+'</b> 项</span>'+(parts.length?'<div class="distribution26" aria-hidden="true">'+distribution+'</div>':'')+parts.map(s=>'<button type="button" data-status26="'+s.id+'" aria-pressed="'+(s.id===kind)+'" style="--tone:'+s.color+'">'+s.label+' '+s.n+'</button>').join('')+'<span>已批累计 <b>'+total+'</b> 小时</span></div>'
   const order=items.length>1?'<select id="sort26" aria-label="任务排序">'+[['start','按开始日'],['end','交付日优先'],['action','待修改优先']].map(([id,label])=>'<option value="'+id+'" '+(sort26===id?'selected':'')+'>'+label+'</option>').join('')+'</select>':''
   const modes='<div class="layouts26" role="group" aria-label="首页排版">'+layouts26.map(([id,n])=>'<button type="button" data-layout26="'+id+'" aria-pressed="'+(layout26===id)+'">'+n+'</button>').join('')+'</div>'
   show('list','<div class="row heading task-head"><h1>我的任务</h1>'+modes+order+btn('刷新','reload')+'</div><div id="work26" data-view26="'+layout26+'">'+metrics+'<section id="days26" aria-label="我的关键需求节点"></section>'+chart(rows,receipt)+'</div>')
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
 const details=(t,inline=false)=>t.last?'<div class="entry"><div class="row">'+(inline?'':badge(t))+'<small>'+esc(dateLabel(t.last.decided||t.last.submitted))+'</small></div><p>本次提交　'+info(t.last)+'　·　'+esc(t.last.start)+' 至 '+esc(t.last.end)+'</p><p class="note">'+esc(t.last.note)+'</p>'+(t.last.reason?'<p class="notice note">审核意见　'+esc(t.last.reason)+'</p>':'')+'</div>':''
 function updates(){
   const rows=items.filter(t=>t.last).sort((a,b)=>Date.parse(b.last.decided||b.last.submitted)-Date.parse(a.last.decided||a.last.submitted))
   const groups=[['rejected','需要修改'],['pending','等待审核'],['done','已处理']].map(([state,label])=>{
     const group=rows.filter(t=>state==='done'?!['rejected','pending'].includes(stateName(t)):stateName(t)===state)
     return group.length?'<section class="updateGroup26 '+state+'"><h2>'+label+' <small>'+group.length+' 项</small></h2><div>'+group.map(t=>'<section class="panel"><div class="row"><div>'+itemTitle(t)+'</div>'+btn(state==='rejected'?'去修改':'查看任务','detail',t.job)+'</div><div class="progress26" aria-hidden="true"><i style="width:'+Math.min(100,Math.max(0,Number(t.last.progress)||0))+'%"></i></div>'+details(t)+'</section>').join('')+'</div></section>':''
   }).join('')
   show('updates',lead('审核动态','每项任务显示最近一次提交，按处理状态分组。',btn('刷新','reload'))+(groups||empty('提交后可在这里查看审核进展。')))
 }
 const find=id=>{const t=items.find(x=>x.job===id);ensure(t,'任务已变更，请先刷新。');return t}
 function detail(id){
   const t=find(id),d=t.last?.state==='rejected'?t.last:t.report||{},moving=d.start&&(d.start!==t.start||d.end!==t.end)
   const head='<div class="trail">'+btn('← 返回'+routeName(originPage),'back','','bare')+'<span>任务详情</span></div>'+lead(t.title,'')
   const meter=currentProgress(t)?'<i class="approved25" aria-hidden="true" style="--fill:'+currentProgress(t)+'%"></i>':''
   const desc='<div class="row plan"><div><b>计划日期　'+esc(t.start)+' 至 '+esc(t.end)+'</b><small>'+(t.report?'已批　'+info(t.report):'暂无已批准的实报')+'</small></div>'+badge(t)+meter+'</div>'
   if(t.last?.state==='pending'){show('detail',head+'<section class="panel">'+desc+details(t,true)+'<p class="notice">已提交，等待审核。</p></section>');return}
   show('detail',head+'<form id="report" data-job="'+esc(id)+'" class="panel">'+desc+
   (t.last?.reason?'<p class="notice note">审核意见　'+esc(t.last.reason)+'</p>':'')+
   '<div class="pair sp"><label>个人进度（%）<input required inputmode="numeric" type="number" name="progress" min="0" max="100" step="1" placeholder="0–100" value="'+(d.progress??'')+'"></label><label>累计实际工时（小时）<input required aria-describedby="effort26" inputmode="decimal" type="number" name="hours" min="0" max="9999" step="0.01" placeholder="例如 7.5" value="'+(d.hours??'')+'"></label></div><small id="effort26" aria-live="polite"></small>'+
   '<label>问题说明 / 调期原因<textarea rows="4" name="note" maxlength="1200" placeholder="进展、需要协助的事项，或申请调期的原因">'+esc(d.note)+'</textarea></label>'+
   '<details '+(moving?'open':'')+'><summary>申请调整排期</summary><div class="pair sp"><label>开始日<input required type="date" name="start" value="'+esc(d.start||t.start)+'"></label><label>结束日（含）<input required type="date" name="end" value="'+esc(d.end||t.end)+'"></label></div><small>如需调期，请注明原因并保留原工作日数。</small></details>'+
   '<div class="tools right sp">'+'<button class="primary" type="submit">提交审核</button></div></form>')
 }
 async function load(target=page,quiet=false){
   const z=await remote({op:'list',ticket})
   if(quiet&&(busy||page!==target||!ticket||page==='detail'))return
   const before=JSON.stringify(items);adopt(z)
   if(quiet&&JSON.stringify(items)===before)return
   const y=scrollY
   if(target==='updates')updates();else list()
   if(quiet)scrollTo(0,y)
 }
 async function login(name,password){
   const z=await remote({op:'login',user:name.trim().toLowerCase(),password})
   ensure(z.ticket,'请重新登录。');adopt(z)
   ticket=z.ticket;expires=Date.now()+(Number(z.seconds)||3600)*1000;epoch++;list()
 }
 async function submit(form){
   const x=Object.fromEntries(new FormData(form))
   if(form.id==='login')return login(x.user,x.password)
   if(form.id==='activate'){
    const code=invite||x.code.trim().split('#activate=').pop()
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
     ensure(result?.last?.state==='pending'&&result.last.progress===values.progress&&result.last.hours===values.hours&&result.last.start===x.start&&result.last.end===x.end,'未能核对回执。请先检查审核动态，再决定是否重试。')
     adopt(z)
   }finally{
     form.removeAttribute('aria-busy');fields.forEach(f=>f.disabled=false)
   }
   dirty=false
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
 const actions={list:()=>exitTo('list'),updates:()=>exitTo('updates'),back:()=>exitTo(originPage),all:()=>{kind='';list()},reload:()=>load(),detail:openTask,activate:()=>signin(true),signin:()=>signin(),logout:()=>{if(!allowReturn())return;const token=ticket;reset();if(token)remote({op:'logout',ticket:token}).catch(()=>{})}}
 async function run(button,fn){
   if(busy)return
   busy=true;toast()
   const old=button?.textContent
   if(button&&button.id!=='brand'){button.disabled=true;if(button.type==='submit'||button.dataset.key==='reload')button.textContent=button.form?.id==='report'?'提交中…':'处理中…'}
   try{await fn()}catch(e){toast(e.message,true)}
   finally{busy=false;if(button&&button.id!=='brand'){button.disabled=false;if(button.type==='submit'||button.dataset.key==='reload')button.textContent=old}}
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(b&&!b.disabled)run(b,()=>actions[b.dataset.key](b.dataset.ref))})
 document.addEventListener('submit',e=>{e.preventDefault();run(e.submitter,()=>submit(e.target))})
 function sweep(){
   if(busy||!ticket)return
   if(Date.now()>=expires){reset();toast('登录时间已到，请重新登录。',true);return}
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

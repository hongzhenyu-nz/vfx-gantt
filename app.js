'use strict';
(function(){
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
 let ticket='',items=[],user='',page='',busy=false,expires=0,epoch=0,invite=''
 const readable={denied:'账号或密码错误、登录尝试过多或账号已停用。请核对后稍候再试。',password:'请设置至少 10 位且不超过 72 字节的独立密码，建议同时使用字母、数字和符号。',unavailable:'服务暂不可用，请稍后重试。',limited:'操作过于频繁，请过几分钟再试。',invite:'邀请已过期、已用过或已撤销。已设置密码可直接登录，未激活请联系负责人。',already_pending:'此任务已有待审提交，请返回任务查看。',job_changed:'排期或授权已变更，请返回任务刷新后核对。',reason_required:'申请调期需要填写原因。',invalid:'请核对进度、工时和日期后重试。'}
 function toast(t='',bad=false){status.className=bad?'error':'';status.textContent=t;if(t)window.scrollTo(0,0)}

 // Keep identifiers, account information and form contents out of the URL and browser history.
 const selection=new Map()
 let originPage='list',originY=0,chosen='',dirty=false,kind='',serial=0,step=0,goingBack=false
 const stateName=t=>t.last?.state||'todo'
 const routeName=k=>k==='updates'?'审核动态':'我的任务'
 function show(name,body){
   page=name;v.innerHTML=body;toast();window.scrollTo(0,0);dirty=false
   if(!ticket){selection.clear();step=0;chosen='';kind='';originPage='list';goingBack=false}
   const main=name==='detail'?originPage:name
   const tab=(name,key)=>btn(name,key,'',key===main?'active':'bare')
   nav.innerHTML=ticket?'<div class="tabs">'+tab('我的任务','list')+tab('审核动态','updates')+'</div><div class="account"><span class="handle">'+esc(user)+'</span>'+btn('退出','logout','','xbutton')+'</div>':''
   nav.querySelector('.active')?.setAttribute('aria-current','page')
   document.body.dataset.view=name
   document.title=(name==='login'?'登录':name==='detail'?'任务详情':routeName(name))+' · VFX 个人工作台 v10.8.1'
   document.getElementById('brand').disabled=!ticket
   const form=$('report')
   if(form)form.addEventListener('input',()=>{dirty=true})
   if(name==='detail')v.querySelector('h1')?.focus({preventScroll:true})
 }
 function allowReturn(){return !dirty||confirm('填报内容还未提交。确定放弃修改并离开？')}
 function leaveDetail(target=originPage){
   dirty=false
   if(target==='updates')updates();else list()
   if(target===originPage)window.scrollTo(0,originY)
   const match=[...v.querySelectorAll('[data-key="detail"]')].find(el=>el.dataset.ref===chosen)
   if(match&&target===originPage)match.focus({preventScroll:true})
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
   originPage=page==='updates'?'updates':'list';originY=window.scrollY;chosen=ref;step=++serial
   try{
     history.pushState({personalStep:step},'',location.pathname)
     selection.clear();selection.set(step,{ref,from:originPage,y:originY,filter:kind})
   }catch{step=0}
   detail(ref)
 }
 window.addEventListener('popstate',()=>{
   if(!ticket)return
   if(history.state?.personalStep===step&&step)return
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
   items=z.items.sort((a,b)=>a.start.localeCompare(b.start));user=z.user
 }

 const phase=t=>({pending:'待审核',approved:'已通过',rejected:'待修改',closed:'上次已关闭'})[t.last?.state]||'待填报'
 const badge=t=>'<span class="tag '+(t.last?.state==='rejected'?'warn':t.last?.state==='pending'?'sent':t.last?.state==='approved'?'good':'')+'">'+phase(t)+'</span>'
 const lead=(title,desc,extra='')=>'<div class="row heading"><div><h1 tabindex="-1">'+esc(title)+'</h1>'+(desc?'<small>'+esc(desc)+'</small>':'')+'</div>'+extra+'</div>'
 const empty=t=>'<div class="empty">'+esc(t)+'</div>'
 const itemTitle=t=>'<b>'+esc(t.title)+'</b><small>'+esc(t.start)+' 至 '+esc(t.end)+'</small>'
 const currentProgress=t=>t.report&&Number.isFinite(t.report.progress)?Math.max(0,Math.min(100,t.report.progress)):0
 function chart(rows){
   if(!items.length)return '<section class="panel">'+empty('暂无已分配的任务。请联系负责人发布，或稍后刷新。')+'</section>'
   const min=Math.min(...items.map(t=>di(t.start))),end=Math.max(...items.map(t=>di(t.end)))+1,unit=Math.max(1,Math.ceil((end-min)/8)),len=8*unit
   const ticks=Array.from({length:8},(_,i)=>'<b>'+iso(min+unit*i).slice(5).replace('-','/')+'</b>').join('')
   const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'})
   const offset=(Date.parse(today+'T00:00:00Z')-Date.parse(iso(min)+'T00:00:00Z'))/864e5
   const marker=offset>=0&&offset<len?'<i class="today" aria-hidden="true" style="left:'+((offset+.5)*100/len)+'%"></i>':''
   const controls=[['','全部任务'],['todo','待填报'],['rejected','待修改'],['pending','待审核'],['approved','已通过'],['closed','上次已关闭']]
   const filter=items.length>=5||kind?'<select id="kind" aria-label="筛选任务状态">'+controls.map(([id,name])=>'<option value="'+id+'" '+(kind===id?'selected':'')+'>'+name+' ('+(id?items.filter(t=>stateName(t)===id):items).length+')</option>').join('')+'</select>':'<b>任务 / 计划日期</b>'
   return '<section class="schedule" aria-label="我的甘特排期"><div class="grid axisRow"><div class="axis">'+filter+'</div><div class="scale">'+ticks+marker+'</div><div class="fact">已批进度 / 工时</div><div class="act">状态与填报</div></div>'+
   (rows.map(t=>{
     const pending=stateName(t)==='pending',revise=stateName(t)==='rejected'
     const title=esc(t.title),pct=currentProgress(t),track=(di(t.start)-min)*100/len,width=(di(t.end)+1-di(t.start))*100/len
     const cmd=pending?'查看':revise?'修改':t.last?.state==='approved'?'更新':'填报'
     return '<div class="grid item"><div class="axis"><button class="job" type="button" data-key="detail" data-ref="'+esc(t.job)+'">'+title+'</button><small>'+esc(t.start)+' 至 '+esc(t.end)+'</small></div>'+
      '<div class="lane">'+marker+'<button type="button" class="strip '+(width<10?'short ':'')+(t.report?'confirmed ':'')+(pending?'pending':revise?'revise':pct===100?'finished':'')+'" title="'+title+' · '+cmd+'" aria-label="'+title+'，'+cmd+'" tabindex="-1" data-key="detail" data-ref="'+esc(t.job)+'" style="left:'+track+'%;width:'+width+'%;--fill:'+pct+'%"><b>'+title+'</b></button></div>'+
      '<div class="fact'+(t.report?' reported':'')+'">'+(t.report?'<strong>'+pct+'%</strong><span>'+esc(t.report.hours)+' h</span>':'<small>暂无实报</small>')+'</div>'+
      '<div class="act">'+(t.last?badge(t):'')+btn(cmd,'detail',t.job,pending?'quiet':'text-action')+'</div></div>'
   }).join('')||'<div class="empty">此状态下没有任务。'+btn('显示全部','all','','bare')+'</div>')+
   '<footer class="chart-foot"><span>点任务名或甘特条查看详情</span>'+(marker?'<span><i></i>今天 '+esc(today.slice(5).replace('-','/'))+'</span>':'')+'</footer></section>'
 }
 function list(){
   const rows=kind?items.filter(t=>stateName(t)===kind):items
   const total=items.reduce((s,t)=>s+Math.round((t.report?.hours||0)*100),0)/100
   const pending=items.filter(t=>stateName(t)==='pending').length,revise=items.filter(t=>stateName(t)==='rejected').length
   const metrics='<div class="summary"><span>共 <b>'+items.length+'</b> 项</span>'+(revise?'<span class="attention">待修改 <b>'+revise+'</b></span>':'')+(pending?'<span>待审核 <b>'+pending+'</b></span>':'')+'<span>已批累计 <b>'+total+'</b> 小时</span></div>'
   show('list','<div class="row heading task-head"><h1>我的任务</h1>'+metrics+btn('刷新','reload')+'</div>'+chart(rows))
   if($('kind'))$('kind').onchange=e=>{kind=e.target.value;list();$('kind')?.focus({preventScroll:true})}
 }
 const details=(t,inline=false)=>t.last?'<div class="entry"><div class="row">'+(inline?'':badge(t))+'<small>'+esc(dateLabel(t.last.decided||t.last.submitted))+'</small></div><p>本次提交　'+info(t.last)+'　·　'+esc(t.last.start)+' 至 '+esc(t.last.end)+'</p><p class="note">'+esc(t.last.note)+'</p>'+(t.last.reason?'<p class="notice note">审核意见　'+esc(t.last.reason)+'</p>':'')+'</div>':''
 function updates(){
   const rows=items.filter(t=>t.last).sort((a,b)=>Date.parse(b.last.decided||b.last.submitted)-Date.parse(a.last.decided||a.last.submitted))
   show('updates',lead('审核动态','每项任务仅展示最近一次提交。',btn('刷新','reload'))+(rows.map(t=>'<section class="panel"><div class="row"><div>'+itemTitle(t)+'</div>'+btn('查看任务','detail',t.job)+'</div>'+details(t)+'</section>').join('')||empty('提交后可在这里查看审核进展。')))
 }
 const find=id=>{const t=items.find(x=>x.job===id);ensure(t,'任务已变更，请先刷新。');return t}
 function detail(id){
   const t=find(id),d=t.last?.state==='rejected'?t.last:t.report||{},moving=d.start&&(d.start!==t.start||d.end!==t.end)
   const head='<div class="trail">'+btn('← 返回'+routeName(originPage),'back','','bare')+'<span>任务详情</span></div>'+lead(t.title,'')
   const desc='<div class="row plan"><div><b>计划日期　'+esc(t.start)+' 至 '+esc(t.end)+'</b><small>'+(t.report?'已批　'+info(t.report):'暂无已批准的实报')+'</small></div>'+badge(t)+'</div>'
   if(t.last?.state==='pending'){show('detail',head+'<section class="panel">'+desc+details(t,true)+'<p class="notice">已提交，等待审核。</p></section>');return}
   show('detail',head+'<form id="report" data-job="'+esc(id)+'" class="panel">'+desc+
   (t.last?.reason?'<p class="notice note">审核意见　'+esc(t.last.reason)+'</p>':'')+
   '<div class="pair sp"><label>个人进度（%）<input required inputmode="numeric" type="number" name="progress" min="0" max="100" step="1" placeholder="0–100" value="'+(d.progress??'')+'"></label><label>累计实际工时（小时）<input required inputmode="decimal" type="number" name="hours" min="0" max="9999" step="0.01" placeholder="例如 7.5" value="'+(d.hours??'')+'"></label></div><small>填写本分段截至目前的累计总工时。审批后会替换上一次的值。</small>'+
   '<label>问题说明 / 调期原因<textarea rows="4" name="note" maxlength="1200" placeholder="进展、需要协助的事项，或申请调期的原因">'+esc(d.note)+'</textarea></label>'+
   '<details '+(moving?'open':'')+'><summary>申请调整排期</summary><div class="pair sp"><label>开始日<input required type="date" name="start" value="'+esc(d.start||t.start)+'"></label><label>结束日（含）<input required type="date" name="end" value="'+esc(d.end||t.end)+'"></label></div><small>如需调期，请注明原因并保留原工作日数。</small></details>'+
   '<div class="tools right sp">'+'<button class="primary" type="submit">提交审核</button></div></form>')
 }
 async function load(target=page,quiet=false){
   const z=await remote({op:'list',ticket})
   if(quiet&&(busy||page!==target||!ticket))return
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
   const z=await remote({op:'submit',ticket,job:t.job,revision:t.revision,...values,start:x.start,end:x.end,note:x.note.trim()})
   adopt(z);dirty=false;kind='';selection.clear();step=0;chosen='';goingBack=false;list();toast('已在线提交，等待审核。你可以在「审核动态」查看结果。')
 }
 const actions={list:()=>exitTo('list'),updates:()=>exitTo('updates'),back:()=>exitTo(originPage),all:()=>{kind='';list()},reload:()=>load(),detail:openTask,activate:()=>signin(true),signin:()=>signin(),logout:()=>{if(!allowReturn())return;const token=ticket;reset();if(token)remote({op:'logout',ticket:token}).catch(()=>{})}}
 async function run(button,fn){
   if(busy)return
   busy=true;toast()
   const old=button?.textContent
   if(button&&button.id!=='brand'){button.disabled=true;if(button.type==='submit'||button.dataset.key==='reload')button.textContent='处理中…'}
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
})()

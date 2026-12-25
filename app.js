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
 const header=(r,kind)=>{
    ensure(r?.format==='vfx-exchange-1'&&r.kind===kind,'文件类型不符，请选择对应的 VFX 文件')
    ensure(Array.isArray(r.items)&&r.items.length>0&&r.items.length<=100&&new Set(r.items.map(v=>id(v.ref))).size===r.items.length,'分段为空、重复或数量超限')
    return {format:r.format,kind,ticket:id(r.ticket)}
 }
 function assignment(x){
    const b=header(x,'work')
    ensure(Number.isSafeInteger(x.expires)&&x.expires>Date.now(),'任务单已过期，请联系负责人重新生成')
    return {...b,expires:x.expires,items:x.items.map(t=>{
      ensure(di(t.start)<=di(t.end),'排期范围不正确')
      return {ref:t.ref,title:str(t.title,100),start:t.start,end:t.end,report:t.report?stats(t.report):null}
    })}
 }
 function response(x,a){
    const b=header(x,'reply')
    ensure(a.ticket===b.ticket&&a.expires>Date.now(),'任务单已失效或不匹配')
    return {...b,items:x.items.map(t=>{
      const z=a.items.find(v=>v.ref===t.ref);ensure(z,'回执包含未分配的分段')
      const note=str(t.note,1200),moving=t.start!==z.start||t.end!==z.end
      ensure(di(t.start)<=di(t.end),'结束日期早于开始日期')
      ensure(!moving||note,'请在问题说明中填写调期原因')
      return {ref:t.ref,...stats(t),note,start:t.start,end:t.end,moving}
    })}
 }
 function receipt(x){
   const h=header(x,'result')
   return {...h,items:x.items.map(t=>{ensure(['approved','rejected'].includes(t.state),'处理结果无效');return {ref:t.ref,state:t.state,reason:str(t.reason),title:str(t.title,100)}})}
 }
 const save=(obj,name)=>{
   const u=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}))
   const a=document.createElement('a');a.href=u;a.download='VFX-'+name+'-'+obj.ticket.slice(-8)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)
 }
 async function read(f){
    ensure(f&&f.size>0&&f.size<=600000,'请选择小于 600 KB 的任务或回执文件')
    try{return JSON.parse((await f.text()).replace(/^\ufeff/,''))}catch{throw Error('无法读取该文件，请使用原始 JSON 文件')}
 }
 const btn=(text,key,value='',style='')=>`<button type="button" data-key="${key}" data-ref="${esc(value)}" class="${style}">${esc(text)}</button>`
 const dateLabel=x=>new Date(x).toLocaleString('zh-CN',{hour12:false})
 const label=t=>`<b>${esc(t.title)}</b><small>${t.start} 至 ${t.end}　·　${esc(t.ref.slice(-5))}</small>`
 const info=t=>t?esc(t.progress)+'%　·　'+esc(t.hours)+' h':'尚无实报'
 globalThis.VFXWire={ensure,esc,rid,id,iso,di,str,stats,assignment,response,receipt,save,read,btn,dateLabel,label,info}
})();

;(function(){
 const {btn,ensure,esc,assignment,response,receipt,save,read,dateLabel,label,info,iso,di}=VFXWire
 const $=id=>document.getElementById(id),view=$('content'),menu=$('menu'),msg=$('notice')
 let data=null,lines=[],result=null
 function notice(t='',bad=false){msg.className=bad?'error':'';msg.textContent=t;if(t)msg.scrollIntoView({block:'nearest'})}
 function show(body,nav=''){view.innerHTML=body;menu.innerHTML=nav;window.scrollTo(0,0);notice()}
 const draftKey=()=> 'vfx.9.8.draft.'+data.ticket
 const welcome=()=>show(`<div class="hero"><div><div class="eyebrow">个人排期　/　任务更新</div><h1>查看排期，提交进展</h1>
 <p>打开负责人发给你的任务单，填写个人进度、累计实际工时、问题说明或调期申请。</p>
 <div class="art" aria-hidden="true">${[[0,40],[24,52],[62,34],[10,43],[44,40]].map(([a,b])=>'<i style="margin-left:'+a+'%;width:'+b+'%"></i>').join('')}</div></div>
 <section class="panel"><h2>打开我的任务</h2><p class="muted">请选择负责人单独发给你的 VFX 任务单或审批结果文件（.json）。</p>${btn('选择文件','choose','','primary')}<div class="entry"><b>怎样交回进展？</b><p>填好后点“导出回执”，将文件通过约定渠道单独发回负责人。</p></div>
 <small>此页在本机处理文件，没有自动上传。请勿在公用设备保存草稿。网站不会索取密码。</small></section></div>`)
 const lookup=ref=>lines.find(t=>t.ref===ref)
 function list(){
    const items=data.items.slice().sort((a,b)=>a.start.localeCompare(b.start))
    const min=Math.min(...items.map(t=>di(t.start))),end=Math.max(...items.map(t=>di(t.end)))+1,step=Math.max(1,Math.ceil((end-min)/8)),len=8*step
    const date=i=>iso(min+step*i).slice(5).replace('-','.')
    const chart='<div class="sheet"><div class="grid"><span></span><div class="scale">'+Array.from({length:8},(_,i)=>'<b>'+date(i)+'</b>').join('')+'</div></div>'+
    items.map(t=>`<div class="grid"><div>${label(t)}</div><div class="lane"><button class="strip" title="${esc(t.title)}" data-key="edit" data-ref="${t.ref}" style="left:${(di(t.start)-min)*100/len}%;width:${(di(t.end)+1-di(t.start))*100/len}%"><b>${esc(t.title)} · ${lookup(t.ref)?.progress??t.report?.progress??'—'}%</b></button></div></div>`).join('')+'</div>'
    const some=lines.length>0
    show(`<div class="row"><div><div class="eyebrow">个人工作台　/　我的任务</div><h1>本次填报</h1><small>任务单尾号 ${data.ticket.slice(-8)}　·　${dateLabel(data.expires)} 到期</small></div>
    <div class="tools">${btn('打开其他文件','choose')}${some?btn('导出回执','send','','primary'):''}</div></div>
    <div class="numbers">${[['分配任务',items.length+' 段'],['已填写',lines.length+' 段'],['本次所报累计', (lines.reduce((a,x)=>a+Math.round(x.hours*100),0)/100).toFixed(2)+' h'],['调期申请',lines.filter(t=>t.moving).length+' 项']].map(([k,v])=>'<div class="num"><small>'+k+'</small><strong>'+v+'</strong></div>').join('')}</div>
    <section class="panel"><h2>进度与工时</h2><small>可只更新部分任务。导出后需单独把回执文件发回负责人。</small>${items.map(t=>{
      const v=lookup(t.ref)
      return `<div class="entry row"><div>${label(t)}<small>原记录　${info(t.report)}</small></div><div class="tools">${v?'<span class="tag">'+info(v)+(v.moving?' · 调期':'')+'</span>'+btn('移除草稿','remove',t.ref,'bare'):''}${btn(v?'修改填报':'填报更新','edit',t.ref,'primary')}</div></div>`
    }).join('')}</section>
    <section class="panel"><h2>我的排期</h2><div class="scroll sp">${chart}</div></section>`,btn('清除本机草稿并退出','exit','','xbutton'))
 }
 function edit(ref){
   const t=data.items.find(v=>v.ref===ref),d=lookup(ref)||t.report||{}
   show(`<div class="row"><div><div class="eyebrow">我的任务　/　填报更新</div><h1>${esc(t.title)}</h1></div>${btn('返回任务','list')}</div>
   <form class="panel" id="report" data-ref="${ref}"><div class="tag">${t.start} 至 ${t.end}</div> <span class="muted">上次已通过　${info(t.report)}</span>
   <div class="pair"><label>个人进度（%）<input type="number" name="progress" required min="0" max="100" step="1" placeholder="0–100" value="${d.progress??''}"></label>
   <label>累计实际工时（小时）<input type="number" required name="hours" min="0" max="9999" step="0.01" placeholder="例如 7.5" value="${d.hours??''}"></label></div>
   <small>填写这个分段截至目前的总工时。进度 100% 仍需验收。</small>
   <label>问题说明 / 调期原因<textarea name="note" maxlength="1200" rows="4" placeholder="填写进展、需要协助的事项或调整日期的原因">${esc(d.note)}</textarea></label>
   <details ${d.moving?'open':''}><summary>申请调整排期</summary><div class="pair"><label>申请开始日<input type="date" required name="start" value="${d.start||t.start}"></label><label>申请结束日（含）<input type="date" required name="end" value="${d.end||t.end}"></label></div>
   <small>调期需要注明原因。保持原日期可仅提交进度和工时。</small></details>
   <div class="tools right sp">${btn('取消','list')}<button class="primary" type="submit">保存到本机草稿</button></div></form>`)
 }
 function packet(replies=lines){return response({format:data.format,kind:'reply',ticket:data.ticket,items:replies},data)}
 function update(next){
    lines=next
    let saved=true
    try{if(lines.length)localStorage.setItem(draftKey(),JSON.stringify(packet()));else localStorage.removeItem(draftKey())}catch{saved=false}
    list()
    notice(!saved?'浏览器未能保存草稿，离开前请先导出回执。':lines.length?'草稿已保存在本机。导出回执后单独发给负责人。':'已移除草稿。',!saved)
 }
 function present(x){
    if(x.kind==='result'){
        result=receipt(x)
        show('<h1>审批结果</h1><p>任务单尾号 '+result.ticket.slice(-8)+'</p><div class="panel">'+result.items.map(v=>'<div class="entry"><div class="row"><b>'+esc(v.title)+'</b><span class="tag">'+(v.state==='approved'?'已通过':'已退回')+'</span></div><p class="note">'+esc(v.reason)+'</p></div>').join('')+'</div>',btn('打开任务单','choose','','xbutton')+btn('退出','exit','','bare'));return
    }
    data=assignment(x);lines=[]
    try{const prev=JSON.parse(localStorage.getItem(draftKey()));if(prev)lines=response(prev,data).items}catch{}
    list();if(lines.length)notice('已恢复此任务单的本机草稿。')
 }
 $('choose').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)try{present(await read(f))}catch(err){notice(err.message,true)}}
 document.addEventListener('submit',ev=>{
   ev.preventDefault()
   try{
     const v=Object.fromEntries(new FormData(ev.target)),ref=ev.target.dataset.ref
     const entry=packet([{...v,ref,progress:+v.progress,hours:+v.hours}]).items[0]
     update([...lines.filter(v=>v.ref!==ref),entry])
   }catch(err){notice(err.message,true)}
 })
 document.addEventListener('click',ev=>{
    const b=ev.target.closest('[data-key]');if(!b)return
    const {key,ref}=b.dataset
    try{
       if(key==='choose')$('choose').click()
       if(key==='edit')edit(ref)
       if(key==='list')list()
       if(key==='remove')update(lines.filter(t=>t.ref!==ref))
       if(key==='send'){save(packet(),'回执');notice('已请求下载回执。请把下载的 JSON 文件发回负责人，等待审核。')}
       if(key==='exit'){if(data&&lines.length&&!confirm('将清除这个任务单的本机草稿。请确认已导出需要的回执。'))return;if(data)localStorage.removeItem(draftKey());data=null;lines=[];result=null;welcome()}
    }catch(err){notice(err.message,true)}
 })
 welcome()
})();

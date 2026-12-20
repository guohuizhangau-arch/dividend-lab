function compareFunds(){
 const a=[30,30,20,20],other=$('#other').selectedIndex,b=other?[28,32,21,19]:[55,35,5,5],w=Number($('#mix').value)/100;
 const mixed=a.map((v,i)=>v*w+b[i]*(1-w));
 $('#weight').textContent=`${Math.round(w*100)}% · 对照基金 ${Math.round((1-w)*100)}%`;
 $('#fund').innerHTML=`<p class="muted">蓝色：宽基（费率 0.12%）　铜色：对照基金</p>`+a.map((x,i)=>`<div class="holding"><span>${mixed[i].toFixed(1)}%</span>${['银行甲','矿企乙','零售丙','医疗丁'][i]} <small>原权重 ${x}% / ${b[i]}%</small><div><i style="width:${w*x}%"></i><i style="width:${(1-w)*b[i]}%"></i></div></div>`).join('')+`<div class="formula">两基金重叠度 ${a.reduce((s,x,i)=>s+Math.min(x,b[i]),0)}%　·　组合金融与资源 ${(mixed[0]+mixed[1]).toFixed(1)}%　·　加权年费率 ${(w*.12+(1-w)*(other?.09:.35)).toFixed(3)}%</div>重叠度衡量两只基金本身的相似程度，不随仓位改变。再检查组合对同一行业的依赖。`;
}
function attribution(a){
 const net=a.value-1000000,change=net-a.income+a.fee;
 return `<div id="breakdown"><small>盈亏拆解 · 计入已卖出部分</small>${[['价格变动',change],['现金分配',a.income],['交易费用',-a.fee],['净盈亏',net]].map(([t,x])=>`<div><span>${t}</span><b>${x<0?'−':x>0?'+':''}${cash(Math.abs(x))}</b></div>`).join('')}</div>`
}
function calendar(){
 main.innerHTML=`<div class="panel dark"><small>CASH FLOW　/　12 个月</small><h1>分红到账的月份，和平均数不一样</h1><p>把一次性派息拿掉，再试试明年削减分红。这里的数字都是假设，不会保存。</p></div><section id="schedule" class="panel"><h2>设定一只虚构股票</h2><div class="numbers">${[['units','持有股数',500,1,1000000],['ordinary','每股全年普通股息 A$',1.2,0,10000],['special','每股特别股息 A$',.4,0,10000]].map(([k,t,v,min,max])=>`<label>${t}<input id="${k}" type="number" min="${min}" max="${max}" step="${k==='units'?1:.01}" value="${v}" oninput="flow()"></label>`).join('')}<label>全年派息频率<br><select id="freq" onchange="flow()"><option value="2">半年一次</option><option value="4">每季度</option><option value="12">每月</option><option value="1">每年</option></select></label></div><label>下一年普通股息减少　<b id="loss"></b><input type="range" min="0" max="100" step="5" id="reduction" value="25" oninput="flow()"></label><div id="projection" aria-live="polite"></div></section><button onclick="tab('sim')" class="primary">试试模拟盘，比较分红与总回报 →</button>`;flow()
}
function flow(){
 const drop=Number($('#reduction').value),target=$('#projection');$('#loss').textContent=drop+'%';
 if([...document.querySelectorAll('#schedule input[type=number]')].some(e=>!Number.isFinite(e.valueAsNumber)||!e.validity.valid)){target.textContent='股数请填 1 至 1,000,000 的整数；每股股息请填 0 至 10,000，最多两位小数。';return}
 const qty=Number($('#units').value),n=Number($('#freq').value),regular=Math.round($('#ordinary').value*100)*qty,extra=Math.round($('#special').value*100)*qty,total=regular+extra,next=Math.round(regular*(100-drop)/100);
 const months=Array.from({length:12},(_,i)=>(i+1)%(12/n)?0:Math.floor(regular/n)+(i===11?regular%n+extra:0));
 target.innerHTML=`<div class="numbers">${num('本年合计',cash(total))+num('其中一次性',cash(extra))+num('下一年压力情景',cash(next))+num('收入缺口',cash(total-next))}</div><h2>本年到账日历</h2><div class="months">${months.map((v,i)=>`<div class="month" data-cents="${v}"><small>${i+1} 月</small><div><i style="height:${100*v/Math.max(...months,1)}%"></i></div>${v?cash(v):'—'}</div>`).join('')}</div><div class="formula">平均每月 ${cash(Math.round(total/12))}，但有 ${months.filter(v=>!v).length} 个月没有到账。下一年假设不再派特别股息。</div><small>按期末等分普通股息，尾差与特别股息计入 12 月。不含税费、抵税额、再投资及股价变动。真实派息按公司公告，不是固定利息。</small>`
}
const skinMenu=document.getElementById('skin');
function applySkin(name){
 const safe=['jade','moon','dusk'].includes(name)?name:'jade';
 document.body.dataset.theme=safe;skinMenu.value=safe;
}
try{applySkin(localStorage.getItem('shixi.theme'))}catch{applySkin('jade')}
skinMenu.addEventListener('change',()=>{
 applySkin(skinMenu.value);
 try{localStorage.setItem('shixi.theme',skinMenu.value)}catch{document.querySelector('#warn').textContent='主题仅本次生效。'}
});
tab('study');
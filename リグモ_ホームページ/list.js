/* news.js の中身を、新しい順に並べて表示する(トップと news/ の両方で使う) */
const newsSorted=()=>[...NEWS].sort((a,b)=>b.date.localeCompare(a.date));
function showNews(ul,items){
  const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
  for(const x of items){
    const li=el('li'),d=el('details'),s=el('summary'),time=el('time',x.date.replaceAll('-','.')),body=el('div');
    time.dateTime=x.date;s.append(time,el('b',x.title));body.className='body';
    x.body.trim().split(/\n\s*\n/).forEach(p=>body.append(el('p',p)));
    if(x.link){const a=el('a',x.link.text);a.href=x.link.url;a.target='_blank';a.rel='noopener';body.append(a)}
    d.append(s,body);li.append(d);ul.append(li);
  }
}

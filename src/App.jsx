import {createContext,useContext,useEffect,useState} from 'react';
import {CATS,U,P,art} from './data.js';
import S from './strings.js';
const RATE=80; // sample USD to RUB rate
const Ctx=createContext();const use=()=>useContext(Ctx);
const Art=({s,c})=><span className="art" dangerouslySetInnerHTML={{__html:art(s,c)}}/>;
const Price=({p})=>{const {money}=use();return p[4]?<><del>{money(p[3])}</del><span className="sale">{money(p[4])}</span></>:<>{money(p[3])}</>};
function Card({p}){const {t,tr,add,fav,toggle}=use();return <article className="card"><button className="heart" aria-label="Save" aria-pressed={!!fav[p[0]]} onClick={()=>toggle(p[0])}>{fav[p[0]]?'♥':'♡'}</button><a href={'#p-'+p[0]}><div className="pic"><Art s={p[5]} c={p[6]}/></div><h3>{tr(p[2])}</h3></a><div><Price p={p}/></div><button onClick={()=>add(p[0])}>{t('Add to bag')}</button></article>}
const Grid=({title,list,children})=><section><h2>{title}</h2>{children}<div className="grid">{list.map(p=><Card key={p[0]} p={p}/>)}</div></section>;
const Stage=({ids})=><div className="stage">{ids.map(i=><Art key={i} s={P[i-1][5]} c={P[i-1][6]}/>)}</div>;
const Tiles=({list})=>{const {t}=use();return list.map(([a,b])=><div className="tile" key={a}><h3>{t(a)}</h3><p>{t(b)}</p></div>)};
function Filter({skin}){const {t,cat,setCat}=use();return <div className="chips">{['all',...Object.keys(CATS).filter(c=>!skin||c!=='makeup')].map(c=><button key={c} className={cat===c?'solid':''} onClick={()=>setCat(c)}>{c==='all'?t('All'):t(CATS[c].split('|')[0])}</button>)}</div>}
function Reviews(){const {t}=use();return <section><h2>{t('Customer reviews')}</h2><p>{t('Sample reviews for this demo')}</p><div className="grid">{['“Feels light and leaves my skin soft.”','“The packaging looks lovely on my shelf.”','“A calm, easy evening routine.”'].map(q=><blockquote key={q}><h3>{t(q)}</h3><p>★★★★★</p></blockquote>)}</div></section>}
function Timer(){const {t}=use();const [s,set]=useState(172800);useEffect(()=>{const i=setInterval(()=>set(v=>v>0?v-1:172800),1000);return()=>clearInterval(i)},[]);return <><div className="timer">{[s/3600,s%3600/60,s%60].map(n=>String(n|0).padStart(2,'0')).join(' : ')}</div><small>{t('Demo countdown, not a real deadline')}</small></>}
function Claim(){const {t,code,setCode}=use();return <><button onClick={()=>setCode(true)}>{code?t('GLOW20 applied'):t('Claim code GLOW20')}</button><p><small>{t('20% off full-price items')}</small></p></>}
function DemoForm({fields,label,done,error}){const {t}=use();const [msg,set]=useState('');return <form className="form" noValidate onSubmit={e=>{e.preventDefault();const f=e.target;set([...f.elements].every(x=>x.tagName==='BUTTON'||x.value)&&f.checkValidity()?done:error)}}>{fields.map(([n,type,ph])=>type==='area'?<textarea key={n} rows="5" placeholder={ph} aria-label={ph}/>:<input key={n} type={type} placeholder={ph} aria-label={ph}/>)}<button className="solid">{t(label)}</button><p role="status">{msg&&t(msg)}</p></form>}
const Story=()=>use().t('Lumière began with a simple idea: a beautiful routine should feel easy. We choose textures you look forward to and explain what each formula is for.');
function Home(){const {t,tr,setCat,cat}=use();return <>
<section className="hero"><div><h1>{t('Discover Your Natural Radiance.')}</h1><p>{t('Skincare and makeup made for quiet daily rituals.')}</p><div className="row"><a href="#skincare"><button className="solid">{t('Shop Skincare')}</button></a><a href="#bestsellers"><button>{t('Explore Bestsellers')}</button></a></div><div className="row">{[P[2],P[0]].map(p=><a className="mini" key={p[0]} href={'#p-'+p[0]}><Art s={p[5]} c={p[6]}/><span><b>{tr(p[2])}</b><br/><Price p={p}/></span></a>)}</div></div><Stage ids={[1,3,5]}/></section>
<section><h2>{t('Featured collections')}</h2><div className="grid">{Object.keys(CATS).map(c=><a className="col" key={c} href={c==='makeup'?'#makeup':'#skincare'} onClick={()=>setCat(c)}><h3>{tr(CATS[c])}</h3></a>)}</div></section>
<Grid title={t('Bestsellers')} list={[P[0],P[2],P[4],P[6]]}/>
<section><h2>{t('Your four-step ritual')}</h2><div className="grid"><Tiles list={[['1. Cleanse','Start fresh.'],['2. Treat','Add your serum.'],['3. Moisturise','Seal in comfort.'],['4. Protect','Finish mornings with SPF.']]}/></div></section>
<section className="band"><h2>{t('The limited Rose Ritual')}</h2><Timer/><br/><a href="#offers"><button>{t('See the offers')}</button></a></section>
<Grid title={t('Shop all products')+` (${P.length})`} list={P.filter(p=>cat==='all'||p[1]===cat)}><Filter/></Grid><Reviews/>
<section className="two"><div><h2>{t('Our story')}</h2><p><Story/></p><a href="#about"><button>{t('About us')}</button></a></div><div><h2>{t('Newsletter')}</h2><DemoForm fields={[['email','email','email@example.com']]} label="Subscribe" done="Demo only: your email was not saved." error="Enter a valid email address."/></div></section></>}
function Page({route}){const {t,tr,add,cat,q,fav}=use();
const p=route.startsWith('p-')&&P.find(x=>x[0]===+route.slice(2));
if(p)return <><section className="two"><div className="pic"><Art s={p[5]} c={p[6]}/></div><div><h2>{tr(p[2])}</h2><h3><Price p={p}/></h3><dl>{[['Size',p[7]],['Key ingredients',tr(p[8])],['Skin benefits',tr(p[9])],['How to use',tr(U[p[10]])]].map(([k,v])=><div key={k}><dt>{t(k)}</dt><dd>{v}</dd></div>)}</dl><button className="solid" onClick={()=>add(p[0])}>{t('Add to bag')}</button></div></section><Reviews/></>;
switch(route){
case 'skincare':return <Grid title={t('Skincare')} list={P.filter(x=>x[1]!=='makeup'&&(cat==='all'||cat==='makeup'||x[1]===cat))}><Filter skin/></Grid>;
case 'makeup':return <Grid title={tr(CATS.makeup)} list={P.filter(x=>x[1]==='makeup')}/>;
case 'bestsellers':return <Grid title={t('Bestsellers')} list={[P[0],P[2],P[4],P[6]]}/>;
case 'offers':return <><section className="rose"><h1>Beauty Week</h1><p>{t('Selected favourites at a softer price')}</p><Timer/><br/><Claim/></section><Grid title={t('Discounted collection')} list={P.filter(x=>x[4])}/></>;
case 'search':{const l=P.filter(x=>tr(x[2]).toLowerCase().includes(q.toLowerCase()));return <Grid title={t('Search results')} list={l}>{!l.length&&<p>{t('No matches. Try “serum” or “rose”.')}</p>}</Grid>}
case 'saved':return <Grid title={t('Saved products')} list={P.filter(x=>fav[x[0]])}><p>{t('Tap ♡ on any product to save it.')}</p></Grid>;
case 'about':return <><section className="hero"><div><h1>{t('Beauty, made unhurried.')}</h1><p><Story/></p></div><Stage ids={[2,3,9]}/></section><section><h2>{t('What we care about')}</h2><div className="grid"><Tiles list={[['Clear ingredients','Every product page lists its key ingredients.'],['Simple routines','Four steps are enough to start.'],['Honest offers','Old and new prices appear side by side.']]}/></div></section><Reviews/></>;
case 'contact':return <section className="two"><div><h1>{t('Contact us')}</h1><p>{t('Ask about a product or your routine.')}</p><DemoForm fields={[['name','text',t('Your name')],['email','email','Email'],['msg','area',t('Message')]]} label="Send message" done="Demo only: your message was not sent." error="Fill in your name, a valid email and a message."/></div><div className="form"><Tiles list={[['Delivery','Free on orders over $75.'],['Which product first?','Start with a cleanser, a moisturiser and SPF.'],['Can I order now?','Not yet. This is a demo store.']]}/></div></section>;
default:return <Home/>}}
function Bag({bag,change,close}){const {t,tr,money,code}=use();const [msg,set]=useState(false);
const rows=Object.entries(bag).filter(([,n])=>n).map(([i,n])=>({p:P[i-1],n}));
const sum=rows.reduce((a,{p,n})=>a+(p[4]||p[3])*n,0);const off=code?rows.reduce((a,{p,n})=>a+(p[4]?0:p[3]*n*.2),0):0;const ship=sum-off>75?0:8;
return <aside><button onClick={close}>{t('Close')}</button><h2>{t('Your bag')}</h2>{!rows.length&&<p>{t('Your bag is empty. Add a product to begin.')}</p>}{rows.map(({p,n})=><div className="line" key={p[0]}><span>{tr(p[2])} × {n}<br/>{money((p[4]||p[3])*n)}</span><span><button aria-label="Remove one" onClick={()=>change(p[0],-1)}>−</button> <button aria-label="Add one" onClick={()=>change(p[0],1)}>+</button></span></div>)}{rows.length>0&&<>{off>0&&<p>GLOW20: −{money(off)}</p>}<p>{t('Shipping')}: {money(ship)}</p><h3>{t('Total')}: {money(sum-off+ship)}</h3><button className="solid" onClick={()=>set(true)}>{t('Checkout')}</button>{msg&&<p role="status">{t('This is a demo, so no order was placed.')}</p>}</>}<p/><Claim/></aside>}
export default function App(){
const [route,setRoute]=useState(location.hash.slice(1)||'home');const [L,setL]=useState(0);const [cur,setCur]=useState('USD');const [cat,setCat]=useState('all');const [q,setQ]=useState('');const [bag,setBag]=useState({});const [fav,setFav]=useState({});const [code,setCode]=useState(false);const [open,setOpen]=useState(false);
useEffect(()=>{const f=()=>{setRoute(location.hash.slice(1)||'home');setOpen(false);scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
useEffect(()=>{document.documentElement.lang=['en','fr','ru'][L]},[L]);
const tr=s=>s.split('|')[L];const t=k=>S[k]?tr(S[k]):k;
const money=u=>cur==='USD'?'$'+u.toFixed(2):Math.round(u*RATE).toLocaleString('ru-RU')+' ₽';
const change=(i,d)=>setBag(b=>({...b,[i]:Math.max(0,(b[i]||0)+d)}));
const ctx={t,tr,money,cat,setCat,q,fav,code,setCode,toggle:i=>setFav(f=>({...f,[i]:!f[i]})),add:i=>{change(i,1);setOpen(true)}};
return <Ctx.Provider value={ctx}>
<div className="bar">{t('Free shipping on orders over ')} {money(75)}</div>
<header><a className="logo" href="#home">Lumière</a><nav>{[['home','Home'],['skincare','Skincare'],['makeup','Makeup'],['bestsellers','Bestsellers'],['offers','Offers'],['about','About us'],['contact','Contact']].map(([h,n])=><a key={h} href={'#'+h} className={route===h?'on':''}>{t(n)}</a>)}</nav><div className="tools"><input type="search" placeholder={t('Search')} aria-label={t('Search')} value={q} onChange={e=>{setQ(e.target.value);location.hash='search'}}/><select aria-label="Language" value={L} onChange={e=>setL(+e.target.value)}>{['EN','FR','RU'].map((x,i)=><option key={x} value={i}>{x}</option>)}</select><select aria-label="Currency" value={cur} onChange={e=>setCur(e.target.value)}><option>USD</option><option>RUB</option></select><a href="#saved" aria-label="Saved">♡</a><button onClick={()=>setOpen(true)}>{t('Bag')} ({Object.values(bag).reduce((a,b)=>a+b,0)})</button></div></header>
<main><Page route={route}/></main><footer>{t('Demo store: no payments or orders. Ruble prices use a sample rate of ')} $1 = {RATE} ₽</footer>
{open&&<Bag bag={bag} change={change} close={()=>setOpen(false)}/>}
</Ctx.Provider>}

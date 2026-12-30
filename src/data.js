const CATS={serum:'Serums|Sérums|Сыворотки',cream:'Moisturisers|Hydratants|Кремы',clean:'Cleansers|Nettoyants|Очищение',spf:'Sunscreens|Solaires|Солнцезащита',mask:'Face masks|Masques|Маски',makeup:'Makeup and essentials|Maquillage et essentiels|Макияж и аксессуары'};
// id, category, names, price, sale price, shape, colour, size, key ingredients, benefit, use
const U={am:'Apply to clean skin morning and evening.|Appliquer matin et soir sur peau propre.|Наносите утром и вечером на чистую кожу.',
cl:'Massage onto damp skin, then rinse.|Masser sur peau humide puis rincer.|Помассируйте влажную кожу и смойте.',
sp:'Apply generously before sun; reapply every two hours.|Appliquer généreusement avant l’exposition ; renouveler toutes les deux heures.|Щедро нанесите перед выходом на солнце; обновляйте каждые два часа.',
mk:'Apply a thin layer for 10 minutes, then rinse.|Poser 10 minutes en fine couche puis rincer.|Нанесите тонким слоем на 10 минут и смойте.',
co:'Tap on and build to taste.|Tapoter et moduler selon l’envie.|Наносите похлопываниями, наслаивая по желанию.'};
const P=[
[1,'serum','Radiance C Serum|Sérum éclat C|Сыворотка сияния C',64,48,'b','#d79a55','30 ml','Vitamin C, ferulic acid|Vitamine C, acide férulique|Витамин C, феруловая кислота','Brighter, more even-looking tone|Teint plus lumineux et uniforme|Сияющий и ровный тон','am'],
[2,'serum','Hydra Pearl Serum|Sérum perle hydratant|Увлажняющая сыворотка',58,0,'b','#c9d3d0','30 ml','Hyaluronic acid, panthenol|Acide hyaluronique, panthénol|Гиалуроновая кислота, пантенол','Plump, hydrated skin|Peau repulpée et hydratée|Увлажнённая, упругая кожа','am'],
[3,'cream','Velvet Rose Cream|Crème velours rose|Бархатный крем с розой',72,54,'j','#c98f8b','50 ml','Ceramides, rose extract|Céramides, extrait de rose|Церамиды, экстракт розы','Comfort and a supported skin barrier|Confort et barrière cutanée soutenue|Комфорт и поддержка защитного барьера','am'],
[4,'clean','Silk Cleansing Milk|Lait démaquillant soie|Шёлковое молочко',34,0,'t','#e6d8c1','150 ml','Oat, glycerin|Avoine, glycérine|Овёс, глицерин','Gentle cleansing without tightness|Nettoie en douceur sans tiraillement|Мягкое очищение без стянутости','cl'],
[5,'spf','Veil SPF 50|Voile SPF 50|Флюид SPF 50',42,0,'t','#e3bc8c','50 ml','UV filters, niacinamide|Filtres UV, niacinamide|УФ-фильтры, ниацинамид','Daily UVA and UVB protection|Protection UVA et UVB au quotidien|Ежедневная защита от UVA и UVB','sp'],
[6,'mask','Champagne Clay Mask|Masque argile champagne|Глиняная маска',46,35,'j','#cdb48b','75 ml','Kaolin, squalane|Kaolin, squalane|Каолин, сквалан','Smoother-looking pores|Pores visiblement lissés|Поры выглядят менее заметными','mk'],
[7,'makeup','Satin Rouge Lipstick|Rouge à lèvres satin|Атласная помада',32,24,'l','#9d4a4c','3.5 g','Shea butter, vitamin E|Beurre de karité, vitamine E|Масло ши, витамин E','Soft colour and comfort|Couleur douce et confortable|Мягкий цвет и комфорт','co'],
[8,'makeup','Skin Tint Glow|Teint éclat léger|Тинт-сияние',44,0,'t','#c6906f','30 ml','Squalane, mineral pigments|Squalane, pigments minéraux|Сквалан, минеральные пигменты','Sheer, luminous coverage|Couvrance légère et lumineuse|Лёгкое сияющее покрытие','co']];
const D={serum:['b','30 ml','Niacinamide, peptides|Niacinamide, peptides|Ниацинамид, пептиды','Smoother, fresher-looking skin|Peau visiblement lisse et fraîche|Гладкая и свежая кожа','am'],cream:['j','50 ml','Ceramides, squalane|Céramides, squalane|Церамиды, сквалан','Lasting comfort and softness|Confort et douceur durables|Комфорт и мягкость','am'],clean:['t','150 ml','Glycerin, chamomile|Glycérine, camomille|Глицерин, ромашка','Fresh, gently cleansed skin|Peau fraîche et nettoyée en douceur|Свежая и чистая кожа','cl'],spf:['t','50 ml','UV filters, vitamin E|Filtres UV, vitamine E|УФ-фильтры, витамин E','Daily UV protection|Protection UV quotidienne|Ежедневная защита от УФ','sp'],mask:['j','75 ml','Kaolin, aloe|Kaolin, aloès|Каолин, алоэ','A refreshed look|Un teint reposé|Отдохнувший вид кожи','mk'],makeup:['l','4 g','Jojoba oil, vitamin E|Huile de jojoba, vitamine E|Масло жожоба, витамин E','Comfortable, buildable colour|Couleur modulable et confortable|Комфортный цвет','co']};
`serum;Peptide Firm Serum|Sérum peptides fermeté|Пептидная сыворотка;68;0;#b9a58c
serum;Rose Dew Essence|Essence rosée de rose|Эссенция с розой;39;29;#cf9a96
serum;Niacinamide Clarity Drops|Gouttes clarté niacinamide|Капли с ниацинамидом;36;0;#a9b7a2
serum;Night Renewal Oil|Huile de nuit|Ночное масло;62;0;#c48a3f
cream;Cloud Gel Cream|Gel-crème nuage|Крем-гель «Облако»;48;0;#c5d5da
cream;Midnight Repair Cream|Crème de nuit|Ночной крем;78;59;#5d5368
cream;Eye Comfort Cream|Crème contour des yeux|Крем для глаз;44;0;#dfc3b4
cream;Body Silk Butter|Beurre corps soie|Баттер для тела;38;0;#d8b98f
clean;Amber Cleansing Balm|Baume démaquillant ambré|Бальзам для умывания;41;31;#c9974f;j
clean;Foaming Rice Cleanser|Mousse au riz|Рисовая пенка;29;0;#e9e0cf
clean;Petal Micellar Water|Eau micellaire aux pétales|Мицеллярная вода;24;0;#e3b9bb;b
spf;Sheer Mineral SPF 30|Écran minéral SPF 30|Минеральный SPF 30;38;0;#d7b59a
spf;Glow Sun Serum SPF 50|Sérum solaire SPF 50|Солнцезащитная сыворотка;47;37;#e0a85e;b
mask;Overnight Pearl Mask|Masque de nuit perle|Ночная маска;52;0;#cfc8d6
mask;Honey Comfort Mask|Masque confort au miel|Медовая маска;43;0;#d9a441
makeup;Nude Muse Lipstick|Rouge nude|Нюдовая помада;32;0;#b8786a
makeup;Soft Petal Blush|Blush pétale|Румяна;30;22;#d5858a;j
makeup;Lash Definition Mascara|Mascara définition|Тушь для ресниц;28;0;#2d2622;t
makeup;Champagne Highlighter|Enlumineur champagne|Хайлайтер;36;0;#dcc49a;j
makeup;Rose Lip Oil|Huile à lèvres rose|Масло для губ;26;0;#c5706d;t`.split('\n').forEach(r=>{const [c,n,a,b,col,sh]=r.split(';'),d=D[c];P.push([P.length+1,c,n,+a,+b,sh||d[0],col,c==='makeup'?'1 pc':d[1],d[2],d[3],d[4]])});
function art(s,c){const cap='#8b6f45';
let g={b:`<path fill="${cap}" d="M40 30h20v30H40z"/><rect fill="#171311" x="42" y="12" width="16" height="20" rx="8"/><rect fill="${c}" x="22" y="58" width="56" height="100" rx="12"/>`,
j:`<rect fill="${cap}" x="12" y="78" width="76" height="24" rx="4"/><rect fill="${c}" x="8" y="100" width="84" height="58" rx="14"/>`,
t:`<path fill="${c}" d="M22 20h56l-6 120H28z"/><rect fill="${cap}" x="30" y="138" width="40" height="20"/>`,
l:`<path fill="${c}" d="M39 70V40l22-18v48z"/><rect fill="${cap}" x="36" y="70" width="28" height="30"/><rect fill="#171311" x="31" y="98" width="38" height="60"/>`}[s];
return `<svg viewBox="0 0 100 160" aria-hidden="true">${g}<rect x="30" y="112" width="40" height="22" fill="#fffaf2"/><text x="50" y="126" text-anchor="middle" font-size="7" fill="#171311" font-family="Georgia">LUMIÈRE</text></svg>`}

export {CATS,U,P,art};

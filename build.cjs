const fs=require('fs'),write=fs.writeFileSync
const {name='Schachtwerk',url='',email='',phone='',ga='',imprint='',privacy=''}=fs.existsSync('betrieb.json')?require('./betrieb.json'):{}
const services=[
['schachtreinigung','Schachtreinigung','Reinigung von Schachtgrube, Wänden und Glasflächen.','Was gehört zur Aufzugsschachtreinigung?','Die Schachtgrube liegt unter der untersten Haltestelle. Eine Reinigung der Grube umfasst deshalb nicht automatisch die Wände des gesamten Schachts. Geben Sie im Auftrag getrennt an, welche Flächen gereinigt werden sollen.','Bei einem Glasaufzug macht es einen Unterschied, ob Schlieren auf der Innen- oder Außenseite liegen. Nennen Sie die betroffene Seite und die Anzahl der Haltestellen. Bei mehreren Liften hilft die Anlagennummer.','M4 20L16 8m-4 0 4 4M6 4v5M3.5 6.5h5M18 15v6m-3-3h6M19 2v5m-2.5-2.5h5'],
['bergung','Schlüsselbergung','Schlüssel und andere Gegenstände aus dem Liftschacht bergen lassen.','Was tun, wenn der Schlüssel in den Liftschacht fällt?','Melden Sie den Verlust der Hausverwaltung oder der zuständigen Aufzugsfirma. Nennen Sie die Adresse, den Lift und das Stockwerk, in dem der Schlüssel durch den Türspalt gefallen ist. Öffnen Sie die Schachttür niemals selbst.','Beschreiben Sie den Gegenstand möglichst genau, etwa als Bund mit drei Schlüsseln und einem blauen Anhänger. Eine Wohnungsadresse am Schlüssel oder Details zum Schließsystem sind für die Anfrage entbehrlich.','M14 13a6 6 0 1 0-3-3L2 19v3h4v-3h3v-3zM17 7h.1'],
['wasserschaden','Wasserschaden','Wasser in der Schachtgrube melden und Abpumpen abklären.','Welche Angaben helfen bei Wasser im Aufzugsschacht?','Informieren Sie die Hausverwaltung und den zuständigen Aufzugsdienst über den Standort und den Zeitpunkt der Entdeckung. Bleiben Sie außerhalb des Schachts. Für die Meldung müssen Sie den Wasserstand nicht selbst messen.','Geben Sie an, ob bereits ein Leitungsbruch oder ein Wassereintritt nach Starkregen bekannt ist. Das Abpumpen und die technische Freigabe des Aufzugs sind getrennte Aufgaben. Klären Sie die Wiederinbetriebnahme mit der zuständigen Aufzugsfirma.','M12 2C10 6 4 11 4 15a8 8 0 0 0 16 0c0-4-6-9-8-13ZM8 15q0 3 3 4'],
['beschichtung','Schachtanstrich','Anstriche und Korrosionsschutz im Schacht und Triebwerksraum.','Wann ist ein neuer Schachtanstrich sinnvoll?','Abblätternde Farbe, sichtbare Roststellen oder beschädigte Bodenbeschichtungen sind Gründe für eine Besichtigung. Ob eine örtliche Ausbesserung genügt, hängt vom Untergrund und vom Umfang der Schäden ab.','Für ein Angebot sollten Wände, Boden und Stahlteile einzeln erfasst werden. Liegt eine Vorgabe zur Ölbeständigkeit vor, fügen Sie diese der Leistungsbeschreibung bei.','M3 3h15v6H3zM18 6h3v6l-10 2v3M9 17h4v5H9z']]
const home='Aufzugsservice in Österreich'
const compares=[
[
['Schachtreinigung','bilder/reinigung-nachher.jpg','bilder/reinigung-vorher.jpg','gereinigter Aufzugsschacht','verschmutzter Aufzugsschacht'],
['Schachtreinigung','bilder/reinigung-2-nachher.jpg','bilder/reinigung-2-vorher.jpg','saubere Schachtgrube mit Schwelle','ölige Schachtgrube']
],
[
['Schlüsselbergung','bilder/bergung-nachher.jpg','bilder/bergung-vorher.jpg','Schachtgrube nach der Bergung','Schlüssel in der Schachtgrube'],
['Schlüsselbergung','bilder/bergung-2-nachher.jpg','bilder/bergung-2-vorher.jpg','leere Türschwelle','Schlüsselbund auf der Türschwelle']
],
[
['Wasserschaden','bilder/wasser-nachher.jpg','bilder/wasser-vorher.jpg','trockene Schachtgrube','Wasser in der Schachtgrube'],
['Wasserschaden','bilder/wasser-2-nachher.jpg','bilder/wasser-2-vorher.jpg','trockene Schachtecke mit Bodenablauf','stehendes Wasser in der Schachtecke']
],
[
['Schachtanstrich','bilder/anstrich-nachher.jpg','bilder/anstrich-vorher.jpg','frisch gestrichene Schachtwand','Rost und abblätternde Farbe'],
['Schachtanstrich','bilder/anstrich-2-nachher.jpg','bilder/anstrich-2-vorher.jpg','frisch gestrichene Schachttür','Rost und abblätternde Farbe an der Schachttür']
]
]
const pair=([title,neu,alt,neuText,altText],n)=>'<figure><figcaption>Beispiel '+n+'</figcaption><div class="compare" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="'+title+', Beispiel '+n+': links die neue Ansicht, rechts die alte. Ziehen oder Pfeiltasten." style="--position:50%"><img class="compare-base" draggable="false" src="'+alt+'" alt="Vorher: '+altText+'"><div class="compare-new"><img draggable="false" src="'+neu+'" alt="Nachher: '+neuText+'"></div><span class="compare-label new-label">Nachher</span><span class="compare-label old-label">Vorher</span><div class="compare-line" aria-hidden="true"></div><input class="compare-range" tabindex="-1" type="range" min="0" max="100" value="50" aria-hidden="true"></div><div class="compare-controls"><span>← Nachher</span><span>Bild ziehen oder Pfeiltasten</span><span>Vorher →</span></div></figure>'
const compareOf=(pairs)=>'<section class="showcase" id="vorher-nachher"><label>Ergebnis sichtbar machen</label><h2>Vorher &amp; nachher</h2><p class="compare-note">Zwei Beispiele für '+pairs[0][0]+'. Ziehen Sie über das Bild: links die neue Ansicht, rechts die alte. Kein Foto eines abgeschlossenen Auftrags.</p><div class="compare-set">'+pairs.map((item,i)=>pair(item,i+1)).join('')+'</div></section>'
const ablauf='<section id="ablauf"><label>So läuft es ab</label><h2>Von der Anfrage bis zum Einsatz</h2><p class="compare-note">Die Objektbegehung ist kostenlos. Sie ist die Grundlage für eine objektive und transparente Kalkulation.</p><div class="steps"><article class="step"><b>01</b><strong>Anfrage</strong>Leistung, Postleitzahl und das Objekt kurz beschreiben.</article><article class="step"><b>02</b><strong>Objektbegehung</strong>Der Schacht wird vor Ort angesehen. Dieser Termin ist kostenlos.</article><article class="step"><b>03</b><strong>Kalkulation</strong>Daraus entsteht eine nachvollziehbare Aufstellung, bevor Sie beauftragen.</article><article class="step"><b>04</b><strong>Einsatz</strong>Die vereinbarte Arbeit wird im Schacht ausgeführt.</article></div></section>'
const partner='<section id="partner"><label>Zusammenarbeit</label><h2>Partner und Referenzen</h2><p class="compare-note">Hier erscheinen die Logos der Kooperationspartner und der eigenen Referenzbetriebe. Eingetragen wird nur, was freigegeben ist.</p><div class="logo-groups"><div><h3>Kooperationspartner</h3><ul class="logo-row"><li>Logo folgt</li><li>Logo folgt</li></ul></div><div><h3>Referenzbetriebe</h3><ul class="logo-row"><li>Logo folgt</li><li>Logo folgt</li></ul></div></div></section>'
const logo='<a class="brand" href="index.html"><svg viewBox="0 0 36 40" width="36" height="40" aria-hidden="true"><path fill="#ffbf00" d="M0 10 17 0v28l-7-5V12L0 18zM36 30 19 40V12l7 5v11l10-6z"/></svg>'+name+'</a>'
const cta='<a class="btn" href="#kontakt">Anfrage vorbereiten <span>↗</span></a>'
const cards=services.map(([slug,title,desc,q,a,b,path],i)=>`<a class="card" href="${slug}.html"><svg width="37" height="37" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg><small>0${i+1}</small><h3>${title}</h3>${desc}<strong>Details ansehen　→</strong></a>`).join('')
const pages=['index',...services.map(s=>s[0])]
for(const [i,file] of pages.entries()){
const s=services[i-1],title=s?s[1]+' für Aufzüge in Österreich':home,desc=s?s[2]:'Schachtreinigung, Schlüsselbergung, Wasserschäden und Anstriche für Aufzüge in Österreich. Leistungsumfang klären und Objektanfrage vorbereiten.'
const link=url+(i?'/'+file+'.html':'/')
const schema={'@context':'https://schema.org','@type':i?'Service':'WebSite',name:title,description:desc,inLanguage:i?undefined:'de-AT',url:url?link:undefined,...(i?{areaServed:'AT',provider:{'@type':'Organization',name}}:{publisher:{'@type':'Organization',name}})}
write(file+'.html',`<!doctype html><html lang="de-AT"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ${name}</title><meta name="description" content="${desc}"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">${url?'<link rel="canonical" href="'+link+'"><meta property="og:image" content="'+url+'/schacht.webp">':''}<link rel="stylesheet" href="style.css"><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#d0121a"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Schachtwerk"><link rel="apple-touch-icon" href="icon-192.png"><script type="application/ld+json">${JSON.stringify(schema)}</script>
<body><aside><a href="bergung.html"><b>⚿</b> Schlüssel im Liftschacht?　 Zur Bergung →</a><a class="wa" href="https://wa.me/436606528023" target="_blank" rel="noopener">WhatsApp</a><span>🇦🇹　Österreich</span></aside>
<header>${logo}<nav><a href="${i?'index.html':''}#schacht">Schacht</a><a href="${i?'index.html':''}#leistungen">Leistungen</a><a href="${i?'index.html':''}#ablauf">Ablauf</a><a href="${i?'index.html':''}#partner">Partner</a></nav><a class="btn" href="#kontakt">Kontakt　↗</a></header>
<main><div class="hero"><img src="schacht.webp" fetchpriority="high" alt=""><div><label>${s?'Aufzugsservice · 0'+i:'Aufzugsservice Österreich'}</label><h1>${s?s[1]:'Service rund um<br>den <em>Aufzug.</em>'}</h1><p>${s?s[2]:'Von der Schachtreinigung bis zur Schlüsselbergung – für Hausverwaltungen, Eigentümer und Betriebe. Die Objektbegehung ist kostenlos und die Grundlage für eine transparente Kalkulation.'}</p>${cta} <a class="more" href="#leistungen">Leistungen ↓</a></div></div>
<div class="seal-run" aria-label="Leistungen"><div class="seal-track"><ul><li>Schachtreinigung</li><li>Schlüsselbergung</li><li>Wasserschaden</li><li>Schachtanstrich</li><li>Objektbegehung</li><li>Österreich</li></ul><ul aria-hidden="true"><li>Schachtreinigung</li><li>Schlüsselbergung</li><li>Wasserschaden</li><li>Schachtanstrich</li><li>Objektbegehung</li><li>Österreich</li></ul></div></div><section class="band" aria-label="Wien"><img src="bilder/wien-band.jpg" alt="Rotes und weißes Band über einer gezeichneten Wien-Skyline"></section>
${s?`<section class="article"><label>Leistungsdetails</label><h2>${s[3]}</h2><p>${s[4]}</p><p>${s[5]}</p><a href="index.html">← Zur Startseite</a></section>`:''}
${s?compareOf(compares[i-1]):''}
<section id="leistungen"><label>Unsere Leistungen</label><h2>Arbeiten im Aufzugsschacht</h2><div class="grid">${cards}</div></section>
${i?'':ablauf+partner}
<section id="gebiet"><label>Einsatzgebiet</label><h2>Ihr Standort in Österreich</h2><p>Für Anfragen aus Wien, Niederösterreich, dem Burgenland, Oberösterreich, der Steiermark, Kärnten, Salzburg, Tirol und Vorarlberg prüfen wir die Verfügbarkeit anhand der Postleitzahl. Einsatztermin und Anfahrtskosten werden vor der Beauftragung abgestimmt.</p></section>
<section id="fragen"><label>Häufige Fragen</label><h2>Vor dem Einsatz</h2>${services.map(x=>'<details><summary>'+x[3]+'</summary><p>'+x[4]+' <a href="'+x[0]+'.html">Mehr erfahren</a></p></details>').join('')}<details><summary>Ist die Objektbegehung kostenlos?</summary><p>Ja. Die Begehung des Objekts ist kostenlos und dient einer objektiven, nachvollziehbaren Kalkulation, bevor ein Auftrag erteilt wird. Einsatztermin und Anfahrtskosten der späteren Arbeit werden davon getrennt vor der Beauftragung abgestimmt.</p></details><details><summary>Wie kann ich einen Qualifikationsnachweis prüfen?</summary><p>Fragen Sie vor der Beauftragung nach Aussteller, Inhaber, Gültigkeit und den konkret abgedeckten Tätigkeiten. Gleichen Sie diese Angaben mit dem Auftrag für Ihre Anlage ab.</p></details></section>
<section id="kontakt"><label>Kontakt</label><h2>Anfrage vorbereiten</h2>${phone?'<a href="tel:'+phone.replace(/ /g,'')+'">'+phone+'</a>':''}<form><select aria-label="Leistung">${services.map(x=>'<option '+(s===x?'selected':'')+'>'+x[1]+'</option>').join('')}</select><input required pattern="[1-9][0-9]{3}" inputmode="numeric" placeholder="Postleitzahl" aria-label="Postleitzahl"><textarea aria-label="Beschreibung" placeholder="Objekt, Anzahl der Lifte und gewünschte Arbeiten"></textarea><button class="btn">${email?'E-Mail öffnen ↗':'Anfragetext erstellen →'}</button><output aria-live="polite"></output></form></section></main>
<footer>${logo}<details><summary>Impressum</summary>${imprint||'Entwurf · Betreiberangaben ausständig'}</details><details><summary>Datenschutz</summary>${privacy||'Die Vorschau erstellt den Anfragetext lokal im Browser. Es werden keine Analysedienste geladen.'}</details>${ga?'<button id="stats">Statistik erlauben</button>':''}</footer>
<a class="dock" href="#kontakt">Anfrage vorbereiten <span>↗</span></a>
<script src="compare.js"></script>
<script src="site.js"></script>
<script>
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js')
const form=document.forms[0]
form.onsubmit=e=>{
e.preventDefault()
const msg=['Anfrage für '+form[0].value,'PLZ '+form[1].value,form[2].value].join('\\n')
document.querySelector('output').innerText=msg+'\\n\\nNoch nicht versendet.'
${email?"location.href='mailto:"+email+"?subject=Objektanfrage&body='+encodeURIComponent(msg)":""}
}
${ga?`const id='${ga}',btn=document.querySelector('#stats')
function track(){window.dataLayer=[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',id);const t=document.createElement('script');t.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(t);btn.textContent='Statistik widerrufen'}
if(localStorage.analytics==='yes')track()
btn.onclick=()=>{if(localStorage.analytics==='yes'){localStorage.removeItem('analytics');location.reload()}else{localStorage.analytics='yes';track()}}`:''}
</script></body></html>`)
}
write('robots.txt','User-agent: *\nAllow: /\n'+(url?'Sitemap: '+url+'/sitemap.xml':''))
if(url)write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map((p,i)=>'<url><loc>'+url+'/'+(i?p+'.html':'')+'</loc></url>').join('')+'</urlset>')


// V5 is a presentation of the existing pages and EXPEDITION data, not a second app.
function dashboardIcon(name) {
  const paths={
    home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
    programma:'M5 5h14v16H5zM8 2v6m8-6v6M5 10h14m-11 4h2m4 0h2m-8 4h2',
    kaart:'M12 22s8-8 8-14a8 8 0 0 0-16 0c0 6 8 14 8 14zM12 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
    paklijst:'M7 7h10l3 15H4zM9 8V5a3 3 0 0 1 6 0v3m-6 5h6',
    praktisch:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v6m0-10v1',
    profiel:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 22v-3a8 8 0 0 1 16 0v3',
    podcast:'M3 14v-3a9 9 0 0 1 18 0v3M3 12h4v8H3zm14 0h4v8h-4z',
    meer:'M5 11h2v2H5zm6 0h2v2h-2zm6 0h2v2h-2z'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.meer}"/></svg>`;
}
function mobileGeoHome(){
  const shortcuts=[['programma','Programma','Alle vijf reisdagen'],['kaart','Route','Stops en GEO-veldwerk'],['podcast','Podcast','Verhalen van onderweg'],['praktisch','Praktische info','Goed voorbereid']];
  const extras=tiles.filter(([route])=>route!=='paklijst'&&!shortcuts.some(([shortcut])=>shortcut===route));
  const first=D.days[0];
  return `<section class="hero mobile-geo-hero"><div class="hero-content"><span class="geo-route-badge">${e(D.geo.badge)}</span><div class="hero-heading"><h1>Expeditie<br><em>IJsland</em></h1><span class="mobile-north" aria-hidden="true">N<br>↑</span></div><p>Vuur onder je voeten. Noorderlicht boven je hoofd.</p><div class="hero-meta"><span>${e(D.dates)}</span><span>${D.travelers} reizigers</span></div>${geoHomeIdentity(false)}<a class="button" href="#programma">Ontdek het programma <span>→</span></a><div class="mobile-field-mark" aria-hidden="true">65° N · 19° W <span>GEO / FIELD NOTES</span></div></div></section>
  <section class="mobile-shortcuts" aria-label="Snel naar">${shortcuts.map(([route,title,subtitle])=>`<a href="#${route}" class="mobile-shortcut">${dashboardIcon(route)}<strong>${title}</strong><small>${subtitle}</small><span aria-hidden="true">↗</span></a>`).join('')}</section>
  ${profileGreeting()}
  <section class="mobile-days"><div class="section-label"><span>ONZE REIS · ${D.days.length} DAGEN</span><a href="#programma">Alles bekijken →</a></div><div class="mobile-day-strip">${D.days.map((day,index)=>`<a href="#dag-${index+1}"><strong>DAG ${index+1}</strong><span>${e(day.icon)}</span><h2>${e(day.title)}</h2><small>${e(day.date)}</small></a>`).join('')}</div></section>
  <a class="mobile-departure" href="#dag-1"><span class="eyebrow">DE START VAN ONZE EXPEDITIE</span><strong>${e(first.title)}</strong><span>${e(first.date)} · ${e(first.events[0][0])}</span><small>${e(first.events[0][1])} →</small></a>
  <div class="section-label"><span>MEER ONTDEKKEN</span><span>GEO FUTURE ROUTE</span></div>${tileGrid(extras)}
  <a class="aurora-home panel" href="#aurora"><span>🌌</span><div><strong>Aurora Watch · Laugarvatn</strong><small>Bekijk actuele bronnen en de bewolking →</small></div></a>
  <div class="fact-strip"><span>✦</span><p><strong>Wist je dat?</strong> ${e(D.facts[1])}</p><a href="#ontdek">Ontdek meer →</a></div>`;
}

function mobileGeoDiscover(){
  return heading('GEO FUTURE ROUTE','Ontdek IJsland','Van aardplaten tot noorderlicht: ontdek hoe het landschap werkt. Tik op een thema voor uitleg, een visual en een kijkvraag.')+
    `<div class="knowledge-grid">${D.knowledge.map(([icon,title,text],index)=>{const detail=D.knowledgeDetails[index];return `<details class="panel knowledge geo-learning"><summary><span class="knowledge-icon">${icon}</span><strong>${e(title)}</strong><span class="expand">+</span></summary><div class="geo-learning-content"><p class="geo-learning-intro">${e(text)}</p><figure><img src="${e(detail.illustration)}" alt="${e(detail.alt)}" width="360" height="200" loading="lazy"><figcaption>Schematische illustratie · niet op schaal</figcaption></figure><h3>Hoe werkt het?</h3><p>${e(detail.explanation)}</p><div class="geo-learning-field"><span class="eyebrow">TIJDENS ONZE EXPEDITIE</span><p>${e(detail.field)}</p><a class="text-link" href="#${e(detail.route)}">${detail.route==='aurora'?'Bekijk Aurora Watch':'Bekijk de reisdag'} →</a></div><div class="geo-learning-question"><strong>Onderzoeksvraag</strong><p>${e(detail.question)}</p></div></div></details>`;}).join('')}</div><section class="panel fact-box"><span class="eyebrow">WIST JE DAT?</span><h2 id="fact-text">${e(D.facts[0])}</h2><button class="button secondary" id="new-fact">Nog een weetje ✦</button></section>`;
}

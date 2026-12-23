// English / Spanish switch for the written words on the page. The spoken parts (trailer, narration, Talk to WYN) stay in English.
// How it works:
//  - English lives in index.html as usual. An element marked data-i18n="key" gets its Spanish from ES_HTML[key];
//    data-i18n-attr="aria-label:key;alt:key" does the same for attributes (Spanish from ES_ATTR).
//  - Words set from scripts go through WYN_t('English text'), which looks the English up in ES_TEXT.
//  - Anything without a Spanish entry simply stays in English.
// The tagline "WYN today, don't lose tomorrow." stays in English as a brand line (add a 'tagline' entry to ES_HTML to translate it).
// The choice is remembered on the device. ?lang=es or ?lang=en in the address picks one; otherwise a Spanish browser starts in Spanish.
(function(){
  var ES_HTML={
    'nav.top':'Inicio<small>La tele y el tráiler</small>',
    'nav.block':'Calle 52<small>El paseo por las tiendas</small>',
    'nav.talk':'Habla con WYN<small>Haz tus preguntas en voz alta</small>',
    'nav.join':'Únete a la lista<small>Recibe noticias del lanzamiento de WYN</small>',
    'nav.paper':'Lee el white paper<small>WYN Edición 01 (PDF en inglés), se abre en otra pestaña</small>',
    'news.bug':'<i></i>EN VIVO<span>FILADELFIA</span>',
    'news.drama':'Dramatización',
    'news.flag':'ÚLTIMA HORA',
    'news.head':'Vecinos dicen que el dinero local se queda en el barrio',
    'news.sub':'Dueños de negocios reportan que los clientes fijos regresan en barrios de toda Filadelfia',
    'news.tape':(function(){ var t='<span>BODEGAS <b>&#9650; vuelven los clientes fijos</b></span><span>BARBERÍAS <b>&#9650; sillas llenas antes del mediodía</b></span><span>COMIDA PARA LLEVAR <b>&#9650; más gente al almuerzo</b></span><span>PRODUCTOS DE BELLEZA <b>&#9650; se reabastecen sin parar</b></span><span>REPARACIÓN DE CELULARES <b>&#9650; más clientes sin cita</b></span><span>EL TREN EL <b>a tiempo</b></span><span>CLIMA <b>54&deg; despejado</b></span><span>¿QUÉ ES WYN? <b>&#9650;</b></span>'; return t+t; })(),
    'loading':'Cargando la cuadra…',
    'start.label':'Haz clic para empezar',
    'hud.replay':'Repetir',
    'hud.skip':'Saltar',
    'receipt.cut':'<span>Corte de pelo</span><span>$40.00</span>',
    'receipt.paid':'<span>Pagado con WYN (demo)</span><span>−$10.00</span>',
    'receipt.total':'<span>Pagas</span><span>$30.00</span>',
    'receipt.stamp':'Ilustrativo · sin pago real',
    'scroll':'Desliza',
    'next':'Haz clic o desliza',
    'talk.h':'¿Todavía tienes preguntas? <em>Solo pregunta.</em>',
    'talk.lede':'Habla en voz alta con WYN: cómo funciona, quién lo acepta y qué significa para tu cuadra. Por ahora, WYN habla en inglés.',
    'talk.tap':'Toca',
    'talk.sr':'Habla con WYN',
    'talk.mute':'Silenciar',
    'talk.end':'Terminar conversación',
    'talk.paper':'¿Quieres ver el panorama completo primero? <a class="btn ghost" href="https://www.wyntoday.com/whitepaper" target="_blank" rel="noopener">Lee el white paper (en inglés)</a>',
    'talk.fine':'Usa tu micrófono solo mientras hablas. Puedes terminar la conversación cuando quieras.',
    'join.eyebrow':'Mantente al tanto',
    'join.h':'Sé de los primeros en la cuadra <em>cuando WYN arranque.</em>',
    'join.lede':'Déjanos tus datos y te contactaremos con noticias del lanzamiento, las primeras tiendas en la Calle 52 y formas de participar.',
    'join.name':'Nombre',
    'join.email':'Correo electrónico',
    'join.phone':'Teléfono <small>(opcional)</small>',
    'join.role':'Soy&hellip; <small>(opcional)</small>',
    'join.neighbor':'Vecino o vecina',
    'join.owner':'Dueño o dueña de negocio',
    'join.sponsor':'Patrocinador o socio',
    'join.consent':'Al registrarte, aceptas que WYN Today te contacte por correo electrónico, o por teléfono o mensaje de texto si agregas un número, sobre noticias de WYN y formas de participar. Nada de spam, y puedes darte de baja cuando quieras.',
    'join.go':'Únete a la lista',
    'join.done':'<h3>¡Ya estás en la lista!</h3><p>Gracias por registrarte. Pronto nos pondremos en contacto.</p>',
    'outro.paper':'Lee el white paper de WYN (Edición 01, en inglés) &rarr;',
    'outro.eyebrow':'Lo que acabas de recorrer',
    'outro.p':'Dos versiones del mismo paseo, cada una con cinco tomas generadas unidas en una sola toma de 54 segundos en 1080p (aquí se muestra en 720p para que se deslice con fluidez). Ambas siguen el mismo recorrido de cámara, así que el sitio puede cambiar una por otra sin tocar nada más. La narración final, los textos de las tiendas y la pantalla de pago real reemplazarán estos textos provisionales.'
  };
  var ES_ATTR={
    'sections':'Secciones',
    'menu':'Menú de secciones',
    'top':'Volver arriba',
    'hero':'Tráiler de WYN',
    'tv':'Un televisor de consola de los años 70 en una sala oscura',
    'start':'Haz clic para empezar el tráiler de WYN',
    'rail':'Paradas del paseo',
    'lang':'Idioma'
  };
  var ES_TEXT={
    // page
    'WYN 52nd Street Scroll':'WYN: paseo por la Calle 52',
    'Sound off':'Silenciar', 'Sound on':'Activar sonido',
    'Loading the block…':'Cargando la cuadra…', 'The video could not load.':'No se pudo cargar el video.',
    'Tap to hear this stop again':'Toca para volver a escuchar esta parada',
    // the walk (shop names stay as they are)
    'The corner market':'La bodega de la esquina',
    'About $25 of groceries. Spent with a neighbor, that money keeps moving around the block.':'Unos $25 de compra. Si se gasta con un vecino, ese dinero sigue circulando por la cuadra.',
    'Phone repair':'Reparación de celulares',
    'A $60 screen repair. Every shop here is a place where local money can change hands again.':'Una pantalla nueva por $60. Cada tienda aquí es un lugar donde el dinero local puede volver a cambiar de manos.',
    'The carryout':'Comida para llevar',
    'A $12 platter at lunch. The cook might get a haircut two doors down with it.':'Un plato de $12 al almuerzo. Con ese dinero, quien cocina podría cortarse el pelo dos puertas más allá.',
    'Beauty supply':'Productos de belleza',
    'An $18 restock run. The same dollars can pass through three counters before they leave the block.':'Una compra de $18 para reabastecerse. Los mismos dólares pueden pasar por tres mostradores antes de salir de la cuadra.',
    'The barber':'La barbería',
    'A $40 haircut. Step inside and see how it rings up.':'Un corte de $40. Entra y mira cómo se cobra.',
    // Talk to WYN
    'Talk to WYN':'Habla con WYN', 'One moment':'Un momento', 'WYN is talking':'WYN está hablando', 'Your turn':'Tu turno',
    'Turn on your microphone':'Activa tu micrófono',
    'WYN needs to hear you to answer. Your browser will ask next: choose <b>Allow</b>.':'WYN necesita oírte para responder. Ahora tu navegador te va a preguntar: elige <b>Permitir</b>.',
    'Enable microphone':'Activar micrófono', 'Not now':'Ahora no', 'Try again':'Intentar de nuevo', 'Close':'Cerrar',
    'Microphone is off':'El micrófono está apagado',
    'Your browser blocked the mic for this site. Tap the lock or settings icon next to the web address, set Microphone to Allow, then try again.':'Tu navegador bloqueó el micrófono para este sitio. Toca el candado o el ícono de ajustes junto a la dirección web, pon Micrófono en Permitir y vuelve a intentarlo.',
    'Talk to WYN in a new tab':'Habla con WYN en otra pestaña',
    'This preview window can’t use your microphone. Open WYN’s voice in its own tab and talk there; you can come back here after.':'Esta ventana de vista previa no puede usar tu micrófono. Abre la voz de WYN en su propia pestaña y habla ahí; después puedes volver aquí.',
    'Open voice in a new tab':'Abrir la voz en otra pestaña',
    'No microphone found':'No se encontró un micrófono',
    'Plug in or turn on a microphone, then try again.':'Conecta o enciende un micrófono y vuelve a intentarlo.',
    'WYN isn’t connected yet.':'WYN todavía no está conectado.',
    'Waiting for the microphone…':'Esperando el micrófono…',
    'Connecting to WYN…':'Conectando con WYN…',
    'Connected. WYN is about to speak…':'Conectado. WYN está por hablar…',
    'Listening. Go ahead and ask.':'Escuchando. Adelante, pregunta.',
    'WYN can’t talk right now. Please try again a little later.':'WYN no puede hablar ahora. Inténtalo de nuevo un poco más tarde.',
    'Conversation ended. Tap to talk again.':'Conversación terminada. Toca para hablar otra vez.',
    'You’re muted.':'Tu micrófono está en silencio.', 'Listening…':'Escuchando…',
    'Couldn’t reach WYN right now. Tap to try again.':'No pudimos conectar con WYN. Toca para intentarlo de nuevo.',
    'Ending…':'Terminando…', 'Voice opened in a new tab.':'La voz se abrió en otra pestaña.',
    'Mute':'Silenciar', 'Unmute':'Quitar silencio',
    // Join the list
    'Please add your name.':'Por favor, escribe tu nombre.',
    'Please check your email address.':'Por favor, revisa tu correo electrónico.',
    'Please check your phone number, or leave it blank.':'Por favor, revisa tu número de teléfono o déjalo en blanco.',
    'Sending…':'Enviando…',
    "That didn't go through. Please try again in a moment.":'No se pudo enviar. Inténtalo de nuevo en un momento.'
  };

  var KEY='wyn-lang', lang='en';
  try{
    var q=(location.search.match(/[?&]lang=(en|es)\b/i)||[])[1];
    var saved=localStorage.getItem(KEY);
    var nav=(navigator.languages&&navigator.languages[0])||navigator.language||'';
    lang = q ? q.toLowerCase() : (saved==='es'||saved==='en') ? saved : (/^es\b/i.test(nav) ? 'es' : 'en');
  }catch(e){}

  window.WYN_t=function(s){ return (lang==='es' && ES_TEXT[s]) || s; };
  window.WYN_lang=function(){ return lang; };

  function apply(){
    var root=document.documentElement; root.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      if(el.dataset.en==null) el.dataset.en=el.innerHTML;
      var es=ES_HTML[el.dataset.i18n];
      el.innerHTML = (lang==='es' && es) ? es : el.dataset.en;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function(el){
      el.dataset.i18nAttr.split(';').forEach(function(pair){
        var p=pair.split(':'), attr=p[0].trim(), key=(p[1]||'').trim(), store='en'+attr.replace(/[^a-z]/gi,'');
        if(!attr) return;
        if(el.dataset[store]==null) el.dataset[store]=el.getAttribute(attr)||'';
        el.setAttribute(attr,(lang==='es' && ES_ATTR[key]) ? ES_ATTR[key] : el.dataset[store]);
      });
    });
    if(document.documentElement.dataset.title==null) document.documentElement.dataset.title=document.title;
    document.title=window.WYN_t(document.documentElement.dataset.title);
    document.querySelectorAll('[data-setlang]').forEach(function(b){ b.setAttribute('aria-pressed',String(b.dataset.setlang===lang)); });
  }
  window.WYN_setLang=function(l){
    if(l!=='en'&&l!=='es') return;
    lang=l; try{ localStorage.setItem(KEY,l); }catch(e){}
    apply();
    try{ window.dispatchEvent(new CustomEvent('wyn:lang',{detail:l})); }catch(e){}
  };
  // the switches (one in the menu, one at the bottom of the page)
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-setlang]'); if(!b) return;
    e.preventDefault(); e.stopPropagation(); window.WYN_setLang(b.dataset.setlang);
  });
  apply();
})();

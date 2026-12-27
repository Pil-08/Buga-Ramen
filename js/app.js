/* ==========================================================================
   BUGA RAMEN SAN SEBASTIÁN — app.js
   Idiomas (ES / EU / EN), horario en vivo (hora de Madrid), menú móvil,
   pase de fotos del inicio y el salto del onigiri.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };
  // Movimiento: manda el ajuste del sistema, salvo que el visitante lo cambie aqui
  var MOV_KEY = 'buga-movimiento';
  var movGuardado = null;
  try { movGuardado = localStorage.getItem(MOV_KEY); } catch (e) { movGuardado = null; }
  var motionOK = movGuardado ? movGuardado === 'on'
    : !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function guardaMovimiento(valor) {
    motionOK = valor === 'on';
    document.documentElement.setAttribute('data-movimiento', valor);
    try { localStorage.setItem(MOV_KEY, valor); } catch (e) {}
    document.dispatchEvent(new Event('movimiento'));
  }
  document.documentElement.setAttribute('data-movimiento', motionOK ? 'on' : 'off');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     Datos del negocio (Google Maps e Instagram, sep-2026)
     ------------------------------------------------------------------------ */
  var SITE = { timezone: 'Europe/Madrid' };
  // d: 0 = domingo … 6 = sábado
  var TURNOS = [['11:30', '16:30'], ['19:30', '23:30']];
  var HOURS = [0, 1, 2, 3, 4, 5, 6].map(function (d) { return { d: d, ranges: TURNOS }; });

  /* ------------------------------------------------------------------------
     Textos
     ------------------------------------------------------------------------ */
  var I18N = {
    es: {
      alt_c_carta_mesa: 'Mesa vista desde arriba con gyozas a la plancha, brochetas de yakitori, dos cuencos de ramen y bebidas',
      alt_c_carta_ramen_bambu: 'Cuenco de ramen con cerdo, huevo marinado, naruto y alga nori sobre una bandeja de bambú, con palillos negros',
      alt_c_carta_takoyaki_2: 'Palillos sujetando un takoyaki con mayonesa y copos de bonito sobre un cuenco de cerámica',
      alt_c_carta_donburi_2: 'Cuenco de arroz con langostino frito en salsa, huevo poché, kimchi, ensalada y limón',
      alt_c_carta_curry_bandeja: 'Bandeja con curry japonés, langostinos fritos sobre arroz, ensalada y sopa de miso',
      alt_faroles: 'Gran farol rojo colgado junto a una pared de pósters de manga y un cartel de madera',
      alt_c_carta_alitas: 'Alitas de pollo fritas con cebollino, sésamo y alga nori, con ensalada',
      alt_c_carta_ramen: 'Cuenco de ramen con pollo frito, huevo, naruto y alga nori, servido en mano',
      alt_l1: 'Sala con carteles luminosos de videojuegos, faroles y bancos rojos',
      foto_l1: 'Carteles y faroles',
      alt_l2: 'Comedor con murales de manga, faroles rojos y neones en el techo',
      foto_l2: 'La sala bajo los neones',
      alt_l3: 'Rincón con un mural de Naruto, un banco verde y una carpa koi colgada',
      foto_l3: 'Rincón de Naruto',
      alt_l4: 'Sala con el rótulo de neón de Buga Ramen, faroles de papel y lámparas de mimbre',
      foto_l4: 'El neón de Buga Ramen',
      local_pause: 'Pausar las fotos',
      local_play: 'Reanudar las fotos',
      /* carta */
      cat_entrantes: 'Entrantes',
      cat_entrantes_d: 'Para empezar y compartir: gyozas, karaage, brochetas y encurtidos.',
      c_entrantes_01: 'Gyoza de pollo a la plancha.',
      c_entrantes_02: 'Gyoza de pollo frito, cebollino, salsa okonomiyaki y mayonesa.',
      c_entrantes_03: 'Gyoza de pollo frito, cebollino, salsa okonomiyaki y mayonesa picante.',
      c_entrantes_04: 'Pollo frito crujiente, cebollino, nori cortado, limón y mayonesa.',
      c_entrantes_05: 'Pollo frito marinado crujiente, cebollino, nori cortado, salsa okonomiyaki y mayonesa.',
      c_entrantes_06: 'Pollo frito marinado crujiente, cebollino, nori cortado, salsa okonomiyaki y mayonesa picante.',
      c_entrantes_07: 'Panecillos a la plancha rellenos de cerdo y verduras, con salsa teriyaki y cebollino.',
      c_entrantes_08: 'Panecillos a la plancha rellenos de pato y verduras, con salsa hoisin y cebollino.',
      c_entrantes_09: 'Panecillos a la plancha rellenos de pollo y verduras, con salsa teriyaki y cebollino.',
      c_entrantes_10: 'Rollitos de primavera crujientes de cerdo, gambas, setas shiitake, zanahoria y fideos vermicelli, con ensalada.',
      c_entrantes_11: 'Rollitos de primavera crujientes de setas shiitake, zanahoria y fideos vermicelli, con ensalada.',
      c_entrantes_12: 'Bolas dulces en brocheta, hechas con harina de arroz y harina de arroz glutinoso.',
      c_entrantes_13: 'Alitas de pollo marinadas y fritas, con ensalada.',
      c_entrantes_14: 'Vainas de soja con sal marina.',
      c_entrantes_15: 'Croqueta frita de verduras con salsa okonomiyaki, lechuga y mayonesa.',
      c_entrantes_16: 'Brocheta de pollo a la plancha con sésamo, lechuga, alga, salsa teriyaki y mayonesa.',
      c_entrantes_17: 'Brocheta de gambas a la plancha con sésamo, lechuga, cebollino, salsa teriyaki y mayonesa.',
      c_entrantes_18: 'Col asiática fermentada, picante, con cebollino.',
      c_entrantes_19: 'Patatas fritas con alga nori, mayonesa y cebolla frita.',
      c_entrantes_20: 'Bolas de pulpo con cebollino, salsa okonomiyaki, mayonesa y copos de bonito.',
      c_entrantes_21: 'Alga marina con sésamo.',
      c_entrantes_22: 'Pollo con salsa teriyaki y sésamo, lechuga y mayonesa.',
      c_entrantes_23: 'Langostino frito crujiente, lechuga, salsa okonomiyaki y mayonesa.',
      cat_ramen: 'Ramen',
      cat_ramen_d: 'Fideos hechos al momento, con caldo de miso o shoyu y sus toppings.',
      c_ramen_01: 'Fideos, pollo teriyaki con sésamo, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china, puerro y nori.',
      c_ramen_02: 'Fideos, cerdo, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china y nori.',
      c_ramen_03: 'Fideos, ternera estofada, zanahoria, pak choi, huevo, brotes de soja, col china, cebollino, puerro y nori.',
      c_ramen_04: 'Fideos, colas de gambas con sésamo y teriyaki, bambú, pak choi, naruto, cebollino, puerro, huevo, brotes de soja, col china, cebolla frita y nori.',
      c_ramen_05: 'Fideos, pato frito con salsa hoisin, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china, puerro y nori.',
      c_ramen_06: 'Fideos, pollo teriyaki con sésamo, wakame, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china, puerro y nori.',
      c_ramen_07: 'Fideos, pollo frito con salsa okonomiyaki, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china, salsa picante, puerro y nori.',
      c_ramen_08: 'Fideos, pollo teriyaki con sésamo, wakame, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china, puerro, salsa picante y nori.',
      c_ramen_09: 'Fideos, cerdo, bambú, pak choi, cebollino, puerro, huevo, brotes de soja, col china, salsa picante y cebolla frita.',
      c_ramen_10: 'Fideos, carne picada con miso picante, pak choi, naruto, cebollino, huevo, brotes de soja, col china, salsa picante, puerro y nori.',
      c_ramen_11: 'Fideos, langostinos fritos con salsa okonomiyaki, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china, salsa picante, puerro y nori.',
      c_ramen_12: 'Fideos, pollo frito con salsa okonomiyaki, bambú, pak choi, naruto, cebollino, cebolla frita, huevo, brotes de soja, col china, salsa picante, puerro y nori.',
      c_ramen_13: 'Fideos sin caldo, carne picada, cacahuete, cebollino, brotes de soja, cebolla frita, huevo, zanahoria, sésamo y nori.',
      c_ramen_14: 'Fideos sin caldo, heura, brotes de soja, zanahoria, cacahuete, cebolla frita, cebollino, sésamo y nori.',
      c_ramen_15: 'Fideos, kimchi, maíz, espárragos, pak choi, brotes de soja, col china, cebollino, puerro y heura.',
      c_ramen_16: 'Fideos, heura, col china, brotes de soja, maíz, espinacas, pak choi, setas, zanahoria, puerro y nori.',
      c_ramen_17: 'Fideos, setas, espárragos en salsa, tomillo, pak choi, cebollino, huevo, brotes de soja, col china, zanahoria, puerro, bambú, pimiento verde y rojo y nori.',
      cat_bao: 'Bao',
      cat_bao_d: 'Pan al vapor relleno, para picar entre platos.',
      c_bao_01: 'Pan bao al vapor.',
      c_bao_02: 'Pan bao, heura, mostaza, cebollino, lechuga, salsa okonomiyaki y mayonesa.',
      c_bao_03: 'Pan bao, pollo teriyaki, pepino, lechuga, cebollino, salsa okonomiyaki y mayonesa.',
      c_bao_04: 'Pan bao, pato en salsa hoisin, puerro, lechuga, cebollino, salsa okonomiyaki y mayonesa.',
      c_bao_05: 'Pan bao, langostinos fritos en panko, mostaza, cebollino, lechuga, salsa okonomiyaki y mayonesa.',
      cat_donburi: 'Donburi',
      cat_donburi_d: 'Cuencos de arroz con pollo, langostino, pato o anguila.',
      c_donburi_01: 'Arroz con carne picada, cebolla morada, sésamo y salsa de soja.',
      c_donburi_02: 'Arroz con pollo frito, kimchi, limón, cebollino, huevo poché y mayonesa.',
      c_donburi_03: 'Arroz con langostino frito en salsa okonomiyaki, kimchi, limón, cebollino, huevo poché y mayonesa.',
      c_donburi_04: 'Arroz con pollo en salsa teriyaki y sésamo, kimchi, huevo poché y mayonesa.',
      c_donburi_05: 'Arroz con pato frito en salsa teriyaki y sésamo, kimchi, limón, lechuga, cebollino y huevo poché.',
      c_donburi_06: 'Arroz con anguila a la plancha y lechuga.',
      c_donburi_07: 'Arroz con sésamo y jengibre rojo.',
      cat_combos: 'Combos y curry',
      cat_combos_d: 'Plato principal, arroz, ensalada y sopa de miso en la misma bandeja.',
      c_combos_01: 'Arroz con curry, pollo a la plancha en salsa teriyaki y sésamo, jengibre rojo, ensalada con salsa de sésamo y sopa de miso.',
      c_combos_02: 'Arroz con curry, pollo katsu rebozado, jengibre rojo, ensalada con salsa de sésamo y sopa de miso.',
      c_combos_03: 'Arroz con curry, langostino crujiente con salsa okonomiyaki, jengibre rojo, ensalada con salsa de sésamo y sopa de miso.',
      c_combos_04: 'Arroz con curry, pato a la plancha en salsa hoisin y sésamo, jengibre rojo, ensalada con salsa de sésamo y sopa de miso.',
      c_combos_05: 'Arroz con curry, croqueta de calabaza con salsa okonomiyaki, jengibre rojo, ensalada con salsa de sésamo y sopa de miso.',
      c_combos_06: 'Pollo a la plancha con salsa teriyaki y sésamo, mayonesa, ensalada con salsa cremosa de sésamo, arroz con sésamo y sopa de miso.',
      c_combos_07: 'Pollo frito crujiente con salsa okonomiyaki, mayonesa, ensalada con salsa cremosa de sésamo, arroz con sésamo y sopa de miso.',
      c_combos_08: 'Seis gyozas a la plancha, ensalada con salsa cremosa de sésamo, arroz con sésamo y sopa de miso.',
      c_combos_09: 'Croqueta frita de verduras con salsa okonomiyaki y mayonesa, ensalada con salsa de sésamo, arroz y sopa de miso.',
      c_combos_10: 'Pato a la plancha con salsa hoisin y sésamo, mayonesa, ensalada con salsa cremosa de sésamo, arroz con sésamo y sopa de miso.',
      cat_postres: 'Postres',
      cat_postres_d: 'Dorayaki y mochis de varios sabores. Precios en el local.',
      c_postres_01: 'Dos bizcochos esponjosos rellenos, el dulce clásico de las meriendas japonesas.',
      c_postres_02: 'Envoltura de arroz glutinoso rellena de mousse de té matcha.',
      c_postres_03: 'Envoltura de arroz glutinoso con mousse de queso y corazón de mermelada de arándanos.',
      c_postres_04: 'Envoltura de arroz glutinoso rellena de mousse hecha 100 % con galleta Oreo.',
      c_postres_05: 'Envoltura de arroz glutinoso rellena de una suave mousse de flor de cerezo.',
      c_postres_06: 'Mousse de chocolate con corazón líquido y una capa fina de chocolate crujiente.',
      c_postres_07: 'Envoltura de arroz glutinoso rellena de una mousse dulce y esponjosa de vainilla.',
      cat_bebidas: 'Bebidas',
      cat_bebidas_d: 'Cerveza japonesa, sake, Ramune y refrescos. Precios en el local.',
      c_bebidas_01: 'El refresco japonés de la botella con canica.',
      c_bebidas_02: 'Kirin Ichiban japonesa de barril: caña, media o jarra.',
      c_bebidas_03: 'Refrescos, agua y agua con gas.',
      c_bebidas_04: 'Las bebidas de la casa, preparadas aquí.',
      c_bebidas_05: 'Por copas o botella.',
      c_bebidas_06: 'Chupito o jarra, para acompañar la comida.',
      ud_6: '6 u.',
      ud_3: '3 u.',
      carta_nav_aria: 'Secciones de la carta',
      nota_postres: 'De postre, dorayaki y mochis de té verde, cheesecake, Oreo, sakura, triple chocolate y vainilla. Para beber, agua, Ramune, refrescos, cerveza Kirin, vino y sake.',
      alt_c_carta_alitas: 'Alitas de pollo fritas con cebollino, sésamo y alga nori, con ensalada',
      alt_c_carta_ramen: 'Cuenco de ramen con pollo frito, huevo, naruto y alga nori, servido en mano',
      alt_c_carta_bao: 'Bao de langostino crujiente sujeto sobre un farol japonés',
      alt_c_carta_postre: 'Postre con helado, chocolate y nata sobre el neón del local',
      alt_c_carta_bebidas: 'Tres cervezas japonesas: Sapporo, Asahi y Kirin Ichiban',
      /* fin carta */
      cta_glovo: 'Pedir por Glovo',
      c_glovo: 'Pedir a domicilio por Glovo',
      meta_title: 'Buga Ramen San Sebastián · Ramen e izakaya en Donostia',
      meta_desc: 'Ramen, gyozas y pollo frito en un izakaya de manga y neones. Etxaide 4, Donostia. Todos los días de 11:30 a 16:30 y de 19:30 a 23:30.',
      skip: 'Saltar al contenido',
      nav_aria: 'Navegación principal',
      drawer_aria: 'Menú',
      brand_tag: 'Ramen · izakaya · Akihabara',
      nav_carta: 'Carta',
      nav_local: 'El local',
      nav_horario: 'Horario',
      nav_llegar: 'Cómo llegar',
      menu_open: 'Abrir menú',
      menu_close: 'Cerrar menú',
      drawer_social: 'Llámanos y síguenos',
      ig_aria: 'Instagram de Buga Ramen (se abre en otra pestaña)',
      tel_aria: 'Llamar a Buga Ramen: 943 27 15 81',
      hero_badge: 'Etxaide 4 · Donostia',
      emblem_aria: 'Buga Ramen: pulsa el logo para que la mascota rebote',
      hero_cat: 'El auténtico sabor de Akihabara',
      hero_desc: 'Ramen, gyozas y pollo frito en un izakaya lleno de manga y neones, en el centro de Donostia. Para comer aquí, llevar o pedir a domicilio.',
      cta_llamar: 'Llamar',
      cta_llegar: 'Cómo llegar',
      cta_ig: 'Ver Instagram',
      status_checking: 'Comprobando horario…',
      status_open: 'Abierto ahora',
      status_closed: 'Cerrado ahora',
      closes_at: 'Cierra a las {h}',
      opens_at: 'Abre a las {h}',
      opens_tomorrow: 'Abre mañana a las {h}',
      opens_day: 'Abre el {d} a las {h}',
      kpi1_v: '4,7',
      kpi1_l: 'en Google',
      kpi2_v: 'Todos los días',
      kpi2_l: 'comidas y cenas',
      kpi3_v: '10–20 €',
      kpi3_l: 'por persona',
      kpi4_v: 'Vegano',
      kpi4_l: 'y opciones picantes',
      fotos_pause: 'Parar el movimiento',
      fotos_play: 'Activar el movimiento',
      carta_eyebrow: 'La carta',
      carta_title: 'Ramen, gyozas y algo para compartir',
      carta_desc: 'Ramen con distintas bases, entrantes para compartir y opciones veganas y picantes. Para comer aquí, llevar o pedir a domicilio.',
      p_vegano_e: 'Sin carne',
      p_vegano_t: 'Vegano',
      p_vegano_d: 'Ramen con heura, edamame, wakame y korokke de verduras. Pregunta por el caldo al pedir.',
      p_domicilio_e: 'En casa',
      p_domicilio_t: 'A domicilio',
      p_domicilio_d: 'Pide por Glovo o pásate a recoger tu pedido.',
      nota_carta: 'Precios de la carta oficial de Buga Ramen, IVA incluido. ¿Alergias o intolerancias? Pregunta al pedir: te indicamos qué lleva cada plato.',
      franja_eyebrow: 'Lo que dicen',
      franja_txt: '1.722 reseñas en Google, con una media de 4,7.',
      franja_cita: '«Comida muy rica y los camareros y camareras muy atentos y rápidos.» — Reseña en Google',
      franja_cta: 'Leer las reseñas',
      local_eyebrow: 'El local',
      local_title_a: 'Manga, faroles',
      local_title_b: 'y mucho neón.',
      local_desc: 'Un izakaya de Akihabara en Etxaide 4: murales de anime, faroles rojos y luces de colores. El local es parte del plan.',
      foto_manga: 'Murales de manga',
      foto_faroles: 'Faroles y pósters',
      alt_manga: 'Pared cubierta de murales de manga con un neón de Shinjuku y bancos azules',
      s1_t: 'En Etxaide, 4',
      s1_d: 'En pleno centro, a un paso de la Avenida de la Libertad y a cinco minutos de la Catedral del Buen Pastor.',
      s2_t: 'Comidas y cenas',
      s2_d: 'Abrimos todos los días: de 11:30 a 16:30 y de 19:30 a 23:30.',
      s3_t: 'Aquí, para llevar o a casa',
      s3_d: 'Puedes comer en el local, llevártelo o pedirlo por Glovo.',
      h_eyebrow: 'Horario',
      h_title: 'Todos los días, comidas y cenas',
      today: 'Hoy',
      closed_day: 'Cerrado',
      w_title: 'Dónde estamos',
      addr_1: 'Etxaide Kalea, 4',
      addr_2: '20005 Donostia / San Sebastián',
      c_gmaps: 'Ver la ficha y las reseñas en Google Maps',
      map_title: 'Mapa con la ubicación de Buga Ramen',
      map_load: 'Ver mapa aquí',
      map_note: 'Al pulsar, tu navegador se conecta con Google Maps.',
      map_link: 'Abrir la ruta a Buga Ramen en Google Maps',
      f_visit: 'Visítanos',
      f_hours: 'Todos los días · 11:30–16:30 y 19:30–23:30',
      f_follow: 'Síguenos',
      f_rights: 'Ramen e izakaya en el centro de Donostia.',
      f_top: 'Buga Ramen · Volver arriba',
      days: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
      days_in: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
    },

    eu: {
      alt_c_carta_mesa: 'Goitik ikusitako mahaia: plantxako gyozak, yakitori brotxetak, bi ramen katilu eta edariak',
      alt_c_carta_ramen_bambu: 'Txerrikia, arrautza marinatua, naruto eta nori alga dituen ramen katilua banbuzko erretilu batean, zotz beltzekin',
      alt_c_carta_takoyaki_2: 'Zotzek mahonesa eta bonito malutak dituen takoyaki bat hartzen dute, zeramikazko katilu baten gainean',
      alt_c_carta_donburi_2: 'Saltsan ganba frijitua, arrautza poxatua, kimchia, entsalada eta limoia dituen arroz katilua',
      alt_c_carta_curry_bandeja: 'Curry japoniarra, arroz gaineko ganba frijituak, entsalada eta miso zopa dituen erretilua',
      alt_faroles: 'Farol gorri handia manga posterrez betetako horma baten ondoan eta egurrezko kartel bat',
      alt_l1: 'Bideojokoen kartel argiztatuak, farolak eta banku gorriak dituen aretoa',
      foto_l1: 'Kartelak eta farolak',
      alt_l2: 'Manga muralak, farol gorriak eta sabaian neoiak dituen jangela',
      foto_l2: 'Neoien azpiko aretoa',
      alt_l3: 'Naruto mural bat, banku berde bat eta zintzilik dagoen koi karpa bat dituen txokoa',
      foto_l3: 'Naruto txokoa',
      alt_l4: 'Buga Ramenen neoi errotulua, paperezko farolak eta zumezko lanparak dituen aretoa',
      foto_l4: 'Buga Ramenen neoia',
      local_pause: 'Argazkiak gelditu',
      local_play: 'Argazkiak berriro martxan jarri',
      /* carta */
      cat_entrantes: 'Sarrerakoak',
      cat_entrantes_d: 'Hasteko eta partekatzeko: gyozak, karaagea, brotxetak eta ozpinetakoak.',
      c_entrantes_01: 'Oilasko gyozak plantxan.',
      c_entrantes_02: 'Oilasko gyoza frijitua, tipulina, okonomiyaki saltsa eta maionesa.',
      c_entrantes_03: 'Oilasko gyoza frijitua, tipulina, okonomiyaki saltsa eta maionesa mina.',
      c_entrantes_04: 'Oilasko frijitu kurruskaria, tipulina, nori xehatua, limoia eta maionesa.',
      c_entrantes_05: 'Oilasko marinatu frijitu kurruskaria, tipulina, nori xehatua, okonomiyaki saltsa eta maionesa.',
      c_entrantes_06: 'Oilasko marinatu frijitu kurruskaria, tipulina, nori xehatua, okonomiyaki saltsa eta maionesa mina.',
      c_entrantes_07: 'Plantxan egindako opilak, txerrikiz eta barazkiz beteak, teriyaki saltsarekin eta tipulinarekin.',
      c_entrantes_08: 'Plantxan egindako opilak, ahatez eta barazkiz beteak, hoisin saltsarekin eta tipulinarekin.',
      c_entrantes_09: 'Plantxan egindako opilak, oilaskoz eta barazkiz beteak, teriyaki saltsarekin eta tipulinarekin.',
      c_entrantes_10: 'Udaberri-oparil kurruskariak: txerrikia, ganbak, shiitake perretxikoak, azenarioa eta vermicelli fideoak, entsaladarekin.',
      c_entrantes_11: 'Udaberri-oparil kurruskariak: shiitake perretxikoak, azenarioa eta vermicelli fideoak, entsaladarekin.',
      c_entrantes_12: 'Brotxetan zerbitzatutako bola gozoak, arroz irinez eta arroz glutinosoaren irinez eginak.',
      c_entrantes_13: 'Oilasko hegal marinatu eta frijituak, entsaladarekin.',
      c_entrantes_14: 'Soja lekak itsas gatzarekin.',
      c_entrantes_15: 'Barazki kroketa frijitua, okonomiyaki saltsarekin, urazarekin eta maionesarekin.',
      c_entrantes_16: 'Plantxan egindako oilasko brotxeta, sesamoarekin, urazarekin, algarekin, teriyaki saltsarekin eta maionesarekin.',
      c_entrantes_17: 'Plantxan egindako ganba brotxeta, sesamoarekin, urazarekin, tipulinarekin, teriyaki saltsarekin eta maionesarekin.',
      c_entrantes_18: 'Aza asiar hartzitua, mina, tipulinarekin.',
      c_entrantes_19: 'Patata frijituak nori algarekin, maionesarekin eta tipula frijituarekin.',
      c_entrantes_20: 'Olagarro bolak, tipulinarekin, okonomiyaki saltsarekin, maionesarekin eta bonito malutekin.',
      c_entrantes_21: 'Itsas alga sesamoarekin.',
      c_entrantes_22: 'Oilaskoa teriyaki saltsarekin eta sesamoarekin, urazarekin eta maionesarekin.',
      c_entrantes_23: 'Ganba frijitu kurruskaria, uraza, okonomiyaki saltsa eta maionesa.',
      cat_ramen: 'Ramena',
      cat_ramen_d: 'Momentuan egindako fideoak, miso edo shoyu saldarekin eta bere gehigarriekin.',
      c_ramen_01: 'Fideoak, teriyaki oilaskoa sesamoarekin, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra, porrua eta noria.',
      c_ramen_02: 'Fideoak, txerrikia, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra eta noria.',
      c_ramen_03: 'Fideoak, txahal-haragi gisatua, azenarioa, pak choi, arrautza, soja kimuak, aza txinatarra, tipulina, porrua eta noria.',
      c_ramen_04: 'Fideoak, ganba-buztanak sesamoarekin eta teriyakiarekin, banbua, pak choi, naruto, tipulina, porrua, arrautza, soja kimuak, aza txinatarra, tipula frijitua eta noria.',
      c_ramen_05: 'Fideoak, ahate frijitua hoisin saltsarekin, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra, porrua eta noria.',
      c_ramen_06: 'Fideoak, teriyaki oilaskoa sesamoarekin, wakamea, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra, porrua eta noria.',
      c_ramen_07: 'Fideoak, oilasko frijitua okonomiyaki saltsarekin, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra, saltsa mina, porrua eta noria.',
      c_ramen_08: 'Fideoak, teriyaki oilaskoa sesamoarekin, wakamea, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra, porrua, saltsa mina eta noria.',
      c_ramen_09: 'Fideoak, txerrikia, banbua, pak choi, tipulina, porrua, arrautza, soja kimuak, aza txinatarra, saltsa mina eta tipula frijitua.',
      c_ramen_10: 'Fideoak, haragi xehatua miso minarekin, pak choi, naruto, tipulina, arrautza, soja kimuak, aza txinatarra, saltsa mina, porrua eta noria.',
      c_ramen_11: 'Fideoak, ganba frijituak okonomiyaki saltsarekin, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra, saltsa mina, porrua eta noria.',
      c_ramen_12: 'Fideoak, oilasko frijitua okonomiyaki saltsarekin, banbua, pak choi, naruto, tipulina, tipula frijitua, arrautza, soja kimuak, aza txinatarra, saltsa mina, porrua eta noria.',
      c_ramen_13: 'Fideoak salda gabe, haragi xehatua, kakahuetea, tipulina, soja kimuak, tipula frijitua, arrautza, azenarioa, sesamoa eta noria.',
      c_ramen_14: 'Fideoak salda gabe, heura, soja kimuak, azenarioa, kakahuetea, tipula frijitua, tipulina, sesamoa eta noria.',
      c_ramen_15: 'Fideoak, kimchia, artoa, zainzuriak, pak choi, soja kimuak, aza txinatarra, tipulina, porrua eta heura.',
      c_ramen_16: 'Fideoak, heura, aza txinatarra, soja kimuak, artoa, espinakak, pak choi, perretxikoak, azenarioa, porrua eta noria.',
      c_ramen_17: 'Fideoak, perretxikoak, zainzuriak saltsan, ezkaia, pak choi, tipulina, arrautza, soja kimuak, aza txinatarra, azenarioa, porrua, banbua, piper berdea eta gorria eta noria.',
      cat_bao: 'Baoa',
      cat_bao_d: 'Lurrunetan egindako ogi betea, plater artean jateko.',
      c_bao_01: 'Bao ogia lurrunetan.',
      c_bao_02: 'Bao ogia, heura, ziapea, tipulina, uraza, okonomiyaki saltsa eta maionesa.',
      c_bao_03: 'Bao ogia, teriyaki oilaskoa, luzokerra, uraza, tipulina, okonomiyaki saltsa eta maionesa.',
      c_bao_04: 'Bao ogia, ahatea hoisin saltsan, porrua, uraza, tipulina, okonomiyaki saltsa eta maionesa.',
      c_bao_05: 'Bao ogia, ganba frijituak pankoan, ziapea, tipulina, uraza, okonomiyaki saltsa eta maionesa.',
      cat_donburi: 'Donburia',
      cat_donburi_d: 'Arroz katiluak oilaskoarekin, ganbarekin, ahatearekin edo aingirarekin.',
      c_donburi_01: 'Arroza haragi xehatuarekin, tipula gorriarekin, sesamoarekin eta soja saltsarekin.',
      c_donburi_02: 'Arroza oilasko frijituarekin, kimchiarekin, limoiarekin, tipulinarekin, arrautza poxatuarekin eta maionesarekin.',
      c_donburi_03: 'Arroza ganba frijituarekin okonomiyaki saltsan, kimchiarekin, limoiarekin, tipulinarekin, arrautza poxatuarekin eta maionesarekin.',
      c_donburi_04: 'Arroza oilaskoarekin teriyaki saltsan eta sesamoarekin, kimchiarekin, arrautza poxatuarekin eta maionesarekin.',
      c_donburi_05: 'Arroza ahate frijituarekin teriyaki saltsan eta sesamoarekin, kimchiarekin, limoiarekin, urazarekin, tipulinarekin eta arrautza poxatuarekin.',
      c_donburi_06: 'Arroza plantxan egindako aingirarekin eta urazarekin.',
      c_donburi_07: 'Arroza sesamoarekin eta jengibre gorriarekin.',
      cat_combos: 'Konboak eta curry-a',
      cat_combos_d: 'Plater nagusia, arroza, entsalada eta miso zopa erretilu berean.',
      c_combos_01: 'Arroza curryarekin, plantxan egindako oilaskoa teriyaki saltsan eta sesamoarekin, jengibre gorria, entsalada sesamo saltsarekin eta miso zopa.',
      c_combos_02: 'Arroza curryarekin, katsu oilasko arrebozatua, jengibre gorria, entsalada sesamo saltsarekin eta miso zopa.',
      c_combos_03: 'Arroza curryarekin, ganba kurruskaria okonomiyaki saltsarekin, jengibre gorria, entsalada sesamo saltsarekin eta miso zopa.',
      c_combos_04: 'Arroza curryarekin, plantxan egindako ahatea hoisin saltsan eta sesamoarekin, jengibre gorria, entsalada sesamo saltsarekin eta miso zopa.',
      c_combos_05: 'Arroza curryarekin, kalabaza kroketa okonomiyaki saltsarekin, jengibre gorria, entsalada sesamo saltsarekin eta miso zopa.',
      c_combos_06: 'Plantxan egindako oilaskoa teriyaki saltsan eta sesamoarekin, maionesa, entsalada sesamo saltsa kremosoarekin, arroza sesamoarekin eta miso zopa.',
      c_combos_07: 'Oilasko frijitu kurruskaria okonomiyaki saltsarekin, maionesa, entsalada sesamo saltsa kremosoarekin, arroza sesamoarekin eta miso zopa.',
      c_combos_08: 'Sei gyoza plantxan, entsalada sesamo saltsa kremosoarekin, arroza sesamoarekin eta miso zopa.',
      c_combos_09: 'Barazki kroketa frijitua okonomiyaki saltsarekin eta maionesarekin, entsalada sesamo saltsarekin, arroza eta miso zopa.',
      c_combos_10: 'Plantxan egindako ahatea hoisin saltsan eta sesamoarekin, maionesa, entsalada sesamo saltsa kremosoarekin, arroza sesamoarekin eta miso zopa.',
      cat_postres: 'Postreak',
      cat_postres_d: 'Dorayakia eta zapore askotako mochiak. Prezioak bertan.',
      c_postres_01: 'Bi bizkotxo harro beteak, Japoniako askarietako gozoki klasikoa.',
      c_postres_02: 'Arroz glutinosozko estalkia, matcha te mousse-z betea.',
      c_postres_03: 'Arroz glutinosozko estalkia, gazta mousse-arekin eta ahabi marmelada bihotzarekin.',
      c_postres_04: 'Arroz glutinosozko estalkia, % 100 Oreo gaileta mousse-z betea.',
      c_postres_05: 'Arroz glutinosozko estalkia, gerezi-lore mousse leunez betea.',
      c_postres_06: 'Txokolate mousse-a, bihotz likidoarekin eta txokolate kurruskari geruza fin batekin.',
      c_postres_07: 'Arroz glutinosozko estalkia, banilla mousse gozo eta harroz betea.',
      cat_bebidas: 'Edariak',
      cat_bebidas_d: 'Japoniako garagardoa, sakea, Ramune eta freskagarriak. Prezioak bertan.',
      c_bebidas_01: 'Kanika duen botilako freskagarri japoniarra.',
      c_bebidas_02: 'Kirin Ichiban japoniarra kanilatik: kaña, erdia edo pitxerra.',
      c_bebidas_03: 'Freskagarriak, ura eta ur gasduna.',
      c_bebidas_04: 'Etxeko edariak, hemen prestatuak.',
      c_bebidas_05: 'Kopaka edo botilaka.',
      c_bebidas_06: 'Txupitoa edo pitxerra, jatekoa laguntzeko.',
      ud_6: '6 u.',
      ud_3: '3 u.',
      carta_nav_aria: 'Kartaren atalak',
      nota_postres: 'Postrerako, dorayakia eta mochiak: te berdea, cheesecakea, Oreo, sakura, txokolate hirukoitza eta banilla. Edateko, ura, Ramune, freskagarriak, Kirin garagardoa, ardoa eta sakea.',
      alt_c_carta_alitas: 'Oilasko hegal frijituak tipulinarekin, sesamoarekin eta nori algarekin, entsaladarekin',
      alt_c_carta_ramen: 'Ramen katilua oilasko frijituarekin, arrautzarekin, narutorekin eta nori algarekin, eskuan zerbitzatua',
      alt_c_carta_bao: 'Ganba kurruskaria duen baoa, japoniar farol baten aurrean',
      alt_c_carta_postre: 'Postrea izozkiarekin, txokolatearekin eta esnegainarekin, lokaleko neoiaren azpian',
      alt_c_carta_bebidas: 'Hiru japoniar garagardo: Sapporo, Asahi eta Kirin Ichiban',
      /* fin carta */
      cta_glovo: 'Glovon eskatu',
      c_glovo: 'Glovon etxera eskatu',
      meta_title: 'Buga Ramen San Sebastián · Ramena eta izakaya Donostian',
      meta_desc: 'Ramena, gyozak eta oilasko frijitua manga eta neoiz betetako izakaya batean. Etxaide 4, Donostia. Egunero 11:30-16:30 eta 19:30-23:30.',
      skip: 'Edukira joan',
      nav_aria: 'Nabigazio nagusia',
      drawer_aria: 'Menua',
      brand_tag: 'Ramena · izakaya · Akihabara',
      nav_carta: 'Karta',
      nav_local: 'Lokala',
      nav_horario: 'Ordutegia',
      nav_llegar: 'Nola iritsi',
      menu_open: 'Menua ireki',
      menu_close: 'Menua itxi',
      drawer_social: 'Deitu eta jarraitu gaitzazu',
      ig_aria: 'Buga Ramenen Instagrama (beste fitxa batean irekitzen da)',
      tel_aria: 'Deitu Buga Ramenera: 943 27 15 81',
      hero_badge: 'Etxaide 4 · Donostia',
      emblem_aria: 'Buga Ramen: sakatu logoa maskotak jauzi egin dezan',
      hero_cat: 'Akihabarako benetako zaporea',
      hero_desc: 'Ramena, gyozak eta oilasko frijitua, manga eta neoiz betetako izakaya batean, Donostiako erdigunean. Hemen jateko, eramateko edo etxera eskatzeko.',
      cta_llamar: 'Deitu',
      cta_llegar: 'Nola iritsi',
      cta_ig: 'Instagram ikusi',
      status_checking: 'Ordutegia egiaztatzen…',
      status_open: 'Orain irekita',
      status_closed: 'Orain itxita',
      closes_at: '{h}etan ixten du',
      opens_at: '{h}etan irekitzen du',
      opens_tomorrow: 'Bihar {h}etan irekitzen du',
      opens_day: '{d} {h}etan irekitzen du',
      kpi1_v: '4,7',
      kpi1_l: 'Googlen',
      kpi2_v: 'Egunero',
      kpi2_l: 'bazkariak eta afariak',
      kpi3_v: '10–20 €',
      kpi3_l: 'lagun bakoitzeko',
      kpi4_v: 'Beganoa',
      kpi4_l: 'eta aukera minak',
      fotos_pause: 'Mugimendua gelditu',
      fotos_play: 'Mugimendua piztu',
      carta_eyebrow: 'Karta',
      carta_title: 'Ramena, gyozak eta zerbait konpartitzeko',
      carta_desc: 'Oinarri desberdinetako ramena, konpartitzeko hasierakoak eta aukera beganoak eta minak. Hemen jateko, eramateko edo etxera eskatzeko.',
      p_vegano_e: 'Haragirik gabe',
      p_vegano_t: 'Beganoa',
      p_vegano_d: 'Ramena heurarekin, edamamea, wakamea eta barazki korokkea. Galdetu saldari buruz eskatzean.',
      p_domicilio_e: 'Etxean',
      p_domicilio_t: 'Etxera',
      p_domicilio_d: 'Eskatu Glovo bidez edo pasa zaitez zure eskaeraren bila.',
      nota_carta: 'Buga Ramenen karta ofizialeko prezioak, BEZa barne. Alergiarik edo intolerantziarik? Galdetu eskatzean: plater bakoitzak zer daraman esango dizugu.',
      franja_eyebrow: 'Zer dioten',
      franja_txt: '1.722 iritzi Googlen, 4,7ko batez bestekoarekin.',
      franja_cita: '«Comida muy rica y los camareros y camareras muy atentos y rápidos.» — Iritzia Googlen',
      franja_cta: 'Iritziak irakurri',
      local_eyebrow: 'Lokala',
      local_title_a: 'Manga, faroltxoak',
      local_title_b: 'eta neoi ugari.',
      local_desc: 'Akihabarako izakaya bat Etxaide 4an: animeko horma-irudiak, faroltxo gorriak eta koloretako argiak. Lokala bera ere planaren parte da.',
      foto_manga: 'Manga horma-irudiak',
      foto_faroles: 'Faroltxoak eta kartelak',
      alt_manga: 'Manga horma-irudiz betetako horma, Shinjuku neoiarekin eta eserleku urdinekin',
      s1_t: 'Etxaide kaleko 4an',
      s1_d: 'Erdi-erdian, Askatasunaren hiribidetik urrats batera eta Artzain Onaren katedraletik bost minutura.',
      s2_t: 'Bazkariak eta afariak',
      s2_d: 'Egunero irekita: 11:30etik 16:30era eta 19:30etik 23:30era.',
      s3_t: 'Hemen, eramateko edo etxera',
      s3_d: 'Lokalean jan dezakezu, eraman edo Glovo bidez eskatu.',
      h_eyebrow: 'Ordutegia',
      h_title: 'Egunero: bazkariak eta afariak',
      today: 'Gaur',
      closed_day: 'Itxita',
      w_title: 'Non gauden',
      addr_1: 'Etxaide Kalea, 4',
      addr_2: '20005 Donostia',
      c_gmaps: 'Ikusi fitxa eta iritziak Google Mapsen',
      map_title: 'Buga Ramenen kokapenaren mapa',
      map_load: 'Mapa hemen ikusi',
      map_note: 'Sakatzean, zure nabigatzailea Google Mapsekin konektatzen da.',
      map_link: 'Ireki Buga Ramenerako ibilbidea Google Mapsen',
      f_visit: 'Etorri gurera',
      f_hours: 'Egunero · 11:30-16:30 eta 19:30-23:30',
      f_follow: 'Jarraitu gaitzazu',
      f_rights: 'Ramena eta izakaya Donostiako erdigunean.',
      f_top: 'Buga Ramen · Gora itzuli',
      days: ['Igandea', 'Astelehena', 'Asteartea', 'Asteazkena', 'Osteguna', 'Ostirala', 'Larunbata'],
      days_in: ['Igandean', 'Astelehenean', 'Asteartean', 'Asteazkenean', 'Ostegunean', 'Ostiralean', 'Larunbatean']
    },

    en: {
      alt_c_carta_mesa: 'Table seen from above with pan-fried gyozas, yakitori skewers, two bowls of ramen and drinks',
      alt_c_carta_ramen_bambu: 'Bowl of ramen with pork, marinated egg, naruto and nori on a bamboo tray, with black chopsticks',
      alt_c_carta_takoyaki_2: 'Chopsticks lifting a takoyaki with mayonnaise and bonito flakes above a ceramic bowl',
      alt_c_carta_donburi_2: 'Rice bowl with fried prawn in sauce, soft-cooked egg, kimchi, salad and lemon',
      alt_c_carta_curry_bandeja: 'Tray with Japanese curry, fried prawns on rice, salad and miso soup',
      alt_faroles: 'Large red lantern hanging next to a wall of manga posters and a wooden sign',
      alt_l1: 'Dining room with lit video-game signs, lanterns and red booths',
      foto_l1: 'Signs and lanterns',
      alt_l2: 'Dining room with manga murals, red lanterns and neon lights on the ceiling',
      foto_l2: 'The room under the neon lights',
      alt_l3: 'Corner with a Naruto mural, a green booth and a hanging koi banner',
      foto_l3: 'Naruto corner',
      alt_l4: 'Dining room with the Buga Ramen neon sign, paper lanterns and wicker lamps',
      foto_l4: 'The Buga Ramen neon',
      local_pause: 'Pause photos',
      local_play: 'Play photos',
      /* carta */
      cat_entrantes: 'Starters',
      cat_entrantes_d: 'To start and share: gyozas, karaage, skewers and pickles.',
      c_entrantes_01: 'Pan-fried chicken dumplings.',
      c_entrantes_02: 'Fried chicken gyoza, chives, okonomiyaki sauce and mayonnaise.',
      c_entrantes_03: 'Fried chicken gyoza, chives, okonomiyaki sauce and spicy mayonnaise.',
      c_entrantes_04: 'Crispy fried chicken, chives, shredded nori, lemon and mayonnaise.',
      c_entrantes_05: 'Crispy marinated fried chicken, chives, shredded nori, okonomiyaki sauce and mayonnaise.',
      c_entrantes_06: 'Crispy marinated fried chicken, chives, shredded nori, okonomiyaki sauce and spicy mayonnaise.',
      c_entrantes_07: 'Grilled buns stuffed with pork and vegetables, covered with teriyaki sauce and chives.',
      c_entrantes_08: 'Grilled buns stuffed with duck and vegetables, covered with hoisin sauce and chives.',
      c_entrantes_09: 'Grilled buns stuffed with chicken and vegetables, covered with teriyaki sauce and chives.',
      c_entrantes_10: 'Crispy Japanese spring rolls filled with pork, shrimp, shiitake mushrooms, carrot and vermicelli noodles, served with salad.',
      c_entrantes_11: 'Crispy Japanese spring rolls filled with shiitake mushrooms, carrot and vermicelli noodles, served with salad.',
      c_entrantes_12: 'Sweet dumplings on a skewer, made with rice flour and glutinous rice flour.',
      c_entrantes_13: 'Fried marinated chicken wings, served with salad.',
      c_entrantes_14: 'Boiled green soybeans with sea salt.',
      c_entrantes_15: 'Fried vegetable croquette with okonomiyaki sauce, lettuce and mayonnaise.',
      c_entrantes_16: 'Grilled chicken skewer with sesame, lettuce, seaweed, teriyaki sauce and mayonnaise.',
      c_entrantes_17: 'Grilled shrimp skewer with sesame, lettuce, chives, teriyaki sauce and mayonnaise.',
      c_entrantes_18: 'Spicy fermented Asian cabbage with chives.',
      c_entrantes_19: 'Crispy fries with nori seaweed, mayonnaise and fried onion.',
      c_entrantes_20: 'Octopus balls with chives, okonomiyaki sauce, mayonnaise and bonito flakes.',
      c_entrantes_21: 'Seaweed salad with sesame.',
      c_entrantes_22: 'Grilled chicken with teriyaki sauce and sesame, lettuce and mayonnaise.',
      c_entrantes_23: 'Crispy deep-fried prawn, lettuce, okonomiyaki sauce and mayonnaise.',
      cat_ramen: 'Ramen',
      cat_ramen_d: 'Noodles cooked to order, in miso or shoyu broth with their toppings.',
      c_ramen_01: 'Noodles, teriyaki chicken with sesame, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage, leek and seaweed.',
      c_ramen_02: 'Noodles, pork, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage and seaweed.',
      c_ramen_03: 'Noodles, braised beef, carrot, pak choi, egg, bean sprouts, chinese cabbage, chives, leek and seaweed.',
      c_ramen_04: 'Noodles, shrimp with teriyaki and sesame, bamboo, pak choi, naruto, chives, leek, egg, bean sprouts, chinese cabbage, fried onion and seaweed.',
      c_ramen_05: 'Noodles, fried duck with hoisin sauce, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage, leek and seaweed.',
      c_ramen_06: 'Noodles, teriyaki chicken with sesame, wakame, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage, leek and seaweed.',
      c_ramen_07: 'Noodles, fried chicken with okonomiyaki sauce, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage, spicy sauce, leek and seaweed.',
      c_ramen_08: 'Noodles, teriyaki chicken with sesame, wakame, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage, leek, spicy sauce and seaweed.',
      c_ramen_09: 'Noodles, pork, bamboo, pak choi, chives, leek, egg, bean sprouts, chinese cabbage, spicy sauce and fried onion.',
      c_ramen_10: 'Noodles, minced pork with spicy miso, pak choi, naruto, chives, egg, bean sprouts, chinese cabbage, spicy sauce, leek and seaweed.',
      c_ramen_11: 'Noodles, fried prawns with okonomiyaki sauce, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage, spicy sauce, leek and seaweed.',
      c_ramen_12: 'Noodles, fried chicken with okonomiyaki sauce, bamboo, pak choi, naruto, chives, fried onion, egg, bean sprouts, chinese cabbage, spicy sauce, leek and seaweed.',
      c_ramen_13: 'Brothless noodles, minced meat, peanut, chives, bean sprouts, fried onion, egg, carrot, sesame and seaweed.',
      c_ramen_14: 'Brothless noodles, heura, bean sprouts, carrot, peanut, fried onion, chives, sesame and seaweed.',
      c_ramen_15: 'Noodles, kimchi, corn, asparagus, pak choi, bean sprouts, chinese cabbage, chives, leek and heura.',
      c_ramen_16: 'Noodles, heura, chinese cabbage, bean sprouts, corn, spinach, pak choi, mushrooms, carrot, leek and seaweed.',
      c_ramen_17: 'Noodles, mushrooms, asparagus in sauce, thyme, pak choi, chives, egg, bean sprouts, chinese cabbage, carrot, leek, bamboo, green and red pepper and seaweed.',
      cat_bao: 'Bao',
      cat_bao_d: 'Steamed stuffed buns, to nibble between dishes.',
      c_bao_01: 'Steamed bao bun.',
      c_bao_02: 'Bao bun, heura, mustard, chives, lettuce, okonomiyaki sauce and mayonnaise.',
      c_bao_03: 'Bao bun, teriyaki chicken, cucumber, lettuce, chives, okonomiyaki sauce and mayonnaise.',
      c_bao_04: 'Bao bun, hoisin duck, leek, lettuce, chives, okonomiyaki sauce and mayonnaise.',
      c_bao_05: 'Bao bun, panko-breaded prawns, mustard, chives, lettuce, okonomiyaki sauce and mayonnaise.',
      cat_donburi: 'Donburi',
      cat_donburi_d: 'Rice bowls with chicken, prawn, duck or eel.',
      c_donburi_01: 'Rice with minced meat, red onion, sesame and soy sauce.',
      c_donburi_02: 'Rice with fried chicken, kimchi, lemon, chives, soft-cooked egg and mayonnaise.',
      c_donburi_03: 'Rice with fried prawn in okonomiyaki sauce, kimchi, lemon, chives, soft-cooked egg and mayonnaise.',
      c_donburi_04: 'Rice with teriyaki chicken and sesame, kimchi, soft-cooked egg and mayonnaise.',
      c_donburi_05: 'Rice with fried duck in teriyaki sauce and sesame, kimchi, lemon, lettuce, chives and soft-cooked egg.',
      c_donburi_06: 'Rice with grilled eel and lettuce.',
      c_donburi_07: 'Rice with sesame and red ginger.',
      cat_combos: 'Combos and curry',
      cat_combos_d: 'Main dish, rice, salad and miso soup on the same tray.',
      c_combos_01: 'Curry rice, grilled teriyaki chicken with sesame, red ginger, salad with sesame dressing and miso soup.',
      c_combos_02: 'Curry rice, breaded chicken katsu, red ginger, salad with sesame dressing and miso soup.',
      c_combos_03: 'Curry rice, crispy prawn with okonomiyaki sauce, red ginger, salad with sesame dressing and miso soup.',
      c_combos_04: 'Curry rice, grilled duck with hoisin sauce and sesame, red ginger, salad with sesame dressing and miso soup.',
      c_combos_05: 'Curry rice, pumpkin croquette with okonomiyaki sauce, red ginger, salad with sesame dressing and miso soup.',
      c_combos_06: 'Grilled teriyaki chicken with sesame, mayonnaise, salad with creamy sesame dressing, sesame rice and miso soup.',
      c_combos_07: 'Crispy fried chicken with okonomiyaki sauce, mayonnaise, salad with creamy sesame dressing, sesame rice and miso soup.',
      c_combos_08: 'Six pan-fried gyozas, salad with creamy sesame dressing, sesame rice and miso soup.',
      c_combos_09: 'Fried vegetable croquette with okonomiyaki sauce and mayonnaise, salad with sesame dressing, rice and miso soup.',
      c_combos_10: 'Grilled duck with hoisin sauce and sesame, mayonnaise, salad with creamy sesame dressing, sesame rice and miso soup.',
      cat_postres: 'Desserts',
      cat_postres_d: 'Dorayaki and mochi in several flavours. Prices at the restaurant.',
      c_postres_01: 'Two fluffy pancakes with a sweet filling, the Japanese teatime classic.',
      c_postres_02: 'Glutinous rice wrapper filled with matcha green tea mousse.',
      c_postres_03: 'Glutinous rice wrapper with cheese mousse and a blueberry jam centre.',
      c_postres_04: 'Glutinous rice wrapper filled with mousse made 100% from Oreo biscuit.',
      c_postres_05: 'Glutinous rice wrapper filled with a soft cherry blossom mousse.',
      c_postres_06: 'Chocolate mousse with a liquid centre and a thin crunchy chocolate shell.',
      c_postres_07: 'Glutinous rice wrapper filled with a sweet, fluffy vanilla mousse.',
      cat_bebidas: 'Drinks',
      cat_bebidas_d: 'Japanese beer, sake, Ramune and soft drinks. Prices at the restaurant.',
      c_bebidas_01: 'The Japanese soda in the marble-stoppered bottle.',
      c_bebidas_02: 'Japanese Kirin Ichiban on tap: small, medium or pint.',
      c_bebidas_03: 'Soft drinks, still and sparkling water.',
      c_bebidas_04: 'House drinks, made here.',
      c_bebidas_05: 'By the glass or the bottle.',
      c_bebidas_06: 'A shot or a jug, to go with the food.',
      ud_6: '6 pcs',
      ud_3: '3 pcs',
      carta_nav_aria: 'Menu sections',
      nota_postres: 'For dessert, dorayaki and mochi: green tea, cheesecake, Oreo, sakura, triple chocolate and vanilla. To drink, water, Ramune, soft drinks, Kirin beer, wine and sake.',
      alt_c_carta_alitas: 'Fried chicken wings with chives, sesame and nori, served with salad',
      alt_c_carta_ramen: 'A bowl of ramen with fried chicken, egg, naruto and nori, served by hand',
      alt_c_carta_bao: 'A crispy prawn bao held up in front of a Japanese lantern',
      alt_c_carta_postre: 'Dessert with ice cream, chocolate and cream under the restaurant neon',
      alt_c_carta_bebidas: 'Three Japanese beers: Sapporo, Asahi and Kirin Ichiban',
      /* fin carta */
      cta_glovo: 'Order on Glovo',
      c_glovo: 'Order delivery on Glovo',
      meta_title: 'Buga Ramen San Sebastián · Ramen & izakaya in Donostia',
      meta_desc: 'Ramen, gyoza and fried chicken in a manga-and-neon izakaya. Etxaide 4, San Sebastián. Every day 11:30–16:30 and 19:30–23:30.',
      skip: 'Skip to content',
      nav_aria: 'Main navigation',
      drawer_aria: 'Menu',
      brand_tag: 'Ramen · izakaya · Akihabara',
      nav_carta: 'Menu',
      nav_local: 'The place',
      nav_horario: 'Hours',
      nav_llegar: 'Getting here',
      menu_open: 'Open menu',
      menu_close: 'Close menu',
      drawer_social: 'Call us & follow us',
      ig_aria: 'Buga Ramen on Instagram (opens in a new tab)',
      tel_aria: 'Call Buga Ramen: +34 943 27 15 81',
      hero_badge: 'Etxaide 4 · San Sebastián',
      emblem_aria: 'Buga Ramen: tap the logo to make the mascot bounce',
      hero_cat: 'The real taste of Akihabara',
      hero_desc: 'Ramen, gyoza and fried chicken in an izakaya full of manga and neon, in central San Sebastián. Eat in, take away or order in.',
      cta_llamar: 'Call',
      cta_llegar: 'Get directions',
      cta_ig: 'See Instagram',
      status_checking: 'Checking hours…',
      status_open: 'Open now',
      status_closed: 'Closed now',
      closes_at: 'Closes at {h}',
      opens_at: 'Opens at {h}',
      opens_tomorrow: 'Opens tomorrow at {h}',
      opens_day: 'Opens {d} at {h}',
      kpi1_v: '4.7',
      kpi1_l: 'on Google',
      kpi2_v: 'Every day',
      kpi2_l: 'lunch and dinner',
      kpi3_v: '€10–20',
      kpi3_l: 'per person',
      kpi4_v: 'Vegan',
      kpi4_l: 'and spicy options',
      fotos_pause: 'Stop the motion',
      fotos_play: 'Turn the motion on',
      carta_eyebrow: 'The menu',
      carta_title: 'Ramen, gyoza and something to share',
      carta_desc: 'Ramen with different bases, starters to share, and vegan and spicy options. Eat in, take away or order in.',
      p_vegano_e: 'Meat-free',
      p_vegano_t: 'Vegan',
      p_vegano_d: 'Ramen with heura, edamame, wakame and vegetable korokke. Ask about the broth when you order.',
      p_domicilio_e: 'At home',
      p_domicilio_t: 'Delivery',
      p_domicilio_d: 'Order through Glovo or pick it up yourself.',
      nota_carta: 'Prices from Buga Ramen\'s official menu, VAT included. Any allergies or intolerances? Just ask when you order and we will tell you what is in each dish.',
      franja_eyebrow: 'What people say',
      franja_txt: '1,722 Google reviews, averaging 4.7.',
      franja_cita: '“Comida muy rica y los camareros y camareras muy atentos y rápidos.” — Google review',
      franja_cta: 'Read the reviews',
      local_eyebrow: 'The place',
      local_title_a: 'Manga, lanterns',
      local_title_b: 'and plenty of neon.',
      local_desc: 'An Akihabara izakaya at Etxaide 4: anime murals, red lanterns and coloured lights. The room is part of the plan.',
      foto_manga: 'Manga murals',
      foto_faroles: 'Lanterns and posters',
      alt_manga: 'Wall covered in manga murals with a Shinjuku neon sign and blue benches',
      s1_t: 'At Etxaide, 4',
      s1_d: 'Right in the centre, steps from Avenida de la Libertad and five minutes from the Buen Pastor Cathedral.',
      s2_t: 'Lunch and dinner',
      s2_d: 'Open every day: 11:30–16:30 and 19:30–23:30.',
      s3_t: 'Eat in, take away or delivery',
      s3_d: 'Eat here, take it with you or order through Glovo.',
      h_eyebrow: 'Opening hours',
      h_title: 'Every day, lunch and dinner',
      today: 'Today',
      closed_day: 'Closed',
      w_title: 'Where we are',
      addr_1: 'Etxaide Kalea, 4',
      addr_2: '20005 San Sebastián',
      c_gmaps: 'See our listing and reviews on Google Maps',
      map_title: 'Map showing where Buga Ramen is',
      map_load: 'Show map here',
      map_note: 'Clicking connects your browser to Google Maps.',
      map_link: 'Open directions to Buga Ramen in Google Maps',
      f_visit: 'Visit us',
      f_hours: 'Every day · 11:30–16:30 and 19:30–23:30',
      f_follow: 'Follow us',
      f_rights: 'Ramen and izakaya in central San Sebastián.',
      f_top: 'Buga Ramen · Back to top',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      days_in: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    }
  };

  var LANGS = ['es', 'eu', 'en'];
  var lang = 'es';

  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key] !== undefined) ? I18N[lang][key] : I18N.es[key];
    if (vars && typeof s === 'string') {
      Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    }
    return s;
  }

  function initialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q && LANGS.indexOf(q) > -1) return q;
    } catch (e) {}
    try {
      var saved = localStorage.getItem('buga-lang');
      if (saved && LANGS.indexOf(saved) > -1) return saved;
    } catch (e) {}
    return 'es';
  }

  function applyLang(next, remember) {
    lang = LANGS.indexOf(next) > -1 ? next : 'es';
    document.documentElement.lang = lang;
    document.title = t('meta_title');
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta_desc'));

    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
    $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });

    syncMenuLabel();
    syncPauseLabel();
    syncLocalLabel();
    renderHours();
    updateStatus();

    if (remember) {
      try { localStorage.setItem('buga-lang', lang); } catch (e) {}
    }
  }

  $$('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang'), true);
      if (emblemJump) emblemJump();
    });
  });

  /* ------------------------------------------------------------------------
     Horario en vivo (hora de la tienda, no la del dispositivo)
     ------------------------------------------------------------------------ */
  function shopNow() {
    try {
      var f = new Intl.DateTimeFormat('en-GB', {
        timeZone: SITE.timezone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      });
      var p = {};
      f.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var d = map[p.weekday];
      if (d === undefined) throw new Error('weekday');
      return { day: d, min: (parseInt(p.hour, 10) % 24) * 60 + parseInt(p.minute, 10) };
    } catch (e) {
      var n = new Date();
      return { day: n.getDay(), min: n.getHours() * 60 + n.getMinutes() };
    }
  }

  function toMin(hhmm) { var a = hhmm.split(':'); return (+a[0]) * 60 + (+a[1]); }
  function dayEntry(d) {
    for (var i = 0; i < HOURS.length; i++) if (HOURS[i].d === d) return HOURS[i];
    return { d: d, ranges: [] };
  }
  function fmtRanges(ranges) {
    if (!ranges || !ranges.length) return t('closed_day');
    return ranges.map(function (r) { return r[0] + ' – ' + r[1]; }).join(' · ');
  }

  function computeStatus() {
    var now = shopNow(), today = dayEntry(now.day), i, r;
    for (i = 0; i < today.ranges.length; i++) {
      r = today.ranges[i];
      if (now.min >= toMin(r[0]) && now.min < toMin(r[1])) return { open: true, until: r[1] };
    }
    for (i = 0; i < today.ranges.length; i++) {
      r = today.ranges[i];
      if (now.min < toMin(r[0])) return { open: false, next: r[0], sameDay: true };
    }
    for (var k = 1; k <= 7; k++) {
      var d = (now.day + k) % 7, e = dayEntry(d);
      if (e.ranges.length) return { open: false, next: e.ranges[0][0], nextDay: d, tomorrow: k === 1 };
    }
    return { open: false };
  }

  function updateStatus() {
    var dot = $('#liveDot'), txt = $('#liveTxt');
    if (!dot || !txt) return;
    var s = computeStatus();
    txt.removeAttribute('data-i18n');
    dot.className = 'live-dot ' + (s.open ? 'is-open' : 'is-closed');
    if (s.open) txt.textContent = t('status_open') + ' · ' + t('closes_at', { h: s.until });
    else if (s.sameDay) txt.textContent = t('status_closed') + ' · ' + t('opens_at', { h: s.next });
    else if (s.tomorrow) txt.textContent = t('status_closed') + ' · ' + t('opens_tomorrow', { h: s.next });
    else if (s.nextDay !== undefined) txt.textContent = t('status_closed') + ' · ' + t('opens_day', { d: t('days_in')[s.nextDay], h: s.next });
    else txt.textContent = t('status_closed');
  }

  function renderHours() {
    var body = $('#hoursTableBody');
    if (!body) return;
    var today = shopNow().day;
    var frag = document.createDocumentFragment();
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var tr = document.createElement('tr');
      var tdDay = document.createElement('td');
      var tdHours = document.createElement('td');
      tdDay.textContent = t('days')[d];
      if (d === today) {
        tr.className = 'is-today';
        var tag = document.createElement('span');
        tag.className = 'today-tag';
        var dotEl = document.createElement('span');
        dotEl.className = 'today-dot';
        dotEl.setAttribute('aria-hidden', 'true');
        tag.appendChild(dotEl);
        tag.appendChild(document.createTextNode(t('today')));
        tdDay.appendChild(tag);
      }
      tdHours.textContent = fmtRanges(dayEntry(d).ranges);
      tr.appendChild(tdDay);
      tr.appendChild(tdHours);
      frag.appendChild(tr);
    });
    body.textContent = '';
    body.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     Cabecera y menú móvil
     ------------------------------------------------------------------------ */
  var nav = $('#site-nav');
  var menuBtn = $('.menu-movil');
  var cajon = $('#cajon');

  function syncNav() {
    if (nav) nav.classList.toggle('is-solida', window.scrollY > 24);
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  function syncMenuLabel() {
    if (!menuBtn) return;
    var open = menuBtn.getAttribute('aria-expanded') === 'true';
    var label = menuBtn.querySelector('.vh');
    if (label) {
      label.removeAttribute('data-i18n');
      label.textContent = t(open ? 'menu_close' : 'menu_open');
    }
  }

  function setMenu(open) {
    if (!menuBtn || !cajon) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    cajon.hidden = !open;
    document.body.classList.toggle('cajon-abierto', open);
    syncMenuLabel();
    if (open) {
      var first = cajon.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    }
  }

  if (menuBtn && cajon) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    cajon.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.matchMedia('(min-width: 1025px)').addEventListener('change', function (m) {
      if (m.matches) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     Pase de fotos del inicio
     ------------------------------------------------------------------------ */
  var hero = $('#inicio');
  var slides = $$('.hero-foto');
  var dots = $$('.hero-puntos li');
  var pauseBtn = $('#heroPausa');
  var SLIDE_MS = 7500;
  var current = 0, timer = null, userPaused = false, inView = true;

  function parado() { return !motionOK || userPaused; }

  function syncPauseLabel() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-label', t(parado() ? 'fotos_play' : 'fotos_pause'));
  }

  function loadSlide(slide) {
    return new Promise(function (resolve) {
      if (!slide || slide.getAttribute('data-cargada') === '1') return resolve();
      $$('source[data-srcset]', slide).forEach(function (s) {
        s.setAttribute('srcset', s.getAttribute('data-srcset'));
        s.removeAttribute('data-srcset');
      });
      var img = $('img', slide);
      if (img && img.getAttribute('data-src')) {
        img.setAttribute('src', img.getAttribute('data-src'));
        img.removeAttribute('data-src');
      }
      slide.setAttribute('data-cargada', '1');
      if (!img) return resolve();
      if (img.complete && img.naturalWidth) return resolve();
      var done = function () { resolve(); };
      if (img.decode) img.decode().then(done, done);
      else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
    });
  }

  function markDots() {
    dots.forEach(function (li, i) {
      li.classList.remove('is-activa', 'is-hecho');
      if (i < current) li.classList.add('is-hecho');
    });
    var active = dots[current];
    if (active) {
      void active.offsetWidth; // reinicia la barra
      active.classList.add('is-activa');
    }
  }

  function show(i) {
    var next = (i + slides.length) % slides.length;
    loadSlide(slides[next]).then(function () {
      slides[current].classList.remove('is-activa');
      current = next;
      slides[current].classList.add('is-activa');
      markDots();
      loadSlide(slides[(current + 1) % slides.length]);
      schedule();
    });
  }

  function schedule() {
    clearTimeout(timer);
    if (userPaused || !inView || document.hidden) return;
    timer = setTimeout(function () { show(current + 1); }, SLIDE_MS);
  }

  var fotosEnMarcha = false;

  function iniciaFotos() {
    if (fotosEnMarcha || !hero || slides.length < 2) return;
    fotosEnMarcha = true;
    hero.style.setProperty('--slide-ms', SLIDE_MS + 'ms');
    var start = function () {
      markDots();
      loadSlide(slides[1]);
      schedule();
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        hero.classList.toggle('is-fuera', !inView);
        if (inView) schedule(); else clearTimeout(timer);
      }, { threshold: 0.15 }).observe(hero);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearTimeout(timer); else schedule();
    });
  }

  // El boton del inicio para y arranca todo el movimiento de la portada
  if (pauseBtn && hero && slides.length > 1) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener('click', function () {
      if (!motionOK) {                       // estaba todo quieto: lo encendemos
        guardaMovimiento('on');
        userPaused = false;
        hero.classList.remove('is-pausa');
        iniciaFotos();
        iniciaEmblema();
        syncPauseLabel();
        show(current + 1);
        return;
      }
      userPaused = !userPaused;
      hero.classList.toggle('is-pausa', userPaused);
      guardaMovimiento(userPaused ? 'off' : 'on');
      syncPauseLabel();
      if (userPaused) clearTimeout(timer);
      else show(current + 1);
    });
    syncPauseLabel();
  } else {
    var ctrls = $('.hero-controles');
    if (ctrls) ctrls.hidden = true;
  }

  if (motionOK) iniciaFotos();

  /* ------------------------------------------------------------------------
     El local: las fotos pasan despacio, una cada pocos segundos
     ------------------------------------------------------------------------ */
  var carr = $('#localCarrusel');
  var lSlides = carr ? $$('.local-slide', carr) : [];
  var lBtn = $('#localPausa');
  var LOCAL_MS = 6500;
  var lCur = 0, lTimer = null, lPaused = false, lInView = false;

  function syncLocalLabel() {
    if (!lBtn) return;
    lBtn.setAttribute('aria-label', t(lPaused ? 'local_play' : 'local_pause'));
  }

  function lSchedule() {
    clearTimeout(lTimer);
    if (!motionOK || lPaused || !lInView || document.hidden || lSlides.length < 2) return;
    lTimer = setTimeout(function () { lGo(lCur + 1); }, LOCAL_MS);
  }

  function lGo(i) {
    var next = (i + lSlides.length) % lSlides.length;
    lSlides[lCur].classList.remove('is-activa');
    lSlides[lCur].setAttribute('aria-hidden', 'true');
    lCur = next;
    lSlides[lCur].classList.add('is-activa');
    lSlides[lCur].removeAttribute('aria-hidden');
    lSchedule();
  }

  if (carr && lSlides.length > 1) {
    if (lBtn) {
      lBtn.hidden = !motionOK;
      lBtn.addEventListener('click', function () {
        lPaused = !lPaused;
        carr.classList.toggle('is-pausa', lPaused);
        syncLocalLabel();
        lSchedule();
      });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        lInView = entries[0].isIntersecting;
        lSchedule();
      }, { threshold: 0.35 }).observe(carr);
    } else {
      lInView = true;
    }
    document.addEventListener('visibilitychange', lSchedule);
    document.addEventListener('movimiento', function () {
      if (lBtn) lBtn.hidden = !motionOK;
      lSchedule();
    });
    syncLocalLabel();
    lSchedule();
  }

  /* ------------------------------------------------------------------------
     El logo: la caligrafía se pinta y la mascota rebota
     ------------------------------------------------------------------------ */
  var emblema = $('#emblema');
  var emblemJump = null;

  function restartClass(el, cls) {
    el.classList.remove(cls);
    void el.getBoundingClientRect();
    el.classList.add(cls);
  }

  var emblemaEnMarcha = false;

  function iniciaEmblema() {
    if (emblemaEnMarcha || !emblema) return;
    emblemaEnMarcha = true;
    var busy = false;
    var bol = $('.em-bol', emblema);

    var agita = function () {
      if (busy) return;
      busy = true;
      emblema.classList.remove('is-intro');
      restartClass(emblema, 'is-bote');
    };
    emblemJump = agita;

    if (bol) {
      bol.addEventListener('animationend', function (e) {
        if (e.animationName === 'buga-slosh') {
          emblema.classList.remove('is-bote');
          busy = false;
        }
      });
    }

    emblema.classList.add('is-intro');
    setTimeout(function () { emblema.classList.remove('is-intro'); }, 2400);
    setTimeout(agita, 2500);         // la caligrafía se pinta y el caldo se agita una vez

    emblema.addEventListener('click', agita);
    if (finePointer) emblema.addEventListener('mouseenter', agita);
  }

  if (motionOK) iniciaEmblema();

  /* ------------------------------------------------------------------------
     Entradas suaves al hacer scroll
     ------------------------------------------------------------------------ */
  if (motionOK && 'IntersectionObserver' in window) {
    var targets = $$('.sec-head, .carta-bloque, .carta-avisos > li, .nota-carta, .franja-inner, .local-foto, .step-card, .info-grid > div, .contact-card');
    targets.forEach(function (el) { el.classList.add('revela'); });
    document.documentElement.classList.add('js-motion');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------------ */
  var year = $('#footerYear');
  if (year) year.textContent = String(new Date().getFullYear());

  applyLang(initialLang(), false);
  setInterval(function () { updateStatus(); }, 60000);

  var loadMapBtn = $('#loadMapBtn');
  if (loadMapBtn) {
    loadMapBtn.addEventListener('click', function () {
      var mf = $('#googleMapEmbed');
      if (mf && mf.getAttribute('data-src')) {
        mf.src = mf.getAttribute('data-src');
        mf.removeAttribute('data-src');
        if (mf.parentNode) mf.parentNode.classList.add('is-loaded');
      }
    });
  }
})();

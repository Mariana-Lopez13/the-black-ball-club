// ============================================================
// DATOS DEL NEGOCIO: menú y horario
// Aquí se cambian precios, platillos y el horario del aviso
// "Abierto ahora / Cerrado ahora". No hace falta tocar nada más.
// ============================================================

// MENÚ DE COMIDA
// Cada categoría:  ["Nombre de la categoría", [ productos ]]
// Cada producto:   ["Nombre", "Descripción (déjala vacía así: '' si no lleva)", precio]
var MENU_COMIDA=[
["Entradas",[["Aceitunas preparadas 50 gr","",60],["Champiñones en salmuera 50 gr","",60],["Chalupas (6)","",60],["Plato deli 250 gr","Jamón holandés, jamón serrano, salami, chorizo, queso manchego y queso Philadelphia",350],["Platón español","Jamón serrano y queso manchego 150 gr, platillo preparado",250],["Sincronizadas (3)","Jamón y queso",80],["Salchichas preparadas","BBQ, chipotle, mango, habanero, mostaza o miel",80],["Ensalada de la casa","Lechuga, zanahoria, jitomate y pepino. Agrega 50 gr de arrachera o atún por $50",70]]],
["Hamburguesas",[["Tradicional 100 gr","Carne, lechuga y queso amarillo",110],["Doble carne 200 gr","Carne, lechuga y queso amarillo",140],["Hawaiana 100 gr","Carne, piña, lechuga y queso amarillo",120],["Champiñones y queso 100 gr","",120],["BBQ 100 gr","",110]]],
["Emparedados",[["3 cerditos 120 gr","Embutidos, lechuga, queso amarillo, salchicha, jamón y tocino",100],["Jamón serrano 60 gr y manchego 50 gr","",100],["Arrachera 120 gr y queso manchego","",125],["Cochinita pibil 120 gr","Con frijolitos y cebolla morada",100]]],
["Snack",[["Papas a la francesa 250 gr","Agrega queso o chorizo por $30",100],["Nachos 250 gr","Agrega chorizo, arrachera o esquites por $30",80],["Boneless 500 gr","",280],["Nuggets 10 pzas","",100],["Platón botanero","Boneless, nachos y papas a la francesa 400 gr",180],["Platón mixto","Boneless 400 gr y papas a la francesa 100 gr",280]]],
["Alitas",[["10 piezas","BBQ, habanero mango, chipotle, mostaza miel, atómica o búfalo",130],["20 piezas","Mismos sabores",220]]],
["Otros",[["Tacos de arrachera 200 gr","En 3 tortillas",125],["Gringa de arrachera","",125],["Crepa de jamón y Philadelphia","",100],["Platón ranchero 1 kg","Chorizo, chistorra, salchicha, aguja de cerdo y frijolitos",700]]],
["Hot dogs",[["2 sencillos (promoción)","Salchicha Frankfurt 50 gr",75],["Hawaiano","Salchicha 50 gr y piña",80],["Queso amarillo y tocino","",80],["Champiñones y queso","",80]]],
["Botanas",[["Cacahuates","",35],["Chicharrines","",35],["Papas Saratoga","",35],["Esquites","",50],["Churritos","",35],["Palomitas","",35],["Mega botana","De todo para compartir",200]]],
["Postres",[["Afogato","Café espresso y helado",50],["Rosca de chocolate","",40],["Flan","",50],["Crepa de cajeta o lechera","",95],["Canoli","",50]]]
];

// ESPECIALES DEL BLACK (aparecen en su propio botón del menú)
var MENU_ESPECIALES=[
  ["Especiales del Black",[
    ["Limonada", "Rosa, maracuyá o frutos rojos", 50],
    ["Aperol Spritz", "El aperitivo perfecto", 145],
    ["Lemon Spritz", "Refrescante y sofisticado", 145],
    ["Horchata caliente", "Tradición que reconforta", 70],
    ["Vino tinto caliente", "Aroma y sabor en cada copa", 80]
  ]]
];

// CARTA DE COCTELERÍA (bebidas)
// Si la dejas vacía ([]), la página muestra un aviso para preguntar por la carta.
// En tequilas, whisky, ron, etc., el precio de la lista es el de la COPA; el de la botella va en la descripción.
// var MENU_COCTELERIA=[
//   ["Cervezas",[["Corona","",45],["Michelada","Clásica o preparada",70]]],
//   ["Cocteles",[["Margarita","Clásica o de sabor",110]]]
// ];
var MENU_COCTELERIA=[
  ["Cocteles de $145 (incluyen 50 ml de destilado)",[
    ["Verano Gin", "Trozos de fresa, moras, agua quina y mineral, y ginebra o vodka (500 ml)", 145],
    ["Margarita", "Natural, tamarindo, frutos rojos o maracuyá, con tequila (350 ml)", 145],
    ["Carajillo", "Licor 43 y café expreso (250 ml)", 145],
    ["Mezcalina", "Sabores de tamarindo, frutos rojos, pepino o maracuyá, con mezcal (350 ml)", 145],
    ["Gin & Tonic", "Ginebra, pepino y agua tónica (350 ml)", 145],
    ["Baby Mango", "Chamoy, Smirnoff tamarindo y jugo de mango (350 ml)", 145],
    ["Mojito", "Ron, azúcar, hierbabuena, agua mineral y jugo de limón (350 ml). Natural o saborizado", 145],
    ["The Black", "Tequila, ron, vodka, menta verde y refresco de toronja", 145]
  ]],
  ["Cocteles de $110 (300 ml, incluyen 50 ml de destilado)",[
    ["Conga", "Jugo de piña, jugo de naranja, granadina y ron", 110],
    ["Piña Colada", "Jugo de piña, crema de leche, crema de coco y ron", 110],
    ["Medias de Seda", "Crema de leche, granadina y ginebra", 110],
    ["Alfonso XIII", "Licor de café y crema de leche", 110],
    ["Sex on the Beach", "Vodka, jugo de piña y jugo de naranja", 110],
    ["Ruso Blanco", "Vodka y crema de leche con un toque de licor de cacao", 110],
    ["Blue Lagoon (azulito)", "Curaçao azul, vodka, Sprite y bebida de mora azul", 110],
    ["Ruso Negro", "Vodka y licor de café", 110],
    ["Midori Colado", "Licor de melón, crema de leche y crema de coco", 110],
    ["Splash", "Amaretto y jugo de naranja", 110]
  ]],
  ["Cantaritos y piedra",[
    ["Cantaritos tradicionales", "Tequila o vodka con jugo de naranja, toronja, limón y chamoy (300 ml, incluye 50 ml de destilado)", 80],
    ["Piedra", "Anís con Fernet (100 ml)", 90]
  ]],
  ["Café",[
    ["Café americano", "Taza 250 ml", 40],
    ["Café expreso", "Taza 200 ml", 40],
    ["Chocolate caliente", "Taza 250 ml", 55],
    ["Té", "Taza 250 ml", 40],
    ["Capuchino", "Taza 300 ml", 70],
    ["Café frío con crema batida", "Taza 300 ml", 80],
    ["Café irlandés", "Whisky y crema batida · Taza 300 ml", 100],
    ["Chocolate frío", "Taza 300 ml", 90]
  ]],
  ["Bebidas frías",[
    ["Jarra de naranjada o limonada", "Natural o mineral · 1000 ml", 100],
    ["Jarra de jugo", "Naranja, uva, arándano, piña o mango · 1000 ml", 100],
    ["Limonada / Naranjada / Rusa / Vaso de jugo", "300 ml", 45],
    ["Malteada", "Fresa, chocolate o vainilla, con crema batida · 300 ml", 90]
  ]],
  ["Refresco y cerveza",[
    ["Refrescos", "Coca, manzana, toronja, agua mineral, agua quina, ginger ale o Coca sin azúcar · 333 ml", 40],
    ["Té helado", "333 ml", 40],
    ["Botellín de agua natural", "500 ml", 35],
    ["Corona / Victoria / XX Lager", "355 ml", 45],
    ["Negra Modelo / Modelo Especial / Heineken", "355 ml", 55],
    ["Jarra de cerveza obscura o clara", "2000 ml", 150],
    ["Megaclamato", "Natural, con cerveza o tequila · 1000 ml", 150],
    ["Megatarro oscuro", "1000 ml", 80],
    ["Megatarro claro", "1000 ml", 80],
    ["Clamato natural", "300 ml", 70],
    ["Vaso michelado o chelado", "", 15]
  ]],
  ["Licores",[
    ["Baileys", "90 ml", 90],
    ["Vacari Nero Sambuca", "90 ml", 90],
    ["Anís dulce o seco", "45 ml", 70],
    ["Midori", "45 ml", 70],
    ["Amaretto", "45 ml", 70],
    ["Licor 43", "", 100]
  ]],
  ["Tequilas y mezcal",[
    ["Don Julio 70", "Copa 60 ml · Botella $1,850 (700 ml)", 170],
    ["Don Julio Reposado", "Copa 60 ml · Botella $1,550 (700 ml)", 130],
    ["Centenario Reposado", "Copa 60 ml · Botella $800 (700 ml)", 78],
    ["Gran Centenario Azul", "Copa 60 ml · Botella $700 (750 ml)", 65],
    ["T.C. Tradicional", "Copa 60 ml · Botella $800 (695 ml)", 78],
    ["Mezcal de la Casa", "Copa 60 ml", 99],
    ["Mezcal Unión, 7 Almas o 400 Conejos", "Copa 60 ml", 120]
  ]],
  ["Whisky",[
    ["Buchanan’s 12", "Copa 60 ml · Botella $1,750 (750 ml)", 130],
    ["J.W. Etiqueta Roja", "Copa 60 ml · Botella $900 (700 ml)", 80],
    ["J.W. Etiqueta Negra", "Copa 60 ml · Botella $1,750 (750 ml)", 130],
    ["Jack Daniel’s N°7 o Honey", "Copa 60 ml · Botella $990 (700 ml)", 110],
    ["Black N White", "Copa 60 ml · Botella $700 (700 ml)", 75]
  ]],
  ["Ginebra y vodka",[
    ["Tanqueray", "Copa 60 ml", 130],
    ["Gin Larios", "Copa 60 ml · Botella $850 (750 ml)", 80],
    ["Absolut Azul", "Copa 60 ml · Botella $850 (750 ml)", 80],
    ["Smirnoff", "Copa 60 ml · Botella $850 (750 ml)", 80],
    ["Smirnoff Tamarindo", "Copa 60 ml · Botella $850 (750 ml)", 80]
  ]],
  ["Ron",[
    ["Matusalén Gran Reserva", "Copa 60 ml · Botella $1,000 (750 ml)", 100],
    ["Matusalén Platino", "Copa 60 ml · Botella $790 (750 ml)", 80],
    ["Matusalén Clásico", "Copa 60 ml · Botella $790 (750 ml)", 80],
    ["Bacardí Blanco", "Copa 60 ml · Botella $700 (750 ml)", 70],
    ["Flor de Caña Blanco", "Copa 60 ml · Botella $700 (750 ml)", 70],
    ["Havanna 3", "Copa 60 ml · Botella $700 (750 ml)", 70]
  ]],
  ["Brandy",[
    ["Torres 10", "Copa 60 ml · Botella $800 (700 ml)", 80],
    ["Torres 5", "Copa 60 ml · Botella $700 (700 ml)", 70],
    ["Magno", "Copa 60 ml · Botella $700 (750 ml)", 70],
    ["Veterano", "Copa 60 ml · Botella $650 (750 ml)", 65]
  ]]
];

// HORARIO (para el aviso de "Abierto ahora")
// dias: 0=domingo, 1=lunes, 2=martes, 3=miércoles, 4=jueves, 5=viernes, 6=sábado
// abre y cierra: hora en formato de 24 horas (23 = 11:00 pm, 3 = 3:00 am)
// Si cierra es menor que abre, el horario pasa de medianoche.
// OJO: la tabla de horarios que se ve en la página se edita aparte, en index.html.
var HORARIO={
  dias:[2,3,4,5,6],
  abre:23,
  cierra:3,
  textoAbierto:'Abierto ahora \u00b7 cerramos a las 3:00 am',
  textoCerrado:'Cerrado ahora \u00b7 abrimos de martes a s\u00e1bado a las 11:00 pm'
};

// ============================================================
// DATOS GENERALES
// ============================================================
var NEGOCIO={
  telefono:'522226014616',   // WhatsApp con código de país (52 = México)
  // Pega aquí el enlace exacto de tu ubicación: en Google Maps toca "Compartir" y copia el enlace.
  mapsUrl:'https://www.google.com/maps/search/?api=1&query=The+Black+Ball+Club+Puebla',
  // Enlace para dejar reseña en Google (déjalo vacío '' si todavía no lo tienes)
  resenasUrl:''
};

// PEDIDOS: pon activo:false para quitar los botones "+" y el carrito
var PEDIDOS={activo:true};

// RESEÑAS: agrega solo reseñas reales de clientes. Formato:
// {nombre:'Ana', estrellas:5, texto:'Excelente ambiente y comida.'}
var RESENAS=[];

// ============================================================
// IMÁGENES DEL MENÚ
// "Nombre de la categoría o del platillo": "ruta de la imagen"
// Sube las imágenes a la carpeta img/menu/ del repositorio.
// Si una imagen no existe, simplemente no se muestra.
// ============================================================
var IMG={
  "Limonada":"img/menu/limonada.jpg","Aperol Spritz":"img/menu/aperol-spritz.jpg","Lemon Spritz":"img/menu/lemon-spritz.jpg",
  "Horchata caliente":"img/menu/horchata-caliente.jpg","Vino tinto caliente":"img/menu/vino-tinto-caliente.jpg",
  "Cocteles de $145 (incluyen 50 ml de destilado)":"img/menu/cocteles-145.jpg",
  "Cocteles de $110 (300 ml, incluyen 50 ml de destilado)":"img/menu/cocteles-110.jpg",
  "Café":"img/menu/cafe.jpg","Refresco y cerveza":"img/menu/cerveza.jpg"
  // Ejemplo para comida: "Hamburguesas":"img/menu/hamburguesas.jpg"
};

// ============================================================
// EVENTOS (fotos y videos)
// Sube los archivos a img/eventos/ y agrégalos aquí. Formatos:
//   Foto:    {src:'img/eventos/foto1.jpg', titulo:'Noche de trova'}
//   Video:   {src:'img/eventos/video1.mp4', titulo:'Viernes con la banda'}
//   YouTube: {youtube:'ID_DEL_VIDEO', titulo:'Resumen del evento'}   (el ID es lo que va después de v= en el enlace)
// Nota: GitHub solo deja subir archivos de hasta 25 MB desde el navegador; para videos largos usa YouTube.
// ============================================================
var EVENTOS=[
  {src:'img/eventos/trova.jpg',titulo:'Martes de trova con Lalo Duarte'},
  {src:'img/eventos/viernes-sabado.jpg',titulo:'Viernes y sábado: música en vivo'},
  {src:'img/eventos/musica-en-vivo.jpg',titulo:'Música en vivo de martes a sábado'},
  {src:'img/eventos/fin-de-ano.jpg',titulo:'Cena de fin de año: recibe el 2027'}
];

// ============================================================
// RESEÑAS AUTOMÁTICAS (opcional)
// Pega aquí el enlace CSV de una hoja de Google Sheets publicada.
// Columnas de la hoja (con encabezado en la fila 1): nombre | estrellas | texto | fecha
// Cada reseña que agregues a la hoja aparece sola en la página, sin tocar GitHub.
// ============================================================
var RESENAS_CSV='';

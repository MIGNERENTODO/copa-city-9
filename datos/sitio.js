/* =====================================================================
   COPA CITY 9 · Contenido de la página
   Este archivo lo actualiza solo el administrador de la liga.
   Las estadísticas y resultados vienen de datos/estadisticas.json
   (el respaldo que descarga el programa Anotador).
   ===================================================================== */
window.SITIO = {

  /* Mientras no haya juegos cargados en estadisticas.json, la página
     muestra datos de ejemplo con un aviso. Poner en false para apagarlo. */
  vistaPrevia: false,

  liga: {
    nombre: "Liga de La Ligua",
    torneo: "Copa City 9",
    subtitulo: "Torneo Interregional de Softbol",
    lema: "La Copa de las 9 ciudades",
    zona: "Zona Centro de Chile · 4ª, 5ª y R.M.",
    temporada: "2026",
    sede: "Estadio La Ligua Park",   /* sede única de todos los juegos */
    resumen: "10 equipos, 9 ciudades y 3,5 meses de competencia en el Estadio La Ligua Park. Juegos a 7 innings, transmitidos en vivo por YouTube e Instagram.",
    minimos: { vb: 22, il: "3.0" }   /* mínimos para líderes de AVG/OPS y EFE/WHIP */
  },

  redes: {
    instagram: [
      { nombre: "Liga de La Ligua", usuario: "@ligadesoftbol_laligua", url: "https://www.instagram.com/ligadesoftbol_laligua/" },
      { nombre: "Liga del Choapa", usuario: "@LigaDelChoapa", url: "https://www.instagram.com/ligadelchoapa/" },
      { nombre: "Migner Acosta · Presidente", usuario: "@mignermauricio", url: "https://www.instagram.com/mignermauricio/" }
    ],
    youtube: [
      { nombre: "Liga de La Ligua", usuario: "@Ligadesoftbol_laligua", url: "https://www.youtube.com/@Ligadesoftbol_laligua" },
      { nombre: "Migner en Todo", usuario: "@mignerentodo", url: "https://www.youtube.com/@mignerentodo" }
    ]
  },

  /* Orden importa: "Máster Pumas" va antes que "Pumas" para reconocer bien los nombres */
  equipos: [
    { id: "masterpumas", nombre: "Máster Pumas", ciudad: "Salamanca", abrev: "MPU", logo: "assets/logos/masterpumas.png", color: "#1B2C6E", color2: "#F2B705", alias: ["master", "mpu"] },
    { id: "atleticos", nombre: "Atléticos del Caribe", ciudad: "La Ligua", abrev: "ATL", logo: "assets/logos/atleticos.png", color: "#D9127C", color2: "#F7C600", alias: ["atleticos", "caribe", "atl"] },
    { id: "bombarderos", nombre: "Bombarderos de Illapel", ciudad: "Illapel", abrev: "BOM", logo: "assets/logos/bombarderos.png", color: "#1D6B33", color2: "#111111", alias: ["bombarderos", "illapel", "bom"] },
    { id: "guaros", nombre: "Guaros de San Felipe", ciudad: "San Felipe", abrev: "GUA", logo: "assets/logos/guaros.png", color: "#C8202B", color2: "#2A2A2A", alias: ["guaros", "san felipe", "gua"] },
    { id: "andes", nombre: "Los Andes", ciudad: "Los Andes", abrev: "AND", logo: "assets/logos/andes.png", color: "#B5121B", color2: "#141414", alias: ["andes", "and"] },
    { id: "pandas", nombre: "Pandas de Quillota", ciudad: "Quillota", abrev: "PAN", logo: "assets/logos/pandas.png", color: "#E0368C", color2: "#141414", alias: ["pandas", "quillota", "pan"] },
    { id: "blessed", nombre: "Blessed Barber's", ciudad: "La Ligua", abrev: "BLE", logo: "assets/logos/blessed.png", color: "#5B2A9E", color2: "#3FC1D6", alias: ["blessed", "barber", "ble"] },
    { id: "maitencillo", nombre: "Litoral Maitencillo", ciudad: "Maitencillo", abrev: "MAI", logo: "assets/logos/maitencillo.png", color: "#2E6A35", color2: "#E9EFE6", alias: ["maitencillo", "litoral", "mai"] },
    { id: "bravos", nombre: "Bravos de La Calera", ciudad: "La Calera", abrev: "BRA", logo: "assets/logos/bravos.png", color: "#6E1423", color2: "#C9A227", alias: ["bravos", "calera", "bra"] },
    { id: "pumas", nombre: "Pumas de Salamanca", ciudad: "Salamanca", abrev: "PUM", logo: "assets/logos/pumas.png", color: "#0B4FD8", color2: "#F2B705", alias: ["pumas", "salamanca", "pum"] }
  ],

  /* Rosters con foto. Los números y estadísticas se cruzan por nombre con estadisticas.json */
  rosters: {
    pumas: {
      cuerpoTecnico: [
        { cargo: "Manager", nombre: "Keivel Gonzalez" },
        { cargo: "Coach", nombre: "Wilmer Borjas" },
        { cargo: "Coach", nombre: "Ramón González" }
      ],
      instagram: "@PumasSBC",
      jugadores: [
        { nombre: "Wilmer Borjas", posicion: "Utility", foto: "assets/jugadores/pumas-wilmer-borjas.jpg" },
        { nombre: "Antonio Olivares", posicion: "Utility", foto: "assets/jugadores/pumas-antonio-olivares.jpg" },
        { nombre: "Jorge Aular", posicion: "Utility", foto: "assets/jugadores/pumas-jorge-aular.jpg" },
        { nombre: "Jesús Bruno", posicion: "Outfield", foto: "assets/jugadores/pumas-jesus-bruno.jpg" },
        { nombre: "Howard Gonzalez", posicion: "Infield", foto: "assets/jugadores/pumas-howard-gonzalez.jpg" },
        { nombre: "Accemed Garcia", posicion: "Outfield", foto: "assets/jugadores/pumas-accemed-garcia.jpg" },
        { nombre: "Keivel Gonzalez", posicion: "Utility", foto: "assets/jugadores/pumas-keivel-gonzalez.jpg" },
        { nombre: "Maldoni Rebollo", posicion: "Infield", foto: "assets/jugadores/pumas-maldoni-rebollo.jpg" },
        { nombre: "Darío González", posicion: "Outfield", foto: "assets/jugadores/pumas-dario-gonzalez.jpg" },
        { nombre: "Julio Parra", posicion: "Catcher", foto: "assets/jugadores/pumas-julio-parra.jpg" },
        { nombre: "Migner Acosta", posicion: "Infield", foto: "assets/jugadores/pumas-migner-acosta.jpg" },
        { nombre: "Juan Chirinos", posicion: "Outfield", foto: "assets/jugadores/pumas-juan-chirinos.jpg" },
        { nombre: "Kelvi Boscan", posicion: "Pitcher", foto: "assets/jugadores/pumas-kelvi-boscan.jpg" },
        { nombre: "Julio Piñeiro", posicion: "Pitcher", foto: "assets/jugadores/pumas-julio-pineiro.jpg" },
        { nombre: "Alexis Colina", posicion: "Utility", foto: "assets/jugadores/pumas-alexis-colina.jpg" },
        { nombre: "Jeferson Guerrero", posicion: "Utility", foto: "assets/jugadores/pumas-jeferson-guerrero.jpg" },
        { nombre: "Anderson Zambrano", posicion: "Infield", foto: "assets/jugadores/pumas-anderson-zambrano.jpg" },
        { nombre: "Daniel Carballo", posicion: "Pitcher", foto: "assets/jugadores/pumas-daniel-carballo.jpg" },
        { nombre: "Daniel Romero", posicion: "Infield", foto: "assets/jugadores/pumas-daniel-romero.jpg" },
        { nombre: "Roys Rebollo", posicion: "Outfield", foto: "assets/jugadores/pumas-roys-rebollo.jpg" },
        { nombre: "David Munares", posicion: "Outfield", foto: "assets/jugadores/pumas-david-munares.jpg" },
        { nombre: "Víctor Sarmiento", posicion: "Infield", foto: "assets/jugadores/pumas-victor-sarmiento.jpg" },
        { nombre: "Cristian Toro", posicion: "Utility", foto: "assets/jugadores/pumas-cristian-toro.jpg" },
        { nombre: "Ronaly Vera", posicion: "Utility", foto: "assets/jugadores/pumas-ronaly-vera.jpg" }
      ]
    },
    atleticos: {
      jugadores: [
        { nombre: "Jorge Arenas", numero: "1", posicion: "", foto: "assets/jugadores/atleticos-jorge-arenas.jpg" },
        { nombre: "Staling Rossell", numero: "2", posicion: "", foto: "assets/jugadores/atleticos-staling-rossell.jpg" },
        { nombre: "Wilson Terán", numero: "3", posicion: "", foto: "assets/jugadores/atleticos-wilson-teran.jpg" },
        { nombre: "Eduardo Rivero", numero: "4", posicion: "", foto: "assets/jugadores/atleticos-eduardo-rivero.jpg" },
        { nombre: "Pedro Rojas", numero: "5", posicion: "", foto: "assets/jugadores/atleticos-pedro-rojas.jpg" },
        { nombre: "Christian Lara", numero: "6", posicion: "", foto: "assets/jugadores/atleticos-christian-lara.jpg" },
        { nombre: "Ely Monges", numero: "7", posicion: "", foto: "assets/jugadores/atleticos-ely-monges.jpg" },
        { nombre: "Alejandro Leal", numero: "8", posicion: "", foto: "assets/jugadores/atleticos-alejandro-leal.jpg" },
        { nombre: "Kelvin Ramos", numero: "9", posicion: "", foto: "assets/jugadores/atleticos-kelvin-ramos.jpg" },
        { nombre: "Jesús Ocanto", numero: "10", posicion: "", foto: "assets/jugadores/atleticos-jesus-ocanto.jpg" },
        { nombre: "Kelvin Zapata", numero: "11", posicion: "", foto: "assets/jugadores/atleticos-kelvin-zapata.jpg" },
        { nombre: "Matías Guerrero", numero: "12", posicion: "", foto: "assets/jugadores/atleticos-matias-guerrero.jpg" },
        { nombre: "Ricardo Meléndez", numero: "13", posicion: "", foto: "assets/jugadores/atleticos-ricardo-melendez.jpg" },
        { nombre: "Alexander Martinez", numero: "14", posicion: "", foto: "assets/jugadores/atleticos-alexander-martinez.jpg" },
        { nombre: "Jesus Perez", numero: "15", posicion: "", foto: "assets/jugadores/atleticos-jesus-perez.jpg" },
        { nombre: "Jesus Andazol", numero: "16", posicion: "", foto: "assets/jugadores/atleticos-jesus-andazol.jpg" },
        { nombre: "Cristian Garcia", numero: "17", posicion: "", foto: "assets/jugadores/atleticos-cristian-garcia.jpg" },
        { nombre: "Adelson Oliveros", numero: "18", posicion: "", foto: "assets/jugadores/atleticos-adelson-oliveros.jpg" },
        { nombre: "Gabriel Vasquez", numero: "19", posicion: "", foto: "assets/jugadores/atleticos-gabriel-vasquez.jpg" },
        { nombre: "Nestor Ocanto", numero: "20", posicion: "", foto: "assets/jugadores/atleticos-nestor-ocanto.jpg" },
        { nombre: "Nelson Leal", numero: "21", posicion: "", foto: "assets/jugadores/atleticos-nelson-leal.jpg" },
        { nombre: "Naimer Bernard", numero: "22", posicion: "", foto: "assets/jugadores/atleticos-naimer-bernard.jpg" },
        { nombre: "Eliecer Cordero", numero: "23", posicion: "", foto: "assets/jugadores/atleticos-eliecer-cordero.jpg" },
        { nombre: "Emilio Moreno", numero: "24", posicion: "", foto: "assets/jugadores/atleticos-emilio-moreno.jpg" },
        { nombre: "Moises Andazol", numero: "25", posicion: "", foto: "assets/jugadores/atleticos-moises-andazol.jpg" }
      ]
    },
    masterpumas: {
      cuerpoTecnico: [
        { cargo: "Manager", nombre: "Ramjses Acosta" },
        { cargo: "Coach", nombre: "Ramon Rodriguez" },
        { cargo: "Capitán", nombre: "Jeikson Sangronis" }
      ],
      instagram: "@PumasSBC",
      jugadores: [
        { nombre: "Miguel Zambrano", numero: "", posicion: "Outfield", foto: "assets/jugadores/masterpumas-miguel-zambrano.jpg" },
        { nombre: "Johan Quevedo", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-johan-quevedo.jpg" },
        { nombre: "Jeikson Sangronis", numero: "", posicion: "Catcher", foto: "assets/jugadores/masterpumas-jeikson-sangronis.jpg" },
        { nombre: "Roger Palmera", numero: "", posicion: "Catcher", foto: "assets/jugadores/masterpumas-roger-palmera.jpg" },
        { nombre: "Ramjses Acosta", numero: "", posicion: "Pitcher", foto: "assets/jugadores/masterpumas-ramjses-acosta.jpg" },
        { nombre: "Argenis Soto", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-argenis-soto.jpg" },
        { nombre: "Carlos Rivero", numero: "", posicion: "Outfield", foto: "assets/jugadores/masterpumas-carlos-rivero.jpg" },
        { nombre: "Anderson Coello", numero: "", posicion: "Catcher", foto: "assets/jugadores/masterpumas-anderson-coello.jpg" },
        { nombre: "Ramon Rodriguez", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-ramon-rodriguez.jpg" },
        { nombre: "Breiner Cambero", numero: "", posicion: "Outfield", foto: "assets/jugadores/masterpumas-breiner-cambero.jpg" },
        { nombre: "Manuel Portillo", numero: "", posicion: "Outfield", foto: "assets/jugadores/masterpumas-manuel-portillo.jpg" },
        { nombre: "Makeny MacGregor", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-makeny-macgregor.jpg" },
        { nombre: "Raymundo Lezama", numero: "", posicion: "Pitcher", foto: "assets/jugadores/masterpumas-raymundo-lezama.jpg" },
        { nombre: "Jordan Chacon", numero: "", posicion: "Outfield", foto: "assets/jugadores/masterpumas-jordan-chacon.jpg" },
        { nombre: "Carlos Reyes", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-carlos-reyes.jpg" },
        { nombre: "Hector Martinez", numero: "", posicion: "Outfield", foto: "assets/jugadores/masterpumas-hector-martinez.jpg" },
        { nombre: "Jose Medina", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-jose-medina.jpg" },
        { nombre: "Moises Rivero", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-moises-rivero.jpg" },
        { nombre: "David Estrada", numero: "", posicion: "Infield", foto: "assets/jugadores/masterpumas-david-estrada.jpg" },
        { nombre: "Dannys Sanchez", numero: "", posicion: "Utility", foto: "assets/jugadores/masterpumas-dannys-sanchez.jpg" }
      ]
    },
    bombarderos: {
      jugadores: [
        { nombre: "Julio Sanchez", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-julio-sanchez.jpg" },
        { nombre: "Carlos Lizcano", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-carlos-lizcano.jpg" },
        { nombre: "Lermit Quintero", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-lermit-quintero.jpg" },
        { nombre: "Jhorman Mata", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-jhorman-mata.jpg" },
        { nombre: "Kennedy Infante", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-kennedy-infante.jpg" },
        { nombre: "Alfredo Perez", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-alfredo-perez.jpg" },
        { nombre: "Pablo Zarate", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-pablo-zarate.jpg" },
        { nombre: "Roberto Cubillan", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-roberto-cubillan.jpg" },
        { nombre: "Sergio González", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-sergio-gonzalez.jpg" },
        { nombre: "Daury Perez", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-daury-perez.jpg" },
        { nombre: "Jhon Benitez", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-jhon-benitez.jpg" },
        { nombre: "Angel Parra", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-angel-parra.jpg" },
        { nombre: "Franklin Gonzalez", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-franklin-gonzalez.jpg" },
        { nombre: "Pedro Torres", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-pedro-torres.jpg" },
        { nombre: "Joan Arismendi", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-joan-arismendi.jpg" },
        { nombre: "Jaime Zamora", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-jaime-zamora.jpg" },
        { nombre: "Jesús Reyes", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-jesus-reyes.jpg" },
        { nombre: "Franklin José Tovar", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-franklin-jose-tovar.jpg" },
        { nombre: "Alejandro Miralles", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-alejandro-miralles.jpg" },
        { nombre: "Alexander Morales", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-alexander-morales.jpg" },
        { nombre: "Pedro Casadiegos", numero: "", posicion: "", foto: "assets/jugadores/bombarderos-pedro-casadiegos.jpg" }
      ]
    },
    guaros: {
      cuerpoTecnico: [
        { cargo: "Manager", nombre: "Gleimer Muñoz" },
        { cargo: "Delegado", nombre: "Willer Ochoa" }
      ],
      jugadores: [
        { nombre: "Gilbert Hernandez", numero: "", posicion: "", foto: "assets/jugadores/guaros-gilbert-hernandez.jpg" },
        { nombre: "Jose Rodriguez Jr", numero: "", posicion: "", foto: "assets/jugadores/guaros-jose-rodriguez-jr.jpg" },
        { nombre: "Willer Ochoa", numero: "", posicion: "", foto: "assets/jugadores/guaros-willer-ochoa.jpg" },
        { nombre: "Jose Rodriguez", numero: "", posicion: "", foto: "assets/jugadores/guaros-jose-rodriguez.jpg" },
        { nombre: "Jonny Colmenarez", numero: "", posicion: "", foto: "assets/jugadores/guaros-jonny-colmenarez.jpg" },
        { nombre: "Kenny Ochoa", numero: "", posicion: "", foto: "assets/jugadores/guaros-kenny-ochoa.jpg" },
        { nombre: "Roberto Echemendia", numero: "", posicion: "", foto: "assets/jugadores/guaros-roberto-echemendia.jpg" },
        { nombre: "Anthony Freitez", numero: "", posicion: "", foto: "assets/jugadores/guaros-anthony-freitez.jpg" },
        { nombre: "Carlos Rivas", numero: "", posicion: "", foto: "assets/jugadores/guaros-carlos-rivas.jpg" },
        { nombre: "Diego Prieto", numero: "", posicion: "", foto: "assets/jugadores/guaros-diego-prieto.jpg" },
        { nombre: "Eduardo Loaiza", numero: "", posicion: "", foto: "assets/jugadores/guaros-eduardo-loaiza.jpg" },
        { nombre: "Juan Romero", numero: "", posicion: "", foto: "assets/jugadores/guaros-juan-romero.jpg" },
        { nombre: "Victor Ysea", numero: "", posicion: "", foto: "assets/jugadores/guaros-victor-ysea.jpg" },
        { nombre: "Victor Duran", numero: "", posicion: "", foto: "assets/jugadores/guaros-victor-duran.jpg" },
        { nombre: "Mario Vasquez", numero: "", posicion: "", foto: "assets/jugadores/guaros-mario-vasquez.jpg" },
        { nombre: "Jose Diaz", numero: "", posicion: "", foto: "assets/jugadores/guaros-jose-diaz.jpg" },
        { nombre: "Jesus Oliveros", numero: "", posicion: "", foto: "assets/jugadores/guaros-jesus-oliveros.jpg" },
        { nombre: "Pedro Leal", numero: "", posicion: "", foto: "assets/jugadores/guaros-pedro-leal.jpg" },
        { nombre: "Hugo Rincon", numero: "", posicion: "", foto: "assets/jugadores/guaros-hugo-rincon.jpg" },
        { nombre: "Luis Colmenarez", numero: "", posicion: "", foto: "assets/jugadores/guaros-luis-colmenarez.jpg" },
        { nombre: "Albert Perez", numero: "", posicion: "", foto: "assets/jugadores/guaros-albert-perez.jpg" },
        { nombre: "Victor Ramirez", numero: "", posicion: "", foto: "assets/jugadores/guaros-victor-ramirez.jpg" }
      ]
    },
    andes: {
      jugadores: [
        { nombre: "Gleymer Muñoz", numero: "", posicion: "", foto: "assets/jugadores/andes-gleymer-munoz.jpg" },
        { nombre: "Sebastian Rincon", numero: "", posicion: "", foto: "assets/jugadores/andes-sebastian-rincon.jpg" },
        { nombre: "Yorvin Gil", numero: "", posicion: "", foto: "assets/jugadores/andes-yorvin-gil.jpg" },
        { nombre: "Jose Leonardo Gonzalez", numero: "", posicion: "", foto: "assets/jugadores/andes-jose-leonardo-gonzalez.jpg" },
        { nombre: "Ruben Morales", numero: "", posicion: "", foto: "assets/jugadores/andes-ruben-morales.jpg" },
        { nombre: "Glenderson Gomez", numero: "", posicion: "", foto: "assets/jugadores/andes-glenderson-gomez.jpg" },
        { nombre: "Arnaldo Rosa", numero: "", posicion: "", foto: "assets/jugadores/andes-arnaldo-rosa.jpg" },
        { nombre: "Jose Daniel Soto", numero: "", posicion: "", foto: "assets/jugadores/andes-jose-daniel-soto.jpg" },
        { nombre: "Nehomar Romero", numero: "", posicion: "", foto: "assets/jugadores/andes-nehomar-romero.jpg" },
        { nombre: "Jose Gregorio Urbano", numero: "", posicion: "", foto: "assets/jugadores/andes-jose-gregorio-urbano.jpg" },
        { nombre: "Fedrick Sifuentes", numero: "", posicion: "", foto: "assets/jugadores/andes-fedrick-sifuentes.jpg" },
        { nombre: "Jhoyderson Sulbaran", numero: "", posicion: "", foto: "assets/jugadores/andes-jhoyderson-sulbaran.jpg" },
        { nombre: "Carlos Romero", numero: "", posicion: "", foto: "assets/jugadores/andes-carlos-romero.jpg" },
        { nombre: "Laumir Gimenez", numero: "", posicion: "", foto: "assets/jugadores/andes-laumir-gimenez.jpg" },
        { nombre: "Eduar Acosta", numero: "", posicion: "", foto: "assets/jugadores/andes-eduar-acosta.jpg" },
        { nombre: "Giovanny Montezuma", numero: "", posicion: "", foto: "assets/jugadores/andes-giovanny-montezuma.jpg" },
        { nombre: "Olvis Montezuma", numero: "", posicion: "", foto: "assets/jugadores/andes-olvis-montezuma.jpg" },
        { nombre: "Elias Reveron", numero: "", posicion: "", foto: "assets/jugadores/andes-elias-reveron.jpg" },
        { nombre: "Rosbert Ibarra", numero: "", posicion: "", foto: "assets/jugadores/andes-rosbert-ibarra.jpg" },
        { nombre: "Luis Carlos Rivero", numero: "", posicion: "", foto: "assets/jugadores/andes-luis-carlos-rivero.jpg" }
      ]
    },
    blessed: {
      jugadores: [
        { nombre: "Ángel Azuaje", numero: "1", posicion: "", foto: "assets/jugadores/blessed-angel-azuaje.jpg" },
        { nombre: "José Medina", numero: "2", posicion: "", foto: "assets/jugadores/blessed-jose-medina.jpg" },
        { nombre: "Eduard Márquez", numero: "3", posicion: "", foto: "assets/jugadores/blessed-eduard-marquez.jpg" },
        { nombre: "Wilmer Urbina", numero: "4", posicion: "", foto: "assets/jugadores/blessed-wilmer-urbina.jpg" },
        { nombre: "Héctor Pernalete", numero: "5", posicion: "", foto: "assets/jugadores/blessed-hector-pernalete.jpg" },
        { nombre: "Maiyerson Echegaray", numero: "6", posicion: "", foto: "assets/jugadores/blessed-maiyerson-echegaray.jpg" },
        { nombre: "Robert Peraza Jr", numero: "7", posicion: "", foto: "assets/jugadores/blessed-robert-peraza-jr.jpg" },
        { nombre: "Josué Rivas", numero: "8", posicion: "", foto: "assets/jugadores/blessed-josue-rivas.jpg" },
        { nombre: "Ender Huz", numero: "9", posicion: "", foto: "assets/jugadores/blessed-ender-huz.jpg" },
        { nombre: "Roberth Perea", numero: "10", posicion: "", foto: "assets/jugadores/blessed-roberth-perea.jpg" },
        { nombre: "Gelson Mora", numero: "11", posicion: "", foto: "assets/jugadores/blessed-gelson-mora.jpg" },
        { nombre: "Argenis Salazar", numero: "12", posicion: "", foto: "assets/jugadores/blessed-argenis-salazar.jpg" },
        { nombre: "Leonardo Pérez", numero: "13", posicion: "", foto: "assets/jugadores/blessed-leonardo-perez.jpg" },
        { nombre: "Yoanní Salazar", numero: "14", posicion: "", foto: "assets/jugadores/blessed-yoanni-salazar.jpg" },
        { nombre: "Dannys Croquer", numero: "15", posicion: "", foto: "assets/jugadores/blessed-dannys-croquer.jpg" },
        { nombre: "Jesús Veloz", numero: "16", posicion: "", foto: "assets/jugadores/blessed-jesus-veloz.jpg" },
        { nombre: "Maikol Matheus", numero: "17", posicion: "", foto: "assets/jugadores/blessed-maikol-matheus.jpg" },
        { nombre: "Abrahan Azuaje", numero: "18", posicion: "", foto: "assets/jugadores/blessed-abrahan-azuaje.jpg" },
        { nombre: "Richard Hereira", numero: "19", posicion: "", foto: "assets/jugadores/blessed-richard-hereira.jpg" },
        { nombre: "Gian Fuentes", numero: "20", posicion: "", foto: "assets/jugadores/blessed-gian-fuentes.jpg" },
        { nombre: "José Gusman", numero: "21", posicion: "", foto: "assets/jugadores/blessed-jose-gusman.jpg" },
        { nombre: "Darwin Fajardo", numero: "22", posicion: "", foto: "assets/jugadores/blessed-darwin-fajardo.jpg" },
        { nombre: "Ender Días", numero: "23", posicion: "", foto: "assets/jugadores/blessed-ender-dias.jpg" },
        { nombre: "Julio Revelo", numero: "24", posicion: "", foto: "assets/jugadores/blessed-julio-revelo.jpg" },
        { nombre: "Jhonsward Pascual", numero: "25", posicion: "", foto: "assets/jugadores/blessed-jhonsward-pascual.jpg" }
      ]
    },
    maitencillo: {
      cuerpoTecnico: [
        { cargo: "Manager", nombre: "Eduardo Pérez" },
        { cargo: "Delegado", nombre: "Javier Heredia" }
      ],
      jugadores: [
        { nombre: "Javier Heredia", numero: "1", posicion: "", foto: "assets/jugadores/maitencillo-javier-heredia.jpg" },
        { nombre: "Eliezer Castellano", numero: "2", posicion: "", foto: "assets/jugadores/maitencillo-eliezer-castellano.jpg" },
        { nombre: "Eduardo Pérez", numero: "3", posicion: "", foto: "assets/jugadores/maitencillo-eduardo-perez.jpg" },
        { nombre: "Angel Vásquez", numero: "4", posicion: "", foto: "assets/jugadores/maitencillo-angel-vasquez.jpg" },
        { nombre: "Marcos Gonzales", numero: "5", posicion: "", foto: "assets/jugadores/maitencillo-marcos-gonzales.jpg" },
        { nombre: "Gabriel Filipino", numero: "6", posicion: "", foto: "assets/jugadores/maitencillo-gabriel-filipino.jpg" },
        { nombre: "Guillermo Romero", numero: "7", posicion: "", foto: "assets/jugadores/maitencillo-guillermo-romero.jpg" },
        { nombre: "Harrison Bello", numero: "8", posicion: "", foto: "assets/jugadores/maitencillo-harrison-bello.jpg" },
        { nombre: "Jhonatan Ruiz", numero: "9", posicion: "", foto: "assets/jugadores/maitencillo-jhonatan-ruiz.jpg" },
        { nombre: "Junior Tolentino", numero: "10", posicion: "", foto: "assets/jugadores/maitencillo-junior-tolentino.jpg" },
        { nombre: "Leandro Pérez", numero: "11", posicion: "", foto: "assets/jugadores/maitencillo-leandro-perez.jpg" },
        { nombre: "Luis Caro", numero: "12", posicion: "", foto: "assets/jugadores/maitencillo-luis-caro.jpg" },
        { nombre: "Rafael Rosilia", numero: "13", posicion: "", foto: "assets/jugadores/maitencillo-rafael-rosilia.jpg" },
        { nombre: "Yosleiker Saavedra", numero: "14", posicion: "", foto: "assets/jugadores/maitencillo-yosleiker-saavedra.jpg" },
        { nombre: "Orlando Salón", numero: "15", posicion: "", foto: "assets/jugadores/maitencillo-orlando-salon.jpg" }
      ]
    },
    bravos: {
      jugadores: [
        { nombre: "Yocsxander Blanco", numero: "24", posicion: "", foto: "assets/jugadores/bravos-yocsxander-blanco.jpg" },
        { nombre: "Leider Lucena", numero: "16", posicion: "", foto: "assets/jugadores/bravos-leider-lucena.jpg" },
        { nombre: "Carlos Gabriel", numero: "9", posicion: "", foto: "assets/jugadores/bravos-carlos-gabriel.jpg" },
        { nombre: "David Alvarez", numero: "23", posicion: "", foto: "assets/jugadores/bravos-david-alvarez.jpg" },
        { nombre: "Daniel Castillo", numero: "33", posicion: "", foto: "assets/jugadores/bravos-daniel-castillo.jpg" },
        { nombre: "Carlos Javier", numero: "8", posicion: "", foto: "assets/jugadores/bravos-carlos-javier.jpg" },
        { nombre: "Nixon Ramirez", numero: "3", posicion: "", foto: "assets/jugadores/bravos-nixon-ramirez.jpg" },
        { nombre: "Forlan Guevara", numero: "25", posicion: "", foto: "assets/jugadores/bravos-forlan-guevara.jpg" },
        { nombre: "Jorge Vargas", numero: "17", posicion: "", foto: "assets/jugadores/bravos-jorge-vargas.jpg" },
        { nombre: "Wilter Machado", numero: "15", posicion: "", foto: "assets/jugadores/bravos-wilter-machado.jpg" },
        { nombre: "Emmanuel Leones", numero: "7", posicion: "", foto: "assets/jugadores/bravos-emmanuel-leones.jpg" },
        { nombre: "Reniel Miranda", numero: "28", posicion: "", foto: "assets/jugadores/bravos-reniel-miranda.jpg" },
        { nombre: "Jesus Fernandez", numero: "62", posicion: "", foto: "assets/jugadores/bravos-jesus-fernandez.jpg" },
        { nombre: "Alvaro Leones", numero: "11", posicion: "", foto: "assets/jugadores/bravos-alvaro-leones.jpg" },
        { nombre: "Charlys Javier", numero: "4", posicion: "", foto: "assets/jugadores/bravos-charlys-javier.jpg" },
        { nombre: "Victor Roman", numero: "20", posicion: "", foto: "assets/jugadores/bravos-victor-roman.jpg" },
        { nombre: "Javier Dominguez", numero: "14", posicion: "", foto: "assets/jugadores/bravos-javier-dominguez.jpg" },
        { nombre: "Alberto Yanes", numero: "13", posicion: "", foto: "assets/jugadores/bravos-alberto-yanes.jpg" },
        { nombre: "Jhon Aljuria", numero: "6", posicion: "", foto: "assets/jugadores/bravos-jhon-aljuria.jpg" },
        { nombre: "Kirson Brito", numero: "27", posicion: "", foto: "assets/jugadores/bravos-kirson-brito.jpg" }
      ]
    },
    pandas: {
      jugadores: [
        { nombre: "Alfonso Burgos", numero: "24", posicion: "", foto: "assets/jugadores/pandas-alfonso-burgos.jpg" },
        { nombre: "Luis Burgos", numero: "26", posicion: "", foto: "assets/jugadores/pandas-luis-burgos.jpg" },
        { nombre: "Carlos Burgos", numero: "15", posicion: "", foto: "assets/jugadores/pandas-carlos-burgos.jpg" },
        { nombre: "Julio Romero", numero: "11", posicion: "", foto: "assets/jugadores/pandas-julio-romero.jpg" },
        { nombre: "Edwin Romero", numero: "48", posicion: "", foto: "assets/jugadores/pandas-edwin-romero.jpg" },
        { nombre: "José Rojas", numero: "27", posicion: "", foto: "assets/jugadores/pandas-jose-rojas.jpg" },
        { nombre: "José León", numero: "1", posicion: "", foto: "assets/jugadores/pandas-jose-leon.jpg" },
        { nombre: "Simón Velásquez", numero: "", posicion: "", foto: "assets/jugadores/pandas-simon-velasquez.jpg" },
        { nombre: "Ricardo Burgos", numero: "14", posicion: "", foto: "assets/jugadores/pandas-ricardo-burgos.jpg" },
        { nombre: "Jorge Páez", numero: "18", posicion: "", foto: "assets/jugadores/pandas-jorge-paez.jpg" },
        { nombre: "Víctor Páez", numero: "13", posicion: "", foto: "assets/jugadores/pandas-victor-paez.jpg" },
        { nombre: "Henry Fuentes", numero: "21", posicion: "", foto: "assets/jugadores/pandas-henry-fuentes.jpg" },
        { nombre: "Anexis Aguilar", numero: "12", posicion: "", foto: "assets/jugadores/pandas-anexis-aguilar.jpg" },
        { nombre: "Yonny Torres", numero: "57", posicion: "", foto: "assets/jugadores/pandas-yonny-torres.jpg" },
        { nombre: "Jheiner Torres", numero: "2", posicion: "", foto: "assets/jugadores/pandas-jheiner-torres.jpg" },
        { nombre: "Lesker Viskel", numero: "28", posicion: "", foto: "assets/jugadores/pandas-lesker-viskel.jpg" },
        { nombre: "Junior Guaramato", numero: "94", posicion: "", foto: "assets/jugadores/pandas-junior-guaramato.jpg" },
        { nombre: "Julio Quintero", numero: "34", posicion: "", foto: "assets/jugadores/pandas-julio-quintero.jpg" },
        { nombre: "José Silva", numero: "7", posicion: "", foto: "assets/jugadores/pandas-jose-silva.jpg" },
        { nombre: "Anderson Escorihuela", numero: "", posicion: "", foto: "assets/jugadores/pandas-anderson-escorihuela.jpg" }
      ]
    }
  },

  directiva: [
    {
      nombre: "Migner Acosta Yánez",
      cargo: "Presidente de la Liga de La Ligua y de la Copa City 9",
      foto: "assets/directiva/migner-acosta-presidente.jpg",
      hitos: ["Presidente de la Liga de La Ligua", "Ex presidente de la Liga del Choapa", "Presidente del Club Pumas de Salamanca"],
      instagram: { usuario: "@mignermauricio", url: "https://www.instagram.com/mignermauricio/" },
      bio: [
        "Migner Ramón Acosta Yánez preside la Liga de La Ligua y encabeza la organización de la Copa City 9. Antes presidió la Liga del Choapa, y desde 2019 dirige el Club de Sóftbol Pumas de Salamanca, una organización sin fines de lucro que promueve el deporte y la integración intercultural. También juega en el infield de los Pumas.",
        "Es abogado de la República de Venezuela, Magíster en Integración Regional (América Latina y Europa) por la Universidad Latinoamericana y del Caribe y doctorando en Ciencias de la Educación en la misma casa de estudios. Entre 2022 y 2024 fue facilitador de talleres educativos de béisbol en Cambridge School y en el Colegio San Sebastián de Salamanca.",
        "Es Director General de Ofitramix y preside la Asociación Pro Migrantes en Chile."
      ]
    },
    { nombre: "Yosguar García", apodo: "El Árabe", cargo: "Tesorero", foto: "assets/directiva/yosguar-garcia.jpg", hitos: [], bio: [] },
    { nombre: "Pedro Rojas", cargo: "Secretario", foto: "assets/directiva/pedro-rojas.jpg", hitos: ["Jugador de Atléticos del Caribe · #5"], equipo: "atleticos", bio: [] }
  ],

  /* El primero de la lista es el actual. Ejemplo de formato:
     { jornada: "Jornada 1", fecha: "2026-11-08", nombre: "...", equipo: "pumas",
       numero: "12", posicion: "Infield", foto: "assets/jugadores/....jpg",
       linea: "4-5, 2 HR, 6 CI", bio: ["Párrafo 1", "Párrafo 2"] } */
  /* Portada rotativa de la página de inicio: titulares de la última jornada.
     Cada titular es una "diapositiva". Si trae visita/local se dibuja el marcador con los logos;
     si trae img, se usa la foto de fondo. El primero es el que aparece al abrir la página. */
  /* La Copa de las 9 ciudades, de norte a sur. equipos = ids de los equipos de cada ciudad.
     Santiago no tiene equipo propio: aporta jugadores (por eso va con sigla y una nota). */
  ciudades: [
    { nombre: "Illapel", equipos: ["bombarderos"] },
    { nombre: "Salamanca", equipos: ["pumas", "masterpumas"] },
    { nombre: "La Ligua", equipos: ["atleticos", "blessed"] },
    { nombre: "Maitencillo", equipos: ["maitencillo"] },
    { nombre: "La Calera", equipos: ["bravos"] },
    { nombre: "Quillota", equipos: ["pandas"] },
    { nombre: "San Felipe", equipos: ["guaros"] },
    { nombre: "Los Andes", equipos: ["andes"] },
    { nombre: "Santiago", equipos: [], sigla: "RM", nota: "La capital, presente en el roster de Pumas" }
  ],

  /* Videos de los juegos en YouTube (solo el enlace, no ocupan espacio en la página).
     Se muestran en la portada rotativa y en los resultados del calendario. */
  videos: [
    { fecha: "2026-11-01", equipos: ["atleticos", "pumas"], url: "https://www.youtube.com/live/cZ3_jgf5_o4" },
    { fecha: "2026-11-01", equipos: ["pumas", "andes"], url: "https://www.youtube.com/live/rBpI-Nb_UO0" },
    { fecha: "2026-11-01", equipos: ["bombarderos", "bravos"], url: "https://www.youtube.com/live/LzdozK4Mh94" },
    { fecha: "2026-11-01", equipos: ["pandas", "guaros"], url: "https://www.youtube.com/live/BLR1xgPEfPs" },
    { fecha: "2026-11-01", equipos: ["bravos", "pandas"], url: "https://www.youtube.com/live/t8dnIr70Db4" }
  ],

  /* Patrocinadores. El primero aparece destacado en la página de inicio; todos salen en la franja
     "Patrocinador oficial" al final de las demás secciones. url es opcional (Instagram o página web). */
  patrocinadores: [],

  portada: {
    jornada: "Jornada final",
    fecha: "2026-12-20",
    slides: [
      {"tag": "La historia felina", "img": "assets/noticias/pumas-una-familia-vertical.jpg", "pos": "50% 0%", "alt": "Pumas, una familia", "titulo": "Pumas, una familia", "bajada": "De un bate y cinco pelotas usadas a la octava estrella: la historia del campeón de la Copa City 9, contada por su fundador.", "corto": "Pumas, una familia", "link": "#articulo-pumas-una-familia"},
      {"tag": "Gran final · Copa City 9", "img": "assets/noticias/final-cc9-portada-vertical.jpg", "pos": "50% 0%", "alt": "Pumas de Salamanca, campeón de la Copa City 9", "titulo": "¡Pumas, campeón de la Copa City 9!", "bajada": "13-5 sobre Bombarderos, tres jonrones al hilo en el séptimo y MVP compartido para Olivares y Munares.", "corto": "¡Pumas, campeón!", "link": "#articulo-final-copa-city-9-pumas-campeon"},
      {"tag": "Editorial", "img": "assets/noticias/editorial-para-jugar-tambien-hay-que-pagar-vertical.jpg", "pos": "50% 0%", "alt": "Editorial: Para jugar también hay que pagar", "titulo": "Para jugar también hay que pagar", "bajada": "El compromiso del pelotero va más allá del diamante: inscripción, arbitraje, pelotas y uniformes son responsabilidad de todos.", "corto": "Editorial: Para jugar hay que pagar", "link": "#articulo-editorial-para-jugar-tambien-hay-que-pagar"},
      {"tag": "En vivo · YouTube", "img": "assets/noticias/jornada-final-youtube-vertical.jpg", "pos": "50% 0%", "alt": "La jornada final de la Copa City 9 en vivo por YouTube", "titulo": "La final, en vivo por YouTube", "bajada": "Los tres juegos del domingo 20 en directo por el canal Migner En Todo (@MignerEnTodo), desde las 11:00 AM.", "corto": "La final en vivo por YouTube", "link": "#articulo-jornada-final-en-vivo-youtube"},
      {"tag": "Jornada final · Domingo 20 de diciembre", "img": "assets/noticias/jornada-final-portada.jpg", "pos": "50% 50%", "alt": "Programa de la jornada final de la Copa City 9", "titulo": "Jornada final: horarios", "bajada": "11:00 AM Blessed vs. Bravos (3er lugar) · 1:00 PM Pumas vs. Bombarderos (gran final) · 3:00 PM Pandas vs. Guaros (Consolación).", "corto": "Jornada final: los horarios", "link": "#articulo-jornada-final-20-diciembre"},
      {"tag": "Comunicado oficial", "img": "assets/noticias/je2026-suspendido-slide.jpg", "pos": "50% 20%", "alt": "Juego de Estrellas 2026 suspendido", "titulo": "Suspendido el Juego de Estrellas", "bajada": "La jornada de mañana domingo 13 de diciembre en La Ligua Park se suspende por la poca confirmación de peloteros y el pronóstico de lluvia. Nueva fecha por confirmar.", "corto": "Juego de Estrellas: suspendido", "link": "#articulo-juego-de-estrellas-2026-suspendido"},
      {"tag": "La gran final · 20 de diciembre", "img": "assets/noticias/final-pumas-bombarderos-portada.jpg", "pos": "50% 40%", "alt": "Pumas de Salamanca y Bombarderos de Illapel frente al trono de la Copa City 9", "titulo": "¡Habemus final! Pumas vs. Bombarderos", "bajada": "Pumas blanqueó 9-0 a Bravos y Bombarderos venció 10-4 a Blessed. El 20 de diciembre se corona el primer campeón de la Copa City 9.", "corto": "La final: Pumas vs. Bombarderos", "link": "#articulo-habemus-final-pumas-bombarderos"},
      {"tag": "Segunda edición · Inscripciones abiertas", "img": "assets/noticias/ed2-panorama-portada.jpg", "pos": "20% 50%", "alt": "Equipos candidatos a la segunda edición de la Copa City 9", "titulo": "¿Quién se anota?", "bajada": "Ocho clubes en la lista preliminar y cuatro tocando la puerta. La segunda edición arranca el 10 de enero. Inscripciones: +56 9 7554 3196.", "corto": "Segunda edición: ¿quién se anota?", "link": "#articulo-ed2-panorama-quien-se-anota"},
      {"tag": "Evento especial · 13 de diciembre", "img": "assets/noticias/jonron-derby-portada.jpg", "pos": "left center", "alt": "Los 10 cañoneros del Jonrón Derby de la Copa City 9", "titulo": "Jonrón Derby: los 10 cañoneros", "bajada": "José Rojas, Carlos Gabriel, Cristian Toro, Maikol Matheus y Carlos Javier encabezan la lista. El duelo de cuadrangulares será el domingo 13 de diciembre.", "corto": "Jonrón Derby: los 10 elegidos", "link": "#articulo-jonron-derby-10-canoneros"},
      {"tag": "Regreso · Pumas de Salamanca", "img": "assets/noticias/daniel-carballo-portada.jpg", "pos": "center 30%", "alt": "Daniel “El Loco” Carballo, lanzador de Pumas de Salamanca", "titulo": "Vuelve el loco", "bajada": "Daniel “El Loco” Carballo regresa a La Ligua Park este domingo 22 de noviembre para enfrentar al campeón Guaros de San Felipe.", "corto": "Vuelve “El Loco” Carballo", "link": "#articulo-volvio-la-locura-daniel-carballo"},
      {"tag": "Opinión · Editorial del presidente", "img": "assets/noticias/editorial-tres-meses-portada.jpg", "pos": "center 30%", "alt": "Jugadores de Pumas de Salamanca y Blessed Barber's abrazados en el Estadio La Ligua Park", "titulo": "Tres meses sumando voluntades", "bajada": "De cinco a diez equipos en tres meses. Migner Acosta Yánez hace un balance del trabajo compartido de la directiva de la Copa City 9.", "corto": "Editorial: tres meses sumando voluntades", "link": "#articulo-editorial-tres-meses-sumando-voluntades"},
      {"tag": "Segunda edición · Bienvenidos", "img": "assets/noticias/piratas-v-region-portada.jpg", "pos": "75% 45%", "alt": "Bandera de Los Piratas de la V Región, nuevo equipo de la Copa City 9", "titulo": "¡Al abordaje! Llegan los Piratas", "bajada": "Los Piratas de la V Región se suman oficialmente a la segunda edición de la Copa City 9. Los cupos se están llenando.", "corto": "Llegan los Piratas de la V Región", "link": "#articulo-piratas-v-region-segunda-edicion"},
      {"tag": "Copa City 9 · Segunda edición", "img": "assets/noticias/segunda-edicion-portada.jpg", "pos": "78% 50%", "alt": "Hit de La Calera, Vikingos, Marabinos y Caribe Power, candidatos a la segunda edición de la Copa City 9", "titulo": "Nuevos equipos tocan la puerta", "bajada": "Hit de La Calera ya confirmó para la segunda edición. Vikingos, Marabinos y Caribe Power también quieren estar en la Copa de las 9 ciudades.", "corto": "Segunda edición: nuevos equipos", "link": "#articulo-segunda-edicion-nuevos-equipos"},
      {"tag": "Historias de la Copa City 9", "img": "assets/noticias/julio-nunez-portada.jpg", "pos": "100% 30%", "alt": "Julio Núñez, de Bombarderos de Illapel, sostiene el ejemplar de 60,2 kilos en un muelle de la región de Coquimbo", "titulo": "Julio Núñez: del diamante al mar", "bajada": "El jugador de Bombarderos de Illapel fue parte de la tripulación que logró el récord regional de pesca deportiva con un ejemplar de 60,2 kilos.", "corto": "Julio Núñez, récord de pesca", "link": "#articulo-julio-nunez-record-pesca"},
      {"tag": "Historias de la Copa City 9", "img": "assets/noticias/reencuentro-raymundo-simon-portada.jpg", "pos": "53% 30%", "alt": "Simón Velázquez y Raymundo Lezama se abrazan en el Estadio La Ligua Park", "titulo": "Seis años después, el softbol los volvió a juntar", "bajada": "Raymundo Lezama y Simón Velázquez, amigos de Puerto Ordaz, se reencontraron en plena jornada de la Copa City 9.", "corto": "El reencuentro de Raymundo y Simón", "link": "#articulo-reencuentro-raymundo-simon"},
      {"tag": "Perfil City 9 · 20 preguntas", "img": "assets/noticias/roberto-cubillan-portada.jpg", "pos": "74% 35%", "alt": "Roberto Cubillán, cátcher de Bombarderos de Illapel, en el turno al bate", "titulo": "20 preguntas con Roberto Cubillán", "bajada": "El cátcher maracucho de Bombarderos de Illapel, doble campeón jonronero, habla de su paso por el béisbol, sus inicios en Chile y su familia.", "corto": "Perfil City 9: Roberto Cubillán", "link": "#articulo-perfil-roberto-cubillan"},
      { tag: "Jornada 11 · Domingo 15 de noviembre", img: "assets/noticias/jornada-11-flyer.jpg", pos: "center 28%", alt: "Programación de la Jornada 11 de la Copa City 9",
        titulo: "Jornada 11: cinco juegos este domingo",
        bajada: "10:00 Atléticos vs Litoral · 12:00 Bombarderos vs Los Andes · 14:00 Blessed vs Máster Pumas · 16:00 Pandas vs Atléticos · 18:00 Máster Pumas vs Pandas.",
        corto: "Programación de la Jornada 11", link: "#articulo-jornada-11-programacion" },
      {"tag": "Perfil City 9 · 20 preguntas", "img": "assets/noticias/alexis-colina-portada.jpg", "pos": "82% 30%", "alt": "Alexis Colina, segunda base y campocorto de Pumas de Salamanca", "titulo": "20 preguntas con Alexis Colina", "bajada": "De Los Guayos, Carabobo, a los Pumas de Salamanca: el comerciante y fundador de Los Guayos en Santiago habla de su familia, su fe y su pasión por el softbol.", "corto": "Perfil City 9: Alexis Colina", "link": "#articulo-perfil-alexis-colina"},
      {"tag": "Orgullo Puma · Campeón bate", "img": "assets/noticias/wilmer-borjas-portada.jpg", "pos": "80% 40%", "alt": "Wilmer Borjas, de Pumas de Salamanca, batea en un juego. Foto: @agvisuals.cl", "titulo": "Wilmer Borjas, campeón bate en Cerro Navia", "bajada": "El lanzador y utility zuliano de los Pumas de Salamanca recibió el galardón de campeón bate de la Liga de Cerro Navia. ¡Felicitaciones, Wilmer!", "corto": "Wilmer Borjas, campeón bate", "link": "#articulo-wilmer-borjas-campeon-bate-cerro-navia"},
      {"tag": "Opinión · La directiva de la Copa City 9", "img": "assets/noticias/directiva-portada.jpg", "pos": "center 40%", "alt": "Pedro Rojas, Wilson Terán y Yosguar García, de la directiva de la Copa City 9", "titulo": "Lo que no se ve antes del domingo", "bajada": "Wilson Terán, Pedro Rojas y Yosguar García sacan tiempo entre semana para limpiar, podar y mejorar La Ligua Park. Una columna de Migner Acosta sobre el trabajo de la directiva.", "corto": "El trabajo de la directiva", "link": "#articulo-directiva-trabajo-que-no-se-ve"},
      {"tag": "Equipos de la Copa · Bravos de La Calera", "img": "assets/noticias/bravos-portada.jpg", "pos": "center 45%", "alt": "Roster oficial de Bravos de La Calera", "titulo": "Bravos: del mercado al diamante", "bajada": "Trabajadores del mercado de La Calera que juegan después de la jornada laboral. Alegría, velocidad y el poder de los hermanos Carlos. Conoce al equipo vinotinto.", "corto": "Conoce a Bravos de La Calera", "link": "#articulo-equipos-bravos-de-la-calera"},
      {"tag": "Vida de club · Pumas de Salamanca", "img": "assets/noticias/pumas-convivencia-portada.jpg", "pos": "center 40%", "alt": "Jugadores y amigos de Pumas de Salamanca en su convivencia en La Ligua Park", "titulo": "Pumas celebró en familia", "bajada": "Asado, Halloween y dos victorias: jugadores, esposas, familiares y amigos de Pumas de Salamanca hicieron del costado izquierdo de La Ligua Park su casa.", "corto": "La convivencia de Pumas en La Ligua Park", "link": "#articulo-pumas-convivencia-halloween"}
    ]
  },

  jugadorSemana: [],

  /* Programación semanal. Se carga desde el panel privado (pestaña Programación).
     Esta es solo la programación inicial. En cada partido el primer equipo es visita y el segundo es local.
     Formato: { n: 9, fecha: "2026-11-01", partidos: [["visita","local","10:00"], ...] } */
  programacion: [
    { n: 9, fecha: "2026-11-01", partidos: [["atleticos","pumas","10:00"], ["pumas","andes","12:00"], ["bombarderos","bravos","14:00"], ["pandas","guaros","16:00"], ["bravos","pandas","18:00"]] },
    { n: 10, fecha: "2026-11-08", partidos: [["andes","blessed","12:00"], ["blessed","bravos","14:00"], ["bravos","guaros","16:00"]] },
    { n: 11, fecha: "2026-11-15", partidos: [["atleticos","maitencillo","10:00"], ["bombarderos","andes","12:00"], ["blessed","masterpumas","14:00"], ["pandas","atleticos","16:00"], ["masterpumas","pandas","18:00"]] }
  ],

  /* Encuestas y votaciones del público. Cada persona vota una vez por encuesta.
     estado: "abierta" o "cerrada". Todas cierran solas el viernes a las 22:00 (hora de Chile).
     tipo "mvp": candidatos: "auto" toma los 6 bateadores más destacados de la fecha indicada
     (o de la última fecha jugada si no se indica). También se puede dar una lista:
       opciones: [{ id: "jugador-1", texto: "Nombre", equipo: "pumas", linea: "3-4, 1 HR" }]
     tipo "equipos": opciones con el id del equipo.
     votos: votos contados fuera de la página (por ejemplo, en Instagram); se suman a los de la página. */
  encuestas: [
    {
      id: "mvp-2026-11-08",
      tipo: "mvp",
      pregunta: "MVP del público · Jornada 10, domingo 8 de noviembre",
      descripcion: "Un candidato por equipo: el bateador más destacado de cada club en la Jornada 10. Vota por tu favorito.",
      estado: "abierta",
      cierra: "2026-11-13T22:00:00-03:00",
      fecha: "2026-11-08",
      opciones: [
        { id: "j10mathe", texto: "Maikol Matheus", equipo: "blessed", linea: "4-6, 1 2B, 3 HR, 4 CI, 3 CA (2 juegos)" },
        { id: "j10cjavi", texto: "Carlos Javier", equipo: "bravos", linea: "2-7, 2 HR, 3 CI, 4 CA (2 juegos)" },
        { id: "j10vrami", texto: "Víctor Ramírez", equipo: "guaros", linea: "2-3, 1 HR, 3 CI, 1 CA" },
        { id: "j10lrive", texto: "Luis Rivero", equipo: "andes", linea: "1-3, 1 HR, 1 CI, 1 BB" }
      ]
    },
    {
      id: "mvp-2026-11-01",
      tipo: "mvp",
      pregunta: "MVP del público · Jornada 9, domingo 1 de noviembre",
      descripcion: "Un candidato por equipo: el bateador más destacado de cada club en la Jornada 9. Vota por tu favorito.",
      estado: "abierta",
      cierra: "2026-11-06T22:00:00-03:00",
      fecha: "2026-11-01",
      opciones: [
        { id: "uhx3qovn", texto: "Cristian Toro", equipo: "pumas", linea: "4-9, 2 HR, 4 CI, 3 CA (2 juegos)" },
        { id: "33iov69h", texto: "Carlos Gabriel", equipo: "bravos", linea: "3-7, 1 3B, 2 HR, 3 CI (2 juegos)" },
        { id: "lazh3cau", texto: "Julio Romero", equipo: "pandas", linea: "2-4, 1 3B, 1 HR, 4 CI, 3 CA (2 juegos)" },
        { id: "ejnj4b7h", texto: "Jhonny Colmenares", equipo: "guaros", linea: "3-3, 1 HR, 2 CI" },
        { id: "m8up7wpm", texto: "Kennedy Infante", equipo: "bombarderos", linea: "3-3, 2 CA, 1 CI" },
        { id: "batskwus", texto: "Wilson Terán", equipo: "atleticos", linea: "3-3, 1 2B, 2 CI, 3 CA" }
      ]
    },
    {
      id: "mvp-2026-10-18",
      tipo: "mvp",
      pregunta: "MVP del público · Fecha del 18 de octubre",
      descripcion: "Los candidatos son los seis bateadores más destacados de la fecha.",
      estado: "abierta",
      cierra: "2026-10-30T22:00:00-03:00",
      fecha: "2026-10-18",
      candidatos: "auto"
    },
    {
      id: "campeon",
      tipo: "equipos",
      pregunta: "¿Quién será el campeón de la Copa City 9?",
      estado: "abierta",
      cierra: "2026-10-30T22:00:00-03:00",
      opciones: [
        { equipo: "atleticos", texto: "Atléticos del Caribe" },
        { equipo: "masterpumas", texto: "Máster Pumas" },
        { equipo: "bombarderos", texto: "Bombarderos de Illapel" },
        { equipo: "guaros", texto: "Guaros de San Felipe" },
        { equipo: "andes", texto: "Los Andes" },
        { equipo: "pandas", texto: "Pandas de Quillota" },
        { equipo: "blessed", texto: "Blessed Barber's" },
        { equipo: "maitencillo", texto: "Litoral Maitencillo" },
        { equipo: "bravos", texto: "Bravos de La Calera" },
        { equipo: "pumas", texto: "Pumas de Salamanca" }
      ]
    }
  ],

  /* Canción de fondo. Poner el archivo .mp3 en assets/musica/ y escribir aquí su ruta. */
  musica: { archivo: "assets/musica/jingle-copa-city-9.mp3", titulo: "Jingle oficial Copa City 9", volumen: 0.45 },

  /* Pronósticos de la liga para juegos del calendario (opcional; la página
     además calcula la probabilidad según el rendimiento de cada equipo).
     { fecha: "2026-11-08", local: "pumas", visita: "atleticos", favorito: "pumas", comentario: "..." } */
  pronosticos: [],

  reglamento: [
    {
      titulo: "Formato",
      puntos: [
        "Torneo interregional de la Zona Centro de Chile: 4ª Región, 5ª Región y Región Metropolitana.",
        "Participan 10 equipos de 9 ciudades, durante 3,5 meses de competencia.",
        "Todos los juegos se disputan en la sede única del torneo: el Estadio La Ligua Park.",
        "Los juegos son a 7 innings.",
        "Fase regular a una vuelta: 45 partidos, 9 por equipo.",
        "Las jornadas se programan semana a semana y se publican en la sección Calendario.",
        "Fase final: semifinales 2° vs 3° y 1° vs 4°; consolación 5° vs 8° y 6° vs 7°.",
        "Cierre: juego por el 3er lugar, final de consolación y gran final de campeonato.",
        "Los juegos se transmiten en vivo por YouTube e Instagram (@ligadesoftbol_laligua y @mignerentodo)."
      ]
    },
    {
      titulo: "Tabla de posiciones",
      puntos: [
        "Juego ganado: 3 puntos. Juego empatado: 1 punto. Juego perdido: 0 puntos.",
        "Empate en puntos: decide el porcentaje de juegos ganados (PCT).",
        "Si persiste: decide la relación de carreras anotadas sobre carreras anotadas más recibidas (%C)."
      ]
    },
    {
      titulo: "Rosters",
      puntos: [
        "Cada equipo inscribe un roster de 25 jugadores.",
        "En cada juego participan al menos 18 jugadores."
      ]
    },
    {
      titulo: "Cómo se calculan las estadísticas",
      puntos: [
        "VB (turnos legales) = apariciones al plato − bases por bolas − sacrificios.",
        "AVG = hits / VB. OBP = (hits + bases por bolas) / apariciones al plato. SLG = bases alcanzadas / VB. OPS = OBP + SLG.",
        "Para los líderes de AVG y OPS se exige un mínimo de turnos legales."
      ]
    }
  ],

  /* Acuerdos de las reuniones post jornada. Formato:
     { fecha: "2026-11-09", reunion: "Reunión post Jornada 1", puntos: ["Acuerdo 1", "Acuerdo 2"] } */
  acuerdos: [],

  galeria: [
    { src: "assets/galeria/cc9-20.jpg", pie: "Litoral Maitencillo" },
    { src: "assets/galeria/cc9-07.jpg", pie: "Bombarderos de Illapel" },
    { src: "assets/galeria/cc9-18.jpg", pie: "Pumas al lanzamiento" },
    { src: "assets/galeria/cc9-19.jpg", pie: "En la caja de bateo" },
    { src: "assets/galeria/cc9-10.jpg", pie: "Pumas de Salamanca" },
    { src: "assets/galeria/cc9-11.jpg", pie: "En el montículo" },
    { src: "assets/galeria/cc9-12.jpg", pie: "Pumas y Blessed Barber's" },
    { src: "assets/galeria/cc9-14.jpg", pie: "Litoral Maitencillo al lanzamiento" },
    { src: "assets/galeria/cc9-06.jpg", pie: "Al bate" },
    { src: "assets/galeria/cc9-09.jpg", pie: "El dugout de los Pumas" },
    { src: "assets/galeria/cc9-08.jpg", pie: "Pumas y Bravos" },
    { src: "assets/galeria/cc9-01.jpg", pie: "Encuentro en la cancha" },
    { src: "assets/galeria/cc9-04.jpg", pie: "Compañeros de cancha" },
    { src: "assets/galeria/cc9-02.jpg", pie: "Antes del juego" },
    { src: "assets/galeria/cc9-03.jpg", pie: "Después del juego" },
    { src: "assets/galeria/cc9-05.jpg", pie: "Camiseta nueva" },
    { src: "assets/galeria/cc9-15.jpg", pie: "Con los Pumas de Salamanca" },
    { src: "assets/galeria/cc9-17.jpg", pie: "Saludo entre rivales" },
    { src: "assets/galeria/cc9-16.jpg", pie: "Amigos del sóftbol" },
    { src: "assets/galeria/cc9-13.jpg", pie: "La familia en el estadio" }
  ],

  /* Publicaciones preparadas con Claude (se suman a las del panel; las del panel mandan).
     Formato igual al del panel. Las fotos van en assets/noticias/. */
  publicaciones: [
    {
      "id": "pumas-una-familia",
      "tipo": "noticia",
      "equipo": "pumas",
      "titulo": "Pumas, una familia: la historia detrás de la octava estrella",
      "bajada": "Migner Acosta, fundador de Pumas de Salamanca y hoy presidente de la Liga de La Ligua, repasa la temporada del campeón de la Copa City 9: un equipo de amigos que tuvo que romperse para volver a nacer, y una historia hecha de migración, rivalidades y una octava estrella.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-23",
      "portada": "assets/noticias/pumas-una-familia-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Escribo estas líneas como fundador de Pumas de Salamanca, no como presidente de la liga. Hay historias que no caben en una pizarra ni en una tabla de posiciones, y la de este equipo es una de ellas."
        },
        {
          "t": "h",
          "x": "Un bate, cinco pelotas y un guante"
        },
        {
          "t": "p",
          "x": "Todo empezó en 2018 con muy poco: un bate marca Easton, cinco pelotas usadas y un guante Tamanaco. Ese era todo el inventario de Pumas de Salamanca. No teníamos uniformes, ni estadio, ni patrocinantes. Teníamos ganas, la nostalgia de nuestra tierra y la certeza de que el sóftbol podía devolvernos un pedazo de lo que habíamos dejado atrás."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-primeros.jpg",
          "pie": "Los primeros Pumas, con la camiseta roja y verde de los inicios"
        },
        {
          "t": "p",
          "x": "Pumas se parece mucho a las familias migrantes que lo fundaron: se separa, se dispersa, cambia de ciudad, pierde a algunos de los suyos y aun así vuelve a reunirse alrededor de la misma mesa. Esta temporada lo demostró. Para ganar la Copa City 9, Pumas primero tuvo que romperse."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-familia-choapa.jpg",
          "pie": "Jugadores, esposas e hijos: Pumas siempre fue una sola familia"
        },
        {
          "t": "h",
          "x": "“¿Tú juegas sóftbol?”"
        },
        {
          "t": "p",
          "x": "Cuando llegué a Salamanca, mi segundo trabajo fue en la notaría de la ciudad. Cada vez que atendía a un cliente y notaba que era extranjero, le hacía la misma pregunta: “¿Tú juegas sóftbol?”. Así, entre trámites, firmas y timbres, fuimos encontrando a los primeros peloteros."
        },
        {
          "t": "p",
          "x": "De esa búsqueda nacieron los fundadores: Jeickson Sangronis, Howard González, mi hermano Ramsés Acosta, Maldoni Rebollo, Sergio González, Johandry Arismendi, hoy en Estados Unidos, excelente pelotero, mejor persona y capitán de los jardines de Pumas, el concejal Franco Cereijo, un chileno que vivió en Venezuela y entiende nuestra pasión como pocos, Víctor Alfonso Andrade y nuestro querido Enderson, que partió en un accidente de tránsito y a quien llevamos siempre con nosotros. Junto a ellos, muchos otros se pusieron la camiseta felina en esos primeros días."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-amigos-primeros.jpg",
          "pie": "Amigos antes que compañeros de equipo"
        },
        {
          "t": "h",
          "x": "¿Por qué Pumas?"
        },
        {
          "t": "p",
          "x": "Mucha gente nos pregunta por qué elegimos el nombre Pumas. Cuando estábamos fundando el equipo buscábamos un nombre que identificara la garra y la pasión por el juego, pero que al mismo tiempo representara algo del país que nos recibe: Chile. El puma es uno de los felinos que representan la zona; de hecho, en la cordillera de Salamanca habitan bastantes pumas."
        },
        {
          "t": "p",
          "x": "La decisión quedó entre dos nombres: el puma y el guanaco, otro animal propio de la zona, cuyo nombre viene del quechua wanaku (en textos antiguos también aparece escrito «huanaco»). Como dato curioso, estuvimos a punto de llamarnos los Guanacos de Salamanca. Al final se impuso la garra felina, y así nacieron los Pumas de Salamanca."
        },
        {
          "t": "h",
          "x": "Un club de amigos"
        },
        {
          "t": "p",
          "x": "Pumas nació como eso: un club de amigos. Éramos los mismos que íbamos a todos los juegos, los mismos que coincidíamos en los cumpleaños de nuestros hijos, los mismos que bajábamos al río en verano y prendíamos el asado los fines de semana. Fuimos los mismos que en la pandemia nos reuníamos a escondidas solo para conversar, y los mismos que soñamos tantas cosas y padecimos tantas otras en la migración forzada venezolana."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-asado.jpg",
          "pie": "Asados, ríos y cumpleaños: así se forjó la familia felina"
        },
        {
          "t": "p",
          "x": "Pero Pumas nunca fue solo venezolano. Por nuestro dugout pasaron peloteros de otras nacionalidades, como los dominicanos Jhonatan y Ricky “el Dominicano”, que fue el MVP de nuestro primer torneo. Hoy ambos viven en Estados Unidos, pero siguen siendo parte de esta historia."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-despues-del-juego.jpg",
          "pie": "Después del juego, siempre juntos"
        },
        {
          "t": "p",
          "x": "Por Pumas pasó mucha gente. Y para entender a este equipo, y las rivalidades que tenemos hoy, hay que saber algo: muchos de los jugadores que hoy nos enfrentan alguna vez vistieron nuestra camiseta."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-amigos.jpg",
          "pie": "Más que un equipo, un grupo de amigos"
        },
        {
          "t": "h",
          "x": "Capítulo aparte: Illapel, el rival de siempre"
        },
        {
          "t": "p",
          "x": "Desde sus inicios, Pumas tuvo un rival. En nuestros tres primeros títulos, el adversario fue Azulejos de Illapel, un gran equipo fundado por personas como Ronnie Girán, hoy en Estados Unidos, Alejandro Bravo, conocido por todos como “el Chivi”, Julio Polanco, Jaime Zamora, Alexi Hernández y John Benítez, entre otros grandes peloteros. A ese Azulejos tuvimos la fortuna de ganarle dos finales, ambas en suelo illapelino. Ahí comenzó la gran rivalidad entre los equipos de Illapel y Pumas de Salamanca."
        },
        {
          "t": "p",
          "x": "Con el tiempo aparecieron nuevos rivales: Cerveceros de Illapel y Astros del Choapa. Después surgió Caciques de Illapel, que reunió más y mejores jugadores. Y cuando iniciamos la travesía en la Liga de La Ligua, todos esos equipos se unieron en uno solo: Bombarderos de Illapel."
        },
        {
          "t": "p",
          "x": "Lo curioso de esta rivalidad es que se escribe con nombres conocidos. Jugadores emblemáticos de Azulejos, Astros y Caciques vistieron en algún momento la camiseta de Pumas: Jhorman Mata, Carlos Lizcano, Daury Pérez, Sergio González, Roberto Cubillán, Ángel Parra, Jhoan Arismendi, Jaime Zamora, el popular “Compa Cheo” y muchos otros. En el diamante somos rivales, pero fuera de él compartimos más historia de la que muchos imaginan."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-fundadores.jpg",
          "pie": "De aquel primer Pumas, cuatro fundadores siguen en el equipo: Ramsés, Maldoni, Howard y Migner. Otros hoy juegan en Caciques o Astros, o viven en Estados Unidos"
        },
        {
          "t": "p",
          "x": "Con Bombarderos hemos librado grandes batallas, con juegos ganados y otros perdidos. En finales nos hemos encontrado dos veces. La primera, Bombarderos nos arrebató el título. La segunda, este 20 de diciembre en La Ligua Park, Pumas le devolvió la moneda."
        },
        {
          "t": "h",
          "x": "Más allá del Choapa"
        },
        {
          "t": "p",
          "x": "Pumas no se quedó en casa. Recorrió la Liga del Choapa y también la Liga de Ovalle, donde salió campeón en su única participación. Ha jugado innumerables cuadrangulares en La Serena, donde dejamos muy buenos amigos: Orientales de La Serena, Los Pandilleros, Cerveceros, Diamondbacks y tantos otros que nos recibieron como en casa."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-choapa-trofeo.jpg",
          "pie": "Pumas en la Liga del Choapa: trofeo, mascota y la camiseta de Venezuela"
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-liga-choapa.jpg",
          "pie": "Jugadores y familias con la bandera de la Liga del Choapa, frente a la Municipalidad de Salamanca"
        },
        {
          "t": "h",
          "x": "Romperse para volver a nacer"
        },
        {
          "t": "p",
          "x": "En la Liga de La Ligua vivimos uno de los momentos más difíciles del club: cinco de nuestros peloteros habituales cambiaron de equipo. Dolió, no lo voy a negar. Pero también nos obligó a reinventarnos, y eso significó buscar jugadores en otras latitudes, en este caso en Santiago."
        },
        {
          "t": "p",
          "x": "Ese primer trabajo de búsqueda lo hicieron nuestros amigos Jorge Aular y Julio Parra, que habían llegado al equipo en el torneo en que Pumas terminó tercero en La Ligua. Aun así, perdimos aquella final ante Bombarderos por la ausencia de jugadores."
        },
        {
          "t": "p",
          "x": "Para seguir compitiendo nos fuimos al prestigioso torneo de la Liga de Cerro Navia. Allí fue clave nuestra figura insigne, Wilmer Borjas, que formaba parte de Pumas desde 2022 y que justo en ese tiempo se había ido a vivir a Santiago. Junto a Jorge Aular y Julio Parra salió a buscar peloteros, y así llegaron Antonio Olivares, Juan Chirinos, Julio Piñeiro, Darío González, Accemed García, Kelvin Boscán y otros. En Cerro Navia logramos un tercer lugar, y lo más importante: volvimos a ser un equipo."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-lineup-final.jpg",
          "pie": "Lineup en mano: el regreso a La Ligua para buscar la corona"
        },
        {
          "t": "h",
          "x": "La temporada de la Copa City 9"
        },
        {
          "t": "p",
          "x": "Con ese grupo renovado regresamos a La Ligua para disputar la primera Copa City 9. La fase regular terminó con siete victorias y dos derrotas, el segundo lugar de la tabla y la ofensiva más productiva del torneo: 113 carreras anotadas y 66 recibidas."
        },
        {
          "t": "p",
          "x": "Hubo tardes para el recuerdo, como el 15 a 5 sobre Bombarderos en la fase regular. También hubo lecciones de humildad: nuestro hermano menor, Máster Pumas, nos ganó 21 a 16, y pocas derrotas se han celebrado tanto en casa."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-choque-manos.jpg",
          "pie": "Cada carrera se celebró como la primera"
        },
        {
          "t": "h",
          "x": "La clave: una defensa de campeón"
        },
        {
          "t": "p",
          "x": "Una de las claves de este título fue la defensa. Durante varios torneos nos faltó una defensiva sólida que nos permitiera dar el salto de calidad, y esta temporada por fin la consolidamos. Parte de esa gran defensa se debe a la llegada de jugadores de la talla de Cristian Toro y David Munares en los jardines, este último además el bate más peligroso de Pumas; de un segunda base como Alexis Colina, y del mejor campocorto que ha tenido Pumas de Salamanca: Daniel Romero. Y eso son palabras mayores, porque por este equipo han pasado muy buenos campocortos. Que Romero sea el mejor de todos dice mucho de su calidad: nos dio la solvencia defensiva que nos venía faltando para conquistar títulos."
        },
        {
          "t": "p",
          "x": "En la postemporada el equipo mostró su mejor versión. En semifinales blanqueamos 9 a 0 a Bravos de La Calera, con 13 ponches de Antonio Olivares. En la gran final vencimos 13 a 5 a Bombarderos de Illapel, con el primer back-to-back-to-back de la historia de la liga, obra de Daniel Romero, David Munares y Antonio Olivares. Daniel Romero se consolidó como el mejor campocorto del campeonato. David Munares llegó para dejar su marca en apenas tres juegos. Wilmer Borjas fue el líder de siempre, y la vieja guardia de Maldoni Rebollo y Howard González sostuvo el alma de este equipo."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-bateria.jpg",
          "pie": "Complicidad hasta el último out"
        },
        {
          "t": "p",
          "x": "Así llegó la octava estrella de Pumas de Salamanca."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-campeones.jpg",
          "pie": "Pumas de Salamanca, campeón de la primera Copa City 9"
        },
        {
          "t": "h",
          "x": "Máster Pumas, el hermano menor"
        },
        {
          "t": "p",
          "x": "Este título también es de nuestro segundo equipo, Máster Pumas. Merecen un reconocimiento especial Argenis Soto, Roger Palmera, Manuel Portillo, Mackenney, Ramón Rodríguez, Johan Quevedo, Carlos Rivero, Carlos Reyes, Moisés Rivero, Jordan Chacón y tantos otros que lo dieron todo por la segunda camiseta de Pumas. Sin ellos, esta familia no estaría completa."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-circulo-espera.jpg",
          "pie": "En el círculo de espera, otra generación felina"
        },
        {
          "t": "h",
          "x": "Gracias a nuestra barra"
        },
        {
          "t": "p",
          "x": "Ningún título se gana solo en el terreno. Un agradecimiento especial a nuestra barra, a nuestras esposas, a nuestros hijos y a todos los que nos acompañaron en cada juego, tanto en las gradas como en las transmisiones en vivo. Cada aplauso, cada mensaje en el chat y cada domingo de viaje junto a nosotros también están en esta estrella."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-barra-esposas.jpg",
          "pie": "Nuestras esposas, el alma de la barra felina"
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-mascota-barra.jpg",
          "pie": "La barra felina, junto a la mascota de Pumas"
        },
        {
          "t": "h",
          "x": "Pumas, una familia"
        },
        {
          "t": "p",
          "x": "Ocho años después de aquel bate Easton, de las cinco pelotas usadas y del guante Tamanaco, Pumas de Salamanca es campeón de la Copa City 9. Pero el título es lo de menos. Lo que de verdad hemos construido es una familia: la de los que están, la de los que se fueron a otros países, la de los que hoy juegan en el equipo rival y la de los que ya no están con nosotros."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-old-municipalidad.jpg",
          "pie": "Del rojo y verde de los inicios al blanco de Los Pumas: distintas camisetas, el mismo corazón"
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-trofeo-grupo.jpg",
          "pie": "La familia felina, con el trofeo de campeón"
        },
        {
          "t": "cita",
          "x": "A cada pelotero que alguna vez se puso esta camiseta: esta estrella también es suya."
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-capitan-trofeo.jpg",
          "pie": "La celebración también fue en pareja"
        },
        {
          "t": "img",
          "id": "assets/noticias/pf-trofeo-en-alto.jpg",
          "pie": "El trofeo en alto, rumbo a casa"
        },
        {
          "t": "p",
          "x": "Pumas, una familia."
        },
        {
          "t": "p",
          "x": "Migner Acosta Yánez, fundador de Pumas de Salamanca"
        },
        {
          "t": "p",
          "x": "Fotografías: @jdfotografias_94 en Instagram y archivo de Pumas de Salamanca."
        }
      ]
    },
    {
      "id": "final-copa-city-9-pumas-campeon",
      "tipo": "noticia",
      "equipo": "pumas",
      "titulo": "¡Pumas reina en la Copa City 9! Tres jonrones al hilo y la octava estrella felina",
      "bajada": "Pumas de Salamanca venció 13-5 a Bombarderos de Illapel en una gran final de alto voltaje en La Ligua Park. Antonio Olivares y David Munares, con dos cuadrangulares cada uno, compartieron el MVP, y el séptimo episodio quedó para la historia con el primer back-to-back-to-back de la liga.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-21",
      "portada": "assets/noticias/final-cc9-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Hay tardes que se escriben con tinta dorada. El domingo 20 de diciembre, bajo el cielo de La Ligua Park, Pumas de Salamanca derrotó 13 carreras por 5 a Bombarderos de Illapel y se coronó campeón de la primera edición de la Copa City 9. Fue una final de alto voltaje, con polémica antes del primer lanzamiento, cuadrangulares de todos los colores y un cierre que ya forma parte de la historia de la liga: tres jonrones consecutivos que sellaron la octava estrella felina."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-equipo-campeon.jpg",
          "pie": "Pumas de Salamanca, campeón de la primera edición de la Copa City 9"
        },
        {
          "t": "h",
          "x": "Dos historias, una sola corona"
        },
        {
          "t": "p",
          "x": "La final enfrentaba mucho más que a dos equipos. De un lado estaba Pumas de Salamanca, una organización que carga con siete títulos en la Liga del Choapa y en la Liga de Ovalle, además de un subcampeonato en La Ligua y un tercer lugar en la Liga de Cerro Navia, en Santiago. Del otro, Bombarderos de Illapel, un conjunto armado con peloteros de Caciques de Illapel, Cerveceros de Illapel y Astros del Choapa, e incluso con varios ex Pumas en su roster."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-bombarderos-lineup.jpg",
          "pie": "Bombarderos de Illapel, formado en la línea antes de la gran final"
        },
        {
          "t": "p",
          "x": "Bombarderos llegaba a su cuarta final con un título en su historial, precisamente el que le ganó a Pumas hace dos torneos, y con dos subcampeonatos en sendas finales perdidas ante Guaros. Había cuentas pendientes y viejos compañeros frente a frente."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-lineup.jpg",
          "pie": "Lineups sobre la mesa: la gran final se pone en marcha en el plato"
        },
        {
          "t": "h",
          "x": "La polémica antes del primer lanzamiento"
        },
        {
          "t": "p",
          "x": "Nada estuvo definido desde el primer episodio. Antes del primer pitcheo reapareció la vieja discusión: unos pedían que en la gran final se lanzara libre, en estilo 3/4; otros, que se mantuviera el picheo de frente, tipo modificado, como se había jugado durante toda la temporada. Al final se impuso la decisión arbitral de respetar el picheo de frente, tal como se lanzó desde el día uno del campeonato."
        },
        {
          "t": "p",
          "x": "La decisión cambió el tablero. Kennedy Infante, lanzador de picheo rápido tipo 3/4, tuvo que dejar la lomita en el mismo primer episodio y pasó a la segunda base, mientras Sergio González cambiaba la intermedia por el montículo."
        },
        {
          "t": "h",
          "x": "Los lineups de la final"
        },
        {
          "t": "p",
          "x": "Pumas de Salamanca: Cristian Toro (CF), Wilmer Borjas (2B), Daniel Romero (SS), David Munares (RF), Antonio Olivares (P), Julio Parra (C), Juan Chirinos (LF), Howard González (3B), Ronaly Vera (1B), Kelvin Boscán (BD) y Darío González (SF). En la banca: Migner Acosta, Jorge Aular, Accemed García, Daniel Carballo y Maldoni Rebollo."
        },
        {
          "t": "p",
          "x": "Bombarderos de Illapel: Pedro Torres (CF), Sergio González (2B y luego P), Ángel Parra (SS), Roberto Cubillán (C), Kennedy Infante (P y luego 2B), Jhorman Mata (LF), Franklin Tovar (RF), Daury Pérez (1B), Pablo Zárate (3B), Alejandro Mirelles (SF) y Jaime Zamora (BD). En la reserva: Alfredo Peres, Jhoan Arismendi, Lermit Quintero y Alexander Morales."
        },
        {
          "t": "h",
          "x": "Munares abre el fuego"
        },
        {
          "t": "p",
          "x": "Tras el sorteo para definir al home club, Pumas salió a batear primero y no perdió tiempo. En la primera entrada, David Munares conectó un cuadrangular de dos carreras para poner el 2 a 0 en la pizarra. Fue su cuarto jonrón en apenas su tercer juego con la camiseta felina, y una advertencia de lo que vendría."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-munares.jpg",
          "pie": "David Munares, MVP compartido de la final: dos jonrones en la tarde más importante del año"
        },
        {
          "t": "p",
          "x": "Bombarderos no logró responder de inmediato. Pumas sumó otras dos rayitas en el segundo episodio y una más en el tercero para estirar la ventaja a 5 a 1, mientras Illapel descontaba de a poco."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-corredor.jpg",
          "pie": "Pumas apretó el acelerador desde el primer episodio"
        },
        {
          "t": "h",
          "x": "Olivares: del bombín a la heroica"
        },
        {
          "t": "p",
          "x": "Antonio Olivares venía de firmar un juego casi perfecto ante Bravos de La Calera en la semifinal, pero esta vez no pudo lanzar como acostumbra y prácticamente se vio obligado a tirar bombín de frente. Aun así, los bateadores de Illapel no encontraron la fórmula para descifrarlo."
        },
        {
          "t": "p",
          "x": "Solo dos batazos rompieron el hechizo: un cuadrangular kilométrico del campocorto Ángel Parra y un jonrón de piernas del experimentado zurdo Jaime Zamora, ex Pumas. Bombarderos llegó a ponerse 7 a 4 tras el quinto episodio y 9 a 5 después del sexto, pero nunca pudo pasar al frente."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-bombarderos-corredor.jpg",
          "pie": "Un corredor de Bombarderos se desliza en la intermedia, con Wilmer Borjas en la defensa"
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-defensa.jpg",
          "pie": "La defensa felina sostuvo la ventaja durante toda la tarde"
        },
        {
          "t": "h",
          "x": "Sergio González toma la pelota"
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-bombarderos-monticulo.jpg",
          "pie": "Reunión en el montículo de Bombarderos: Illapel buscó ajustar sobre la marcha"
        },
        {
          "t": "p",
          "x": "Con Infante fuera, la responsabilidad del montículo cayó en manos de Sergio González, el lanzador con más victorias del campeonato. Durante cinco episodios mantuvo a la artillería felina en siete carreras, y en el sexto Pumas le hizo dos más. Pero el séptimo le tenía preparada una página que nadie en La Ligua había visto."
        },
        {
          "t": "h",
          "x": "Séptimo episodio: ¡back-to-back-to-back!"
        },
        {
          "t": "p",
          "x": "Lo que pasó en el séptimo inning fue simplemente histórico. Tres bateadores de Pumas, tres swings, tres pelotas por encima de la cerca. Sergio González se convirtió en el primer lanzador de la Liga de La Ligua en recibir un back-to-back-to-back: tres cuadrangulares consecutivos en el corazón del lineup felino."
        },
        {
          "t": "lista",
          "items": [
            "Daniel Romero, el estelar campocorto y Todos Estrellas de la liga, abrió la secuencia.",
            "David Munares siguió con su segundo jonrón de la tarde.",
            "Antonio Olivares, el mismo que lanzaba, cerró la tripleta con otro vuelacercas."
          ]
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-tres-jonrones.jpg",
          "pie": "Romero, Munares y Olivares: el primer back-to-back-to-back de la Liga de La Ligua"
        },
        {
          "t": "cita",
          "x": "Tres swings, tres jonrones y una página nueva en la historia de la Liga de La Ligua."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-celebracion.jpg",
          "pie": "Choque de manos en el plato: así se celebraron los batazos felinos"
        },
        {
          "t": "h",
          "x": "13 a 5: la octava estrella"
        },
        {
          "t": "p",
          "x": "Ese séptimo episodio de cuatro carreras dejó la pizarra 13 a 5 y le dio a Pumas de Salamanca, con Antonio Olivares como lanzador ganador y Sergio González como perdedor, la octava estrella de su historia en torneos largos, ante el mismo rival que lo había dejado con las ganas hace dos torneos. Así se bajó el telón de la primera Copa City 9, en el escenario que todos querían ver."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-pizarra.jpg",
          "pie": "La pizarra de la gran final, episodio por episodio"
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-bateria.jpg",
          "pie": "Batería felina: complicidad hasta el último out"
        },
        {
          "t": "h",
          "x": "MVP compartido: Olivares y Munares"
        },
        {
          "t": "p",
          "x": "El premio al jugador más valioso de la final quedó repartido entre dos héroes."
        },
        {
          "t": "lista",
          "items": [
            "Antonio Olivares: dos jonrones, tres carreras impulsadas y siete innings lanzados como lanzador ganador.",
            "David Munares: dos cuadrangulares, el primero para adelantar a Pumas en el marcador y el segundo dentro de la tripleta histórica del séptimo."
          ]
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-mvp.jpg",
          "pie": "Antonio Olivares y David Munares, MVP compartido de la gran final"
        },
        {
          "t": "h",
          "x": "Bombarderos, un rival competitivo"
        },
        {
          "t": "p",
          "x": "Bombarderos de Illapel es un equipo competitivo, que ha sabido mezclar oportunidad con un poco de suerte para llegar a donde llegó. La efusividad de algunos de sus jugadores le ha servido para lograr objetivos, y en otras ocasiones le ha jugado en contra. Esta vez se queda con el segundo lugar, el tercero en los torneos disputados en La Ligua."
        },
        {
          "t": "h",
          "x": "La premiación, en la inauguración"
        },
        {
          "t": "p",
          "x": "Como ocurre en muchas ligas, la premiación de la Copa City 9 se realizará en la inauguración del próximo torneo, si se concretan los acuerdos para organizarlo nuevamente."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-familia.jpg",
          "pie": "La celebración también fue en familia"
        },
        {
          "t": "img",
          "id": "assets/noticias/final-cc9-trofeo.jpg",
          "pie": "La familia felina celebra con el trofeo de campeón"
        },
        {
          "t": "p",
          "x": "Felicitaciones a los campeones Pumas de Salamanca, y un reconocimiento a Bombarderos de Illapel por su tercer segundo lugar en los torneos realizados en La Ligua. Gracias a los equipos, a los árbitros, a las familias y a todos los fanáticos que hicieron de esta primera Copa City 9 una fiesta. ¡El sóftbol se vive en La Ligua!"
        },
        {
          "t": "p",
          "x": "Fotografías: @jdfotografias_94 en Instagram."
        }
      ]
    },
    {
      "id": "editorial-para-jugar-tambien-hay-que-pagar",
      "tipo": "noticia",
      "titulo": "Editorial: Para jugar también hay que pagar",
      "bajada": "Inscribirse en un torneo es dar el nombre, la imagen y la palabra. Un pelotero respetado no solo cumple en el terreno, también cumple con las responsabilidades económicas del equipo: el que no paga deja solo a su manager y pone en riesgo los premios que la liga ofrece a todos.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-19",
      "portada": "assets/noticias/editorial-para-jugar-tambien-hay-que-pagar.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Cada vez que un jugador firma una planilla de inscripción, entrega mucho más que sus datos. Pone su nombre, su imagen, su documento y, sobre todo, su palabra. Con esa firma le dice a su manager, a sus compañeros y a la liga: «cuenten conmigo». Y esa frase, en el sóftbol, no se cumple solo con llegar el domingo con el guante y el bate."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-directiva-sacando-cuentas.jpg",
          "pie": "Una escena que se repite más de lo que debería: la directiva sacando cuentas que no cuadran"
        },
        {
          "t": "h",
          "x": "Lo que no se ve desde las gradas"
        },
        {
          "t": "p",
          "x": "Detrás de cada juego hay cuentas. La inscripción del equipo, el pago de los árbitros, las pelotas, los uniformes. Nada de eso cae del cielo. Un torneo funciona porque cada club cumple, y cada club cumple porque cada uno de sus peloteros pone su parte. Cuando uno solo falla, el engranaje completo empieza a crujir."
        },
        {
          "t": "h",
          "x": "El manager no es un cajero automático"
        },
        {
          "t": "p",
          "x": "Todos conocemos la historia. Cuando hay que jugar, nadie falta. Pero cuando llega el momento de pagar la inscripción, algunos se hacen los oídos sordos. Cuando toca el arbitraje, desaparecen. Cuando hay que comprar pelotas o encargar uniformes, el mensaje queda en «visto». Y al final, quien termina poniendo de su bolsillo, persiguiendo a sus compañeros y dando explicaciones a la liga es siempre el mismo: el manager o el delegado del equipo."
        },
        {
          "t": "p",
          "x": "Eso no es justo. El manager está para dirigir, para armar el lineup, para decidir el cambio de lanzador en el momento justo. No para cargar solo con lo que es responsabilidad de veinte."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-libreta-delegado.jpg",
          "pie": "La libreta del delegado: la que ningún manager debería llenar solo"
        },
        {
          "t": "h",
          "x": "Cuando queda mal uno, quedan mal todos"
        },
        {
          "t": "p",
          "x": "Lo que muchos no ven es el efecto dominó. El jugador que no paga deja mal a su manager. El manager que no puede cumplir deja mal a su equipo. El equipo que debe deja mal al torneo, a la liga y a los demás clubes, que sí hicieron el esfuerzo y pagaron a tiempo. Los árbitros tienen que cobrar, los compromisos de la competición tienen fecha y la confianza que tanto cuesta construir se pierde en un fin de semana."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-efecto-domino.jpg",
          "pie": "El efecto dominó: del jugador a la liga completa"
        },
        {
          "t": "h",
          "x": "Equipo que no paga, equipo que perjudica los premios"
        },
        {
          "t": "p",
          "x": "Hay una consecuencia que pocos tienen en cuenta al momento de atrasarse: los premios. Lo que la liga ofrece a campeones, finalistas y jugadores destacados se financia con el aporte de todos los equipos. Equipo que no paga, equipo que perjudica el pago de esos premios. Y el daño no recae solo en la directiva. Lo sufre el campeón que se ganó su trofeo en el diamante, el jugador más valioso, el líder de bateo y cada pelotero que dio lo mejor durante la temporada y merece ser reconocido como corresponde."
        },
        {
          "t": "h",
          "x": "Una mano tendida que no se puede soltar"
        },
        {
          "t": "p",
          "x": "La Copa City 9 nació con una ambición: crecer. Con la idea de sumar más clubes, ofrecer un mejor espectáculo y una competencia más pareja, la liga dio varias concesiones a los equipos, entre ellas la posibilidad de pagar por partes. Fue una mano tendida para que nadie se quedara afuera por un tema económico."
        },
        {
          "t": "p",
          "x": "Lamentablemente, algunos equipos se atrasaron en sus pagos, y ese atraso perjudica notoriamente a la competición. Al día de hoy, sábado 19 de diciembre, la liga sigue a la espera de pagos pendientes para poder cumplir con los premios de la jornada final de mañana, domingo 20 de diciembre. No es la manera en que queremos cerrar una temporada que ha sido histórica dentro del terreno de juego."
        },
        {
          "t": "p",
          "x": "La flexibilidad solo funciona cuando hay compromiso. Si cada club honra lo que acordó, la Copa podrá seguir creciendo con las mismas facilidades. Si no, obliga a repensarlas, y terminan pagando también los que siempre cumplieron."
        },
        {
          "t": "h",
          "x": "Qué es ser un pelotero caballo"
        },
        {
          "t": "p",
          "x": "Un pelotero caballo, un pelotero respetado, es aquel que no solo destaca en el terreno por sus números, por ser un buen fildeador o un bateador importante. También es el que cumple con sus responsabilidades económicas con el equipo, con su manager y con el torneo. Un caballero dentro y fuera del campo. En concreto:"
        },
        {
          "t": "lista",
          "items": [
            "Pagar la inscripción a tiempo, sin que el manager tenga que perseguirte.",
            "Aportar tu parte del arbitraje en cada jornada.",
            "Colaborar con las pelotas y el uniforme del equipo.",
            "Si tienes un problema, avisarlo con tiempo en lugar de desaparecer.",
            "Tratar al manager y al delegado como compañeros, no como cobradores."
          ]
        },
        {
          "t": "cita",
          "x": "Ser un caballero dentro y fuera del campo no es solo jugar bien: es cumplir con tu palabra, también cuando hay que poner la mano en el bolsillo."
        },
        {
          "t": "h",
          "x": "Antes de firmar, piénsalo"
        },
        {
          "t": "p",
          "x": "Lo ideal es que cada pelotero tenga esto bien claro antes de asumir el compromiso de jugar en un equipo. Si sabes que no vas a poder pagar, conversa con tu manager desde el principio. Cuando hay honestidad, casi siempre aparece una solución. Lo que daña de verdad es el silencio."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-una-sola-cadena.jpg",
          "pie": "Diez equipos, una sola cadena: cumplir es cosa de todos"
        },
        {
          "t": "p",
          "x": "Las cuentas claras conservan la amistad, y también los torneos. La Copa City 9 se construyó con el esfuerzo de muchos, y merece que cada uno de sus protagonistas esté a la altura, en el diamante y fuera de él."
        },
        {
          "t": "p",
          "x": "Porque, al final del día, para jugar también hay que pagar."
        },
        {
          "t": "p",
          "x": "Migner Acosta Yánez, presidente de la Liga de La Ligua"
        }
      ]
    },
    {
      "id": "jornada-final-en-vivo-youtube",
      "tipo": "noticia",
      "titulo": "La jornada final de la Copa City 9, en vivo por YouTube en el canal Migner En Todo",
      "bajada": "Los tres juegos del domingo 20 de diciembre se transmiten en directo por youtube.com/@MignerEnTodo: el 3er lugar a las 11:00 AM, la gran final Pumas vs. Bombarderos a la 1:00 PM y la final de Consolación a las 3:00 PM.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-18",
      "portada": "assets/noticias/jornada-final-youtube.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Nadie se queda sin ver la definición de la Copa City 9. La jornada final de este domingo 20 de diciembre en el Estadio La Ligua Park se transmitirá en vivo, de principio a fin, por el canal de YouTube Migner En Todo (@MignerEnTodo). Los tres juegos del día irán en directo, desde el primer lanzamiento de las 11:00 AM hasta el último out de la tarde."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-youtube-flyer-jornada.jpg",
          "pie": "La jornada final del domingo 20 de diciembre, en vivo por YouTube"
        },
        {
          "t": "h",
          "x": "Los tres juegos de la transmisión"
        },
        {
          "t": "lista",
          "items": [
            "11:00 AM · Juego por el 3er lugar: Blessed Barber vs. Bravos de La Calera",
            "1:00 PM · Gran final del Campeonato: Pumas de Salamanca vs. Bombarderos de Illapel",
            "3:00 PM · Final de la Copa de Consolación: Pandas de Quillota vs. Guaros de San Felipe"
          ]
        },
        {
          "t": "h",
          "x": "Cómo ver la transmisión"
        },
        {
          "t": "lista",
          "items": [
            "Canal: Migner En Todo",
            "Identificador: @MignerEnTodo",
            "Enlace: youtube.com/@MignerEnTodo",
            "Pestaña: En vivo",
            "Desde las 11:00 AM del domingo 20 de diciembre"
          ]
        },
        {
          "t": "p",
          "x": "Basta con buscar «Migner En Todo» en YouTube o escribir youtube.com/@MignerEnTodo en el navegador, entrar a la pestaña En vivo y esperar la señal. Te recomendamos suscribirte y activar la campanita para recibir el aviso apenas comience cada juego. Si te pierdes alguno, la transmisión queda guardada en el canal para verla de nuevo."
        },
        {
          "t": "h",
          "x": "Una casa conocida para el sóftbol de La Ligua"
        },
        {
          "t": "p",
          "x": "El canal acompaña a la liga desde el primer día. En su pestaña En vivo están la transmisión de la Jornada 1 de la Copa City 9, Máster Pumas vs. Atléticos, que ya supera las 300 reproducciones, y los juegos del Cuadrangular de Sóftbol en La Ligua, como Guaros vs. Máster Pumas y Pandas vs. Máster Pumas. Ahora le toca cerrar la temporada con la jornada más importante del año."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-youtube-flyer-gran-final.jpg",
          "pie": "Pumas de Salamanca y Bombarderos de Illapel, por la corona de la Copa City 9"
        },
        {
          "t": "h",
          "x": "La gran final, en directo a la 1:00 PM"
        },
        {
          "t": "p",
          "x": "El plato fuerte llega a la 1:00 PM. Pumas de Salamanca, la ofensiva más productiva de la Copa, se mide con Bombarderos de Illapel, el equipo de la defensa sólida que eliminó al líder Blessed Barber en la semifinal. Es la revancha de la final de hace dos torneos, cuando Illapel barrió a Pumas en una serie al mejor de tres. Por la corona de la Copa City 9, y en vivo para todo Chile."
        },
        {
          "t": "h",
          "x": "Participa desde tu casa"
        },
        {
          "t": "p",
          "x": "Escribe en el chat de la transmisión, manda saludos a tu equipo y comparte el enlace con tu familia y amigos. La pestaña Comunidad del canal también está abierta para que los fanáticos publiquen sus fotos y comentarios de la jornada."
        },
        {
          "t": "p",
          "x": "¡El sóftbol se vive en La Ligua, y este domingo también en YouTube!"
        }
      ]
    },
    {
      "id": "jornada-final-20-diciembre",
      "tipo": "noticia",
      "titulo": "Jornada final de la Copa City 9: horarios y todo lo que hay que saber del domingo 20 de diciembre",
      "bajada": "Tres juegos y tres trofeos en La Ligua Park: Blessed Barber vs. Bravos por el tercer lugar a las 11:00 AM, la gran final entre Pumas de Salamanca y Bombarderos de Illapel a la 1:00 PM, y Pandas vs. Guaros por la Copa de Consolación a las 3:00 PM.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-14",
      "portada": "assets/noticias/jornada-final-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Llegó el día. Después de 45 juegos de fase regular y una intensa jornada de semifinales, la primera edición de la Copa City 9 se define el domingo 20 de diciembre en el Estadio La Ligua Park. Tres juegos, tres trofeos y una sola jornada para coronar a los mejores de la Copa de las 9 ciudades."
        },
        {
          "t": "img",
          "id": "assets/noticias/final-flyer-jornada.jpg",
          "pie": "El programa de la jornada final del domingo 20 de diciembre"
        },
        {
          "t": "h",
          "x": "El programa"
        },
        {
          "t": "lista",
          "items": [
            "11:00 AM · Juego por el 3er lugar: Blessed Barber vs. Bravos de La Calera",
            "1:00 PM · Gran final del Campeonato: Pumas de Salamanca vs. Bombarderos de Illapel",
            "3:00 PM · Final de la Copa de Consolación: Pandas de Quillota vs. Guaros de San Felipe"
          ]
        },
        {
          "t": "h",
          "x": "11:00 AM · Juego por el 3er lugar: Blessed Barber vs. Bravos de La Calera"
        },
        {
          "t": "img",
          "id": "assets/noticias/final-flyer-3er-lugar.jpg",
          "pie": "Juego 1: Blessed Barber contra Bravos de La Calera, a las 11:00 AM"
        },
        {
          "t": "p",
          "x": "La jornada abre con dos equipos que merecían estar más arriba. Blessed Barber fue el líder de la fase regular, con 24 puntos y la defensa menos batida del torneo, pero cayó 10 a 4 ante Bombarderos en la semifinal. Bravos de La Calera terminó tercero con el cañón de Carlos Javier, líder de impulsadas de la Copa, pero se encontró en la semifinal con el brazo de Antonio Olivares. Ninguno de los dos querrá irse a casa sin un trofeo: el tercer lugar también se celebra."
        },
        {
          "t": "img",
          "id": "assets/galeria/cc9-12.jpg",
          "pie": "Blessed Barber y Pumas, rivales durante la temporada"
        },
        {
          "t": "h",
          "x": "1:00 PM · La gran final: Pumas de Salamanca vs. Bombarderos de Illapel"
        },
        {
          "t": "img",
          "id": "assets/noticias/final-flyer-gran-final.jpg",
          "pie": "Juego 2: la gran final entre Pumas de Salamanca y Bombarderos de Illapel, a la 1:00 PM"
        },
        {
          "t": "p",
          "x": "El plato fuerte. Pumas de Salamanca llega tras blanquear 9 a 0 a Bravos con una actuación histórica de Antonio Olivares, 13 ponches desde la lomita. Bombarderos de Illapel viene de despachar 10 a 4 a Blessed Barber con Kennedy Infante como figura. Es la revancha de la final de hace dos torneos, cuando Illapel barrió a Pumas en una serie al mejor de tres."
        },
        {
          "t": "p",
          "x": "Se enfrentan dos estilos: la mejor ofensiva de la Copa, la de Pumas, con 113 carreras en la fase regular, contra la sólida defensa de Bombarderos, que además cuenta con Roberto Cubillán al bate y Sergio González, el lanzador con más victorias del torneo. Y con un condimento especial: varios jugadores de Bombarderos vistieron alguna vez la camiseta de Pumas. Si gana Illapel, suma su segundo título; si gana Pumas, celebra el octavo de su historia."
        },
        {
          "t": "h",
          "x": "3:00 PM · Final de la Copa de Consolación: Pandas de Quillota vs. Guaros de San Felipe"
        },
        {
          "t": "img",
          "id": "assets/noticias/final-flyer-consolacion.jpg",
          "pie": "Juego 3: Pandas de Quillota contra Guaros de San Felipe, a las 3:00 PM"
        },
        {
          "t": "p",
          "x": "La jornada cierra con la final de la Copa de Consolación. Pandas de Quillota llega con Alfonso Burgos, el jugador más valioso de la temporada y líder de hits del torneo. Enfrente estará el doble campeón Guaros de San Felipe, que anotó 112 carreras en la fase regular, la segunda ofensiva más productiva de la Copa. Poder contra poder para despedir la temporada."
        },
        {
          "t": "h",
          "x": "Una fiesta para toda la familia"
        },
        {
          "t": "img",
          "id": "assets/galeria/cc9-13.jpg",
          "pie": "La familia, siempre presente en La Ligua Park"
        },
        {
          "t": "p",
          "x": "La Copa City 9 nació para que locales y extranjeros compartan el diamante cada domingo, y la jornada final es la mejor oportunidad para vivirlo. Trae a tu familia, lleva los colores de tu equipo y acompaña a los ocho finalistas en el cierre de la primera edición de la Copa de las 9 ciudades."
        },
        {
          "t": "h",
          "x": "Cómo vivir la jornada"
        },
        {
          "t": "lista",
          "items": [
            "📍 Estadio La Ligua Park",
            "📅 Domingo 20 de diciembre, desde las 11:00 AM",
            "📺 En vivo por @ligadelaligua y @mignerentodo",
            "📊 Resultados al momento en copa-city-9.vercel.app"
          ]
        },
        {
          "t": "p",
          "x": "¡Te esperamos! Uno de ellos levantará la primera Copa City 9."
        }
      ]
    },
    {
      "id": "juego-de-estrellas-2026-suspendido",
      "tipo": "noticia",
      "titulo": "Suspendido el Juego de Estrellas 2026 de la Copa City 9",
      "bajada": "La jornada de este domingo 13 de diciembre en La Ligua Park queda suspendida por la poca confirmación de peloteros y el pronóstico de lluvia. La nueva fecha está por confirmar.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-12",
      "portada": "assets/noticias/je2026-suspendido.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "La Liga de La Ligua informa que la jornada del Juego de Estrellas 2026, programada para mañana domingo 13 de diciembre en el Estadio La Ligua Park, queda suspendida. La suspensión alcanza a todas las actividades del día: las competencias de habilidad de las 10:00 AM (velocidad, receptores y Jonrón Derby), el Juego de Estrellas entre Cordilleranos y Costaneros y el Juego de Bienvenida entre Padres y Piratas."
        },
        {
          "t": "h",
          "x": "Por qué se suspende"
        },
        {
          "t": "p",
          "x": "La decisión obedece a la poca confirmación de peloteros convocados, sumada al estado del clima: hay pronóstico de lluvia para mañana."
        },
        {
          "t": "h",
          "x": "Nueva fecha por confirmar"
        },
        {
          "t": "p",
          "x": "La nueva fecha se informará por las redes de la liga (@ligadesoftbol_laligua) y en esta página. La convocatoria oficial de 41 jugadores sigue publicada en la sección Noticias."
        },
        {
          "t": "p",
          "x": "Agradecemos a los peloteros, delegados y fanáticos por su comprensión."
        }
      ]
    },
    {
      "id": "convocatoria-juego-de-estrellas-2026",
      "tipo": "noticia",
      "titulo": "Convocatoria oficial del Juego de Estrellas 2026: 41 estrellas para Cordilleranos y Costaneros",
      "bajada": "El domingo 13 de diciembre, La Ligua Park recibe a 19 Cordilleranos y 22 Costaneros. Competencias desde las 10:00 AM, Juego de Estrellas a la 1:30 PM y Padres vs. Piratas a las 3:30 PM. Atentos al pronóstico de lluvia.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-11",
      "portada": "assets/noticias/je2026-convocatoria-portada.jpg",
      "bloques": [
        {"t": "cita", "x": "Actualización 12 de diciembre: la jornada del domingo 13 de diciembre fue suspendida por la poca confirmación de peloteros y el pronóstico de lluvia. La nueva fecha está por confirmar."},
        {
          "t": "cita",
          "x": "Atención: hay pronóstico de lluvia para el fin de semana. Si el clima no lo permite, la jornada del domingo podría aplazarse. Cualquier cambio se informará por las redes de la liga."
        },
        {
          "t": "p",
          "x": "La Liga de La Ligua da a conocer la convocatoria oficial del Juego de Estrellas 2026 de la Copa City 9. Son 41 jugadores, 19 Cordilleranos y 22 Costaneros, con representantes de los nueve clubes que terminaron el campeonato. El encuentro se jugará este domingo 13 de diciembre en el Estadio La Ligua Park, dentro de una jornada completa que comienza a las 10 de la mañana."
        },
        {
          "t": "h",
          "x": "El programa del domingo"
        },
        {
          "t": "lista",
          "items": [
            "10:00 AM · Competencias de habilidad: velocidad, receptores y Jonrón Derby",
            "1:30 PM · Juego de Estrellas: Cordilleranos vs. Costaneros",
            "3:30 PM · Juego de Bienvenida: Padres vs. Piratas"
          ]
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-programa-domingo.jpg",
          "pie": "El programa del domingo 13 de diciembre en La Ligua Park."
        },
        {
          "t": "p",
          "x": "El Juego de Bienvenida presenta a dos equipos que se suman a la segunda edición de la Copa City 9: los Padres de Puchuncaví y los Piratas de La Calera."
        },
        {
          "t": "h",
          "x": "Cordilleranos: 19 convocados"
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-convocatoria-cordilleranos.jpg",
          "pie": "Los 19 Cordilleranos del Juego de Estrellas 2026."
        },
        {
          "t": "lista",
          "items": [
            "Pumas de Salamanca (6): Maldoni Rebollo, Julio Parra, Daniel Romero, Cristian Toro, Accemed García, Howard González",
            "Guaros de San Felipe (6): Anthony Freitez, Roberto Echemendia, Pedro Leal, Juan Romero, Gilbert Hernández, Willer Ochoa",
            "Bombarderos de Illapel (5): Roberto Cubillán, Sergio González, Ángel Parra, Alejandro Mirelles, Pedro Torres",
            "Máster Pumas (2): Johan Quevedo, Argenis Soto"
          ]
        },
        {
          "t": "h",
          "x": "Costaneros: 22 convocados"
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-convocatoria-costaneros.jpg",
          "pie": "Los 22 Costaneros del Juego de Estrellas 2026."
        },
        {
          "t": "lista",
          "items": [
            "Pandas de Quillota (6): José Rojas, Alfonso Burgos, Edwin Romero, José León, Simón Velásquez, Julio Romero",
            "Blessed Barber's (5): Wilmer Urbina, Maikol Matheus, Ender Huz, Ángel Azuaje, Robert Peraza",
            "Bravos de La Calera (4): Carlos Gabriel, Daniel Castillo, Carlos Javier, Jhon Aljuria",
            "Litoral Maitencillo (4): Yosleiker Saavedra, Marcos Gonzales, Orlando Zarón, Javier Heredia",
            "Atléticos del Caribe (3): Eliecer Cordero, Pedro Rojas, Wilson Terán"
          ]
        },
        {
          "t": "h",
          "x": "Cómo se armó la convocatoria"
        },
        {
          "t": "p",
          "x": "La convocatoria amplía la primera lista de 28 elegidos. Se mantuvieron los jugadores de esa nómina y se sumaron los mejores OPS (porcentaje de embasado más slugging) de la fase regular completa, con al menos 10 veces al bate. Cada club tiene un mínimo de 2 y un máximo de 6 convocados. La Directiva incorporó además a Robert Peraza (Blessed Barber's) y Javier Heredia (Litoral Maitencillo). Los Andes no participa, por estar excluido del campeonato."
        },
        {
          "t": "lista",
          "items": [
            "📍 Estadio La Ligua Park",
            "📅 Domingo 13 de diciembre, desde las 10:00 AM",
            "🌧️ Sujeto a las condiciones del clima",
            "📺 En vivo por @ligadesoftbol_laligua y @mignerentodo"
          ]
        },
        {
          "t": "p",
          "x": "¡Felicitaciones a los convocados! Los esperamos el domingo con la familia para cerrar la temporada a lo grande."
        }
      ]
    },
    {
      "id": "juego-de-estrellas-2026-programa",
      "tipo": "noticia",
      "titulo": "Juego de Estrellas 2026: programa, competencias y reglas de la gran fiesta de la Copa City 9",
      "bajada": "El domingo 13 de diciembre, La Ligua Park vive una jornada completa: velocidad, receptores, Jonrón Derby, Cordilleranos vs. Costaneros y el Juego de Bienvenida entre Padres y Piratas.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-07",
      "portada": "assets/noticias/je2026-portada.jpg",
      "bloques": [
        {"t": "cita", "x": "Actualización 12 de diciembre: la jornada del domingo 13 de diciembre fue suspendida por la poca confirmación de peloteros y el pronóstico de lluvia. La nueva fecha está por confirmar."},
        {"t": "cita", "x": "Actualización 11 de diciembre: el Juego de Estrellas se juega a la 1:30 PM. Ya está publicada la convocatoria oficial con los 41 jugadores. Hay pronóstico de lluvia y la jornada podría aplazarse."},
        {
          "t": "p",
          "x": "La Copa City 9 cierra su primera temporada con una fiesta. El domingo 13 de diciembre, desde las 10 de la mañana, el Estadio La Ligua Park recibe el Juego de Estrellas 2026: una jornada completa con tres competencias de habilidad, el duelo entre Cordilleranos y Costaneros y la presentación de los primeros equipos de la segunda edición."
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-brochure-1-portada.jpg",
          "pie": "Juego de Estrellas 2026 de la Copa City 9"
        },
        {
          "t": "h",
          "x": "El programa"
        },
        {
          "t": "lista",
          "items": [
            "10:00 AM · Competencia de velocidad",
            "10:00 AM · Competencia de receptores",
            "11:00 AM · Jonrón Derby",
            "1:30 PM · Juego de Estrellas: Cordilleranos vs. Costaneros",
            "3:30 PM · Juego de Bienvenida: Padres vs. Piratas"
          ]
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-brochure-2-programa.jpg",
          "pie": "El programa del domingo 13 de diciembre"
        },
        {
          "t": "h",
          "x": "Competencia de velocidad"
        },
        {
          "t": "p",
          "x": "El corredor sale desde el home y recorre las cuatro bases contra el reloj. Los dos mejores tiempos pasan a la final, y gana quien complete la vuelta en el menor tiempo."
        },
        {
          "t": "h",
          "x": "Competencia de receptores"
        },
        {
          "t": "p",
          "x": "El cátcher, en su posición habitual, recibe el lanzamiento del pitcher, se para y tira a la segunda base, donde estará un caucho (neumático). Si la pelota pega en el caucho suma un punto; si pasa por dentro, suma dos. Gana quien acumule más puntos."
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-brochure-3-habilidades.jpg",
          "pie": "Las reglas de velocidad y receptores"
        },
        {
          "t": "h",
          "x": "Jonrón Derby"
        },
        {
          "t": "p",
          "x": "Participan los líderes en cuadrangulares, con un pelotero por equipo. En la ronda inicial, cada bateador tiene 7 outs y al final se cuentan sus jonrones válidos. Los dos con más jonrones pasan a la final, que se juega contra el reloj: cada finalista tendrá 3 minutos para conectar la mayor cantidad de cuadrangulares. Gana el que conecte más."
        },
        {
          "t": "p",
          "x": "La liga entrega un trofeo al campeón del Derby. Como es tradición en La Ligua, los participantes pueden acordar entre ellos una inscripción de $10.000 por jugador, y el ganador se lleva todo. Es decisión de los jugadores: la liga ofrece el espectáculo y el trofeo."
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-brochure-4-derby.jpg",
          "pie": "El formato del Jonrón Derby"
        },
        {
          "t": "h",
          "x": "Juego de Estrellas: Cordilleranos vs. Costaneros"
        },
        {
          "t": "p",
          "x": "A la 1:30 de la tarde, los mejores de la Copa se dividen en dos selecciones. Los Cordilleranos (19 convocados) reúnen a Pumas de Salamanca, Máster Pumas, Bombarderos de Illapel y Guaros de San Felipe. Los Costaneros (22), a Atléticos del Caribe, Blessed Barber's, Litoral Maitencillo, Pandas de Quillota y Bravos de La Calera. La nómina completa está en la convocatoria oficial."
        },
        {
          "t": "h",
          "x": "Juego de Bienvenida: Padres vs. Piratas"
        },
        {
          "t": "p",
          "x": "La jornada cierra a las 3:30 de la tarde con la presentación de dos equipos que debutarán en la segunda edición de la Copa City 9: Los Padres de Puchuncaví y los Piratas de La Calera."
        },
        {
          "t": "img",
          "id": "assets/noticias/je2026-brochure-5-juegos.jpg",
          "pie": "Los juegos del día"
        },
        {
          "t": "h",
          "x": "Para todos los equipos"
        },
        {
          "t": "p",
          "x": "La idea es que cada club tenga representantes en las competencias. Los equipos que deseen participar pueden inscribir a un jugador por prueba con la directiva de la liga."
        },
        {
          "t": "lista",
          "items": [
            "📍 Estadio La Ligua Park",
            "📅 Domingo 13 de diciembre, desde las 10:00 AM",
            "📺 En vivo por @ligadelaligua y @mignerentodo",
            "🤝 Patrocinante oficial: D&D Ingenieros Ltda."
          ]
        },
        {
          "t": "p",
          "x": "¡Lleva a tu familia! La fiesta del softbol cierra la temporada."
        }
      ]
    },
    {
      "id": "habemus-final-pumas-bombarderos",
      "tipo": "noticia",
      "titulo": "¡Habemus final! Pumas y Bombarderos, la revancha por la corona de la Copa City 9",
      "bajada": "Pumas de Salamanca blanqueó 9 a 0 a Bravos de La Calera de la mano de Antonio Olivares, y Bombarderos de Illapel venció 10 a 4 a Blessed Barber con Kennedy Infante en la lomita. El domingo 20 de diciembre se define el primer campeón de la Copa de las 9 ciudades. En la Consolación, Pandas de Quillota se mide con Guaros de San Felipe.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-07",
      "portada": "assets/noticias/final-pumas-bombarderos-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "El domingo 6 de diciembre, el Estadio La Ligua Park vivió una jornada de semifinales a la altura de lo que estaba en juego. Cuatro juegos, ocho equipos y cuatro boletos a las finales. Cuando cayó la tarde, el cuadro estaba completo: Pumas de Salamanca y Bombarderos de Illapel jugarán por la Copa City 9, y Pandas de Quillota y Guaros de San Felipe, por la Copa de Consolación."
        },
        {
          "t": "h",
          "x": "Antonio Olivares, un brazo para la historia"
        },
        {
          "t": "p",
          "x": "La jornada abrió con una actuación que se recordará por mucho tiempo. Antonio Olivares se echó el equipo a los hombros y, desde la lomita, dominó a la ofensiva de Bravos de La Calera con 13 ponches. Sin espacio para reaccionar, los caleranos no pudieron anotar, y Pumas de Salamanca se impuso 9 carreras por 0. Olivares, lanzador y figura del encuentro, fue elegido el jugador más valioso, y Pumas selló su pase a la gran final."
        },
        {
          "t": "h",
          "x": "Kennedy Infante y la solidez de Illapel"
        },
        {
          "t": "p",
          "x": "A segunda hora, Bombarderos de Illapel enfrentó a Blessed Barber, el líder de la fase regular, y lo despachó 10 carreras por 4. El lanzador Kennedy Infante fue el MVP del encuentro y confirmó el gran momento que vive: también había sido el MVP en la jornada que le dio a Illapel el boleto a la semifinal."
        },
        {
          "t": "h",
          "x": "Dos historias que se cruzan otra vez"
        },
        {
          "t": "p",
          "x": "Esta final tiene sabor a revancha. Hace dos torneos, Pumas y Bombarderos ya se vieron las caras por un título, en una serie al mejor de tres. Aquella vez Illapel barrió a Pumas, ganando sus dos juegos por nocaut, y se llevó el único campeonato de su vitrina."
        },
        {
          "t": "p",
          "x": "Desde entonces, Bombarderos se convirtió en un habitual de las finales. Con esta, llega a su cuarta final. En las anteriores sumó un campeonato y dos subcampeonatos, ambos ante Guaros de San Felipe."
        },
        {
          "t": "p",
          "x": "Pumas de Salamanca, por su parte, llega a su segunda final en tres torneos en La Ligua, donde ya tiene un tercer lugar y un subcampeonato. Es el equipo emblema del softbol del Choapa, con seis campeonatos en la Liga del Choapa y uno en la Liga de Ovalle, más el tercer lugar en la Liga de Cerro Navia. Esa aventura en Santiago lo obligó a reinventarse: al quedar con pocos jugadores, armó un plantel que mezcla peloteros de Salamanca y de la capital."
        },
        {
          "t": "h",
          "x": "Ex Pumas en la vereda del frente"
        },
        {
          "t": "p",
          "x": "La final tiene otro ingrediente especial. Bombarderos reúne en su plantel a varios jugadores que alguna vez vistieron la camiseta de Pumas: Jhorman Mata, Sergio González, Ángel Parra, Jaime Zamora, Carlos Lizcano, Joan Arismendi y Roberto Cubillán. El domingo 20 se verán las caras con sus antiguos compañeros."
        },
        {
          "t": "h",
          "x": "Cara a cara: defensa contra ofensiva"
        },
        {
          "t": "p",
          "x": "Todo indica que será una final muy pareja, porque se enfrentan dos estilos distintos."
        },
        {
          "t": "lista",
          "items": [
            "Bombarderos de Illapel: un equipo que casi no comete errores. Su fortaleza está en una gran defensiva, con jugadores capaces de cambiar el resultado de un juego. Al bate, el líder es Roberto Cubillán, que terminó la fase regular con .650, y en la lomita manda Sergio González, el lanzador con más victorias del torneo, con 6.",
            "Pumas de Salamanca: la ofensiva más productiva de la Copa, con 113 carreras en la fase regular, la mayor cantidad del torneo. Sus líderes son Wilmer Borjas, Antonio Olivares y Howard González. En el plantel también está la vieja guardia, los que llevan ocho años en la organización: Maldoni Rebollo, Howard González y Migner Acosta."
          ]
        },
        {
          "t": "h",
          "x": "¿Segundo título o el octavo?"
        },
        {
          "t": "p",
          "x": "La pregunta es simple. Si gana Bombarderos, sumará el segundo trofeo a su vitrina. Si gana Pumas, celebrará el octavo título de su historia. La respuesta, el domingo 20 de diciembre."
        },
        {
          "t": "h",
          "x": "Copa de Consolación: Pandas vs. Guaros"
        },
        {
          "t": "p",
          "x": "La lucha por el segundo trofeo de la temporada también tiene finalistas. Pandas de Quillota derrotó a Atléticos del Caribe, y a última hora el doble campeón Guaros de San Felipe venció a Litoral Maitencillo. El 20 de diciembre, Pandas y Guaros se juegan la Copa de Consolación."
        },
        {
          "t": "h",
          "x": "La cita"
        },
        {
          "t": "lista",
          "items": [
            "📅 Domingo 20 de diciembre: 3er lugar a las 11:00 AM (Blessed Barber vs. Bravos), gran final a la 1:00 PM y Consolación a las 3:00 PM",
            "📍 Estadio La Ligua Park",
            "🏆 Final de la Copa City 9: Pumas de Salamanca vs. Bombarderos de Illapel",
            "🥈 Final de la Copa de Consolación: Pandas de Quillota vs. Guaros de San Felipe",
            "📺 En vivo por @ligadelaligua y @mignerentodo"
          ]
        },
        {
          "t": "p",
          "x": "¡No te lo pierdas!"
        }
      ]
    },
    {
      "id": "resumen-jornada-13",
      "tipo": "juego",
      "titulo": "Resumen de la Jornada 13: ¡Bombarderos a la semifinal!",
      "bajada": "Illapel venció 16 a 4 a Litoral Maitencillo y completa el cuadro: Pumas, Blessed Barber, Bravos y Bombarderos van por la Copa City 9.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-29",
      "portada": "assets/noticias/bombarderos-semifinal-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Así se vivió la Jornada 13 de la Copa City 9, jugada el domingo 29 de noviembre en el Estadio La Ligua Park. Este resumen reúne los titulares y resultados que acompañaron la portada de la página durante esa semana."
        }
      ]
    },
    {
      "id": "ed2-panorama-quien-se-anota",
      "tipo": "noticia",
      "titulo": "¿Quién se anota? Así se arma la segunda edición de la Copa City 9",
      "bajada": "Ocho clubes ya figuran en la lista preliminar, otros se reestructuran, Atléticos del Caribe se niega a bajar los brazos y cuatro nuevos nombres preguntan por un cupo. La \"Copa de las 9 ciudades\" vuelve el domingo 10 de enero, y todavía hay espacio para quien quiera vivirla.",
      "autor": "Migner Acosta",
      "fecha": "2026-12-03",
      "portada": "assets/noticias/ed2-panorama-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "La primera edición todavía no termina y la segunda ya está en marcha. Mientras las semifinales definen al primer campeón de la Copa City 9, en la directiva de la Liga de La Ligua suena el teléfono: clubes que quieren volver, otros que se reorganizan y nuevos nombres que preguntan cómo sumarse. Este es el panorama a poco más de un mes del primer lanzamiento."
        },
        {
          "t": "h",
          "x": "🟢 La lista preliminar: ocho que ya dicen presente"
        },
        {
          "t": "p",
          "x": "Estos son los conjuntos que hoy aparecen en la lista preliminar para la segunda edición:"
        },
        {
          "t": "lista",
          "items": [
            "Pumas de Salamanca",
            "Blessed Barber (La Ligua)",
            "Bombarderos de Illapel",
            "Guaros de San Felipe",
            "Piratas de La Calera",
            "Pandas de Quillota",
            "Bravos de La Calera",
            "Vikingos de La Ligua"
          ]
        },
        {
          "t": "p",
          "x": "La base es sólida. Están tres de los cuatro semifinalistas de esta temporada, el poder ofensivo de Guaros y los Pandas que pelearon hasta el último domingo. A ellos se suman dos caras nuevas: los Piratas de La Calera, que llegan con jugadores de toda la Quinta Región, y los históricos Vikingos, que le darán a La Ligua un segundo representante en su propio estadio."
        },
        {
          "t": "h",
          "x": "🔴 En proceso de reestructuración"
        },
        {
          "t": "p",
          "x": "Máster Pumas, Los Andes y Litoral Maitencillo atraviesan un proceso de reorganización. Son clubes que le dieron vida a la primera edición y que hoy evalúan cómo llegar a la próxima. La puerta de la Copa City 9 sigue abierta para ellos, y ojalá vuelvan a estar en el diamante de La Ligua Park."
        },
        {
          "t": "h",
          "x": "🟠 Los que se niegan a morir"
        },
        {
          "t": "p",
          "x": "Atléticos del Caribe no baja los brazos. El club local, que juega en casa cada domingo, sigue buscando la forma de estar en la segunda edición. Los equipos que se niegan a desaparecer son los que le dan alma a un torneo, y la fanaticada de La Ligua lo sabe."
        },
        {
          "t": "h",
          "x": "🟣 Los que tocan la puerta"
        },
        {
          "t": "p",
          "x": "El interés crece. Azulejos, Criollos, Marabinos y Leones ya preguntaron por los requisitos para participar. Si se concreta, la Copa sumaría nuevas rivalidades, nuevas figuras y más ciudades en el mapa del softbol de la zona central."
        },
        {
          "t": "h",
          "x": "Lo que está en juego"
        },
        {
          "t": "p",
          "x": "La segunda edición se jugará de enero a fines de abril, con premios en efectivo:"
        },
        {
          "t": "lista",
          "items": [
            "Campeón: $1.200.000",
            "Subcampeón: $600.000",
            "Tercer lugar: $150.000",
            "Copa de Consolación: $150.000"
          ]
        },
        {
          "t": "p",
          "x": "Los ocho mejores de la fase regular irán a cuartos de final, luego semifinales y la gran final, con un juego por el tercer lugar. Además habrá una fecha especial con el Juego de Estrellas, el Jonrón Derby y competencias de velocidad y de receptores."
        },
        {
          "t": "h",
          "x": "El cupo no se guarda: se asegura"
        },
        {
          "t": "p",
          "x": "Con un solo estadio, los cupos son limitados. La inscripción tiene un valor de $350.000 y debe estar pagada antes del debut, además de una garantía anti-forfait de $200.000. Los primeros en confirmar serán los primeros en asegurar su lugar."
        },
        {
          "t": "h",
          "x": "¿Tienes equipo? Esta es tu Copa"
        },
        {
          "t": "p",
          "x": "La Copa City 9 nació para que locales y extranjeros compartan el diamante cada domingo, sin distingo, por pasión al deporte y no como negocio. Si tienes un equipo, o las ganas de armarlo, este es el momento."
        },
        {
          "t": "lista",
          "items": [
            "📲 Inscripciones: +56 9 7554 3196",
            "📅 Inicio: domingo 10 de enero, Estadio La Ligua Park"
          ]
        },
        {
          "t": "p",
          "x": "¡Te esperamos en la segunda edición de la Copa de las 9 ciudades!"
        }
      ]
    },
    {
      "id": "sf-6-diciembre-guia-jornada",
      "tipo": "noticia",
      "titulo": "Domingo 6 de diciembre: horarios, cruces y todo lo que hay que saber de las semifinales de la Copa City 9",
      "bajada": "Cuatro juegos, dos copas y una sola oportunidad. Pumas vs. Bravos abre a las 10:00 AM, Bombarderos vs. Blessed Barber sigue al mediodía, y la Copa de Consolación cierra la tarde con Pandas vs. Atléticos y Guaros vs. Litoral. Esta es la guía completa de la jornada.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-30",
      "portada": "assets/noticias/sf-6dic-guia-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Se acabaron los cálculos. Después de 45 juegos de fase regular, la Copa City 9 entra en su recta decisiva. El domingo 6 de diciembre, el Estadio La Ligua Park será el escenario de una jornada maratónica: cuatro juegos de semifinales, dos por el Campeonato y dos por la Copa de Consolación, desde las 10 de la mañana hasta la tarde. Ocho equipos, dos trofeos en disputa y una sola regla: el que gana sigue, el que pierde se despide."
        },
        {
          "t": "p",
          "x": "Aquí está todo lo que hay que saber para vivir la jornada: horarios, cruces, cómo llega cada equipo, los antecedentes, las figuras a seguir y cómo verla en vivo."
        },
        {
          "t": "img",
          "id": "assets/noticias/sf-6dic-flyer-general.jpg",
          "pie": "El programa completo del domingo 6 de diciembre en el Estadio La Ligua Park"
        },
        {
          "t": "h",
          "x": "El programa del domingo"
        },
        {
          "t": "lista",
          "items": [
            "10:00 AM · Juego 1 · Campeonato: Pumas de Salamanca vs. Bravos de La Calera",
            "12:00 M · Juego 2 · Campeonato: Bombarderos de Illapel vs. Blessed Barber",
            "2:00 PM · Juego 3 · Copa de Consolación: Pandas de Quillota vs. Atléticos del Caribe",
            "4:00 PM · Juego 4 · Copa de Consolación: Guaros de San Felipe vs. Litoral Maitencillo"
          ]
        },
        {
          "t": "p",
          "x": "Los ganadores de los juegos 1 y 2 avanzan a la gran final del Campeonato. Los ganadores de los juegos 3 y 4 se medirán por la Copa de Consolación. La directiva informará próximamente la fecha de ambas finales."
        },
        {
          "t": "h",
          "x": "Así terminó la fase regular"
        },
        {
          "t": "p",
          "x": "La tabla se definió hasta el último domingo. Bravos de La Calera y Bombarderos de Illapel terminaron igualados en puntos y en porcentaje de victorias, y la relación de carreras anotadas y recibidas le dio el tercer lugar a La Calera. Con eso, los cruces del Campeonato quedaron armados como manda la tabla: el segundo contra el tercero y el primero contra el cuarto. Del quinto al octavo lugar, los equipos pasan a la Copa de Consolación."
        },
        {
          "t": "lista",
          "items": [
            "1. Blessed Barber · 24 puntos (8-1)",
            "2. Pumas de Salamanca · 21 puntos (7-2)",
            "3. Bravos de La Calera · 18 puntos (6-3)",
            "4. Bombarderos de Illapel · 18 puntos (6-3)",
            "5. Pandas de Quillota · 13 puntos (4-4-1)",
            "6. Litoral Maitencillo · 13 puntos (4-4-1)",
            "7. Guaros de San Felipe · 9 puntos (3-6)",
            "8. Atléticos del Caribe · 9 puntos (3-6)"
          ]
        },
        {
          "t": "p",
          "x": "Los Andes (6 puntos) y Máster Pumas (3 puntos) cerraron su participación en la fase regular. A ambos, gracias por darle vida al torneo cada domingo."
        },
        {
          "t": "h",
          "x": "Juego 1 · 10:00 AM: Pumas de Salamanca vs. Bravos de La Calera"
        },
        {
          "t": "img",
          "id": "assets/noticias/sf-6dic-juego1-pumas-bravos.jpg",
          "pie": "Juego 1: Pumas de Salamanca contra Bravos de La Calera, a las 10:00 AM"
        },
        {
          "t": "p",
          "x": "La jornada arranca con el cruce más parejo de todos. Pumas de Salamanca terminó segundo con 21 puntos y tiene la ofensiva más productiva del torneo: 113 carreras anotadas en nueve juegos. Bravos de La Calera fue tercero con 18 puntos y 107 carreras a favor. Y hay un dato que lo dice todo: los dos equipos recibieron exactamente 66 carreras en la fase regular. Poder contra poder, con la misma solidez atrás."
        },
        {
          "t": "p",
          "x": "En Pumas, la consistencia la pone Maldoni Rebollo, que batea .769 en sus turnos. Cristian Toro aporta cinco cuadrangulares, Julio Parra suma cuatro jonrones y 11 impulsadas, y Daniel Romero batea .579 con 9 remolcadas. En Bravos, la artillería es de temer: Carlos Javier es el líder de carreras impulsadas de la Copa con 17 y tiene cinco vuelacercas, Carlos Gabriel batea .448 con cinco jonrones y 13 impulsadas, y Jhon Aljuria promedia .636."
        },
        {
          "t": "p",
          "x": "El antecedente no sirve de mucho: su único compromiso de la fase regular, el 29 de noviembre, se resolvió por forfait a favor de La Calera. Es decir, el domingo será la primera vez que se vean las caras de verdad en el terreno. Pumas llega con hambre de revancha y Bravos, con dos triunfos seguidos y la confianza en alza."
        },
        {
          "t": "h",
          "x": "Juego 2 · 12:00 M: Bombarderos de Illapel vs. Blessed Barber"
        },
        {
          "t": "img",
          "id": "assets/noticias/sf-6dic-juego2-bombarderos-blessed.jpg",
          "pie": "Juego 2: Bombarderos de Illapel contra Blessed Barber, a las 12:00 M"
        },
        {
          "t": "p",
          "x": "Al mediodía, el líder contra el equipo más encendido. Blessed Barber cerró la fase regular en lo más alto con 24 puntos, ocho triunfos en nueve salidas y seis victorias seguidas. Además de batear, sabe defender: con 63 carreras recibidas, es el equipo al que menos le anotaron en todo el torneo. Su principal amenaza es Maikol Matheus, uno de los cinco bateadores con cinco cuadrangulares, con 11 impulsadas, y Ángel Azuaje, con 14 hits, es el motor del lineup."
        },
        {
          "t": "p",
          "x": "Bombarderos de Illapel es la historia de la remontada. Empezó la Copa con una sola victoria en sus primeros cuatro juegos y respondió con cinco triunfos al hilo, el último de ellos un 16 a 4 sobre Litoral Maitencillo que le dio el boleto. Sergio González batea .500 con 13 hits, el cátcher Roberto Cubillán aporta poder en el medio del lineup y Kennedy Infante viene de ser el MVP de la Jornada 13."
        },
        {
          "t": "p",
          "x": "El único antecedente favorece a los morados: el 4 de octubre, Blessed Barber se impuso 17 a 9. Pero aquel Bombarderos no es el de hoy, y en una semifinal todo vuelve a cero."
        },
        {
          "t": "h",
          "x": "Juego 3 · 2:00 PM: Pandas de Quillota vs. Atléticos del Caribe"
        },
        {
          "t": "img",
          "id": "assets/noticias/sf-6dic-juego3-pandas-atleticos.jpg",
          "pie": "Juego 3: Pandas de Quillota contra Atléticos del Caribe, a las 2:00 PM"
        },
        {
          "t": "p",
          "x": "La tarde abre la Copa de Consolación con una revancha. El 15 de noviembre, Pandas de Quillota le ganó 13 a 11 a Atléticos del Caribe en un duelo de ida y vuelta, el mismo día en que los de Quillota sumaron dos triunfos. Pandas terminó quinto con 13 puntos y Atléticos fue octavo con 9, pero en un solo juego la tabla pesa poco."
        },
        {
          "t": "p",
          "x": "Pandas tiene al líder de hits del torneo, Alfonso Burgos, con 17 imparables, .567 de average y 11 impulsadas, además del poder de José Rojas, otro de los dueños de cinco cuadrangulares, y los 14 hits de Edwin Romero. Atléticos responde con Wilson Terán, segundo en hits de la Copa con 15 y .536 de promedio, y con Pedro Rojas, que suma 13 imparables. Los de La Ligua juegan en casa y querrán cerrar la temporada con alegría ante su gente."
        },
        {
          "t": "h",
          "x": "Juego 4 · 4:00 PM: Guaros de San Felipe vs. Litoral Maitencillo"
        },
        {
          "t": "img",
          "id": "assets/noticias/sf-6dic-juego4-guaros-litoral.jpg",
          "pie": "Juego 4: Guaros de San Felipe contra Litoral Maitencillo, a las 4:00 PM"
        },
        {
          "t": "p",
          "x": "La jornada se cierra con un duelo que promete carreras. Guaros de San Felipe terminó séptimo, pero ojo con su bate: con 112 carreras anotadas, es la segunda ofensiva más productiva de toda la Copa, solo detrás de Pumas. Juan Romero lidera con cuatro jonrones y 12 impulsadas, el tercero en remolcadas del torneo, y Willer Ochoa suma 10."
        },
        {
          "t": "p",
          "x": "Litoral Maitencillo llega como sexto con 13 puntos y con la ventaja del antecedente: el 11 de octubre le ganó 13 a 10 a Guaros. Yosleiker Saavedra es su gran figura: batea por encima de .700 en sus turnos. Después de quedarse a las puertas del Campeonato, los de Maitencillo quieren desquitarse con un trofeo."
        },
        {
          "t": "h",
          "x": "Lo que hay en juego"
        },
        {
          "t": "p",
          "x": "En el Campeonato, los dos ganadores irán por el título de la primera edición de la Copa City 9, la Copa de las 9 ciudades. En la Consolación también se juega por un trofeo, y para cuatro equipos que pelearon hasta el final es la oportunidad de cerrar la temporada en lo alto. Cada juego es a siete innings y a partido único: no hay mañana para el que pierda."
        },
        {
          "t": "h",
          "x": "Cómo vivir la jornada"
        },
        {
          "t": "lista",
          "items": [
            "Lugar: Estadio La Ligua Park.",
            "Primer lanzamiento: 10:00 AM; el último juego comienza a las 4:00 PM.",
            "Transmisión en vivo por YouTube e Instagram: @ligadelaligua y @mignerentodo.",
            "Resultados, tabla y estadísticas, al momento en copa-city-9.vercel.app.",
            "Si tienes tu carnet de Fanático de la Copa City 9, llévalo: en cada jornada hay premios sorpresa para los fanáticos con carnet."
          ]
        },
        {
          "t": "h",
          "x": "Y después, la fiesta"
        },
        {
          "t": "p",
          "x": "La temporada no termina con las semifinales. El domingo 13 de diciembre, La Ligua Park recibirá el primer Jonrón Derby de la Copa City 9 y el Juego de Estrellas entre Cordilleranos y Costaneros, con los mejores peloteros del torneo en un mismo diamante. Y la segunda edición ya se prepara, con nuevos equipos tocando la puerta."
        },
        {
          "t": "p",
          "x": "Ocho equipos, cuatro juegos y dos copas. El domingo 6 de diciembre se escribe el capítulo más emocionante de la Copa City 9. Te esperamos en La Ligua Park, porque las tribunas también juegan."
        }
      ]
    },
    {
      "id": "semifinales-copa-city-9-6-diciembre",
      "tipo": "noticia",
      "titulo": "¡Llegó la hora de la verdad! Así se juegan las semifinales de la Copa City 9",
      "bajada": "Blessed Barber's contra Bombarderos de Illapel y Pumas de Salamanca contra Bravos de La Calera: el domingo 6 de diciembre, en el Estadio La Ligua Park, se conocen los finalistas. La Copa de Consolación también entra en escena.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-29",
      "portada": "assets/noticias/semifinales-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Trece jornadas, 45 juegos y una tabla que se decidió hasta el último domingo. La fase regular de la Copa City 9 bajó el telón y dejó a los cuatro mejores frente a frente. El domingo 6 de diciembre, el Estadio La Ligua Park recibirá las semifinales: una jornada para comerse las uñas, en la que el ganador sigue soñando con levantar la copa y el que cae se despide."
        },
        {
          "t": "h",
          "x": "Así terminó la fase regular"
        },
        {
          "t": "lista",
          "items": [
            "1. Blessed Barber's · 24 puntos (8-1)",
            "2. Pumas de Salamanca · 21 puntos (7-2)",
            "3. Bravos de La Calera · 18 puntos (6-3)",
            "4. Bombarderos de Illapel · 18 puntos (6-3)",
            "5. Pandas de Quillota · 13 puntos",
            "6. Litoral Maitencillo · 13 puntos",
            "7. Guaros de San Felipe · 9 puntos",
            "8. Atléticos del Caribe · 9 puntos"
          ]
        },
        {
          "t": "p",
          "x": "La Calera y Illapel terminaron igualados en puntos y en porcentaje de victorias. La relación de carreras anotadas y recibidas le entregó el tercer puesto a los Bravos. Con la tabla cerrada, los cruces quedaron así: el primero contra el cuarto y el segundo contra el tercero."
        },
        {
          "t": "h",
          "x": "Juego 2 · 12:00 M: Blessed Barber's vs. Bombarderos de Illapel"
        },
        {
          "t": "img",
          "id": "assets/noticias/semis-blessed-reconocimiento.jpg",
          "pie": "Blessed Barber's cerró la fase regular como líder, con 24 puntos"
        },
        {
          "t": "p",
          "x": "El líder contra el equipo más encendido del momento. Blessed Barber's terminó primero con ocho triunfos en nueve salidas y llega con siete victorias seguidas: su única caída fue en la segunda fecha. Tiene la pólvora de Maikol Matheus, uno de los cinco bateadores con cinco cuadrangulares, los 14 hits de Ángel Azuaje y la constancia de Wilmer Urbina y Hender Huz."
        },
        {
          "t": "p",
          "x": "Enfrente estará un Bombarderos que arrancó el torneo con una sola victoria en sus primeros cuatro juegos y que respondió con carácter: cerró con cinco triunfos al hilo, incluida la paliza de 16 a 4 sobre Litoral Maitencillo que le dio el boleto. Roberto Cubillán, que batea para .650 y tiene uno de los mejores OPS de la Copa, y Kennedy Infante, MVP de la Jornada 13, encabezan la artillería de Illapel."
        },
        {
          "t": "img",
          "id": "assets/noticias/semis-bombarderos-reconocimiento.jpg",
          "pie": "Bombarderos de Illapel llega a la semifinal con cinco triunfos seguidos"
        },
        {
          "t": "p",
          "x": "El único antecedente favorece a los morados: el 4 de octubre, Blessed se impuso 17 a 9. Pero en semifinales la historia se escribe de nuevo."
        },
        {
          "t": "h",
          "x": "Juego 1 · 10:00 AM: Pumas de Salamanca vs. Bravos de La Calera"
        },
        {
          "t": "img",
          "id": "assets/noticias/semis-pumas-dugout.jpg",
          "pie": "Pumas de Salamanca terminó segundo, con la ofensiva más productiva del torneo"
        },
      {"t": "img", "id": "assets/noticias/semis-pumas-defensa.jpg", "pie": "Pumas de Salamanca, firme en la defensa del plato"},
        {
          "t": "p",
          "x": "Duelo de artillería pesada. Pumas de Salamanca, segundo con 21 puntos, tiene la ofensiva más productiva del campeonato: 113 carreras anotadas y el mejor promedio colectivo. Maldoni Rebollo batea .769, Cristian Toro suma cinco jonrones y Julio Parra aporta cuatro vuelacercas y 11 impulsadas."
        },
        {
          "t": "p",
          "x": "Bravos de La Calera responde con 107 carreras, el récord de 25 en un solo juego y dos de los cinco cañoneros del torneo: Carlos Javier, líder de impulsadas con 17, y Carlos Gabriel, ambos con cinco cuadrangulares. En la fase regular nunca se midieron en el terreno, porque su compromiso del 29 de noviembre se resolvió por forfait a favor de La Calera. El 6 de diciembre se verán las caras de verdad por primera vez."
        },
        {
          "t": "img",
          "id": "assets/noticias/semis-bravos-celebra.jpg",
          "pie": "Bravos de La Calera celebra en el Estadio La Ligua Park"
        },
        {
          "t": "h",
          "x": "Copa de Consolación: también hay trofeo en juego"
        },
        {
          "t": "p",
          "x": "Del quinto al octavo lugar, cuatro clubes pelearán por la Copa de Consolación. Pandas de Quillota (5.º, 13 puntos) se mide con Atléticos del Caribe (8.º, 9 puntos), en la revancha de aquel 13 a 11 que ganaron los de Quillota el 15 de noviembre. José Rojas, dueño de cinco jonrones, y Alfonso Burgos, líder de hits con 17, son las cartas de Pandas; Wilson Terán, segundo en hits con 15, es la amenaza de Atléticos."
        },
        {
          "t": "img",
          "id": "assets/noticias/semis-pandas-fiesta.jpg",
          "pie": "La alegría de Pandas de Quillota, quinto de la tabla"
        },
        {
          "t": "p",
          "x": "En el otro cruce, Litoral Maitencillo (6.º, 13 puntos) enfrenta a Guaros de San Felipe (7.º, 9 puntos). En la fase regular, los del litoral ganaron 13 a 10. Yosleiker Saavedra, que batea por encima de .700, lidera a Maitencillo, mientras que Guaros confía en Juan Romero, tercero en impulsadas con 12."
        },
      {"t": "img", "id": "assets/noticias/semis-atleticos.jpg", "pie": "Atléticos del Caribe va por la revancha en la Copa de Consolación"},
        {
          "t": "h",
          "x": "Nuestros pronósticos"
        },
        {
          "t": "p",
          "x": "Con todo el respeto por los ocho equipos, nos la jugamos:"
        },
        {
          "t": "lista",
          "items": [
            "Blessed Barber's 9, Bombarderos 7. La regularidad del líder pesa, pero Illapel llega con la moral por las nubes y no será un trámite.",
            "Pumas de Salamanca vs. Bravos de La Calera: pronóstico reservado. Es el cruce más parejo de la jornada y apostamos a que se define en el último inning, por una carrera.",
            "Pandas 12, Atléticos 9. Quillota tiene más poder en el lineup.",
            "Guaros 11, Litoral 10. El campeón saca la casta y se toma revancha."
          ]
        },
        {
          "t": "p",
          "x": "Los pronósticos valen hasta el primer lanzamiento: en el diamante, la última palabra la tienen los bates."
        },
        {
          "t": "img",
          "id": "assets/noticias/semis-blessed-al-bate.jpg",
          "pie": "Cada turno cuenta: Blessed Barber's al bate en La Ligua Park"
        },
        {
          "t": "h",
          "x": "Una producción que crece cada domingo"
        },
        {
          "t": "p",
          "x": "Detrás de cada jornada hay un equipo trabajando. La directiva de la Copa City 9, integrada por Migner Acosta (presidente), Yosguar García (tesorero) y Pedro Rojas (secretario), produce el torneo de principio a fin: la programación, las estadísticas de cada turno, los reconocimientos a los mejores de cada fecha, las transmisiones en vivo por YouTube e Instagram y esta página web, donde los fanáticos siguen los resultados, votan por el MVP del público y forman parte del programa de Fanáticos."
        },
      {"t": "h", "x": "Un presidente que se pone la camiseta"},
      {"t": "img", "id": "assets/noticias/semis-migner-reconocimiento.jpg", "pie": "Migner Acosta, presidente de la Liga de La Ligua, entrega el reconocimiento al jugador destacado del juego Guaros de San Felipe vs. Blessed Barber's"},
      {"t": "p", "x": "Al frente de este proyecto está Migner Acosta Yánez, presidente de la Liga de La Ligua. Cuando la directiva tomó el torneo, eran cinco equipos; hoy la Copa de las 9 ciudades reúne a diez clubes y se ha convertido en la gran fiesta del softbol de la zona centro. Migner está en todas: entrega los reconocimientos con el micrófono en la mano, empuja las transmisiones y las estadísticas de cada domingo y, cuando el calendario se lo permite, también toma el bate con el número 37 de Pumas de Salamanca."},
      {"t": "img", "id": "assets/noticias/semis-migner-al-bate.jpg", "pie": "Migner Acosta, con el 37 de Pumas de Salamanca, listo para su turno"},
      {"t": "img", "id": "assets/noticias/semis-pumas-plato.jpg", "pie": "En el plato, la intensidad de cada domingo en La Ligua Park"},
      {"t": "p", "x": "Y como la Copa City 9 también es alegría, el presidente se animó a ponerle color a una de las jornadas: llegó a La Ligua Park vestido de jeque, con túnica blanca, turbante y cadena dorada, y se robó las sonrisas de jugadores y fanáticos. Así se vive esta Copa: con seriedad dentro del diamante y con buen humor fuera de él."},
      {"t": "img", "id": "assets/noticias/semis-migner-jeque.jpg", "pie": "El presidente, vestido de jeque, le puso humor a la jornada"},
      {"t": "img", "id": "assets/noticias/semis-migner-saludo.jpg", "pie": "Cercanía con los equipos: el saludo del jeque a la gente de Pumas"},
        {
          "t": "img",
          "id": "assets/noticias/semis-oracion.jpg",
          "pie": "La Copa City 9 también es hermandad: un momento de oración en el diamante"
        },
        {
          "t": "p",
          "x": "La Copa City 9 es un proyecto que nació con cinco equipos y hoy reúne a diez clubes de la zona centro. Se hace por pasión al deporte y por la integración de locales y extranjeros, y lo mejor está por venir: el 13 de diciembre llegan el Jonrón Derby y el Juego de Estrellas, y la segunda edición ya se prepara, con nuevos equipos tocando la puerta."
        },
        {
          "t": "h",
          "x": "Te esperamos"
        },
        {
          "t": "p",
          "x": "Sigue todo en copa-city-9.vercel.app: resultados, tabla de posiciones, estadísticas de cada jugador, noticias y votaciones. Y si puedes, acompáñanos el domingo 6 de diciembre en el Estadio La Ligua Park, porque las tribunas también juegan. Transmisión en vivo por YouTube e Instagram: @ligadesoftbol_laligua y @mignerentodo."
        }
      ]
    },
    {
      "id": "bombarderos-semifinal-jornada-13",
      "tipo": "noticia",
      "titulo": "¡Bombarderos a la semifinal! Illapel aplastó 16 a 4 a Litoral Maitencillo y sella su boleto",
      "bajada": "Con el triunfo de la Jornada 13, Bombarderos de Illapel llegó a 15 puntos, quedó fuera del alcance de sus perseguidores y cerró la fase regular con 18. Kennedy Infante fue el MVP de la jornada. Pumas de Salamanca, Blessed Barber, Bravos de La Calera y Bombarderos son los cuatro semifinalistas de la Copa City 9.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-29",
      "equipo": "bombarderos",
      "portada": "assets/noticias/bombarderos-semifinal-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Era una final anticipada y Bombarderos de Illapel la jugó como tal. En el duelo directo por el último cupo a la semifinal, los de Illapel salieron a bombardear desde el primer inning y derrotaron 16 carreras por 4 a Litoral Maitencillo, en la Jornada 13 de la Copa City 9. Con el triunfo, Bombarderos sube a 15 puntos, Litoral se queda en 13 y el equipo de la Provincia del Choapa queda matemáticamente clasificado a una nueva semifinal."
        },
        {
          "t": "h",
          "x": "Kennedy Infante, el MVP"
        },
        {
          "t": "p",
          "x": "La figura de la mañana fue Kennedy Infante. El estelar jugador de Bombarderos fue nombrado el jugador más valioso de la jornada y recibió su reconocimiento al cierre del encuentro, como premio a una actuación que le abrió a su equipo las puertas de la semifinal."
        },
        {
          "t": "p",
          "x": "Infante conectó un jonrón y recibió una base por bolas. Franklin Tovar también la sacó del parque y agregó un sencillo, Roberto Cubillán pegó dos dobles y Bombarderos terminó con 14 hits. Por Litoral, los jonrones de Yosleiker Saavedra, Leandro Pérez y Junior Tolentino no alcanzaron para frenar la ofensiva de Illapel."
        },
        {
          "t": "img",
          "id": "assets/noticias/j13-bombarderos-mvp.jpg",
          "pie": "El reconocimiento al MVP de la jornada"
        },
        {
          "t": "h",
          "x": "Las cuentas ya no fallan"
        },
        {
          "t": "p",
          "x": "Con este triunfo Bombarderos llegó a 15 puntos, y más tarde sumó tres más al ganar por forfait su último juego, ante Máster Pumas, para cerrar la fase regular con 18 unidades. Sus perseguidores, Litoral Maitencillo y Pandas de Quillota, terminaron con 13, así que ninguno de los dos podía alcanzarlo. El cuarto boleto es verde y negro."
        },
        {
          "t": "img",
          "id": "assets/noticias/j13-bombarderos-celebracion.jpg",
          "pie": "Alegría en Bombarderos tras sellar el pase a la semifinal"
        },
        {
          "t": "h",
          "x": "El resto de la jornada"
        },
        {
          "t": "p",
          "x": "La fiesta siguió en La Ligua Park. A segunda hora, Blessed Barber, ya clasificado, venció 8 a 4 a Atléticos del Caribe y cerró la fase regular como líder, con 24 puntos. Abraham Azuaje se fue de 4-3 y Ángel Azuaje pegó dos dobles; por Atléticos, Wilson Terán y Ely Monjes sumaron dos hits cada uno y Jesús Ocanto conectó un triple. Los otros dos juegos de la jornada se resolvieron por forfait: Bombarderos de Illapel le ganó 7 a 0 a Máster Pumas, y Bravos de La Calera, 7 a 0 a Pumas de Salamanca."
        },
        {
          "t": "h",
          "x": "Los cuatro semifinalistas"
        },
        {
          "t": "lista",
          "items": [
            "1. Blessed Barber · 24 puntos",
            "2. Pumas de Salamanca · 21 puntos",
            "3. Bravos de La Calera · 18 puntos",
            "4. Bombarderos de Illapel · 18 puntos"
          ]
        },
        {
          "t": "p",
          "x": "Con los 45 juegos de la fase regular completos, la tabla quedó cerrada. Bravos y Bombarderos empataron en puntos y en porcentaje de victorias, y Bravos se quedó con el tercer lugar por su mejor relación de carreras anotadas y recibidas. La directiva dará a conocer los cruces y la programación de las semifinales."
        },
        {
          "t": "h",
          "x": "Copa de Consolación"
        },
        {
          "t": "p",
          "x": "Guaros de San Felipe, Litoral Maitencillo, Pandas de Quillota y Atléticos del Caribe disputarán la Copa de Consolación, donde también habrá un trofeo en juego."
        },
        {
          "t": "img",
          "id": "assets/noticias/j13-bombarderos-festejo.jpg",
          "pie": "Festejo verde y negro en La Ligua Park"
        },
        {
          "t": "p",
          "x": "¡Felicitaciones, Bombarderos! Illapel ya está entre los cuatro mejores de la Copa City 9."
        }
      ]
    },
    {
      "id": "resumen-jornada-11",
      "tipo": "juego",
      "titulo": "Resumen de la Jornada 11: Resultados de la Jornada 11",
      "bajada": "Blessed Barber se afianza en la cima con 21 puntos y Pandas sube al cuarto lugar. Revisa los cinco marcadores y la tabla actualizada.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-15",
      "portada": "assets/noticias/resultados-jornada-11.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Así se vivió la Jornada 11 de la Copa City 9, jugada el domingo 15 de noviembre en el Estadio La Ligua Park. Este resumen reúne los titulares y resultados que acompañaron la portada de la página durante esa semana."
        },
        {
          "t": "h",
          "x": "¡Pandas gana doble!"
        },
        {
          "t": "img",
          "id": "assets/noticias/pandas-doble-j11-portada.jpg",
          "pie": "Pandas de Quillota celebra con su gente en el Estadio La Ligua Park"
        },
        {
          "t": "p",
          "x": "Venció a Máster Pumas y a Atléticos del Caribe y se mete en la pelea por la semifinal. Pandas, Bombarderos y Litoral: dos jornadas para decidirlo."
        },
        {
          "t": "p",
          "x": "Lee el artículo completo en Noticias: «Pandas gana por partida doble y se mete en la pelea por la semifinal»."
        },
        {
          "t": "h",
          "x": "Jornada 11: cinco juegos este domingo"
        },
        {
          "t": "img",
          "id": "assets/noticias/jornada-11-flyer.jpg",
          "pie": "Programación de la Jornada 11 de la Copa City 9"
        },
        {
          "t": "p",
          "x": "10:00 Atléticos vs Litoral · 12:00 Bombarderos vs Los Andes · 14:00 Blessed vs Máster Pumas · 16:00 Pandas vs Atléticos · 18:00 Máster Pumas vs Pandas."
        },
        {
          "t": "p",
          "x": "Lee el artículo completo en Noticias: «Jornada 11: cinco juegos este domingo en La Ligua Park»."
        }
      ]
    },
    {
      "id": "jonron-derby-10-canoneros",
      "tipo": "noticia",
      "titulo": "Jonrón Derby de la Copa City 9: estos son los 10 cañoneros",
      "bajada": "Revisamos los números de las 12 jornadas y elegimos a los diez bateadores con más poder del torneo. El duelo de cuadrangulares será el domingo 13 de diciembre en La Ligua Park, junto al Juego de Estrellas.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-25",
      "portada": "assets/noticias/jonron-derby-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "La Copa City 9 tendrá su gran fiesta de fin de temporada. El domingo 13 de diciembre, en el Estadio La Ligua Park, se vivirá el primer Jonrón Derby del torneo, una competencia de cuadrangulares que reunirá a los diez bateadores más poderosos de la Copa de las 9 ciudades. Esa misma jornada se jugará el Juego de Estrellas entre Cordilleranos y Costaneros."
        },
        {
          "t": "h",
          "x": "¿Cómo se eligieron?"
        },
        {
          "t": "p",
          "x": "La selección sale de las estadísticas oficiales de la página, con los números acumulados hasta la Jornada 12, disputada el domingo 22 de noviembre. En 41 juegos se han conectado 116 jonrones. El primer criterio fue la cantidad de cuadrangulares y, para separar a los empatados, se tomó en cuenta el slugging (bases totales por turno oficial). Nueve de los elegidos tienen cuatro o cinco vuelacercas; el décimo cupo fue para el bateador con más bases totales de toda la Copa."
        },
        {
          "t": "h",
          "x": "1. José Rojas · Pandas de Quillota"
        },
        {
          "t": "p",
          "x": "Es el bate más temido de la Copa. Suma cinco jonrones en apenas 19 turnos oficiales, uno cada 3,8 visitas al plato, y encabeza el torneo en slugging (1.526) y en OPS (2.222). A eso le agrega un average de .632, con 12 hits y 8 impulsadas."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-01.jpg",
          "pie": "José Rojas (Pandas de Quillota): 5 HR, 8 CI, slugging 1.526."
        },
        {
          "t": "h",
          "x": "2. Carlos Gabriel · Bravos de La Calera"
        },
        {
          "t": "p",
          "x": "Cinco cuadrangulares, 13 carreras impulsadas y 32 bases totales, la segunda mejor cifra del campeonato. Batea para .500, con tres dobles y un triple, y ha estado presente en los ocho juegos de los Bravos."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-02.jpg",
          "pie": "Carlos Gabriel (Bravos de La Calera): 5 HR, 13 CI, slugging 1.333."
        },
        {
          "t": "h",
          "x": "3. Cristian Toro · Pumas de Salamanca"
        },
        {
          "t": "p",
          "x": "De sus ocho hits, cinco se fueron por encima de la cerca. Entre los líderes de jonrones, nadie la saca con más frecuencia: uno cada 3,4 turnos oficiales. Slugging de 1.353 y 8 impulsadas."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-03.jpg",
          "pie": "Cristian Toro (Pumas de Salamanca): 5 HR, 8 CI, slugging 1.353."
        },
        {
          "t": "h",
          "x": "4. Maikol Matheus · Blessed Barber's"
        },
        {
          "t": "p",
          "x": "El poder del colíder de la tabla. Cinco jonrones en 18 turnos, 11 impulsadas y 10 anotadas para un Blessed Barber's que pelea el primer lugar con 21 puntos."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-04.jpg",
          "pie": "Maikol Matheus (Blessed Barber's): 5 HR, 11 CI, slugging 1.333."
        },
        {
          "t": "h",
          "x": "5. Carlos Javier · Bravos de La Calera"
        },
        {
          "t": "p",
          "x": "Líder de impulsadas de la Copa con 17 y de anotadas con 13, además de cinco cuadrangulares. Es el bateador con más turnos oficiales del torneo (30) y el que más carreras ha empujado."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-05.jpg",
          "pie": "Carlos Javier (Bravos de La Calera): 5 HR, 17 CI, slugging 1.000."
        },
        {
          "t": "h",
          "x": "6. Maiyerson Echegaray · Blessed Barber's"
        },
        {
          "t": "p",
          "x": "La gran sorpresa. Jugó solo dos partidos, pero sus cuatro hits fueron jonrones, con 7 impulsadas. Su slugging de 2.667 es imposible de ignorar en una competencia de poder, aunque todavía no alcanza el mínimo de 10 turnos para figurar entre los líderes."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-06.jpg",
          "pie": "Maiyerson Echegaray (Blessed Barber's): 4 HR, 7 CI, slugging 2.667."
        },
        {
          "t": "h",
          "x": "7. Roberto Cubillán · Bombarderos de Illapel"
        },
        {
          "t": "p",
          "x": "Doble campeón jonronero que llega con credenciales: cuatro cuadrangulares, 10 impulsadas, average de .625 y el tercer mejor OPS del torneo (2.122). El cátcher de Bombarderos de Illapel es candidato serio a la corona."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-07.jpg",
          "pie": "Roberto Cubillán (Bombarderos de Illapel): 4 HR, 10 CI, slugging 1.438."
        },
        {
          "t": "h",
          "x": "8. Julio Parra · Pumas de Salamanca"
        },
        {
          "t": "p",
          "x": "El receptor de los Pumas conectó cuatro jonrones en apenas 14 turnos oficiales, con 11 impulsadas y un slugging de 1.429, empatado en el cuarto lugar de la Copa."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-08.jpg",
          "pie": "Julio Parra (Pumas de Salamanca): 4 HR, 11 CI, slugging 1.429."
        },
        {
          "t": "h",
          "x": "9. Juan Romero · Guaros de San Felipe"
        },
        {
          "t": "p",
          "x": "El cañón de los Guaros de San Felipe: cuatro jonrones y 12 impulsadas, la tercera mejor marca del torneo. Su equipo es, junto a Blessed y Pumas, el que más cuadrangulares ha conectado (17)."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-09.jpg",
          "pie": "Juan Romero (Guaros de San Felipe): 4 HR, 12 CI, slugging 1.158."
        },
        {
          "t": "h",
          "x": "10. Alfonso Burgos · Pandas de Quillota"
        },
        {
          "t": "p",
          "x": "Tiene “solo” tres jonrones, pero ningún otro bateador ha hecho tanto daño: lidera la Copa en hits (17), dobles (7), triples (5) y bases totales (43), con un slugging de 1.483, segundo del torneo. Su fuerza merece un lugar en el derby."
        },
        {
          "t": "img",
          "id": "assets/noticias/jonron-derby-10.jpg",
          "pie": "Alfonso Burgos (Pandas de Quillota): 3 HR, 11 CI, slugging 1.483."
        },
        {
          "t": "h",
          "x": "Menciones de honor"
        },
        {
          "t": "p",
          "x": "Daniel Castillo (Bravos de La Calera) quedó en la puerta, con tres jonrones y un average de .571. También destacan como los principales jonroneros de sus equipos Ricardo Meléndez (Atléticos del Caribe), José Medina (Máster Pumas), José Gregorio Urbano y Luis Rivero (Los Andes) y Eliezer Castellano (Litoral Maitencillo), todos con dos cuadrangulares."
        },
        {
          "t": "h",
          "x": "Anota la fecha"
        },
        {
          "t": "p",
          "x": "Domingo 13 de diciembre, Estadio La Ligua Park: Jonrón Derby y Juego de Estrellas de la Copa City 9. El formato de la competencia y los horarios se darán a conocer en los próximos días. Transmisión en vivo por YouTube e Instagram: @ligadesoftbol_laligua y @mignerentodo."
        }
      ]
    },
    {
      "id": "juego-estrellas-cordilleranos-costaneros",
      "tipo": "noticia",
      "titulo": "Juego de Estrellas: Cordilleranos vs. Costaneros, los 28 elegidos",
      "bajada": "La cordillera y la costa se miden el domingo 13 de diciembre en La Ligua Park. Estos son los 14 jugadores de cada selección, elegidos por sus números en las 12 jornadas de la Copa City 9.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-25",
      "portada": "assets/noticias/juego-estrellas-portada.jpg",
      "bloques": [
        {"t": "cita", "x": "Actualización 11 de diciembre: esta primera nómina fue reemplazada por la convocatoria oficial ampliada del Juego de Estrellas 2026, con 19 Cordilleranos y 22 Costaneros."},
        {
          "t": "p",
          "x": "Los mejores de la Copa City 9 se verán las caras en un mismo diamante. El domingo 13 de diciembre, en el Estadio La Ligua Park, se jugará el Juego de Estrellas de la Copa de las 9 ciudades, con dos selecciones armadas según la ubicación de cada club: los Cordilleranos, de los valles que miran a la cordillera de los Andes, y los Costaneros, de las ciudades más cercanas al océano Pacífico. Esa misma jornada se realizará el Jonrón Derby."
        },
        {
          "t": "h",
          "x": "Dos selecciones, una geografía"
        },
        {
          "t": "p",
          "x": "Cordilleranos reúne a los clubes del interior: Pumas de Salamanca y Máster Pumas (Salamanca), Bombarderos de Illapel, Guaros de San Felipe y Los Andes. Costaneros agrupa a los equipos más cercanos al litoral: Atléticos del Caribe y Blessed Barber's (La Ligua), Litoral Maitencillo, Pandas de Quillota y Bravos de La Calera."
        },
        {
          "t": "h",
          "x": "Cómo se eligieron"
        },
        {
          "t": "p",
          "x": "La selección se hizo con las estadísticas oficiales de la página, acumuladas hasta la Jornada 12 (22 de noviembre). Solo se consideraron jugadores con al menos 10 turnos oficiales, el mismo mínimo de la tabla de líderes. Cada club tiene asegurados a sus dos mejores bateadores según el OPS (porcentaje de embasado más slugging), y los cuatro cupos restantes de cada bando fueron para los OPS más altos, con un máximo de cuatro jugadores por equipo."
        },
        {
          "t": "h",
          "x": "Cordilleranos"
        },
        {
          "t": "img",
          "id": "assets/noticias/juego-estrellas-cordilleranos.jpg",
          "pie": "Los 14 Cordilleranos del Juego de Estrellas de la Copa City 9."
        },
        {
          "t": "p",
          "x": "La ofensiva de la cordillera la encabeza Roberto Cubillán (Bombarderos), dueño del tercer mejor OPS de la Copa (2.122), junto a Maldoni Rebollo (Pumas), líder de average del torneo con .769. Pumas de Salamanca aporta además a Julio Parra, Daniel Romero y Cristian Toro, uno de los cinco bateadores con cinco jonrones. Guaros de San Felipe llega con cuatro bates: Anthony Freitez, Roberto Echemendia, Pedro Leal y Juan Romero. Completan la nómina Johan Quevedo y Argenis Soto, de Máster Pumas; Sergio González, de Bombarderos, y Arnaldo Rosa y Glenderson Gómez, de Los Andes."
        },
        {
          "t": "lista",
          "items": [
            "Roberto Cubillán (Bombarderos de Illapel) · AVG .625, 4 HR, 10 CI, OPS 2.122",
            "Maldoni Rebollo (Pumas de Salamanca) · AVG .769, 0 HR, 1 CI, OPS 2.000",
            "Julio Parra (Pumas de Salamanca) · AVG .500, 4 HR, 11 CI, OPS 1.991",
            "Daniel Romero (Pumas de Salamanca) · AVG .647, 1 HR, 9 CI, OPS 1.861",
            "Cristian Toro (Pumas de Salamanca) · AVG .471, 5 HR, 8 CI, OPS 1.853",
            "Anthony Freitez (Guaros de San Felipe) · AVG .500, 2 HR, 5 CI, OPS 1.777",
            "Roberto Echemendia (Guaros de San Felipe) · AVG .500, 2 HR, 5 CI, OPS 1.766",
            "Pedro Leal (Guaros de San Felipe) · AVG .562, 1 HR, 7 CI, OPS 1.712",
            "Juan Romero (Guaros de San Felipe) · AVG .421, 4 HR, 12 CI, OPS 1.634",
            "Johan Quevedo (Máster Pumas) · AVG .600, 0 HR, 5 CI, OPS 1.517",
            "Sergio González (Bombarderos de Illapel) · AVG .526, 0 HR, 3 CI, OPS 1.486",
            "Argenis Soto (Máster Pumas) · AVG .636, 0 HR, 2 CI, OPS 1.434",
            "Arnaldo Rosa (Los Andes) · AVG .500, 0 HR, 2 CI, OPS 1.400",
            "Glenderson Gómez (Los Andes) · AVG .538, 0 HR, 4 CI, OPS 1.292"
          ]
        },
        {
          "t": "h",
          "x": "Costaneros"
        },
        {
          "t": "img",
          "id": "assets/noticias/juego-estrellas-costaneros.jpg",
          "pie": "Los 14 Costaneros del Juego de Estrellas de la Copa City 9."
        },
        {
          "t": "p",
          "x": "La costa presenta una alineación de miedo. José Rojas (Pandas), mejor OPS de la Copa (2.222), y Yosleiker Saavedra (Litoral Maitencillo), segundo en esa casilla (2.186) y en average (.750), lideran un grupo que suma a Alfonso Burgos, rey de los hits y de las bases totales, y a Edwin Romero, ambos de Pandas. Bravos de La Calera aporta a Carlos Gabriel, Daniel Castillo y Carlos Javier, líder de impulsadas con 17. Blessed Barber's llega con Wilmer Urbina, Maikol Matheus y Ender Huz; Atléticos del Caribe, con Eliecer Cordero, Pedro Rojas y Wilson Terán, y Litoral Maitencillo completa con Marcos Gonzales."
        },
        {
          "t": "lista",
          "items": [
            "José Rojas (Pandas de Quillota) · AVG .632, 5 HR, 8 CI, OPS 2.222",
            "Yosleiker Saavedra (Litoral Maitencillo) · AVG .750, 1 HR, 5 CI, OPS 2.186",
            "Alfonso Burgos (Pandas de Quillota) · AVG .586, 3 HR, 11 CI, OPS 2.049",
            "Wilmer Urbina (Blessed Barber's) · AVG .571, 2 HR, 5 CI, OPS 2.029",
            "Carlos Gabriel (Bravos de La Calera) · AVG .500, 5 HR, 13 CI, OPS 1.905",
            "Daniel Castillo (Bravos de La Calera) · AVG .571, 3 HR, 8 CI, OPS 1.857",
            "Maikol Matheus (Blessed Barber's) · AVG .444, 5 HR, 11 CI, OPS 1.833",
            "Edwin Romero (Pandas de Quillota) · AVG .609, 1 HR, 7 CI, OPS 1.784",
            "Marcos Gonzales (Litoral Maitencillo) · AVG .667, 1 HR, 3 CI, OPS 1.750",
            "Eliecer Cordero (Atléticos del Caribe) · AVG .600, 0 HR, 6 CI, OPS 1.592",
            "Pedro Rojas (Atléticos del Caribe) · AVG .478, 2 HR, 7 CI, OPS 1.441",
            "Wilson Terán (Atléticos del Caribe) · AVG .565, 2 HR, 9 CI, OPS 1.411",
            "Ender Huz (Blessed Barber's) · AVG .455, 2 HR, 8 CI, OPS 1.390",
            "Carlos Javier (Bravos de La Calera) · AVG .367, 5 HR, 17 CI, OPS 1.375"
          ]
        },
        {
          "t": "h",
          "x": "Pólvora contra constancia"
        },
        {
          "t": "p",
          "x": "Los Costaneros reúnen a cuatro de los cinco jugadores con cinco jonrones (José Rojas, Carlos Gabriel, Maikol Matheus y Carlos Javier) y, como grupo, suman 37 cuadrangulares y 118 impulsadas, contra 23 y 84 de los Cordilleranos. La cordillera, en cambio, batea para .552 entre sus 14 elegidos, por encima del .539 de la costa. Poder contra contacto: el domingo 13 de diciembre, el diamante decidirá."
        },
        {
          "t": "p",
          "x": "Las posiciones, el orden al bate y los lanzadores de cada selección se darán a conocer antes del juego. Transmisión en vivo por YouTube e Instagram: @ligadesoftbol_laligua y @mignerentodo."
        }
      ]
    },
    {
      "id": "volvio-la-locura-daniel-carballo",
      "tipo": "noticia",
      "titulo": "Vuelve el loco a La Ligua Park: Daniel Carballo regresa este domingo",
      "bajada": "El excéntrico lanzador de Pumas de Salamanca, figura de Los Guayos en Santiago, vuelve este domingo 22 de noviembre con su alegría, su carisma y su chispa para medirse a Guaros de San Felipe, el actual campeón de la liga.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-22",
      "equipo": "pumas",
      "portada": "assets/noticias/daniel-carballo-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Este domingo 22 de noviembre vuelve el loco a La Ligua Park. Daniel “El Loco” Carballo, el pelotero más excéntrico de los Pumas de Salamanca, regresa al diamante con la alegría y las peculiaridades que lo caracterizan, esas que lo han convertido en un jugador apreciado, querido y ovacionado por todos los que lo han visto lanzar en la Copa City 9."
        },
        {
          "t": "img",
          "id": "assets/noticias/daniel-carballo-flyer.jpg",
          "pie": "Así anunció Pumas de Salamanca el regreso de su lanzador"
        },
        {
          "t": "h",
          "x": "Un personaje en la lomita"
        },
        {
          "t": "p",
          "x": "Carballo no pasa inadvertido. Su manera de vivir cada juego, con carisma, chispa y ese sello tan propio, contagia a la tribuna sin distinguir camisetas. Pero detrás del personaje hay un brazo de primer nivel: es uno de los mejores lanzadores de la categoría, y vuelve a La Ligua Park precisamente para demostrarlo."
        },
        {
          "t": "p",
          "x": "Los números lo respaldan. Las dos veces que subió al montículo en esta Copa, ambas el 27 de septiembre, se fue con la victoria: primero ante Blessed Barber's y luego frente a Litoral Maitencillo."
        },
        {
          "t": "h",
          "x": "De Los Guayos a La Ligua Park"
        },
        {
          "t": "p",
          "x": "En Santiago defiende los colores de Los Guayos, el club que fundó junto a Alexis Colina y Cristian Toro. Con ese recorrido capitalino y el azul de los Pumas en el pecho, llega a la Copa de las Nueve Ciudades para ponerle sabor a cada domingo."
        },
        {
          "t": "img",
          "id": "assets/noticias/daniel-carballo-los-guayos.jpg",
          "pie": "Con la camiseta de Los Guayos, su equipo en Santiago"
        },
        {
          "t": "h",
          "x": "Frente al campeón"
        },
        {
          "t": "p",
          "x": "El desafío no podría ser mayor: al frente estará Guaros de San Felipe, el actual monarca de la liga, un rival que exige lo mejor de cualquier serpentinero. Carballo llega como lo que es, un líder indiscutible que engalana el torneo, dispuesto a poner su brazo y su chispa al servicio de su equipo."
        },
        {
          "t": "img",
          "id": "assets/noticias/daniel-carballo-pumas.jpg",
          "pie": "Junto a sus compañeros de Pumas de Salamanca"
        },
        {
          "t": "p",
          "x": "La invitación está hecha. Este domingo, en La Ligua Park, vuelve el loco, y la fanaticada tiene un motivo más para llegar temprano al estadio."
        }
      ]
    },
    {
      "id": "editorial-tres-meses-sumando-voluntades",
      "tipo": "opinion",
      "titulo": "Tres meses sumando voluntades: la Copa de las Nueve Ciudades",
      "bajada": "Recibimos un torneo de cinco equipos y hoy son diez. Un balance de los primeros tres meses al frente de la Liga de La Ligua y de la Copa City 9, escrito por su presidente, Migner Acosta Yánez.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-20",
      "portada": "assets/noticias/editorial-tres-meses-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Hace apenas tres meses asumimos la conducción de la Liga de Sóftbol de La Ligua y de la Copa City 9. Recibimos un campeonato de cinco equipos y hoy son diez las novenas que cada domingo se dan cita en el Estadio La Ligua Park. Queda espacio para más clubes, más voluntades y más personas. Ese crecimiento no es mérito de una sola persona. Responde a una comunidad que confía en lo que estamos construyendo y, sobre todo, al trabajo de un equipo."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-saludo-rivales.jpg",
          "pie": "El saludo entre equipos al final de cada juego, una tradición que se repite todos los domingos en La Ligua Park."
        },
        {
          "t": "h",
          "x": "Un trabajo mancomunado"
        },
        {
          "t": "p",
          "x": "Por eso quiero comenzar por ellos. Pedro Rojas, nuestro secretario, Wilson Terán, director, y Yosguar García, “El Árabe”, tesorero, han puesto su tiempo, su paciencia y su empeño al servicio de la Copa. Han sorteado obstáculos de toda clase, desde reprogramar jornadas semana a semana hasta resolver los imprevistos que aparecen cada domingo en el diamante. Lo han hecho con dedicación y resiliencia, dando lo mejor de sí. Nada de lo logrado habría sido posible sin este trabajo mancomunado, de apoyo mutuo, en el que nos sostenemos unos a otros cuando el camino se pone cuesta arriba."
        },
        {
          "t": "p",
          "x": "Merece una mención especial nuestro amigo Robert Peraza, el primer organizador de torneos en La Ligua. Aunque hoy no forma parte de la directiva, sigue colaborando para que el espectáculo llegue a más gente a través de las transmisiones. Su compromiso demuestra que el sóftbol se construye con el aporte de muchos."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-transmision.jpg",
          "pie": "La caseta de narración y transmisión: cada domingo, la Copa City 9 llega en vivo a quienes no pueden estar en el estadio."
        },
        {
          "t": "h",
          "x": "Más allá de una camiseta"
        },
        {
          "t": "p",
          "x": "En lo personal, me toca hablar desde un lugar que pocas veces se ve. Muchos me conocen solo como el dirigente de Pumas de Salamanca, institución deportiva que ya cumple ocho años en Chile, y de Master Pumas, su hijo menor. Lo llevo con orgullo. Pero detrás de esa camiseta hay años de gestión social, deportiva y política como extranjero, lejos de nuestro país de origen y al servicio de la comunidad migrante. Es una labor agotadora, no lo niego, pero profundamente satisfactoria."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-pumas-familia.jpg",
          "pie": "Con la familia de Pumas de Salamanca, el club que ya cumple ocho años en Chile."
        },
        {
          "t": "p",
          "x": "Además de dedicarme al derecho migratorio y de acompañar a muchas familias en sus trámites de regularización, he procurado mostrar lo mejor de nuestra comunidad a través del deporte y la cultura. La Copa City 9 es el paso más reciente de ese camino. Por eso, más allá de un cargo en un club, me reconozco como un dirigente comprometido con la integración intercultural y deportiva de los extranjeros en Chile, con el sóftbol como pasión que nos une."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-encuentro-cancha.jpg",
          "pie": "Amistades que nacen en el diamante."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-amigos-diamante.jpg",
          "pie": "Compañeros y rivales, unidos por el sóftbol."
        },
        {
          "t": "h",
          "x": "Un punto de encuentro que mueve la economía"
        },
        {
          "t": "p",
          "x": "En poco tiempo, la Copa de las Nueve Ciudades se ha convertido en un punto de encuentro para jugadores, familias y amigos de la Cuarta Región, la Quinta Región y la Región Metropolitana. Su impacto, además, va más allá del terreno de juego. Cada jornada abre oportunidades a emprendedores locales que ofrecen lo mejor de su gastronomía, y genera empleo indirecto para quienes trabajan alrededor del espectáculo: arriendo de baños, entradas, estacionamiento, venta de implementos deportivos y mucho más. El sóftbol también mueve la economía de la zona."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-emprendedores.jpg",
          "pie": "Los domingos de sóftbol también son días de trabajo para los emprendedores de la zona."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-asado.jpg",
          "pie": "El asado entre amigos, parte de la vida de cada jornada."
        },
        {
          "t": "h",
          "x": "Seguiremos sumando"
        },
        {
          "t": "p",
          "x": "Hacemos todo esto por pasión al deporte y no como negocio. Tres meses después, el balance es claro: cuando se trabaja en equipo, los resultados llegan. Agradezco a cada jugador, delegado, umpire, fanático y emprendedor que ha hecho suya esta Copa, que hoy late en el corazón del centro de Chile. Y estoy seguro de que seguiremos sumando."
        },
        {
          "t": "img",
          "id": "assets/noticias/editorial-selfie-cancha.jpg",
          "pie": "Un domingo más en La Ligua Park."
        },
        {
          "t": "p",
          "x": "Migner Acosta Yánez\nPresidente de la Liga de Sóftbol de La Ligua y de la Copa City 9"
        }
      ]
    },
    {
      "id": "piratas-v-region-segunda-edicion",
      "tipo": "noticia",
      "titulo": "¡Al abordaje! Los Piratas de la V Región se suman a la segunda edición de la Copa City 9",
      "bajada": "La directiva de la Liga de La Ligua da la bienvenida oficial a un nuevo equipo para la \"Copa de las 9 ciudades\". Llegan con jugadores de toda la Quinta Región que vieron en este torneo el lugar perfecto para reencontrarse con el deporte que más los apasiona.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-19",
      "portada": "assets/noticias/piratas-v-region-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Se iza una nueva bandera en el Estadio La Ligua Park. Los Piratas de la V Región ya son parte oficial de la segunda edición de la Copa City 9, y la directiva de la Liga de La Ligua les da la más cordial bienvenida a la familia de la \"Copa de las 9 ciudades\"."
        },
        {
          "t": "h",
          "x": "Una tripulación de toda la región"
        },
        {
          "t": "p",
          "x": "Los Piratas reúnen a jugadores de distintas ciudades de la Quinta Región. Cada uno defendía otros colores o jugaba por su cuenta, y todos vieron en la Copa City 9 la oportunidad de volver a encontrarse en un mismo diamante. Más que un equipo nuevo, es un grupo de amigos y conocidos que se juntan para hacer lo que más les gusta: jugar softbol."
        },
        {
          "t": "h",
          "x": "Por qué eligieron la Copa City 9"
        },
        {
          "t": "p",
          "x": "La decisión habla bien del camino que ha recorrido el torneo. En su primera edición, la Copa City 9 se convirtió en una vitrina del softbol en el centro del país, con equipos de la Cuarta, la Quinta y la Región Metropolitana compitiendo cada domingo en un ambiente familiar. Ese espíritu es justamente el que buscaban los Piratas: competencia de verdad, sin perder la alegría de compartir."
        },
        {
          "t": "h",
          "x": "Bandera negra, corazón de softbol"
        },
        {
          "t": "p",
          "x": "Con su calavera, sus huesos cruzados y un estandarte rojo y negro, los Piratas llegan con una de las identidades más llamativas de la próxima temporada. Prometen dar que hablar dentro y fuera del terreno, y sumar a sus fanáticos a las gradas de La Ligua Park."
        },
        {
          "t": "img",
          "id": "assets/noticias/piratas-v-region-bandera.jpg",
          "pie": "La bandera de Los Piratas de la V Región"
        },
        {
          "t": "h",
          "x": "Los cupos se están llenando"
        },
        {
          "t": "p",
          "x": "Con la llegada de los Piratas, la segunda edición sigue tomando forma. Vikingos de La Ligua, Marabinos de Santiago, Caribe Power y otros equipos de Viña del Mar siguen en conversaciones con la directiva, pero el espacio es limitado: con un solo estadio, el torneo podrá recibir alrededor de 12 equipos. Los cupos se asignarán en los próximos días, así que los clubes que quieran estar en la \"Copa de las 9 ciudades\" deben confirmar cuanto antes."
        },
        {
          "t": "h",
          "x": "Bienvenidos a bordo"
        },
        {
          "t": "p",
          "x": "Desde la directiva de la Copa City 9, el mensaje es claro: ¡bienvenidos, Piratas! Que en cada domingo de softbol se iza una bandera más."
        }
      ]
    },
    {
      "id": "segunda-edicion-nuevos-equipos",
      "tipo": "noticia",
      "titulo": "Nuevos equipos tocan la puerta: así se perfila la segunda edición de la Copa City 9",
      "bajada": "Los Hijos de Hit, de La Calera, ya confirmaron su participación. Vikingos de La Ligua, Marabinos de Santiago y Caribe Power también quieren estar en la próxima \"Copa de las 9 ciudades\", que por ahora tiene espacio para unos 12 equipos.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-19",
      "portada": "assets/noticias/segunda-edicion-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "La primera edición de la Copa City 9 todavía se está jugando y la segunda ya despierta interés. En las últimas semanas, varios equipos de la zona central se acercaron a la directiva de la Liga de La Ligua para pedir un lugar en la próxima \"Copa de las 9 ciudades\". Es la mejor señal de que el torneo dejó de ser una apuesta y se convirtió en una vitrina del softbol en el centro del país."
        },
        {
          "t": "h",
          "x": "Hit de La Calera, el primer confirmado"
        },
        {
          "t": "p",
          "x": "El primer cupo ya tiene dueño. Los Hijos de Hit, equipo de la ciudad de La Calera, se comunicaron con la directiva y confirmaron su participación en la segunda edición. Llegan con un escudo de lobo y las ganas de medirse con los mejores de la zona."
        },
        {
          "t": "img",
          "id": "assets/noticias/ed2-hit-la-calera.jpg",
          "pie": "El escudo de Hit, Los Hijos de La Calera, primer equipo confirmado para la segunda edición"
        },
        {
          "t": "h",
          "x": "Vikingos de La Ligua: los históricos no lo descartan"
        },
        {
          "t": "p",
          "x": "Desde la casa también hay novedades. Los históricos Vikingos de La Ligua mostraron interés por sumarse y no descartan participar. Su llegada le daría a La Ligua un segundo representante en el torneo que se juega en su propio estadio."
        },
        {
          "t": "img",
          "id": "assets/noticias/ed2-vikingos-la-ligua.jpg",
          "pie": "Los históricos Vikingos de La Ligua"
        },
        {
          "t": "h",
          "x": "Marabinos llegaría desde Santiago"
        },
        {
          "t": "p",
          "x": "Marabinos, de Santiago, también manifestó su intención de competir. Su propuesta es armar un plantel que mezcle a jugadores que hoy disputan la Copa City 9 con peloteros que viajarían desde la capital, lo que le sumaría un nuevo rival de peso al torneo."
        },
        {
          "t": "img",
          "id": "assets/noticias/ed2-marabinos.jpg",
          "pie": "Marabinos, de Santiago, otro de los interesados"
        },
        {
          "t": "h",
          "x": "Caribe Power y equipos de Viña del Mar"
        },
        {
          "t": "p",
          "x": "A la lista se suma Caribe Power, que también mostró interés, junto a otros equipos de Viña del Mar que preguntaron por un cupo."
        },
        {
          "t": "img",
          "id": "assets/noticias/ed2-caribe-power.jpg",
          "pie": "El logo de Caribe Power"
        },
        {
          "t": "h",
          "x": "Una vitrina con un solo estadio"
        },
        {
          "t": "p",
          "x": "Tanto interés confirma que la Copa City 9 se ganó un espacio entre quienes quieren competir en el softbol de la zona central. Pero la directiva también es clara con su principal limitación: hay un solo estadio. Aunque quisiéramos recibir a todos los que tocan la puerta, nuestros cálculos indican que la segunda edición podría acoger a unos 12 equipos, organizados en dos grupos."
        },
        {
          "t": "h",
          "x": "Los cupos se confirman en los próximos días"
        },
        {
          "t": "p",
          "x": "En los próximos días la directiva irá confirmando a los equipos participantes. Los clubes interesados deben ponerse en contacto con la directiva de la Liga de La Ligua para asegurar su cupo en la segunda edición de la Copa City 9."
        }
      ]
    },
    {
      "id": "resultados-jornada-11",
      "tipo": "noticia",
      "titulo": "Resultados de la Jornada 11: Blessed se afianza y Pandas sube al cuarto lugar",
      "bajada": "Cinco juegos en La Ligua Park: Pandas ganó dos veces, Blessed Barber sumó su séptimo triunfo y Bombarderos y Litoral Maitencillo siguen en carrera por la semifinal.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-15",
      "portada": "assets/noticias/resultados-jornada-11.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "La Jornada 11 de la Copa City 9 se jugó el domingo 15 de noviembre en el Estadio La Ligua Park, con cinco encuentros que movieron la parte media de la tabla y encendieron la pelea por la semifinal."
        },
        {
          "t": "img",
          "id": "assets/noticias/resultados-jornada-11.jpg",
          "pie": ""
        },
        {
          "t": "h",
          "x": "Resultados"
        },
        {
          "t": "lista",
          "items": [
            "Litoral Maitencillo 15, Atléticos del Caribe 5",
            "Bombarderos de Illapel 13, Los Andes 8",
            "Blessed Barber 13, Máster Pumas 7",
            "Pandas de Quillota 22, Máster Pumas 3",
            "Pandas de Quillota 13, Atléticos del Caribe 11"
          ]
        },
        {
          "t": "h",
          "x": "Así queda la tabla"
        },
        {
          "t": "p",
          "x": "Blessed Barber afianza el liderato con 21 puntos tras su séptima victoria. Más atrás, Pumas de Salamanca y Bravos de La Calera suman 15 unidades, aunque los de Salamanca tienen dos juegos menos. Con su doble triunfo, Pandas de Quillota trepa al cuarto lugar con 13 puntos, seguido de cerca por Bombarderos de Illapel (12) y Litoral Maitencillo (10). Los tres van por el último boleto a la semifinal en las dos jornadas que quedan."
        },
        {
          "t": "lista",
          "items": [
            "1. Blessed Barber: 21 pts (7-1)",
            "2. Pumas de Salamanca: 15 pts (5-1)",
            "3. Bravos de La Calera: 15 pts (5-3)",
            "4. Pandas de Quillota: 13 pts (4-3-1)",
            "5. Bombarderos de Illapel: 12 pts (4-3)",
            "6. Litoral Maitencillo: 10 pts (3-3-1)",
            "7. Guaros de San Felipe: 9 pts (3-5)",
            "8. Los Andes: 6 pts (2-5)",
            "9. Atléticos del Caribe: 6 pts (2-5)",
            "10. Máster Pumas: 3 pts (1-7)"
          ]
        },
        {
          "t": "p",
          "x": "La tabla completa, con promedios y diferencia de carreras, está en la sección Posiciones."
        }
      ]
    },
    {
      "id": "julio-nunez-record-pesca",
      "tipo": "noticia",
      "titulo": "Julio Núñez: del diamante al mar, un récord que lleva sello venezolano",
      "bajada": "El jugador de Bombarderos de Illapel formó parte de la tripulación que capturó un ejemplar de 60,2 kilos en la región de Coquimbo, nuevo récord regional de pesca deportiva. Bejumero, dirigente sindical y líder en cada camarín, es uno de esos personajes que hacen grande al softbol de la zona.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-17",
      "equipo": "bombarderos",
      "portada": "assets/noticias/julio-nunez-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Hay personas que no caben en una sola descripción, y Julio Núñez es una de ellas. Pelotero, trabajador, dirigente sindical y, desde hace pocos días, protagonista de un récord regional de pesca deportiva. El jugador de Bombarderos de Illapel nunca imaginó que su nombre aparecería en los registros de una disciplina que hoy lo apasiona tanto como el softbol."
        },
        {
          "t": "h",
          "x": "Un domingo de doble pique"
        },
        {
          "t": "p",
          "x": "Fue el domingo 1 de noviembre. Una tripulación de cinco personas salió a bordo de una embarcación tipo zodiac para una jornada de pesca deportiva frente a las costas de la región de Coquimbo. A bordo iban un chileno, un uruguayo y tres venezolanos: Julio Núñez y Carlos Cira, ambos de Bejuma, en el estado Carabobo, y Víctor Tovar, de La Victoria, en el estado Aragua."
        },
        {
          "t": "img",
          "id": "assets/noticias/julio-nunez-cana.jpg",
          "pie": "Julio Núñez en plena faena, caña en mano, frente a las costas de la región de Coquimbo"
        },
        {
          "t": "p",
          "x": "En plena faena llegó el momento que todo pescador sueña: un doble pique. Hicieron falta más de 20 minutos de trabajo para subir los dos ejemplares al bote. El mayor marcó 60,2 kilos en la balanza y el segundo, 28,9. Según los propios pescadores, el récord regional estaba en 55 kilos y había sido conseguido en Punta de Choros. La noticia cruzó fronteras y llegó a medios venezolanos, orgullosos de la hazaña de sus paisanos."
        },
        {
          "t": "img",
          "id": "assets/noticias/julio-nunez-ejemplar.jpg",
          "pie": "El ejemplar de 60,2 kilos, ya a bordo"
        },
        {
          "t": "img",
          "id": "assets/noticias/julio-nunez-tripulacion.jpg",
          "pie": "Parte de la tripulación con los dos ejemplares del doble pique; Julio, a la derecha"
        },
        {
          "t": "h",
          "x": "Bejumero de pura cepa"
        },
        {
          "t": "p",
          "x": "Julio es venezolano, carabobeño de Bejuma, un pueblo de montaña de los que forman carácter. En Chile se ganó un lugar a punta de trabajo. Se desempeña en una empresa multinacional, donde fue precursor de los derechos laborales de sus compañeros, y hoy es dirigente sindical. Quienes lo conocen coinciden en lo mismo: es trabajador, frontal y querido por todos."
        },
        {
          "t": "h",
          "x": "Un líder con guante y bate"
        },
        {
          "t": "p",
          "x": "En el softbol, Julio es un líder nato. Es un rostro conocido en la región de Coquimbo: jugó en la liga de softbol de La Serena y en la desaparecida Liga de Ovalle, y también visitó Salamanca e Illapel para los cuadrangulares de la Liga del Choapa. A lo largo del camino vistió las camisetas de Orientales, Pandilleros y Pumas de Salamanca. Hoy disputa su segunda temporada con Bombarderos de Illapel en la Copa City 9 de la Liga de La Ligua, donde su equipo pelea uno de los boletos a la semifinal."
        },
        {
          "t": "img",
          "id": "assets/noticias/julio-nunez-pandilleros.jpg",
          "pie": "Julio Núñez en la lomita con la camiseta de Pandilleros"
        },
        {
          "t": "img",
          "id": "assets/noticias/julio-nunez-choapa.jpg",
          "pie": "En un cuadrangular de la Liga del Choapa, junto a la mascota de Pumas de Salamanca"
        },
        {
          "t": "img",
          "id": "assets/noticias/julio-nunez-softbol.jpg",
          "pie": "Julio, siempre querido en cada diamante que pisa"
        },
        {
          "t": "h",
          "x": "Orgullo de la Copa City 9"
        },
        {
          "t": "p",
          "x": "Historias como la de Julio son las que le dan sentido a este torneo. Detrás de cada uniforme hay una persona que dejó su tierra, que se levanta temprano para trabajar, que defiende a sus compañeros y que, cuando puede, sale a perseguir un sueño, ya sea en el diamante o en alta mar."
        },
        {
          "t": "p",
          "x": "Desde la Copa City 9 felicitamos a Julio Núñez por este logro y por ser un personaje que representa muy bien el gentilicio del buen venezolano. ¡Enhorabuena, Julio!"
        }
      ]
    },
    {
      "id": "reencuentro-raymundo-simon",
      "tipo": "noticia",
      "titulo": "Seis años después, el softbol los volvió a juntar",
      "bajada": "Raymundo Lezama y Simón Velázquez, amigos de Puerto Ordaz, se reencontraron en plena jornada de la Copa City 9 tras seis años sin verse.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-17",
      "portada": "assets/noticias/reencuentro-raymundo-simon-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Hay abrazos que valen más que un triunfo. El domingo 15 de noviembre, mientras Máster Pumas y Pandas de Quillota disputaban su encuentro, la Copa City 9 fue testigo de uno: el de Raymundo Lezama y Simón Velázquez, dos amigos venezolanos que llevaban unos seis años sin verse."
        },
        {
          "t": "img",
          "id": "assets/noticias/reencuentro-raymundo-simon.jpg",
          "pie": "Simón Velázquez (izquierda) y Raymundo Lezama (derecha), durante la jornada del domingo 15 de noviembre en la Copa City 9."
        },
        {
          "t": "p",
          "x": "Ambos son de Puerto Ordaz, en Ciudad Guayana, estado Bolívar. Allí se hicieron amigos con un bate y un guante en la mano: durante más de diez años compartieron vestuario, pasaron juntos por tres equipos y recorrieron buena parte de la región en busca de campeonatos."
        },
        {
          "t": "h",
          "x": "Los Gobernados Menos Yo"
        },
        {
          "t": "p",
          "x": "El primero de esos equipos, con el que pasaron años jugando, llevaba un nombre inconfundible: Los Gobernados Menos Yo. Un nombre atípico para un equipo de softbol, es cierto, pero muy propio de la picardía venezolana, de esa jerga de todos los días con la que los amigos se bautizan entre risas. Bajo esa camiseta fueron campeones en Ciudad Bolívar, en Caripito y en San Félix, y hoy Raymundo lo recuerda con nostalgia y con alegría, como quien repasa uno de los mejores capítulos de su vida: las risas en el dugout, los viajes de un pueblo a otro, los títulos y, sobre todo, los compañeros con los que compartió cada uno de ellos."
        },
        {
          "t": "p",
          "x": "«Éramos para arriba y para abajo, muy buenos amigos», recuerda Raymundo. Aquel grupo, dice, todavía guarda la esperanza de volver a juntarse algún día."
        },
        {
          "t": "h",
          "x": "Lo que se llevó el tiempo"
        },
        {
          "t": "p",
          "x": "Pero la situación de Venezuela los obligó a emigrar y cada uno siguió su camino. Con el tiempo llegaron también las pérdidas: la pandemia de covid se llevó a tres compañeros del equipo y la delincuencia a otros dos. En Puerto Ordaz quedaron pocos jugadores y, sin ellos, el equipo dejó de jugar."
        },
        {
          "t": "p",
          "x": "«A uno le afecta más, porque toda la vida fuimos un equipo que jugaba junto por donde fuera», cuenta Raymundo, sin esconder la nostalgia."
        },
        {
          "t": "h",
          "x": "El abrazo"
        },
        {
          "t": "p",
          "x": "Por eso el reencuentro de este domingo tuvo un sabor especial. Simón, que hoy defiende los colores de Pandas de Quillota y a quien Raymundo describe como un hombre «muy pana y familiar», se cruzó de nuevo con su amigo sobre el diamante de la Copa City 9."
        },
        {
          "t": "p",
          "x": "«No te imaginas la alegría que me dio verlo. Teníamos como seis años sin vernos. Es bonito que el softbol y esta Copa City 9, la de las nueve ciudades, nos junte nuevamente», dice Raymundo."
        },
        {
          "t": "p",
          "x": "Para él, la historia confirma lo que el deporte deja más allá del marcador: «Esto es una familia. Eso es lo que nos deja el juego: la amistad, la gente que uno conoce»."
        },
        {
          "t": "p",
          "x": "Eso es, precisamente, lo que busca la Copa City 9, la Copa de las 9 Ciudades: historias como esta, que permitan el reencuentro de jugadores lejos de sus tierras. Porque al final, el mejor récord de un torneo son las amistades que logra reunir."
        }
      ]
    },
    {
      "id": "pandas-gana-doble-jornada-11",
      "tipo": "noticia",
      "titulo": "Pandas gana por partida doble y se mete en la pelea por la semifinal",
      "bajada": "Los de Quillota vencieron a Máster Pumas y a Atléticos del Caribe en la Jornada 11 y llegan con 13 puntos a las dos últimas fechas. Bombarderos de Illapel y Litoral Maitencillo también ganaron: tres equipos van por el último boleto a la semifinal.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-15",
      "equipo": "pandas",
      "portada": "assets/noticias/pandas-doble-j11-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Domingo de doble jornada y de doble alegría para Quillota. Los Pandas salieron dos veces al diamante del Estadio La Ligua Park y las dos veces se fueron con la victoria. Primero aplastaron 22 a 3 a Máster Pumas, y en el cierre de la tarde doblegaron 13 a 11 a Atléticos del Caribe en un duelo de ida y vuelta. Con esos seis puntos, el equipo rosa y negro sube a 13 unidades y se mete de lleno en la pelea por la semifinal a falta de dos jornadas."
        },
        {
          "t": "img",
          "id": "assets/noticias/j11-pandas-atleticos-saludo.jpg",
          "pie": "Pandas y Atléticos se saludan tras el 13 a 11 de la tarde"
        },
        {
          "t": "h",
          "x": "Yonny Torres, misión cumplida"
        },
        {
          "t": "p",
          "x": "El gran protagonista del domingo fue su mánager y lanzador, Yonny Torres, que se llevó la victoria en los dos juegos. Fue su último trabajo antes de una pausa merecida: desde mañana disfruta de sus vacaciones familiares, y se va con la satisfacción del deber cumplido. Deja a su equipo en zona de clasificación y peleando por la semifinal."
        },
        {
          "t": "h",
          "x": "Alfonso Burgos, el MVP"
        },
        {
          "t": "p",
          "x": "El jugador más valioso de la jornada fue Alfonso Burgos, de Pandas, que recibió el reconocimiento de la Copa City 9 y Tolteros Norte como premio a su aporte en el doble triunfo de Quillota."
        },
        {
          "t": "img",
          "id": "assets/noticias/j11-pandas-reconocimiento.jpg",
          "pie": "Alfonso Burgos, de Pandas, con su reconocimiento como MVP de la jornada"
        },
        {
          "t": "h",
          "x": "Una tarde para la historia panda"
        },
        {
          "t": "p",
          "x": "La celebración lo dijo todo: jugadores, familias y fanáticas en la cancha, con cornetas y baile incluido. Pandas, que hasta hace pocas semanas miraba la tabla desde la mitad, hoy pelea de tú a tú por un lugar entre los cuatro mejores de la Copa City 9."
        },
        {
          "t": "h",
          "x": "Atléticos y Máster Pumas, contra las cuerdas"
        },
        {
          "t": "p",
          "x": "La doble victoria panda tuvo un costo alto para sus rivales. Atléticos del Caribe ya había caído a primera hora ante Litoral Maitencillo, y con la derrota de la tarde se quedó sin opciones de semifinal. Máster Pumas, que cayó 22 a 3, sufrió la misma suerte. A ambos solo les queda luchar por la Copa de Consolación."
        },
        {
          "t": "h",
          "x": "Bombarderos y Litoral no sueltan"
        },
        {
          "t": "p",
          "x": "Pandas no corre solo. Al mediodía, Bombarderos de Illapel le ganó a Los Andes y llegó a 12 puntos. Litoral Maitencillo, que abrió la jornada con su triunfo ante Atléticos, suma 10. Los tres irán por el último boleto a la semifinal, junto a Blessed Barber, Pumas de Salamanca y Bravos de La Calera, que hoy ocupan los tres primeros lugares de la tabla."
        },
        {
          "t": "img",
          "id": "assets/noticias/j11-pandas-premio.jpg",
          "pie": "Premiación en La Ligua Park durante la Jornada 11"
        },
        {
          "t": "h",
          "x": "Así llegan a la recta final"
        },
        {
          "t": "lista",
          "items": [
            "Pandas de Quillota: 13 puntos. Le queda un juego, ante Pumas de Salamanca.",
            "Bombarderos de Illapel: 12 puntos. Le quedan dos juegos, ante Máster Pumas y Litoral Maitencillo.",
            "Litoral Maitencillo: 10 puntos. Le quedan dos juegos, ante Los Andes y Bombarderos."
          ]
        },
        {
          "t": "h",
          "x": "Las cuentas"
        },
        {
          "t": "p",
          "x": "Bombarderos depende de sí mismo: si gana sus dos partidos llega a 18 puntos y ninguno de los otros dos lo alcanza. Pandas necesita vencer a Pumas y que Bombarderos tropiece al menos una vez. Litoral está obligado a ganar sus dos juegos, incluido el duelo directo ante Bombarderos, y esperar que Pandas pierda ante Pumas. Si Pandas gana, Litoral lo igualaría en 16 puntos y el boleto se definiría por desempate."
        },
        {
          "t": "img",
          "id": "assets/noticias/j11-reconocimiento-tolteros.jpg",
          "pie": "El reconocimiento de la jornada, junto al diamante de La Ligua Park"
        },
        {
          "t": "p",
          "x": "Quedan dos jornadas explosivas en la Copa City 9. Pandas, Bombarderos o Litoral: uno de ellos estará en la semifinal."
        }
      ]
    },
    {
      "id": "resumen-jornada-10",
      "tipo": "juego",
      "titulo": "Resumen de la Jornada 10: Cayó el campeón",
      "bajada": "Bravos de La Calera venció 25 a 15 a Guaros de San Felipe, que queda al borde de despedirse de la defensa del título.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-08",
      "portada": "assets/noticias/j10-bravos-celebra.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Así se vivió la Jornada 10 de la Copa City 9, jugada el domingo 8 de noviembre en el Estadio La Ligua Park. Este resumen reúne los titulares y resultados que acompañaron la portada de la página durante esa semana."
        },
        {
          "t": "h",
          "x": "Bendecidos, con pie y medio en la semifinal"
        },
        {
          "t": "img",
          "id": "assets/noticias/j10-blessed-bateador.jpg",
          "pie": "Bateador de Blessed Barber en el Estadio La Ligua Park"
        },
        {
          "t": "p",
          "x": "Blessed Barber ganó sus dos juegos, tomó el primer lugar de la Copa City 9 y dejó la semifinal prácticamente en el bolsillo."
        },
        {
          "t": "p",
          "x": "Lee el artículo completo en Noticias: «Bendecidos, con pie y medio en la semifinal»."
        },
        {
          "t": "h",
          "x": "Juego por juego"
        },
        {
          "t": "cita",
          "x": "Juego 1 · Los Andes 8, Blessed Barber's 11 · Blessed abrió el día con triunfo"
        },
        {
          "t": "img",
          "id": "assets/jornadas/j10-flyer.jpg",
          "pie": "Programación de la Jornada 10 de la Copa City 9"
        },
        {
          "t": "p",
          "x": "Blessed Barber venció 11 a 8 a Los Andes al mediodía, en el primero de sus dos juegos del domingo."
        },
        {
          "t": "cita",
          "x": "Juego 2 · Blessed Barber's 5, Bravos de La Calera 3 · Duelo de líderes para los morados"
        },
        {
          "t": "img",
          "id": "assets/noticias/j10-blessed-bateador.jpg",
          "pie": "Bateador de Blessed Barber en el Estadio La Ligua Park"
        },
        {
          "t": "p",
          "x": "En el juego de menos carreras del día, Blessed Barber le ganó 5 a 3 a Bravos de La Calera y se quedó con el primer lugar."
        },
        {
          "t": "cita",
          "x": "Juego 3 · Bravos de La Calera 25, Guaros de San Felipe 15 · ¡Récord de carreras!"
        },
        {
          "t": "p",
          "x": "Dos horas después de caer ante Blessed, Bravos anotó 25 carreras, la cifra más alta de un equipo en la Copa, y derrotó al campeón Guaros."
        }
      ]
    },
    {
      "id": "perfil-roberto-cubillan",
      "tipo": "perfil",
      "titulo": "Perfil City 9: 20 preguntas con Roberto Cubillán",
      "bajada": "Formado en el béisbol de Venezuela y República Dominicana y observado por organizaciones de Grandes Ligas, el cátcher maracucho es hoy el poder de Bombarderos de Illapel. Maestro mueblista, doble campeón jonronero y hombre de familia, cuenta lo duro que fue empezar en Chile y por qué el domingo es para disfrutar.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-12",
      "equipo": "bombarderos",
      "portada": "assets/noticias/roberto-cubillan-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Roberto Cubillán es maracucho y creció con un guante y un bate en la mano. Hizo carrera en el béisbol desde las categorías infantiles hasta la juvenil en Venezuela y en República Dominicana, y fue observado por organizaciones de equipos de las Grandes Ligas, hasta que una lesión le cerró ese camino. En Chile ha vestido las camisetas de Marabinos, Guanareños y Pumas de Salamanca, y en cada equipo dejó la misma carta de presentación: el poder de su bate. Esas credenciales lo llevaron a ser contratado por su equipo actual, Bombarderos de Illapel. Estas son sus 20 respuestas."
        },
        {
          "t": "img",
          "id": "assets/noticias/roberto-cubillan-pumas-rojo.jpg",
          "pie": ""
        },
        {
          "t": "h",
          "x": "Bloque 1: La persona, la familia y el día a día"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "1. ¿Cómo te llamas y de qué ciudad y país vienes?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Roberto Cubillán, y vengo de Maracaibo, estado Zulia."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "2. ¿Con quién vives en Chile?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Vivo con mi esposa, y tengo casi toda mi familia más cercana acá en Chile."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "3. ¿Cuál era tu sueño cuando eras niño?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Ser jugador profesional y llegar a Grandes Ligas."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "4. ¿A qué te dedicabas en tu país y qué haces hoy en Chile?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Yo me dedicaba al béisbol en República Dominicana hasta que me lesioné y no pude seguir. Acá en Chile soy maestro mueblista."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "5. ¿En qué año llegaste a Chile y qué fue lo más duro al principio?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Llegué en el 2020, y lo más duro fue poder establecernos acá en Chile, ya que nos tocó, como a la mayoría, vivir arrimados y dormir en la sala de un departamento de una pieza."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "6. ¿Cuál es tu comida favorita de tu tierra y tu plato chileno preferido?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Mi comida favorita de Venezuela es el arroz con pollo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "7. ¿Qué música o artista no puede faltar en tu auto o en tus audífonos?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Gilberto Santa Rosa. Ese es el hombre."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "8. Si pudieras tener el auto de tus sueños, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Un Camaro."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "9. ¿Qué consejo les das a los niños y jóvenes que te ven jugar o trabajar?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Que sean disciplinados en el camino que desean emprender."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "10. En una sola palabra, ¿qué significa tu familia para ti?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Amor."
        },
        {
          "t": "h",
          "x": "Bloque 2: La pasión por el sóftbol"
        },
        {
          "t": "img",
          "id": "assets/noticias/roberto-cubillan-pumas-salamanca.jpg",
          "pie": "Junto a un compañero de Pumas de Salamanca, otra de las camisetas que ha defendido en Chile"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "11. ¿A qué edad empezaste a jugar o a meterte en el sóftbol?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Empecé a los 19 años."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "12. ¿Por qué juegas o te gusta el sóftbol y no otro deporte?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Por el hecho de haber jugado béisbol toda mi vida, y porque no soy bueno para otro deporte."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "13. ¿Cuál es tu posición en el campo o tu rol en el equipo?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Soy el cátcher del equipo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "14. ¿Cuál ha sido tu momento o logro más grande en el sóftbol?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Haber quedado campeón jonronero en dos ligas distintas al mismo tiempo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "15. ¿Qué es lo que más te gusta del ambiente de los domingos de sóftbol?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "El hecho de compartir con mis compañeros."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "16. Si tuvieras que definir el sóftbol en una palabra, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Hobby."
        },
        {
          "t": "h",
          "x": "Bloque 3: La Copa City 9"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "17. ¿En qué equipo juegas o qué función cumples en la Copa City 9?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Soy del equipo Bombarderos, y bueno, soy un jugador más."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "18. ¿Cuál es tu meta principal con tu equipo para este torneo?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Bueno, que lleguemos a la final y quedemos campeones."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "19. ¿Cómo ves el trabajo y la gestión de la actual directiva de la Liga de La Ligua?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Creo que le han puesto empeño y han levantado una liga desde cero. Eso va a atraer a buenos equipos."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "20. ¿Qué les dices a los fanáticos y a las familias que nos acompañan cada fin de semana?"
        },
        {
          "t": "r",
          "quien": "Roberto Cubillán",
          "x": "Que disfrutemos del domingo, ya que todos vamos a distraernos. No nos lo tomemos muy a pecho, que es solo un juego. Evitemos problemas y apoyen fuertemente a su equipo."
        },
        {
          "t": "img",
          "id": "assets/noticias/roberto-cubillan-terno.jpg",
          "pie": ""
        }
      ]
    },
    {
      "id": "jornada-11-programacion",
      "tipo": "noticia",
      "titulo": "Jornada 11: cinco juegos este domingo en La Ligua Park",
      "bajada": "Atléticos, Pandas y Máster Pumas juegan dos veces en una jornada maratónica que arranca a las 10:00 y cierra a las 18:00. Transmisión en vivo por YouTube e Instagram.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-11",
      "portada": "assets/noticias/jornada-11-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "La Copa City 9 vuelve este domingo 15 de noviembre al Estadio La Ligua Park con la Jornada 11: cinco juegos desde las 10:00 hasta el último lanzamiento de la tarde. Atléticos del Caribe, Pandas de Quillota y Máster Pumas tendrán doble jornada."
        },
        {
          "t": "img",
          "id": "assets/noticias/jornada-11-flyer.jpg",
          "pie": "Programación de la Jornada 11 · Domingo 15 de noviembre · Estadio La Ligua Park"
        },
        {
          "t": "h",
          "x": "Juego por juego"
        },
        {
          "t": "lista",
          "items": [
            "10:00 · Atléticos del Caribe vs Litoral Maitencillo",
            "12:00 · Bombarderos de Illapel vs Los Andes",
            "14:00 · Blessed Barber vs Máster Pumas",
            "16:00 · Pandas de Quillota vs Atléticos del Caribe",
            "18:00 · Máster Pumas vs Pandas de Quillota"
          ]
        },
        {
          "t": "img",
          "id": "assets/noticias/jornada-11-juego1.jpg",
          "pie": "Juego 1 · 10:00 · Atléticos del Caribe vs Litoral Maitencillo"
        },
        {
          "t": "img",
          "id": "assets/noticias/jornada-11-juego2.jpg",
          "pie": "Juego 2 · 12:00 · Bombarderos de Illapel vs Los Andes"
        },
        {
          "t": "img",
          "id": "assets/noticias/jornada-11-juego3.jpg",
          "pie": "Juego 3 · 14:00 · Blessed Barber vs Máster Pumas"
        },
        {
          "t": "img",
          "id": "assets/noticias/jornada-11-juego4.jpg",
          "pie": "Juego 4 · 16:00 · Pandas de Quillota vs Atléticos del Caribe"
        },
        {
          "t": "img",
          "id": "assets/noticias/jornada-11-juego5.jpg",
          "pie": "Juego 5 · 18:00 · Máster Pumas vs Pandas de Quillota"
        },
        {
          "t": "p",
          "x": "Todos los juegos se transmiten en vivo por YouTube e Instagram en @ligadesoftbol_laligua y @mignerentodo. ¡Los esperamos en La Ligua Park!"
        }
      ]
    },
    {
      "id": "perfil-alexis-colina",
      "tipo": "perfil",
      "titulo": "Perfil City 9: 20 preguntas con Alexis Colina",
      "bajada": "El segunda base y campocorto de Pumas de Salamanca llegó de Los Guayos, Carabobo, en 2021. Comerciante, fundador del equipo Los Guayos en Santiago y alguna vez al frente de la liga, habla de los hijos que extraña, de su fe y de por qué los sueños no tienen fronteras.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-11",
      "equipo": "pumas",
      "portada": "assets/noticias/alexis-colina-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Alexis Alexander Colina Vásquez, \"Colina\" para el mundo del softbol, es carabobeño de Los Guayos y trabajador desde los 12 años. Llegó a Chile en 2021, levantó su propio negocio y fundó un equipo de softbol en Santiago. Hoy juega con Pumas de Salamanca en la Copa City 9. Estas son sus 20 respuestas."
        },
        {
          "t": "h",
          "x": "Bloque 1: La persona, la familia y el día a día"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "1. ¿Cómo te llamas y de qué ciudad y país vienes?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Mi nombre es Alexis Alexander Colina Vásquez, aunque deportivamente me conocen como Colina. Soy orgullosamente venezolano, del estado Carabobo, específicamente de un pueblo llamado Los Guayos. Actualmente vivo en Santiago, Chile, una ciudad que me ha brindado muchas oportunidades y donde he podido crecer tanto personal como profesionalmente."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "2. ¿Con quién vives en Chile?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Actualmente vivo con una amiga, quien ha sido una parte fundamental de mi vida. Hemos construido muchas cosas juntos y siempre tratamos de apoyarnos en cada proyecto y cada desafío. Para mí, tener a alguien que te acompañe en los buenos y malos momentos es una bendición."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "3. ¿Cuál era tu sueño cuando eras niño?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Desde pequeño siempre soñé con salir adelante, tener mis propias cosas y poder ayudar a mi familia. Con los años entendí que los sueños no se cumplen solos, sino con sacrificio, disciplina y mucha fe en Dios."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "4. ¿A qué te dedicabas en tu país y qué haces hoy en Chile?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "En Venezuela me dedicaba a hacer cualquier trabajo honrado, porque desde los 12 años siempre he sido un muchacho trabajador independiente. Al llegar a Chile continué trabajando fuertemente hasta lograr tener mi propio negocio, una tienda de ropa virtual en Instagram. Poco a poco fui teniendo otras entradas de dinero, como comprar y vender autos. A eso me dedico actualmente: soy comerciante."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "5. ¿En qué año llegaste a Chile y qué fue lo más duro al principio?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Llegué a Chile en el año 2021. Creo que una de las cosas más difíciles de emigrar es dejar atrás a tu familia, tus costumbres y comenzar prácticamente desde cero en otro país. Pero también aprendí que las dificultades te hacen más fuerte y que cada sacrificio tiene su recompensa. Hoy agradezco las oportunidades que he tenido en este país. Tengo muchos años sin ver a mis hijos, los extraño muchísimo y anhelo con locura poder algún día volver a abrazarlos y decirles lo mucho que los amo."
        },
        {
          "t": "img",
          "id": "assets/noticias/alexis-colina-turno.jpg",
          "pie": ""
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "6. ¿Cuál es tu comida favorita de tu tierra y tu plato chileno preferido?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "De Venezuela, sin duda alguna, me quedo con la arepa. Es una de esas comidas que nunca pueden faltar y que siempre te recuerdan tus raíces. En cuanto a la comida chilena, no tengo un plato favorito como tal, pero disfruto muchísimo un buen asado o un completo italiano."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "7. ¿Qué música o artista no puede faltar en tu auto o en tus audífonos?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Me gusta mucho la salsa porque representa mis raíces venezolanas y nuestras tradiciones. Pero también disfruto bastante el dembow, así que tengo gustos musicales variados. Todo depende del momento y del ánimo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "8. Si pudieras tener el auto de tus sueños, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Me gustan mucho las camionetas grandes, especialmente las Toyota o las Honda. Me encanta su presencia, comodidad y estilo. Son de esos gustos que espero algún día poder cumplir."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "9. ¿Qué consejo les das a los niños y jóvenes que te ven jugar o trabajar?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Que nunca permitan que las circunstancias limiten sus sueños. Que sean disciplinados, respetuosos y constantes. No importa de dónde vengas ni cuántas veces te equivoques, lo importante es levantarte y seguir trabajando por lo que quieres. Y, sobre todo, que nunca pierdan la fe en Dios."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "10. En una sola palabra, ¿qué significa tu familia para ti?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Todo. Porque mi familia es mi motivación, y que sepan que yo voy a ser ese tipo de la familia que Dios usa para cambiar toda la historia de su familia. Los amo."
        },
        {
          "t": "h",
          "x": "Bloque 2: La pasión por el sóftbol"
        },
        {
          "t": "img",
          "id": "assets/noticias/alexis-colina-swing.jpg",
          "pie": ""
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "11. ¿A qué edad empezaste a jugar o a meterte en el sóftbol?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Comencé a jugar béisbol a los 12 años en Venezuela. Desde entonces nació mi pasión por este deporte. Con el tiempo también me involucré en el sóftbol, una disciplina que disfruto muchísimo y que hoy forma parte importante de mi vida."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "12. ¿Por qué juegas o te gusta el sóftbol y no otro deporte?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Porque es un deporte que me apasiona. Me gusta competir, exigirme y compartir con mis compañeros. Para mí no se trata solamente de ganar o perder, sino de disfrutar cada juego, aprender y seguir mejorando."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "13. ¿Cuál es tu posición en el campo o tu rol en el equipo?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Me desempeño principalmente como segunda base y campocorto. Son posiciones que me gustan porque requieren concentración, rapidez y responsabilidad. Siempre trato de aportar tanto ofensiva como defensivamente y dar lo mejor de mí por el equipo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "14. ¿Cuál ha sido tu momento o logro más grande en el sóftbol?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Creo que uno de mis mayores logros ha sido poder crear mi propio equipo de sóftbol en Santiago de Chile, Los Guayos, junto con mi hermano Daniel Carballo y Cristian Toro, que son fundadores conmigo del equipo. Una experiencia que me dejó muchos aprendizajes, grandes amistades y la satisfacción de haber contribuido con nuestro deporte. Más allá de los títulos individuales, eso tiene un valor muy especial para mí."
        },
        {
          "t": "img",
          "id": "assets/noticias/alexis-colina-los-guayos.jpg",
          "pie": "Los Guayos, el equipo que Alexis fundó en Santiago"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "15. ¿Qué es lo que más te gusta del ambiente de los domingos de sóftbol?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "El ambiente familiar, la rivalidad sana y la pasión que demuestra cada equipo. Me gusta ver a las familias apoyando, a los jugadores compartiendo y a las personas disfrutando de un domingo diferente. Eso es lo bonito del deporte: que une a las personas."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "16. Si tuvieras que definir el sóftbol en una palabra, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Pasión. Porque cuando realmente amas este deporte, lo vives dentro y fuera del terreno."
        },
        {
          "t": "h",
          "x": "Bloque 3: La Copa City 9"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "17. ¿En qué equipo juegas o qué función cumples en la Copa City 9?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Actualmente juego con Pumas de Salamanca, un equipo que me dio la oportunidad de jugar con ellos: un grupo unido, competitivo y comprometido."
        },
        {
          "t": "img",
          "id": "assets/noticias/alexis-colina-pumas.jpg",
          "pie": "Con la familia de Pumas de Salamanca"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "18. ¿Cuál es tu meta principal con tu equipo para este torneo?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Nuestra meta es competir al máximo nivel y luchar por el campeonato. Pero más allá de los resultados, quiero que seamos un equipo unido, disciplinado y que se respete dentro y fuera del terreno. Porque los campeonatos son importantes, pero el compañerismo, la responsabilidad y la unión también lo son."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "19. ¿Cómo ves el trabajo y la gestión de la actual directiva de la Liga de La Ligua?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Personalmente, veo muy bien el trabajo que está realizando la directiva actual. Yo tuve la oportunidad de estar al frente de la liga y sé que no es una responsabilidad fácil. Hay que dedicar tiempo, tener paciencia y tomar decisiones que muchas veces no son sencillas. Hoy puedo decir con mucha humildad que siento que están haciendo las cosas incluso mejor de lo que las hice yo, y eso me alegra muchísimo. Porque esto nunca se ha tratado de quién lo hace mejor, sino de que nuestro deporte siga creciendo. Cuentan con mi respeto, mi reconocimiento y mi apoyo cuando lo necesiten. Al final, todos queremos lo mismo: una liga cada día mejor."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "20. ¿Qué les dices a los fanáticos y a las familias que nos acompañan cada fin de semana?"
        },
        {
          "t": "r",
          "quien": "Alexis Colina",
          "x": "Primero que nada, agradecerles de corazón por su apoyo. Ustedes son una parte fundamental de nuestra liga. Los invito a que sigan acompañándonos, que disfruten cada encuentro y que apoyen siempre con respeto. Queremos que el sóftbol de La Ligua siga creciendo y que cada domingo sea una verdadera fiesta deportiva para toda la familia."
        },
        {
          "t": "h",
          "x": "Para cerrar"
        },
        {
          "t": "cita",
          "x": "“Soy Alexis Colina, venezolano de nacimiento, orgulloso de mis raíces y agradecido con Chile por las oportunidades. Creo firmemente que con Dios, disciplina, humildad y perseverancia podemos lograr grandes cosas. Porque los sueños no tienen fronteras.”"
        }
      ]
    },
    {
      "id": "wilmer-borjas-campeon-bate-cerro-navia",
      "tipo": "noticia",
      "titulo": "Wilmer Borjas, campeón bate en Cerro Navia: el zurdo que llena de alegría cada tarde de softbol",
      "bajada": "El lanzador y utility zuliano, jugador insignia de los Pumas de Salamanca, recibió el galardón de campeón bate de la Liga de Cerro Navia, en un torneo donde los Pumas terminaron en el tercer lugar de la categoría Caliche Chata.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-11",
      "equipo": "pumas",
      "portada": "assets/noticias/wilmer-borjas-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Hay jugadores que llenan una planilla y hay jugadores que llenan una tarde. Wilmer Borjas pertenece a los segundos. Cada vez que toma el bate o sube a la lomita, la fanaticada de los Pumas sabe que algo puede pasar, y los amantes del softbol, sin importar la camiseta, se acomodan para mirar. Hoy, mientras defiende el azul y amarillo en la Copa City 9, llega una noticia que confirma lo que en la cancha ya se sabía: Wilmer Borjas es el campeón bate de la Liga de Cerro Navia."
        },
        {
          "t": "h",
          "x": "Un premio con sabor a historia"
        },
        {
          "t": "p",
          "x": "El reconocimiento llegó con la participación de los Pumas de Salamanca en el torneo de la Liga de Cerro Navia, en Santiago, donde el club se quedó con el tercer lugar en la categoría Caliche Chata. Terminar como el mejor bateador de toda una liga capitalina no es casualidad: es fruto de constancia, disciplina y de un ojo que pocos tienen en la caja de bateo."
        },
        {
          "t": "img",
          "id": "assets/noticias/wilmer-borjas-premiacion.jpg",
          "pie": ""
        },
        {
          "t": "h",
          "x": "Un pelotero para todas las posiciones"
        },
        {
          "t": "p",
          "x": "Lanzador reconocido y utility de verdad, Wilmer puede cubrir todas las bases y cualquier posición del campo. Con el madero es un zurdo de poder capaz de abrir el line-up o de asumir la responsabilidad del tercer bate. Esa versatilidad lo convierte en el tipo de pelotero que todo mánager quisiera tener. ¡Jugador acostumbrado a echarse al equipo a sus hombros!"
        },
        {
          "t": "h",
          "x": "De Illapel a Santiago, siempre con jerarquía"
        },
        {
          "t": "p",
          "x": "En la provincia del Choapa ha vestido dos camisetas: debutó con los Cerveceros de Illapel y luego se convirtió en pieza fundamental de los Pumas de Salamanca durante varias temporadas. Ha jugado torneos en Salamanca, Illapel, La Serena, La Ligua y Ovalle, y en Santiago ha tenido un recorrido importante con equipos como Santiago Bistró, Los Theckes y Aligators, entre otros. En cada uno de esos campeonatos ha dejado claro su nivel."
        },
        {
          "t": "img",
          "id": "assets/noticias/wilmer-borjas-pumas.jpg",
          "pie": ""
        },
        {
          "t": "h",
          "x": "Raíces zulianas y un sueño de béisbol profesional"
        },
        {
          "t": "p",
          "x": "Wilmer es venezolano, zuliano, y de joven estuvo muy ligado al béisbol, al punto de firmar con la organización de los Cachorros de Chicago. Un accidente le impidió continuar su carrera profesional, pero no apagó su pasión: como beisbolista ya había dado grandes pasos y muchas satisfacciones a su familia, y esa misma entrega la sigue mostrando hoy en cada diamante de softbol."
        },
        {
          "t": "h",
          "x": "Una familia de deportistas"
        },
        {
          "t": "p",
          "x": "Wilmer es profesor de profesión en Venezuela y hoy, en Chile, trabaja en una fábrica, sin dejar de lado su pasión por el diamante. Su esposa, Marvin MacGregor, también es deportista: fue seleccionada del Zulia en atletismo. Y su hija menor, Sofía Borjas, despunta como futbolista en la categoría sub 15 de la U de Chile. El talento, sin duda, viene de familia."
        },
        {
          "t": "img",
          "id": "assets/noticias/wilmer-borjas-campo.jpg",
          "pie": ""
        },
        {
          "t": "p",
          "x": "Desde la Copa City 9 celebramos este logro de un jugador que honra el softbol con su juego y con su ejemplo. ¡Felicitaciones, Wilmer Borjas!"
        },
        {
          "t": "p",
          "x": "Foto de portada: @agvisuals.cl"
        }
      ]
    },
    {
      "id": "resumen-jornada-9",
      "tipo": "juego",
      "titulo": "Resumen de la Jornada 9: Pumas ruge dos veces y manda en la Copa City 9",
      "bajada": "Doblete de Pumas de Salamanca, se acabó el invicto de Bravos y Guaros sigue con vida. Así se vivió una jornada de cinco juegos en el Estadio La Ligua Park.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-01",
      "portada": "assets/jornadas/j9-pumas-celebra.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Así se vivió la Jornada 9 de la Copa City 9, jugada el domingo 1 de noviembre en el Estadio La Ligua Park. Este resumen reúne los titulares y resultados que acompañaron la portada de la página durante esa semana."
        },
        {
          "t": "h",
          "x": "Juego por juego"
        },
        {
          "t": "cita",
          "x": "Juego 1 · Atléticos del Caribe 11, Pumas de Salamanca 21 · ¡Remontada felina!"
        },
        {
          "t": "img",
          "id": "assets/jornadas/j9-dugout-pumas.jpg",
          "pie": "Jugadores de Pumas de Salamanca en el dugout"
        },
        {
          "t": "p",
          "x": "Pumas de Salamanca vino de atrás, encendió los bates y terminó arrollando 21 carreras por 11 a Atléticos del Caribe en el juego que abrió la Jornada 9."
        },
        {
          "t": "cita",
          "x": "Juego 2 · Pumas de Salamanca 14, Los Andes 6 · Pumas va por la segunda y no perdona"
        },
        {
          "t": "img",
          "id": "assets/jornadas/j9-pumas-ronda.jpg",
          "pie": "Pumas de Salamanca reunido en el campo antes del juego"
        },
        {
          "t": "p",
          "x": "Sin tiempo para respirar, Pumas de Salamanca firmó su segunda victoria del día: 14 carreras por 6 ante Los Andes, y se queda solo en la cima de la tabla."
        },
        {
          "t": "cita",
          "x": "Juego 3 · Bombarderos de Illapel 6, Bravos de La Calera 2 · ¡Se acabó el invicto!"
        },
        {
          "t": "img",
          "id": "assets/jornadas/j9-bombarderos.jpg",
          "pie": "Jugador de Bombarderos de Illapel lanza la bola a primera"
        },
        {
          "t": "p",
          "x": "Bravos de La Calera llegaba con marca perfecta de 4-0, pero Bombarderos de Illapel lo frenó en seco y lo derrotó 6 carreras por 2 en el juego más cerrado de la jornada."
        },
        {
          "t": "cita",
          "x": "Juego 4 · Pandas de Quillota 3, Guaros de San Felipe 16 · Guaros sigue con vida"
        },
        {
          "t": "img",
          "id": "assets/jornadas/j9-pandas-guaros.jpg",
          "pie": "Bateador de Pandas frente al receptor de Guaros"
        },
        {
          "t": "p",
          "x": "Con la espalda contra la pared, Guaros de San Felipe respondió con 16 carreras, despachó 16 por 3 a Pandas de Quillota y se mantiene en la pelea por la clasificación."
        },
        {
          "t": "cita",
          "x": "Juego 5 · Bravos de La Calera 7, Pandas de Quillota 14 · Pandas divide honores"
        },
        {
          "t": "img",
          "id": "assets/jornadas/j9-pandas.jpg",
          "pie": "Jugadores de Pandas de Quillota en el Estadio La Ligua Park"
        },
        {
          "t": "p",
          "x": "Pandas de Quillota se levantó del golpe de la mañana, venció 14 carreras por 7 a Bravos de La Calera y le propinó su segunda derrota seguida en el mismo domingo."
        }
      ]
    },
    {
      "id": "j10-cayo-el-campeon",
      "tipo": "juego",
      "titulo": "Cayó el campeón",
      "bajada": "Bravos de La Calera venció 25 a 15 a Guaros de San Felipe en el cierre de la Jornada 10 y dejó al actual campeón al borde de despedirse de la defensa del título.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-08",
      "portada": "assets/noticias/j10-bravos-celebra.jpg",
      "equipo": "bravos",
      "bloques": [
        {
          "t": "p",
          "x": "El último juego del domingo en el Estadio La Ligua Park tenía cartel de final anticipada y no defraudó. Bravos de La Calera derrotó 25 a 15 a Guaros de San Felipe, el actual campeón, y lo dejó con un pie fuera de la carrera por las semifinales de la Copa City 9."
        },
        {
          "t": "p",
          "x": "Bravos tuvo que sobreponerse a un día largo. Dos horas antes había caído 5 a 3 ante Blessed Barber en un juego de pocas carreras, y llegó al duelo de las 4 de la tarde obligado a reaccionar frente a la ofensiva más productiva del torneo. La respuesta fue una lluvia de carreras: sus 25 anotaciones son la cifra más alta de un equipo en un solo juego de la Copa City 9, una más que las 24 que el propio Bravos le hizo a Máster Pumas en septiembre."
        },
        {
          "t": "p",
          "x": "Guaros no se quedó atrás con el bate. Anotó 15 carreras, una cifra que en esta Copa alcanza para ganar casi cualquier partido, pero no esta vez. Las 40 carreras del juego lo convierten en el segundo partido con más anotaciones del torneo, detrás del 23 a 22 con que Atléticos del Caribe venció a Guaros en octubre. El campeón protagonizó los dos juegos más abiertos de la Copa y perdió ambos."
        },
        {
          "t": "h",
          "x": "Las cuentas del campeón"
        },
        {
          "t": "p",
          "x": "Con la derrota, Guaros queda con 9 puntos (3-5) y ya disputó 8 de sus 9 partidos. Le queda un solo juego, ante Pumas de Salamanca, y aunque lo gane, su techo es de 12 puntos. Tres equipos ya están fuera de su alcance: Blessed Barber (18), Pumas de Salamanca (15) y Bravos de La Calera (15)."
        },
        {
          "t": "p",
          "x": "¿Está eliminado? Matemáticamente, todavía no. Revisamos las más de un millón y medio de combinaciones posibles de los 13 juegos que faltan. Para llegar al cuarto lugar, Guaros tiene que vencer a Pumas y que ningún otro equipo lo supere, algo que solo ocurre por dos caminos: un empate múltiple en 12 puntos que se defina por relación de carreras, donde hoy Guaros tiene ventaja, por ejemplo si Máster Pumas, colista del torneo, gana sus tres juegos, incluido uno ante el líder Blessed; o que al menos dos de los juegos que faltan terminen empatados. Pasa en apenas 2 de cada 100 escenarios."
        },
        {
          "t": "p",
          "x": "Por eso decimos que cayó el campeón: salvo un milagro, la corona cambiará de dueño. Su objetivo realista pasa a ser la Copa de Consolación, que reúne a los equipos del quinto al octavo lugar."
        },
        {
          "t": "h",
          "x": "Bravos, a un paso"
        },
        {
          "t": "p",
          "x": "Para Bravos el triunfo vale doble. Llega a 15 puntos (5-3) y 100 carreras anotadas, iguala a Pumas de Salamanca detrás del líder Blessed Barber y corta una racha de tres derrotas seguidas: las dos de la Jornada 9 y la de este mismo domingo ante Blessed."
        },
        {
          "t": "p",
          "x": "Le queda un juego, ante Pumas de Salamanca, y según nuestros cálculos termina entre los cuatro primeros en más del 99% de las combinaciones posibles. El boleto a semifinales está casi en sus manos."
        },
        {
          "t": "p",
          "x": "El campeón cierra su fase regular ante Pumas de Salamanca. Ya no depende de sí mismo, pero en esta Copa nadie se ha ido sin pelear."
        },
        {
          "t": "p",
          "x": "Transmisión en vivo por YouTube e Instagram: @ligadesoftbol_laligua y @mignerentodo."
        }
      ]
    },
    {
      "id": "j10-bendecidos-pie-y-medio-semifinal",
      "tipo": "juego",
      "titulo": "Bendecidos, con pie y medio en la semifinal",
      "bajada": "Blessed Barber ganó sus dos juegos de la Jornada 10, 11 a 8 ante Los Andes y 5 a 3 ante Bravos de La Calera, tomó el primer lugar de la Copa City 9 y dejó la semifinal prácticamente en el bolsillo.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-08",
      "portada": "assets/noticias/j10-blessed-bateador.jpg",
      "equipo": "blessed",
      "bloques": [
        {
          "t": "p",
          "x": "Doble jornada y doble alegría para Blessed Barber. El equipo de La Ligua jugó dos veces este domingo en el Estadio La Ligua Park y ganó las dos: venció 11 a 8 a Los Andes al mediodía y 5 a 3 a Bravos de La Calera a las 2 de la tarde."
        },
        {
          "t": "h",
          "x": "Dos victorias, dos caras"
        },
        {
          "t": "p",
          "x": "Ante Los Andes cumplió el papel de favorito, aunque tuvo que trabajar. Los Andes le anotó 8 carreras, una cifra alta para la defensa menos castigada de la Copa, pero el bate de Blessed respondió con 11 y se llevó el primer triunfo del día."
        },
        {
          "t": "p",
          "x": "El segundo triunfo pesó más. Bravos de La Calera llegaba igualado con Blessed en 12 puntos, como su rival directo por los primeros lugares de la tabla, y el duelo fue un juego cerrado y de pocas carreras: 5 a 3 para los morados. El dato que lo dice todo: ese mismo Bravos anotó 25 carreras dos horas más tarde ante Guaros."
        },
        {
          "t": "p",
          "x": "Los resultados confirman lo que los números venían diciendo. Blessed Barber recibe 7,4 carreras por juego, el promedio más bajo del torneo, con 52 carreras en contra en siete partidos."
        },
        {
          "t": "h",
          "x": "Primero en la tabla"
        },
        {
          "t": "p",
          "x": "Con 18 puntos y récord de 6-1, Blessed Barber es el nuevo líder de la Copa City 9, tres puntos por encima de Pumas de Salamanca y Bravos de La Calera. Le quedan dos juegos: ante Máster Pumas y ante Atléticos del Caribe."
        },
        {
          "t": "p",
          "x": "Revisamos todas las combinaciones posibles de los 13 juegos que faltan y en ninguna Blessed termina con cuatro equipos por encima en puntos. Solo un escenario extremo lo pondría en riesgo: que pierda sus dos juegos y que Bravos, Bombarderos de Illapel y Atléticos del Caribe ganen todos los suyos para empatarlo en 18 puntos. Aun así, la definición pasaría por la relación de carreras. Ningún otro equipo de la Copa está tan cerca de la semifinal: tiene un pie adentro y el otro en el umbral."
        },
        {
          "t": "p",
          "x": "Con el boleto prácticamente asegurado, la meta ahora es terminar primero: en semifinales, el líder de la fase regular enfrenta al cuarto lugar."
        },
        {
          "t": "p",
          "x": "Transmisión en vivo por YouTube e Instagram: @ligadesoftbol_laligua y @mignerentodo."
        }
      ]
    },
    {
      "id": "directiva-trabajo-que-no-se-ve",
      "tipo": "opinion",
      "titulo": "Lo que no se ve antes del domingo: el trabajo de la directiva de la Copa City 9",
      "bajada": "Cada domingo, La Ligua Park amanece listo para jugar. Detrás de ese campo hay una semana entera de trabajo silencioso, hecho por tres hombres que viven en La Ligua y que le regalan su tiempo al sóftbol.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-07",
      "portada": "assets/noticias/directiva-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Quien llega un domingo al Estadio La Ligua Park ve un campo marcado, las mallas en su lugar, las gradas armadas, el sonido funcionando, un narrador al micrófono y un anotador siguiendo cada turno al bate. Ve a los árbitros listos, el agua fría para los jugadores y la transmisión en vivo. Lo que casi nadie ve es todo lo que pasa antes de que se lance la primera bola. Hoy quiero escribir sobre eso."
        },
        {
          "t": "h",
          "x": "Tres vecinos de La Ligua al servicio del campeonato"
        },
        {
          "t": "p",
          "x": "La directiva de la Copa City 9 somos cuatro personas, y tres de ellas viven en La Ligua: Wilson Terán, director de mantenimiento; Pedro Rojas, secretario, y Yosguar García, “el Árabe”, tesorero. Ellos tres son el corazón de la parte del trabajo que nadie ve."
        },
        {
          "t": "p",
          "x": "Todos tienen su trabajo, su familia y sus obligaciones, como cualquiera. Aun así, entre semana sacan tiempo de su vida diaria para volver al campo. Recogen la basura que queda después de cada domingo, le hacen mejoras al terreno y podan el monte, que en esta época del año crece sin descanso. Lo hacen sin cámaras ni aplausos, muchas veces al final de la tarde, cuando el sol ya se está escondiendo detrás de los cerros. Gracias a ellos, cuando los equipos llegan el domingo, el campo está listo."
        },
        {
          "t": "img",
          "id": "assets/noticias/directiva-wilson-poda.jpg",
          "pie": "Wilson Terán, director de mantenimiento, poda el monte en los alrededores del campo."
        },
        {
          "t": "img",
          "id": "assets/noticias/directiva-pedro-poda.jpg",
          "pie": "Pedro Rojas, secretario, desbrozadora en mano en La Ligua Park."
        },
        {
          "t": "img",
          "id": "assets/noticias/directiva-pedro-atardecer.jpg",
          "pie": "Pedro Rojas al caer la tarde, después de una jornada de poda."
        },
        {
          "t": "img",
          "id": "assets/noticias/directiva-wilson-atardecer.jpg",
          "pie": "Wilson Terán, al atardecer, listo para seguir con el trabajo en el campo."
        },
        {
          "t": "h",
          "x": "El domingo también se trabaja, y mucho"
        },
        {
          "t": "p",
          "x": "En cada jornada nos toca de todo: poner y quitar las mallas, pintar y marcar el terreno, armar las gradas, instalar la electricidad y el sonido, narrar los juegos y anotar cada partido. También recaudamos el aporte de los equipos, pagamos a los árbitros y compramos el agua para los jugadores. Cuando termina el último out y todos se van a casa, todavía queda desarmar y ordenar."
        },
        {
          "t": "img",
          "id": "assets/noticias/directiva-yosguar-narracion.jpg",
          "pie": "Yosguar García, “el Árabe”, tesorero, micrófono en mano en la caseta de narración y transmisión."
        },
        {
          "t": "h",
          "x": "Y el trabajo sigue durante la semana"
        },
        {
          "t": "p",
          "x": "Una vez cerrada la jornada empieza otra parte del trabajo. Hay que cargar las estadísticas de cada juego, actualizar la tabla de posiciones, armar la programación de la siguiente jornada y coordinarla con los equipos, que muchas veces tienen complicaciones. Además está la página web, donde publicamos resultados, noticias, perfiles y votaciones, y están las redes sociales, donde contamos lo que pasa en la Copa para que la conozcan más allá de La Ligua Park. Todo eso es visibilizar el torneo, y no se hace solo."
        },
        {
          "t": "h",
          "x": "Un trabajo mancomunado"
        },
        {
          "t": "p",
          "x": "Nadie en esta directiva hace todo, pero entre todos lo hacemos todo. Lo que hacemos no es un cargo, es un compromiso con un campeonato que reúne a diez equipos de nueve ciudades y que se ha convertido en punto de encuentro para cientos de jugadores, familias y aficionados."
        },
        {
          "t": "p",
          "x": "Por eso quise escribir estas líneas. Quiero darle las gracias públicamente a Wilson, a Pedro y a Yosguar por todo lo que hacen sin que nadie se los pida. Quiero también hacer una invitación a los equipos, jugadores y aficionados: cuidemos el campo. Cada bolsa de basura que se lleva de vuelta a casa y cada botella que no queda tirada en las gradas es una tarde menos de limpieza para quienes mantienen este espacio para todos."
        },
        {
          "t": "p",
          "x": "Aquí pueden ver parte de ese trabajo:"
        },
        {
          "t": "video",
          "url": "https://www.instagram.com/reel/Dfa6Mp5tWLP/",
          "pie": "Limpieza y poda del campo de juego de La Ligua Park"
        },
        {
          "t": "p",
          "x": "La próxima vez que lleguen a La Ligua Park y encuentren el campo listo, recuerden que alguien estuvo ahí entre semana, con una desbrozadora al hombro, para que el domingo pudiéramos jugar."
        },
        {
          "t": "img",
          "id": "assets/noticias/directiva-migner-presidente.jpg",
          "pie": "Migner Acosta Yánez, presidente de la directiva de la Copa City 9."
        },
        {
          "t": "p",
          "x": "Migner Acosta Yánez\nPresidente de la directiva, Copa City 9 · Liga de Sóftbol de La Ligua"
        }
      ]
    },
    {
      "id": "limpieza-poda-la-ligua-park",
      "tipo": "noticia",
      "titulo": "La Ligua Park se pone a punto: limpieza y poda del campo de juego",
      "bajada": "Mira en este reel los trabajos de limpieza y poda en el Estadio La Ligua Park, la casa de la Copa City 9.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-06",
      "bloques": [
        {
          "t": "p",
          "x": "El Estadio La Ligua Park, sede única de la Copa City 9, recibió trabajos de limpieza y poda del campo de juego para que los equipos encuentren el diamante en las mejores condiciones en las próximas jornadas."
        },
        {
          "t": "video",
          "url": "https://www.instagram.com/reel/Dfa6Mp5tWLP/",
          "pie": "Limpieza y poda del campo de juego de La Ligua Park"
        }
      ]
    },
    {
      "id": "equipos-bravos-de-la-calera",
      "tipo": "noticia",
      "titulo": "Bravos de La Calera: del mercado al diamante, con el corazón en cada base",
      "bajada": "Trabajan desde temprano entre cajas, frutas y verduras en el mercado de La Calera. Cuando termina la jornada, cambian el delantal por el guante. Así son los Bravos, el equipo vinotinto que llegó a la Copa City 9 para recordarnos por qué amamos este deporte.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-06",
      "equipo": "bravos",
      "portada": "assets/noticias/bravos-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "En la Copa City 9 hay equipos con historia y equipos con estrellas. Los Bravos de La Calera tienen algo que no se compra ni se entrena: hambre de jugar. La mayoría de sus peloteros son trabajadores del mercado de su ciudad, hombres que madrugan, cargan, venden y atienden durante horas, y que aun así, cuando cae la tarde, todavía tienen energía para tomar un bate. Un día decidieron que el sóftbol no podía quedarse solo en conversaciones de pasillo, se juntaron, se inscribieron y hoy defienden el nombre de La Calera frente a las mejores novenas de la zona centro."
        },
        {
          "t": "p",
          "x": "Al frente está Víctor Román, el N° 20, que cumple doble función: dirige desde la línea y capitanea desde el terreno. Es la voz que ordena, el que da el ejemplo y el que mantiene unido a un grupo que trabaja junto toda la semana y que el fin de semana se convierte en familia."
        },
        {
          "t": "h",
          "x": "Un equipo joven que juega sonriendo"
        },
        {
          "t": "p",
          "x": "Si algo distingue a los Bravos es la alegría. Es un equipo mayoritariamente joven y se nota en el dugout: celebran cada hit como si fuera el último, se animan después de cada error y contagian a las gradas del Estadio La Ligua Park. Pero que nadie confunda la sonrisa con falta de seriedad, porque cuando la pelota está en juego, los Bravos corren."
        },
        {
          "t": "h",
          "x": "La velocidad, su mejor arma"
        },
        {
          "t": "p",
          "x": "Su gran fortaleza está en las piernas. Los Bravos corren las bases como pocos en el torneo: convierten sencillos en dobles, toman la base extra en cada descuido y obligan a la defensa rival a jugar apurada. Esa presión constante genera tiros desviados, errores y carreras que no aparecen en ningún pronóstico. No es casualidad que sean el segundo equipo con más triples de la Copa (6). Contra los Bravos, un rodado tranquilo nunca es una jugada segura."
        },
        {
          "t": "h",
          "x": "El poder viene en familia"
        },
        {
          "t": "p",
          "x": "Si la velocidad pone a los corredores en base, los encargados de traerlos a home son los hermanos Carlos Javier (N° 8) y Carlos Gabriel (N° 9), el corazón del lineup calerano. Van mano a mano en la carrera de jonrones: Carlos Gabriel encabeza la tabla de toda la Copa City 9 con 4 cuadrangulares y Carlos Javier le sigue los pasos con 3. Entre los dos suman 7 de los 11 jonrones del equipo."
        },
        {
          "t": "p",
          "x": "La pelea fraterna también se juega en las impulsadas, y ahí los hermanos ocupan los dos primeros lugares del torneo: Carlos Javier lidera con 14 carreras traídas al plato y Carlos Gabriel lo escolta con 12, mientras batea para .476. Una competencia de sangre que entusiasma a sus compañeros y preocupa a los lanzadores rivales."
        },
        {
          "t": "h",
          "x": "Una ofensiva que no da respiro"
        },
        {
          "t": "p",
          "x": "Los números del equipo hablan solos. En seis juegos, los Bravos han anotado 72 carreras, un promedio de 12 por compromiso, con 11 jonrones, 26 dobles y un promedio colectivo de .352. Tienen además la segunda mejor diferencia de carreras de la Copa (+26), solo detrás de Pumas de Salamanca. Con piernas que presionan y bates que castigan, la ofensiva calerana combina lo mejor de dos mundos."
        },
        {
          "t": "h",
          "x": "Un comienzo soñado y una pelea abierta"
        },
        {
          "t": "p",
          "x": "Los Bravos arrancaron la Copa City 9 con cuatro victorias seguidas que sorprendieron a todos: 21 a 7 ante Atléticos del Caribe, 24 a 4 ante Master Pumas, 10 a 9 ante Los Andes y 8 a 6 ante Litoral Maitencillo. Con esa marca perfecta se pusieron entre los equipos a vencer."
        },
        {
          "t": "p",
          "x": "Luego llegó el domingo 1 de noviembre, que recordó lo exigente de este torneo. Bombarderos de Illapel les quitó el invicto (6 a 2) y, ese mismo día, Pandas de Quillota les propinó la segunda derrota (14 a 7). Hoy, con 4 ganados, 2 perdidos y 12 puntos, los Bravos marchan terceros y están en plena lucha por la clasificación. Este domingo 8 de noviembre, a las 16:00, enfrentan a Guaros de San Felipe, el actual campeón, en un juego que puede valer media temporada. Si algo han demostrado estos muchachos es que saben levantarse."
        },
        {
          "t": "p",
          "x": "Porque los Bravos ya ganaron algo más importante. Demostraron que después de una jornada larga de trabajo todavía queda espacio para la pasión, para el compañerismo y para soñar en grande. En La Calera, el mercado cierra temprano, pero el corazón de los Bravos sigue latiendo en el diamante."
        },
        {
          "t": "cita",
          "x": "¡Arriba, Bravos!"
        },
        {
          "t": "h",
          "x": "Ficha del equipo"
        },
        {
          "t": "lista",
          "items": [
            "Ciudad: La Calera",
            "Colores: vinotinto",
            "Mánager y capitán: Víctor Román (N° 20)",
            "Récord: 4 ganados, 2 perdidos · 12 puntos · 3° en la tabla",
            "Fortaleza: velocidad en las bases",
            "Poder ofensivo: los hermanos Carlos Javier (N° 8) y Carlos Gabriel (N° 9)",
            "Próximo juego: domingo 8 de noviembre, 16:00, ante Guaros de San Felipe"
          ]
        },
        {
          "t": "img",
          "id": "assets/noticias/bravos-roster-1.jpg",
          "pie": "Roster oficial de Bravos de La Calera (parte 1)"
        },
        {
          "t": "img",
          "id": "assets/noticias/bravos-roster-2.jpg",
          "pie": "Roster oficial de Bravos de La Calera (parte 2)"
        }
      ]
    },
    {
      "id": "pumas-convivencia-halloween",
      "tipo": "noticia",
      "titulo": "Pumas celebró en familia: asado, Halloween y dos victorias en La Ligua Park",
      "bajada": "Jugadores, esposas, familiares y amigos de Pumas de Salamanca convirtieron el costado izquierdo del Estadio La Ligua Park en su casa para festejar Halloween y las dos victorias del día con un asado de club.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-05",
      "equipo": "pumas",
      "portada": "assets/noticias/pumas-convivencia-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Los Pumas y sus amigos celebraron una tarde distendida con asado y bebidas, aprovechando de festejar Halloween y las dos victorias del día. Entre risas, jugadores, esposas de jugadores, familiares y amigos, Pumas de Salamanca se apoderó de la parte izquierda del campo de La Ligua Park para hacer allí su espacio de convivencia de club."
        },
        {
          "t": "p",
          "x": "Las esposas de los jugadores y demás familiares ayudaron a preparar el asado, mientras los peloteros cumplían con su misión de jugar. Concluidas las obligaciones deportivas, llegó el momento de la distracción y el compartir."
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-02.jpg",
          "pie": "La familia Puma reunida en el costado izquierdo del Estadio La Ligua Park"
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-03.jpg",
          "pie": ""
        },
        {
          "t": "h",
          "x": "Se abrió el barril"
        },
        {
          "t": "p",
          "x": "Uno de los jonroneros del día, Juan Chirinos, abrió el barril y prendió la fiesta al compartir el asado. Antonio Olivares se despojó del uniforme y destapó las frías, mientras que el debutante Julio Piñeiro activó las provisiones que tenía en su camioneta."
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-04.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-05.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-06.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-07.jpg",
          "pie": ""
        },
        {
          "t": "p",
          "x": "Howard González, el pelotero más antiguo del equipo, destapó el elixir escocés para quienes quisieran probarlo. Julio \"La Bestia\" se decidió por la Coca-Cola, al igual que el matador Wilmer Borjas, mientras que Kelvin, Accemed, Daniel Romero y Ramjses Acosta se alistaban para degustar el asado con chimichurri. A la fiesta también se sumaron Keivel González y Ronaly Vera."
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-08.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-09.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-10.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-11.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-12.jpg",
          "pie": ""
        },
        {
          "t": "h",
          "x": "Asignaturas pendientes"
        },
        {
          "t": "p",
          "x": "Quedó una asignatura pendiente con Alexis Colina y Cristian Toro, quienes compartieron solo un rato por compromisos en Santiago. De Néstor Alvizu conversaremos en el próximo capítulo."
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-13.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-14.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-15.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-16.jpg",
          "pie": ""
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-17.jpg",
          "pie": ""
        },
        {
          "t": "cita",
          "x": "Un Pumas reestructurado renueva no solo su roster, sino también el sentimiento familiar que siempre ha distinguido a este equipo."
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-18.jpg",
          "pie": "Orgullo Puma en La Ligua Park"
        },
        {
          "t": "h",
          "x": "Rumbo a Los Molles"
        },
        {
          "t": "p",
          "x": "Terminado el asado, los peloteros y sus familias alistaron los autos y partieron hasta la famosa playa de Los Molles, donde la celebración continuó dentro y fuera del mar."
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-19.jpg",
          "pie": "La familia Puma en la playa de Los Molles"
        },
        {
          "t": "img",
          "id": "assets/noticias/pumas-convivencia-20.jpg",
          "pie": "La celebración siguió a orillas del mar"
        }
      ]
    },
    {
      "id": "pronosticos-jornada-10",
      "tipo": "opinion",
      "titulo": "Jornada 10: el domingo que empieza a dibujar la semifinal",
      "bajada": "Nadie puede sellar su boleto a semifinales este domingo en La Ligua Park, y nadie puede quedar fuera de esa pelea. Pero los cuatro juegos de la Jornada 10 pueden dejar a Bravos y Blessed Barber con un pie en la fase final y a Guaros y Pandas al borde del abismo.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-05",
      "portada": "assets/noticias/pronosticos-j10-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Quedan 16 juegos de fase regular y la Copa City 9 entra en su tramo decisivo. Con 10 equipos que se enfrentan todos contra todos, cada club disputa 9 partidos: los cuatro primeros avanzan a la semifinal, del quinto al octavo pelean la Copa de Consolación y los dos últimos se despiden del torneo. Este domingo 8 de noviembre se juega la Jornada 10, con cuatro encuentros que mueven, y mucho, la parte media de la tabla."
        },
        {
          "t": "img",
          "id": "assets/noticias/flyer-jornada-10.jpg",
          "pie": "Programación de la Jornada 10 · Domingo 8 de noviembre · Estadio La Ligua Park"
        },
        {
          "t": "h",
          "x": "Así llega la tabla"
        },
        {
          "t": "lista",
          "items": [
            "1. Pumas de Salamanca · 15 pts (5-1)",
            "2. Blessed Barber · 12 pts (4-1)",
            "3. Bravos de La Calera · 12 pts (4-2)",
            "4. Bombarderos de Illapel · 9 pts (3-3)",
            "5. Guaros de San Felipe · 9 pts (3-4)",
            "6. Pandas de Quillota · 7 pts (2-3-1)",
            "7. Litoral Maitencillo · 7 pts (2-3-1)",
            "8. Los Andes · 6 pts (2-3)",
            "9. Atléticos del Caribe · 6 pts (2-3)",
            "10. Máster Pumas · 3 pts (1-5)"
          ]
        },
        {
          "t": "p",
          "x": "Pumas de Salamanca manda con 15 puntos y la mejor ofensiva del torneo después de Guaros. Detrás, Blessed Barber y Bravos de La Calera igualan en 12, aunque Blessed tiene un juego menos y la defensa más sólida de la Copa: apenas 41 carreras recibidas. El cuarto puesto, hoy de Bombarderos, es la frontera más disputada del campeonato."
        },
        {
          "t": "h",
          "x": "Lo que no puede pasar este domingo"
        },
        {
          "t": "p",
          "x": "Hicimos las cuentas con todas las combinaciones de resultados posibles y hay una conclusión clara: ningún equipo puede asegurar su lugar en semifinales este domingo, y ninguno puede quedar matemáticamente eliminado de esa carrera. La definición llegará a partir del 15 de noviembre."
        },
        {
          "t": "p",
          "x": "Lo que sí está escrito: Pumas de Salamanca ya no puede terminar fuera de los ocho primeros. Aunque descansa este domingo, tiene garantizada, como mínimo, la Copa de Consolación."
        },
        {
          "t": "h",
          "x": "Juego por juego: nuestros pronósticos"
        },
        {
          "t": "cita",
          "x": "10:00 AM · Pandas de Quillota vs Atléticos del Caribe"
        },
        {
          "t": "p",
          "x": "Pandas llega con 7 puntos y Atléticos con 6. Los de Quillota vienen de vencer 14-7 a Bravos y también de caer 16-3 ante Guaros, en una misma jornada. Atléticos es el equipo que más carreras ha permitido después de Máster Pumas (87), y ese dato inclina la balanza. Para Pandas es un juego de vida o muerte: si pierde, en cerca de ocho de cada diez escenarios queda sin opciones de semifinal tras la Jornada 11. Pronóstico: ligera ventaja para Pandas."
        },
        {
          "t": "img",
          "id": "assets/noticias/pronosticos-j10-pandas.jpg",
          "pie": "Pandas de Quillota, obligado a ganar el domingo ante Atléticos del Caribe"
        },
        {
          "t": "cita",
          "x": "12:00 M · Los Andes vs Blessed Barber"
        },
        {
          "t": "p",
          "x": "Blessed Barber, con récord de 4-1, es el favorito más claro de la jornada. Los Andes, que juega dos partidos seguidos ese día, enfrenta a la defensa más tacaña del torneo en el primero de ellos. Si Blessed gana, asegura terminar entre los ocho primeros y da un paso enorme hacia la semifinal. Pronóstico: Blessed Barber, con claridad."
        },
        {
          "t": "cita",
          "x": "2:00 PM · Litoral Maitencillo vs Los Andes"
        },
        {
          "t": "p",
          "x": "El juego más parejo del domingo. Litoral suma 7 puntos y Los Andes 6, con números ofensivos y defensivos casi calcados. El cansancio puede pesar en Los Andes, que vendrá de jugar al mediodía. El que pierda este duelo quedará muy comprometido en la lucha por el cuarto lugar y pasará a mirar, sobre todo, hacia la Copa de Consolación. Pronóstico: juego de pronóstico reservado, con mínima ventaja para Litoral."
        },
        {
          "t": "cita",
          "x": "4:00 PM · Bravos de La Calera vs Guaros de San Felipe"
        },
        {
          "t": "p",
          "x": "El plato fuerte. Guaros, actual campeón, es el equipo que más carreras ha anotado en la Copa (97), pero ya jugó 7 de sus 9 partidos y solo le quedan este y el juego ante Pumas. Bravos tiene 12 puntos y viene de dos derrotas seguidas en la Jornada 9. Si Bravos gana, asegura los ocho primeros y queda muy cerca de la semifinal; si gana además a Pumas el 15 de noviembre, la clasificación estaría prácticamente sellada. Si Guaros pierde, su techo baja a 12 puntos y en tres de cada cuatro escenarios quedaría fuera de la carrera por semifinales tras la Jornada 11. Pronóstico: leve ventaja para Bravos, pero cuidado con el bate de Guaros."
        },
        {
          "t": "img",
          "id": "assets/noticias/pronosticos-j10-turno.jpg",
          "pie": "Estadio La Ligua Park, escenario de la Jornada 10"
        },
        {
          "t": "h",
          "x": "Mirando al 15 de noviembre"
        },
        {
          "t": "lista",
          "items": [
            "Pumas de Salamanca: enfrenta a Pandas y a Bravos en la Jornada 11. Si gana ambos, clasifica a semifinales sin depender de nadie; con una sola victoria, clasifica en casi todas las combinaciones posibles.",
            "Máster Pumas: juega ante Pandas y Bombarderos. Una sola derrota lo deja sin semifinal; si pierde los dos, queda eliminado también de la Copa de Consolación.",
            "Bombarderos de Illapel: con 9 puntos y un calendario accesible (Máster Pumas, Litoral y Los Andes), es el gran candidato a quedarse con el cuarto boleto."
          ]
        },
        {
          "t": "h",
          "x": "La pelea por la Copa de Consolación"
        },
        {
          "t": "p",
          "x": "Del quinto al octavo puesto hay seis equipos peleando por cuatro lugares: Guaros, Pandas, Litoral, Los Andes, Atléticos y, según cómo le vaya, Bombarderos. Atléticos y Los Andes tienen a su favor que aún les quedan cuatro partidos; en contra, que tendrán que ganarlos casi todos. Máster Pumas, con 3 puntos, necesita un milagro para entrar en zona de consolación."
        },
        {
          "t": "h",
          "x": "El termómetro de la Copa"
        },
        {
          "t": "p",
          "x": "Probabilidad estimada de cada equipo según su rendimiento en carreras anotadas y recibidas, simulando los 16 juegos que restan (semifinal / consolación / eliminado):"
        },
        {
          "t": "lista",
          "items": [
            "Pumas de Salamanca: más de 99% / menos de 1% / 0%",
            "Blessed Barber: 99% / 1% / 0%",
            "Bravos de La Calera: 89% / 11% / 0%",
            "Bombarderos de Illapel: 48% / 50% / 2%",
            "Litoral Maitencillo: 19% / 65% / 16%",
            "Pandas de Quillota: 16% / 73% / 10%",
            "Guaros de San Felipe: 12% / 84% / 5%",
            "Los Andes: 11% / 65% / 24%",
            "Atléticos del Caribe: 6% / 50% / 44%",
            "Máster Pumas: menos de 1% / 2% / 98%"
          ]
        },
        {
          "t": "p",
          "x": "Estimación propia y no oficial. El sóftbol se juega en el terreno y cualquier pronóstico puede cambiar con un solo inning."
        },
        {
          "t": "h",
          "x": "Nuestra apuesta"
        },
        {
          "t": "p",
          "x": "Si los favoritos cumplen, el domingo por la noche Blessed Barber y Bravos de La Calera tendrán asegurado como mínimo el octavo puesto, Pandas respirará y Guaros quedará contra las cuerdas, obligado a vencer a Pumas en su último partido. Pero esta Copa ya demostró que no respeta favoritos: Máster Pumas le quitó el invicto a Pumas y Bombarderos remontó ante Atléticos. Nos vemos el domingo en La Ligua Park."
        },
        {
          "t": "p",
          "x": "Transmisión en vivo por YouTube e Instagram: @ligadesoftbol_laligua y @mignerentodo."
        }
      ]
    },
    {
      "id": "perfil-jorge-arenas",
      "tipo": "perfil",
      "titulo": "Perfil City 9: 20 preguntas con Jorge Arenas",
      "bajada": "El bateador designado de Atléticos del Caribe llegó de Maracaibo en 2017 y descubrió el softbol a los 34 años. Habla de su fe, de su familia, de la tarde en Puchuncaví en que bateó de 9-8 y de por qué cada domingo de pelota lo devuelve a su tierra.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-03",
      "equipo": "atleticos",
      "portada": "assets/noticias/jorge-arenas-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Jorge Luis Arenas Zambrano es maracucho de nacimiento y hombre de fe. Técnico en telecomunicaciones, llegó a Chile en diciembre de 2017 y hoy vive junto a su esposa y sus dos hijos. Encontró el softbol a los 34 años y, desde entonces, cada domingo en el diamante le devuelve la alegría del niño que soñaba con las Grandes Ligas. Hoy batea para Atléticos del Caribe. Estas son sus 20 respuestas."
        },
        {
          "t": "h",
          "x": "Bloque 1: La persona, la familia y el día a día"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "1. ¿Cómo te llamas y de qué ciudad y país vienes?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Mi nombre es Jorge Luis Arenas Zambrano y soy de Maracaibo, Venezuela."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "2. ¿Con quién vives en Chile?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "¡Sí! Vivo con mi esposa y mis dos hermosos hijos."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "3. ¿Cuál era tu sueño cuando eras niño?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Jugar en las Grandes Ligas."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "4. ¿A qué te dedicabas en tu país y qué haces hoy en Chile?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "En Venezuela era técnico en una empresa de telecomunicaciones de televisión por cable llamada Net Uno. Hoy en Chile, afortunadamente, trabajo en el mismo rubro, en Cable de la Costa, que pertenece a GTD Manquehue."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "5. ¿En qué año llegaste a Chile y qué fue lo más duro al principio?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Llegué en diciembre de 2017. Lo más duro al principio fue adaptarme al cambio de clima y al entorno; algunas personas no eran nada amables."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "6. ¿Cuál es tu comida favorita de tu tierra y tu plato chileno preferido?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "De mi tierra me encanta la corvina con yuca y queso de mano. Y de Chile me gusta el pastel de choclo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "7. ¿Qué música o artista no puede faltar en tu auto o en tus audífonos?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Realmente no tengo un género definido. Me gusta todo tipo de música, pero mayormente escucho música cristiana."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "8. Si pudieras tener el auto de tus sueños, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Honestamente no soy materialista, pero si pudiera elegir, elegiría una camioneta Chevrolet del año."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "9. ¿Qué consejo le das hoy a los niños y jóvenes que te ven jugar o trabajar?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Les diría que confíen en Dios y que no se apoyen en su propia prudencia. Que amen, obedezcan y respeten a sus padres. Que a veces la vida los va a golpear y a herir (nos pasa a todos), pero que vale la pena luchar por sus sueños; que luchen por lo que realmente los haga felices y los llene de paz."
        },
        {
          "t": "cita",
          "x": "“Vale la pena luchar por sus sueños; que luchen por lo que realmente los haga felices y los llene de paz.”"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "10. En una sola palabra: ¿qué significa tu familia para ti?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Todo."
        },
        {
          "t": "img",
          "id": "assets/noticias/jorge-arenas.jpg",
          "pie": "Jorge Arenas, bateador designado de Atléticos del Caribe."
        },
        {
          "t": "h",
          "x": "Bloque 2: La pasión por el softbol"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "11. ¿A qué edad empezaste a jugar o a meterte en el softbol?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "A los 34 años."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "12. ¿Por qué juegas softbol y no otro deporte?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Me gusta porque me recuerda mi niñez y me hace sentir como el niño que fue feliz jugando al béisbol, sin importar nada más."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "13. ¿Cuál es tu posición en el campo o tu rol en el equipo?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Me gusta jugar en la segunda base, pero mayormente juego como bateador designado."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "14. ¿Cuál ha sido tu momento o logro más grande en el softbol?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Mi momento fue en un triangular que se realizó en Puchuncaví, que además ganamos. Bateé de 9-8, incluyendo un cuadrangular."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "15. ¿Qué es lo que más te gusta del ambiente de los domingos de softbol?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Lo que más me gusta es que me hace sentir como si estuviera en mi tierra."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "16. Si tuvieras que definir el softbol en una palabra, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Adrenalina."
        },
        {
          "t": "h",
          "x": "Bloque 3: La Copa City 9"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "17. ¿En qué equipo juegas o qué función cumples en la Copa City 9?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Juego en Atléticos del Caribe."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "18. ¿Cuál es tu meta principal con tu equipo para este torneo?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Mejorar tanto a nivel ofensivo como defensivo, para poder aportar solidez al equipo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "19. ¿Cómo ves el trabajo y la gestión de la actual directiva de la Liga de La Ligua?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Les pondría un 6, en la escala del 1 al 7. Lo han hecho muy bien, pero queda un toque por mejorar."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "20. ¿Qué le dices a la fanaticada y a las familias que nos acompañan cada fin de semana?"
        },
        {
          "t": "r",
          "quien": "Jorge Arenas",
          "x": "Les digo que estamos felices, y que más que una fanaticada somos una familia luchando por un mismo sentir. Son una parte muy importante para nosotros. Les diría que nos sigan apoyando, que todo esto forma parte de nosotros, de nuestras raíces, y que no lo dejemos morir. Valoremos lo que nos identifica, lo que nos pertenece, y sigamos disfrutando sanamente."
        },
        {
          "t": "h",
          "x": "Ficha del pelotero"
        },
        {
          "t": "lista",
          "items": [
            "Nombre: Jorge Luis Arenas Zambrano",
            "Origen: Maracaibo, Venezuela",
            "En Chile: desde diciembre de 2017",
            "Familia: su esposa y sus dos hijos",
            "Oficio: técnico en telecomunicaciones (televisión por cable)",
            "Equipo: Atléticos del Caribe",
            "Posición: bateador designado y segunda base",
            "Su gran tarde: 9-8 con un cuadrangular en el triangular de Puchuncaví, que ganaron",
            "Comida: corvina con yuca y queso de mano (Venezuela) · pastel de choclo (Chile)",
            "Música: cristiana",
            "El softbol en una palabra: adrenalina"
          ]
        },
        {
          "t": "p",
          "x": "Fueron las 20 respuestas de Jorge Arenas, de Atléticos del Caribe. Gracias, Jorge, por compartir tu historia con la familia de la Copa City 9."
        }
      ]
    },
    {
      "id": "perfil-pedro-rojas-rossell",
      "tipo": "perfil",
      "titulo": "Perfil City 9: 20 preguntas con Pedro Rojas Rossell",
      "bajada": "El center field de Atléticos del Caribe y secretario de la Copa City 9 llegó desde Adícora, en el estado Falcón, con el sueño intacto de la pelota. Hablamos de su familia, de su vida en Chile, de cómo se enamoró del softbol en Bogotá y de su meta en el torneo: ser campeón.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-03",
      "equipo": "atleticos",
      "portada": "assets/noticias/pedro-rojas-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Pedro José Rojas Rossell es de esos peloteros que se hacen notar sin levantar la voz. Desde el center field cubre terreno, lee a los bateadores rivales y ordena a sus compañeros; fuera del diamante, trabaja como secretario de la Copa City 9. Nacido en Adícora, en la península de Paraguaná, estado Falcón, llegó a Chile en 2021 y hoy defiende los colores de Atléticos del Caribe. Estas son sus 20 respuestas."
        },
        {
          "t": "h",
          "x": "Bloque 1: La persona, la familia y el día a día"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "1. ¿Cómo te llamas y de qué ciudad y país vienes?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Me llamo Pedro José Rojas Rossell. Vengo de Adícora, en el estado Falcón, Venezuela."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "2. ¿Con quién vives en Chile?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Vivo con mi hermano, Staling Rossell, que también juega en la liga, con su esposa y con mi sobrina."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "3. ¿Cuál era tu sueño cuando eras niño?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Jugar béisbol profesional. Ese siempre fue mi sueño de niño."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "4. ¿A qué te dedicabas en tu país y qué haces hoy en Chile?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "En Venezuela entrené béisbol hasta los 17 años y salí del país a los 18. Actualmente trabajo en una pescadería aquí en Chile."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "5. ¿En qué año llegaste a Chile y qué fue lo más duro al principio?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Llegué a Chile en 2021. Creo que lo más duro fue adaptarme al clima."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "6. ¿Cuál es tu comida favorita de tu tierra y tu plato chileno preferido?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "De mi tierra, el chivo en coco. Y de Chile me gustan el charquicán y los churrascos italianos."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "7. ¿Qué música o artista no puede faltar en tu auto o en tus audífonos?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Una buena salsa."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "8. Si pudieras tener el auto de tus sueños, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Una Mercedes G-Wagon."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "9. ¿Qué consejo le das hoy a los niños y jóvenes que te ven jugar o trabajar?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Que no dejen de luchar por sus sueños y sus metas. Con esfuerzo y dedicación se puede llegar adonde uno quiere."
        },
        {
          "t": "cita",
          "x": "“Con esfuerzo y dedicación se puede llegar adonde uno quiere.”"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "10. En una sola palabra: ¿qué significa tu familia para ti?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Maravillosa."
        },
        {
          "t": "img",
          "id": "assets/noticias/pedro-rojas.jpg",
          "pie": "Pedro Rojas Rossell, center field de Atléticos del Caribe."
        },
        {
          "t": "h",
          "x": "Bloque 2: La pasión por el softbol"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "11. ¿A qué edad empezaste a jugar o a meterte en el softbol?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Empecé a jugar béisbol a los 7 años y lo dejé a los 17. Después jugué varios torneos de softbol en Venezuela, pero al principio no me gustaba, porque sentía que estaba dejando el béisbol. Eso fue por allá en 2017. Volví a jugar softbol en 2021 en Bogotá, Colombia, y allí se veía un softbol muy competitivo. Fue ahí donde me empecé a apasionar, por la pasión y la competitividad con que se jugaba."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "12. ¿Por qué juegas softbol y no otro deporte?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Siempre he jugado muchos deportes, me gusta mucho el deporte: fútbol sala, baloncesto, voleibol, pádel, balonmano. Pero la pasión que siento por el béisbol y el softbol supera la de cualquier otro."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "13. ¿Cuál es tu posición en el campo o tu rol en el equipo?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Juego en el center field. Mi rol es cubrir mucho terreno y analizar bien a los bateadores contrarios, para organizar a mis compañeros y poder moverme mejor cuando salga un buen batazo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "14. ¿Cuál ha sido tu momento o logro más grande en el softbol?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Si se puede decir, en la Liga de La Ligua: la temporada pasada quedé campeón de jonrones y gané el Derby de Cuadrangulares en el Juego de Estrellas."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "15. ¿Qué es lo que más te gusta del ambiente de los domingos de softbol?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Que volvemos a esos domingos que vivíamos en Venezuela, de buena pelota y de amistades."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "16. Si tuvieras que definir el softbol en una palabra, ¿cuál sería?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Pasión."
        },
        {
          "t": "h",
          "x": "Bloque 3: La Copa City 9"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "17. ¿En qué equipo juegas o qué función cumples en la Copa City 9?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Soy secretario de la Copa City 9 y actualmente juego con Atléticos del Caribe."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "18. ¿Cuál es tu meta principal con tu equipo para este torneo?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Clasificar entre los cuatro mejores y quedar campeones."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "19. ¿Cómo ves el trabajo y la gestión de la actual directiva de la Liga de La Ligua?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Muy bien. Están haciendo un buen trabajo."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "20. ¿Qué le dices a la fanaticada y a las familias que nos acompañan cada fin de semana?"
        },
        {
          "t": "r",
          "quien": "Pedro Rojas",
          "x": "Gracias a todos los fanáticos que nos apoyan. Y a los que aún no han ido a ver los juegos, los invito a que visiten la liga, que cada vez va mejorando como liga y como organización."
        },
        {
          "t": "h",
          "x": "Ficha del pelotero"
        },
        {
          "t": "lista",
          "items": [
            "Nombre: Pedro José Rojas Rossell",
            "Origen: Adícora, estado Falcón, Venezuela",
            "En Chile: desde 2021",
            "Equipo: Atléticos del Caribe",
            "Posición: center field",
            "Cargo: secretario de la Copa City 9",
            "Logros: campeón de jonrones y del Derby de Cuadrangulares del Juego de Estrellas (Liga de La Ligua, temporada pasada)",
            "Comida: chivo en coco (Venezuela) · charquicán y churrasco italiano (Chile)",
            "Música: salsa",
            "El softbol en una palabra: pasión"
          ]
        },
        {
          "t": "p",
          "x": "Fueron las 20 respuestas de Pedro Rojas Rossell, de Atléticos del Caribe. Gracias, Pedro, por abrirnos las puertas de tu historia."
        }
      ]
    },
    {
      "id": "perfil-yonny-torres",
      "tipo": "perfil",
      "titulo": "Yonny Torres: el llanero que lanza con el corazón",
      "bajada": "El manager y lanzador de Pandas de Quillota lleva más de dos décadas en el softbol y una vida entera de sabana venezolana a cuestas. Desde Barinas hasta los diamantes de Chile, su historia es la de un pelotero que juega con fe, humildad y cariño por la gente.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-03",
      "equipo": "pandas",
      "portada": "assets/noticias/yonny-torres-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "“Ante todo, siempre llevo la bendición de Dios”. Con esa frase empieza Yonny Benito Torres Betancourt cuando le piden que hable de sí mismo, y no es casualidad. La fe es el punto de partida de un hombre que ha hecho del softbol mucho más que un deporte: un modo de vivir, de compartir y de mantenerse en pie lejos de su tierra."
        },
        { "t": "h", "x": "De Sabaneta al diamante chileno" },
        {
          "t": "p",
          "x": "Yonny nació en Sabaneta, un pueblo del estado Barinas, en pleno corazón de los llanos venezolanos. Allí, entre la sabana y el horizonte abierto, creció con un sueño sencillo y profundo: mantenerse siempre unido a su familia. Nunca imaginó que algún día tendría que dejar Venezuela."
        },
        {
          "t": "p",
          "x": "La vida, sin embargo, lo trajo a Chile hace cuatro años. Llegó junto a su esposa, que hoy es su compañera de camino en este país, mientras sus dos hijos permanecen en Venezuela. Esa distancia es parte de la historia que cargan miles de migrantes venezolanos, y Yonny la lleva con la entereza de quien sabe que cada esfuerzo tiene un propósito."
        },
        { "t": "h", "x": "Veintitrés años de pasión por el softbol" },
        {
          "t": "p",
          "x": "Si hay algo que define a Yonny dentro del terreno es la pasión. Suma cerca de 23 años como jugador activo de softbol, una trayectoria que habla de constancia, disciplina y amor por el juego. Es un lanzador de calidad, de esos que se paran en el círculo con temple y saben leer a cada bateador, y además asumió la responsabilidad de dirigir como manager a Pandas de Quillota."
        },
        {
          "t": "p",
          "x": "Como líder, su filosofía es clara: seguir dando lo mejor de sí y apoyar a todos los peloteros. No se trata solo de ganar juegos, sino de sostener al compañero, de animar al que está empezando y de hacer equipo dentro y fuera del campo."
        },
        { "t": "cita", "x": "“Sigo dando lo mejor de mí y apoyando a todos los peloteros.”" },
        {
          "t": "img",
          "id": "assets/noticias/yonny-torres.jpg",
          "pie": "Yonny Torres, pelota en mano y guante listo: más de dos décadas sobre el diamante."
        },
        { "t": "h", "x": "Un llanero de pies a cabeza" },
        {
          "t": "p",
          "x": "Yonny es un llanero cien por ciento, y lo demuestra en cada detalle. Su gran pasión fuera del diamante es la música llanera venezolana, ese canto de arpa, cuatro y maracas que cuenta la vida del llano. Entre sus artistas favoritos están Eliza Guerrero y Jorge Guerrero, voces que lo acompañan y lo devuelven, aunque sea por un rato, a su Barinas natal."
        },
        {
          "t": "p",
          "x": "El orgullo por sus raíces también pasa por la mesa: su comida favorita es el pescado de su país, ese sabor que no se olvida aunque se cambie de latitud. Y en el béisbol, el deporte que alimentó su infancia, su corazón tiene dueño: los Navegantes del Magallanes, uno de los equipos más tradicionales de la pelota venezolana. Su jugador favorito es Edgardo Alfonzo, referente del Magallanes y de las Grandes Ligas."
        },
        { "t": "h", "x": "La calidad humana detrás del uniforme" },
        {
          "t": "p",
          "x": "Más allá de los lanzamientos y las estrategias, lo que más destaca de Yonny es su calidad humana. Los niños que lo ven jugar se le acercan, y también personas que quieren conocerlo o preguntarle algo. Él responde a todos con cariño y paciencia, convencido de que un pelotero también es un ejemplo para quienes lo miran desde la tribuna."
        },
        {
          "t": "p",
          "x": "Se define como una persona humilde y amigable, y quienes lo conocen lo confirman. Para él, alejarse de alguien o cerrarle la puerta tiene que ser por algo realmente grave; su forma natural de ser es tender la mano. Esa actitud lo convierte en un compañero respetado y en un rival al que siempre da gusto enfrentar."
        },
        { "t": "h", "x": "Un migrante que suma a Chile" },
        {
          "t": "p",
          "x": "La historia de Yonny es también la de una comunidad. Como tantos venezolanos que llegaron a Chile, encontró en el softbol un espacio para reconstruir lazos, hacer amigos y aportar lo mejor de su cultura. En cada juego trae consigo la alegría del llano, la disciplina del deporte y el respeto por el país que hoy lo acoge."
        },
        {
          "t": "p",
          "x": "La Copa City 9, el torneo de las nueve ciudades, existe precisamente para eso: para que el deporte una a personas de distintos orígenes en torno a una misma pasión. Peloteros como Yonny Torres le dan sentido a esta competencia, porque recuerdan que detrás de cada uniforme hay una historia, una familia y un sueño que sigue vivo."
        },
        { "t": "h", "x": "Ficha del pelotero" },
        {
          "t": "lista",
          "items": [
            "Nombre: Yonny Benito Torres Betancourt",
            "Origen: Sabaneta, estado Barinas, Venezuela",
            "Equipo: Pandas de Quillota",
            "Rol: manager y lanzador (pitcher)",
            "Trayectoria: cerca de 23 años como jugador activo de softbol",
            "En Chile: desde hace 4 años",
            "Música: llanera venezolana (Eliza Guerrero y Jorge Guerrero)",
            "Béisbol: Navegantes del Magallanes · Ídolo: Edgardo Alfonzo",
            "Plato favorito: el pescado de su tierra venezolana"
          ]
        },
        {
          "t": "p",
          "x": "Desde la Copa City 9, un reconocimiento a Yonny Torres: pelotero, manager, llanero y gran ser humano."
        }
      ]
    },
    {
      "id": "entrevista-antonio-olivares-j9",
      "tipo": "entrevista",
      "titulo": "Antonio Olivares: “Este equipo está para llegar a la final”",
      "bajada": "El utility de Pumas de Salamanca fue pieza clave en los dos triunfos de su equipo en la Jornada 9. Habla del exceso de confianza del primer juego, de su salida al rescate y de su reto pendiente: ser campeón con Pumas.",
      "autor": "Migner Acosta",
      "fecha": "2026-11-01",
      "equipo": "pumas",
      "portada": "assets/noticias/antonio-olivares-portada.jpg",
      "bloques": [
        {
          "t": "p",
          "x": "Antonio Olivares, una de las bujías de Pumas de Salamanca, fue pieza fundamental en los dos triunfos de su equipo en la jornada de este domingo en el Estadio La Ligua Park. Tras un primer juego en que los felinos arrancaron lentos y solo después del quinto episodio alinearon los bates para voltear el marcador, conversamos con él sobre su labor desde el montículo, la pelea por la clasificación y sus metas en la Copa City 9."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "Antonio, coméntanos tus impresiones del primer partido, donde Pumas arrancó lento y no fue sino hasta después del quinto episodio que los bates se alinearon para voltear el encuentro."
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "Gracias por la entrevista y gracias también por la oportunidad de jugar con Pumas, por invitarme a su equipo. En el primer partido nos relajamos un poco; fue como un exceso de confianza. Pero después el equipo fue engranando, empezamos a hacer las cosas, nos fueron saliendo y terminamos ganando por amplio margen de carreras. Este equipo está hecho para esto: cuando nos empiezan a salir las cosas, volteamos la partida y ganamos por un score abultado."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "Desde que debutaste en la Copa City 9 venías siendo el apagafuegos del equipo. Hoy no tuviste ese protagonismo al inicio del primer juego, porque estaba Julio Piñeiro en el montículo, pero después te tocó salir al rescate."
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "Sí. El mánager tomó la decisión de traerme en un inning crucial para el juego. Estábamos abajo por una carrera y, gracias a Dios, logré sacar los dos innings en blanco y pudimos llevarnos la victoria. Salí a tope, llegué a cerrar la partida y todo salió bien."
        },
        {
          "t": "img",
          "id": "assets/noticias/antonio-olivares.jpg",
          "pie": "Antonio Olivares, de Pumas de Salamanca."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "Con los resultados de hoy, Pumas llega a 15 puntos, pero todavía no está matemáticamente clasificado. Recordemos que es un campeonato por puntuación y faltan tres juegos. ¿Cómo ves a este equipo para lo que resta de la ronda regular?"
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "Sin quitarle mérito a ningún equipo: yo vengo jugando en Santiago y allá la exigencia es un poco mayor. Esta liga todavía es un torneo que está como en exploración; quieren traer peloteros de Santiago y que sea una liga más competitiva."
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "Viendo el torneo como está, yo creo que Pumas está para grandes cosas. Por mi parte, en cada equipo donde juego siempre pienso hasta dónde podemos llegar, y creo que este equipo está para llegar a la final."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "Eres de esos jugadores que han defendido muchas camisetas. Hace algunas semanas te vimos jugando la final de la Liga de Cerro Navia con Santiago Bistró, y también te hemos visto ganar títulos de bateo y campeonatos con otros equipos. ¿Cuáles son tus metas en esta Copa City 9?"
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "Primero, llegar a la final. Para mí llegar a la final ya es un logro, es la ganancia, y obviamente después ganarla. Mi reto es que este equipo, que es un conjunto que trabaja en unión, llegue a la final y la gane."
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "He jugado en muchos equipos que han llegado a finales, pero con Pumas tengo un reto pendiente. Hace seis meses llegamos a semifinales allá en Santiago y no pudimos pasar a la final. Pero aquí vamos a llegar a la final, y estoy 100 % seguro de que la vamos a ganar."
        },
        {
          "t": "cita",
          "x": "“Aquí vamos a llegar a la final, y estoy 100 % seguro de que la vamos a ganar.”"
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "Para finalizar: a Juan Chirinos, a ti y a Wilmer Borjas les dicen “el Padre, el Hijo y el Espíritu Santo”. Pero ahora llegó Julio Piñeiro. ¿Qué nombre le ponemos al grupo?"
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "Julio Piñeiro también es de los nuestros, así que ahora somos un cuarteto: yo creo que vamos a ser “los cuatro mosqueteros”. Julio es una pieza fundamental para nosotros, y en el pitcheo es una de nuestras cartas a favor, porque lanza muy duro para el pitcheo modificado que se está jugando ahora. Con él, yo creo que lo vamos a lograr."
        },
        {
          "t": "q",
          "quien": "Copa City 9",
          "x": "Un mensaje final para la fanaticada que te sigue a través de la página de la Copa City 9."
        },
        {
          "t": "r",
          "quien": "Antonio Olivares",
          "x": "Que nos apoyen siempre. Vamos a venir con todas las ganas, a dar un buen show y a competir, porque la idea es competir y ganar. Como siempre, se gana y se pierde, pero que la fanaticada nos apoye. Ahí vamos a estar para ellos, y que ellos estén para nosotros también. Muchas gracias."
        },
        {
          "t": "p",
          "x": "Fueron las impresiones de Antonio Olivares, de Pumas de Salamanca."
        }
      ]
    }
  ]
};

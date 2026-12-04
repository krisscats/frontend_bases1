// Datos iniciales extraídos de datosMiBDP.sql actualizado (Modo Demo).
const INITIAL_MOCK_DATA = {
  "usuarios": [
    {
      "idUsuario": 1,
      "nombre": "JuanHornito69",
      "correo": "juanhornito69@example.com",
      "fechaRegistro": "2022-01-15"
    },
    {
      "idUsuario": 2,
      "nombre": "Progaymer67",
      "correo": "progaymer67@example.com",
      "fechaRegistro": "2021-03-10"
    },
    {
      "idUsuario": 3,
      "nombre": "ElPichulo945",
      "correo": "elpichulo945@example.com",
      "fechaRegistro": "2023-06-01"
    },
    {
      "idUsuario": 4,
      "nombre": "LaPichula936",
      "correo": "lapichula936@example.com",
      "fechaRegistro": "2024-02-20"
    }
  ],
  "generos": [
    {
      "idGenero": 1,
      "descr": "Ciencia Ficción"
    },
    {
      "idGenero": 2,
      "descr": "Drama"
    },
    {
      "idGenero": 3,
      "descr": "Suspenso"
    },
    {
      "idGenero": 4,
      "descr": "Animación"
    },
    {
      "idGenero": 5,
      "descr": "Acción"
    },
    {
      "idGenero": 6,
      "descr": "Comedia"
    },
    {
      "idGenero": 7,
      "descr": "Fantasía"
    },
    {
      "idGenero": 8,
      "descr": "Romance"
    }
  ],
  "contenidos": [
    {
      "idContenido": 1,
      "titulo": "El origen",
      "sinopsis": "Un ladrón especializado en robar secretos desde los sueños recibe la tarea de implantar una idea en la mente de un empresario.",
      "tipo": "Película",
      "anioLanzamiento": 2010,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Ciencia Ficción"
      ],
      "duracionMinutos": 148
    },
    {
      "idContenido": 2,
      "titulo": "Sueño de fuga",
      "sinopsis": "Un banquero condenado injustamente a cadena perpetua forja una amistad en prisión mientras planea su libertad.",
      "tipo": "Película",
      "anioLanzamiento": 1994,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Drama"
      ],
      "duracionMinutos": 142
    },
    {
      "idContenido": 3,
      "titulo": "Parásitos",
      "sinopsis": "Una familia pobre se infiltra poco a poco en la vida de una familia adinerada, con consecuencias inesperadas.",
      "tipo": "Película",
      "anioLanzamiento": 2019,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Suspenso"
      ],
      "duracionMinutos": 132
    },
    {
      "idContenido": 4,
      "titulo": "El viaje de Chihiro",
      "sinopsis": "Una niña queda atrapada en un mundo de espíritus y debe trabajar en unos baños para rescatar a sus padres.",
      "tipo": "Película",
      "anioLanzamiento": 2001,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Animación"
      ],
      "duracionMinutos": 125
    },
    {
      "idContenido": 5,
      "titulo": "El caballero de la noche",
      "sinopsis": "Batman enfrenta al Joker, un criminal caótico que lleva a Ciudad Gótica al límite.",
      "tipo": "Película",
      "anioLanzamiento": 2008,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Acción"
      ],
      "duracionMinutos": 152
    },
    {
      "idContenido": 6,
      "titulo": "Interstellar",
      "sinopsis": "Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
      "tipo": "Película",
      "anioLanzamiento": 2014,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Ciencia Ficción"
      ],
      "duracionMinutos": 169
    },
    {
      "idContenido": 7,
      "titulo": "Whiplash",
      "sinopsis": "Un joven baterista ingresa a un conservatorio y es llevado al extremo por un instructor implacable.",
      "tipo": "Película",
      "anioLanzamiento": 2014,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Drama"
      ],
      "duracionMinutos": 107
    },
    {
      "idContenido": 8,
      "titulo": "Coco",
      "sinopsis": "Un niño que sueña con ser músico viaja a la Tierra de los Muertos para descubrir la historia de su familia.",
      "tipo": "Película",
      "anioLanzamiento": 2017,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Animación"
      ],
      "duracionMinutos": 105
    },
    {
      "idContenido": 9,
      "titulo": "Fleabag",
      "sinopsis": "Una joven londinense lidia con el duelo, la familia y las relaciones mientras rompe la cuarta pared.",
      "tipo": "Serie",
      "anioLanzamiento": 2016,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Comedia"
      ],
      "cantidadTemporadas": 2
    },
    {
      "idContenido": 10,
      "titulo": "Chernobyl",
      "sinopsis": "Recreación del desastre nuclear de 1986 y del esfuerzo por contener sus consecuencias.",
      "tipo": "Serie",
      "anioLanzamiento": 2019,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Drama"
      ],
      "cantidadTemporadas": 1
    },
    {
      "idContenido": 11,
      "titulo": "Gambito de dama",
      "sinopsis": "Una joven huérfana con un talento extraordinario para el ajedrez asciende al campeonato mundial.",
      "tipo": "Serie",
      "anioLanzamiento": 2020,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Drama"
      ],
      "cantidadTemporadas": 1
    },
    {
      "idContenido": 12,
      "titulo": "Mi vecino Totoro",
      "sinopsis": "Dos hermanas se mudan al campo y descubren a Totoro, un amable espíritu del bosque.",
      "tipo": "Película",
      "anioLanzamiento": 1988,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Animación"
      ],
      "duracionMinutos": 86
    },
    {
      "idContenido": 13,
      "titulo": "Ponyo",
      "sinopsis": "Un pez dorado que quiere convertirse en niña se une a un niño de un pueblo costero, alterando el equilibrio del mar.",
      "tipo": "Película",
      "anioLanzamiento": 2008,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Animación"
      ],
      "duracionMinutos": 101
    },
    {
      "idContenido": 14,
      "titulo": "Kikis Delivery Service",
      "sinopsis": "Una joven bruja de 13 años se independiza y abre un servicio de entregas a domicilio en una ciudad junto al mar.",
      "tipo": "Película",
      "anioLanzamiento": 1989,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Animación"
      ],
      "duracionMinutos": 103
    },
    {
      "idContenido": 15,
      "titulo": "La princesa Mononoke",
      "sinopsis": "Un joven guerrero queda atrapado en el conflicto entre los dioses del bosque y una aldea de hierro.",
      "tipo": "Película",
      "anioLanzamiento": 1997,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Fantasía"
      ],
      "duracionMinutos": 134
    },
    {
      "idContenido": 16,
      "titulo": "Your Name",
      "sinopsis": "Dos adolescentes que no se conocen intercambian cuerpos misteriosamente y buscan encontrarse.",
      "tipo": "Película",
      "anioLanzamiento": 2016,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Romance"
      ],
      "duracionMinutos": 107
    },
    {
      "idContenido": 17,
      "titulo": "House",
      "sinopsis": "Un brillante y cínico médico diagnosticador resuelve los casos más extraños en un hospital universitario.",
      "tipo": "Serie",
      "anioLanzamiento": 2004,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Drama"
      ],
      "cantidadTemporadas": 2
    },
    {
      "idContenido": 18,
      "titulo": "Saint Seiya",
      "sinopsis": "Cinco jóvenes guerreros con armaduras místicas protegen a la diosa Atenea de las fuerzas del mal.",
      "tipo": "Serie",
      "anioLanzamiento": 1986,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Fantasía"
      ],
      "cantidadTemporadas": 1
    },
    {
      "idContenido": 19,
      "titulo": "Brooklyn Nine-Nine",
      "sinopsis": "Un detective inmaduro pero talentoso choca con su nuevo capitán en una comisaría de Brooklyn.",
      "tipo": "Serie",
      "anioLanzamiento": 2013,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Comedia"
      ],
      "cantidadTemporadas": 2
    },
    {
      "idContenido": 20,
      "titulo": "The Mentalist",
      "sinopsis": "Un exmédium fraudulento usa su aguda observación para ayudar a la policía a resolver homicidios.",
      "tipo": "Serie",
      "anioLanzamiento": 2008,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Suspenso"
      ],
      "cantidadTemporadas": 1
    },
    {
      "idContenido": 21,
      "titulo": "Monster",
      "sinopsis": "Un neurocirujano salva la vida de un niño y años después debe detener al asesino en que se convirtió.",
      "tipo": "Serie",
      "anioLanzamiento": 2004,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Suspenso"
      ],
      "cantidadTemporadas": 1
    },
    {
      "idContenido": 22,
      "titulo": "Psycho-Pass",
      "sinopsis": "En una sociedad que mide el riesgo criminal de cada persona, un inspector persigue a un criminal inmune al sistema.",
      "tipo": "Serie",
      "anioLanzamiento": 2012,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Ciencia Ficción"
      ],
      "cantidadTemporadas": 2
    },
    {
      "idContenido": 23,
      "titulo": "Death Note",
      "sinopsis": "Un estudiante encuentra un cuaderno capaz de matar a quien se escriba en él y decide limpiar el mundo.",
      "tipo": "Serie",
      "anioLanzamiento": 2006,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Suspenso"
      ],
      "cantidadTemporadas": 1
    },
    {
      "idContenido": 24,
      "titulo": "Cowboy Bebop",
      "sinopsis": "Una tripulación de cazarrecompensas recorre el sistema solar mientras huye de su pasado.",
      "tipo": "Serie",
      "anioLanzamiento": 1998,
      "estado": "APROBADO",
      "idUsuarioCreador": null,
      "generos": [
        "Ciencia Ficción"
      ],
      "cantidadTemporadas": 1
    }
  ],
  "temporadas": [
    {
      "idTemporada": 1,
      "idSerie": 9,
      "numeroTemporada": 1,
      "cantidadCapitulos": 6
    },
    {
      "idTemporada": 2,
      "idSerie": 9,
      "numeroTemporada": 2,
      "cantidadCapitulos": 6
    },
    {
      "idTemporada": 3,
      "idSerie": 10,
      "numeroTemporada": 1,
      "cantidadCapitulos": 5
    },
    {
      "idTemporada": 4,
      "idSerie": 11,
      "numeroTemporada": 1,
      "cantidadCapitulos": 7
    },
    {
      "idTemporada": 5,
      "idSerie": 17,
      "numeroTemporada": 1,
      "cantidadCapitulos": 22
    },
    {
      "idTemporada": 6,
      "idSerie": 17,
      "numeroTemporada": 2,
      "cantidadCapitulos": 24
    },
    {
      "idTemporada": 7,
      "idSerie": 18,
      "numeroTemporada": 1,
      "cantidadCapitulos": 73
    },
    {
      "idTemporada": 8,
      "idSerie": 19,
      "numeroTemporada": 1,
      "cantidadCapitulos": 22
    },
    {
      "idTemporada": 9,
      "idSerie": 19,
      "numeroTemporada": 2,
      "cantidadCapitulos": 23
    },
    {
      "idTemporada": 10,
      "idSerie": 20,
      "numeroTemporada": 1,
      "cantidadCapitulos": 23
    },
    {
      "idTemporada": 11,
      "idSerie": 21,
      "numeroTemporada": 1,
      "cantidadCapitulos": 74
    },
    {
      "idTemporada": 12,
      "idSerie": 22,
      "numeroTemporada": 1,
      "cantidadCapitulos": 22
    },
    {
      "idTemporada": 13,
      "idSerie": 22,
      "numeroTemporada": 2,
      "cantidadCapitulos": 11
    },
    {
      "idTemporada": 14,
      "idSerie": 23,
      "numeroTemporada": 1,
      "cantidadCapitulos": 37
    },
    {
      "idTemporada": 15,
      "idSerie": 24,
      "numeroTemporada": 1,
      "cantidadCapitulos": 26
    }
  ],
  "capitulos": [
    {
      "idCapitulo": 1,
      "idTemporada": 1,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 26
    },
    {
      "idCapitulo": 2,
      "idTemporada": 1,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 3,
      "idTemporada": 1,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 25
    },
    {
      "idCapitulo": 4,
      "idTemporada": 1,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 27
    },
    {
      "idCapitulo": 5,
      "idTemporada": 1,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 26
    },
    {
      "idCapitulo": 6,
      "idTemporada": 1,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 27
    },
    {
      "idCapitulo": 7,
      "idTemporada": 2,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 28
    },
    {
      "idCapitulo": 8,
      "idTemporada": 2,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 27
    },
    {
      "idCapitulo": 9,
      "idTemporada": 2,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 26
    },
    {
      "idCapitulo": 10,
      "idTemporada": 2,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 25
    },
    {
      "idCapitulo": 11,
      "idTemporada": 2,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 28
    },
    {
      "idCapitulo": 12,
      "idTemporada": 2,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 29
    },
    {
      "idCapitulo": 13,
      "idTemporada": 3,
      "numeroCapitulo": 1,
      "tituloCapitulo": "1:23:45",
      "duracionMinutos": 61
    },
    {
      "idCapitulo": 14,
      "idTemporada": 3,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Please Remain Calm",
      "duracionMinutos": 65
    },
    {
      "idCapitulo": 15,
      "idTemporada": 3,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Open Wide, O Earth",
      "duracionMinutos": 66
    },
    {
      "idCapitulo": 16,
      "idTemporada": 3,
      "numeroCapitulo": 4,
      "tituloCapitulo": "The Happiness of All Mankind",
      "duracionMinutos": 66
    },
    {
      "idCapitulo": 17,
      "idTemporada": 3,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Vichnaya Pamyat",
      "duracionMinutos": 72
    },
    {
      "idCapitulo": 18,
      "idTemporada": 4,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Openings",
      "duracionMinutos": 67
    },
    {
      "idCapitulo": 19,
      "idTemporada": 4,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Exchanges",
      "duracionMinutos": 58
    },
    {
      "idCapitulo": 20,
      "idTemporada": 4,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Doubled Pawns",
      "duracionMinutos": 47
    },
    {
      "idCapitulo": 21,
      "idTemporada": 4,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Middle Game",
      "duracionMinutos": 49
    },
    {
      "idCapitulo": 22,
      "idTemporada": 4,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Fork",
      "duracionMinutos": 54
    },
    {
      "idCapitulo": 23,
      "idTemporada": 4,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Adjournment",
      "duracionMinutos": 62
    },
    {
      "idCapitulo": 24,
      "idTemporada": 4,
      "numeroCapitulo": 7,
      "tituloCapitulo": "End Game",
      "duracionMinutos": 67
    },
    {
      "idCapitulo": 25,
      "idTemporada": 5,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 26,
      "idTemporada": 5,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 27,
      "idTemporada": 5,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 28,
      "idTemporada": 5,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 29,
      "idTemporada": 5,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 30,
      "idTemporada": 5,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 31,
      "idTemporada": 5,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 32,
      "idTemporada": 5,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 33,
      "idTemporada": 5,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 34,
      "idTemporada": 5,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 35,
      "idTemporada": 5,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 36,
      "idTemporada": 5,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 37,
      "idTemporada": 5,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 38,
      "idTemporada": 5,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 39,
      "idTemporada": 5,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 40,
      "idTemporada": 5,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 41,
      "idTemporada": 5,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 42,
      "idTemporada": 5,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 43,
      "idTemporada": 5,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 44,
      "idTemporada": 5,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 45,
      "idTemporada": 5,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 46,
      "idTemporada": 5,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 47,
      "idTemporada": 6,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 48,
      "idTemporada": 6,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 49,
      "idTemporada": 6,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 50,
      "idTemporada": 6,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 51,
      "idTemporada": 6,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 52,
      "idTemporada": 6,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 53,
      "idTemporada": 6,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 54,
      "idTemporada": 6,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 55,
      "idTemporada": 6,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 56,
      "idTemporada": 6,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 57,
      "idTemporada": 6,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 58,
      "idTemporada": 6,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 59,
      "idTemporada": 6,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 60,
      "idTemporada": 6,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 61,
      "idTemporada": 6,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 62,
      "idTemporada": 6,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 63,
      "idTemporada": 6,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 64,
      "idTemporada": 6,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 65,
      "idTemporada": 6,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 66,
      "idTemporada": 6,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 67,
      "idTemporada": 6,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 68,
      "idTemporada": 6,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 69,
      "idTemporada": 6,
      "numeroCapitulo": 23,
      "tituloCapitulo": "Episodio 23",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 70,
      "idTemporada": 6,
      "numeroCapitulo": 24,
      "tituloCapitulo": "Episodio 24",
      "duracionMinutos": 44
    },
    {
      "idCapitulo": 71,
      "idTemporada": 7,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 72,
      "idTemporada": 7,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 73,
      "idTemporada": 7,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 74,
      "idTemporada": 7,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 75,
      "idTemporada": 7,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 76,
      "idTemporada": 7,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 77,
      "idTemporada": 7,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 78,
      "idTemporada": 7,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 79,
      "idTemporada": 7,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 80,
      "idTemporada": 7,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 81,
      "idTemporada": 7,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 82,
      "idTemporada": 7,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 83,
      "idTemporada": 7,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 84,
      "idTemporada": 7,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 85,
      "idTemporada": 7,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 86,
      "idTemporada": 7,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 87,
      "idTemporada": 7,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 88,
      "idTemporada": 7,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 89,
      "idTemporada": 7,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 90,
      "idTemporada": 7,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 91,
      "idTemporada": 7,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 92,
      "idTemporada": 7,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 93,
      "idTemporada": 7,
      "numeroCapitulo": 23,
      "tituloCapitulo": "Episodio 23",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 94,
      "idTemporada": 7,
      "numeroCapitulo": 24,
      "tituloCapitulo": "Episodio 24",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 95,
      "idTemporada": 7,
      "numeroCapitulo": 25,
      "tituloCapitulo": "Episodio 25",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 96,
      "idTemporada": 7,
      "numeroCapitulo": 26,
      "tituloCapitulo": "Episodio 26",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 97,
      "idTemporada": 7,
      "numeroCapitulo": 27,
      "tituloCapitulo": "Episodio 27",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 98,
      "idTemporada": 7,
      "numeroCapitulo": 28,
      "tituloCapitulo": "Episodio 28",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 99,
      "idTemporada": 7,
      "numeroCapitulo": 29,
      "tituloCapitulo": "Episodio 29",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 100,
      "idTemporada": 7,
      "numeroCapitulo": 30,
      "tituloCapitulo": "Episodio 30",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 101,
      "idTemporada": 7,
      "numeroCapitulo": 31,
      "tituloCapitulo": "Episodio 31",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 102,
      "idTemporada": 7,
      "numeroCapitulo": 32,
      "tituloCapitulo": "Episodio 32",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 103,
      "idTemporada": 7,
      "numeroCapitulo": 33,
      "tituloCapitulo": "Episodio 33",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 104,
      "idTemporada": 7,
      "numeroCapitulo": 34,
      "tituloCapitulo": "Episodio 34",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 105,
      "idTemporada": 7,
      "numeroCapitulo": 35,
      "tituloCapitulo": "Episodio 35",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 106,
      "idTemporada": 7,
      "numeroCapitulo": 36,
      "tituloCapitulo": "Episodio 36",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 107,
      "idTemporada": 7,
      "numeroCapitulo": 37,
      "tituloCapitulo": "Episodio 37",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 108,
      "idTemporada": 7,
      "numeroCapitulo": 38,
      "tituloCapitulo": "Episodio 38",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 109,
      "idTemporada": 7,
      "numeroCapitulo": 39,
      "tituloCapitulo": "Episodio 39",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 110,
      "idTemporada": 7,
      "numeroCapitulo": 40,
      "tituloCapitulo": "Episodio 40",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 111,
      "idTemporada": 7,
      "numeroCapitulo": 41,
      "tituloCapitulo": "Episodio 41",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 112,
      "idTemporada": 7,
      "numeroCapitulo": 42,
      "tituloCapitulo": "Episodio 42",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 113,
      "idTemporada": 7,
      "numeroCapitulo": 43,
      "tituloCapitulo": "Episodio 43",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 114,
      "idTemporada": 7,
      "numeroCapitulo": 44,
      "tituloCapitulo": "Episodio 44",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 115,
      "idTemporada": 7,
      "numeroCapitulo": 45,
      "tituloCapitulo": "Episodio 45",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 116,
      "idTemporada": 7,
      "numeroCapitulo": 46,
      "tituloCapitulo": "Episodio 46",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 117,
      "idTemporada": 7,
      "numeroCapitulo": 47,
      "tituloCapitulo": "Episodio 47",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 118,
      "idTemporada": 7,
      "numeroCapitulo": 48,
      "tituloCapitulo": "Episodio 48",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 119,
      "idTemporada": 7,
      "numeroCapitulo": 49,
      "tituloCapitulo": "Episodio 49",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 120,
      "idTemporada": 7,
      "numeroCapitulo": 50,
      "tituloCapitulo": "Episodio 50",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 121,
      "idTemporada": 7,
      "numeroCapitulo": 51,
      "tituloCapitulo": "Episodio 51",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 122,
      "idTemporada": 7,
      "numeroCapitulo": 52,
      "tituloCapitulo": "Episodio 52",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 123,
      "idTemporada": 7,
      "numeroCapitulo": 53,
      "tituloCapitulo": "Episodio 53",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 124,
      "idTemporada": 7,
      "numeroCapitulo": 54,
      "tituloCapitulo": "Episodio 54",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 125,
      "idTemporada": 7,
      "numeroCapitulo": 55,
      "tituloCapitulo": "Episodio 55",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 126,
      "idTemporada": 7,
      "numeroCapitulo": 56,
      "tituloCapitulo": "Episodio 56",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 127,
      "idTemporada": 7,
      "numeroCapitulo": 57,
      "tituloCapitulo": "Episodio 57",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 128,
      "idTemporada": 7,
      "numeroCapitulo": 58,
      "tituloCapitulo": "Episodio 58",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 129,
      "idTemporada": 7,
      "numeroCapitulo": 59,
      "tituloCapitulo": "Episodio 59",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 130,
      "idTemporada": 7,
      "numeroCapitulo": 60,
      "tituloCapitulo": "Episodio 60",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 131,
      "idTemporada": 7,
      "numeroCapitulo": 61,
      "tituloCapitulo": "Episodio 61",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 132,
      "idTemporada": 7,
      "numeroCapitulo": 62,
      "tituloCapitulo": "Episodio 62",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 133,
      "idTemporada": 7,
      "numeroCapitulo": 63,
      "tituloCapitulo": "Episodio 63",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 134,
      "idTemporada": 7,
      "numeroCapitulo": 64,
      "tituloCapitulo": "Episodio 64",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 135,
      "idTemporada": 7,
      "numeroCapitulo": 65,
      "tituloCapitulo": "Episodio 65",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 136,
      "idTemporada": 7,
      "numeroCapitulo": 66,
      "tituloCapitulo": "Episodio 66",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 137,
      "idTemporada": 7,
      "numeroCapitulo": 67,
      "tituloCapitulo": "Episodio 67",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 138,
      "idTemporada": 7,
      "numeroCapitulo": 68,
      "tituloCapitulo": "Episodio 68",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 139,
      "idTemporada": 7,
      "numeroCapitulo": 69,
      "tituloCapitulo": "Episodio 69",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 140,
      "idTemporada": 7,
      "numeroCapitulo": 70,
      "tituloCapitulo": "Episodio 70",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 141,
      "idTemporada": 7,
      "numeroCapitulo": 71,
      "tituloCapitulo": "Episodio 71",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 142,
      "idTemporada": 7,
      "numeroCapitulo": 72,
      "tituloCapitulo": "Episodio 72",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 143,
      "idTemporada": 7,
      "numeroCapitulo": 73,
      "tituloCapitulo": "Episodio 73",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 144,
      "idTemporada": 8,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 145,
      "idTemporada": 8,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 146,
      "idTemporada": 8,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 147,
      "idTemporada": 8,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 148,
      "idTemporada": 8,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 149,
      "idTemporada": 8,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 150,
      "idTemporada": 8,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 151,
      "idTemporada": 8,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 152,
      "idTemporada": 8,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 153,
      "idTemporada": 8,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 154,
      "idTemporada": 8,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 155,
      "idTemporada": 8,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 156,
      "idTemporada": 8,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 157,
      "idTemporada": 8,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 158,
      "idTemporada": 8,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 159,
      "idTemporada": 8,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 160,
      "idTemporada": 8,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 161,
      "idTemporada": 8,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 162,
      "idTemporada": 8,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 163,
      "idTemporada": 8,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 164,
      "idTemporada": 8,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 165,
      "idTemporada": 8,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 166,
      "idTemporada": 9,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 167,
      "idTemporada": 9,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 168,
      "idTemporada": 9,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 169,
      "idTemporada": 9,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 170,
      "idTemporada": 9,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 171,
      "idTemporada": 9,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 172,
      "idTemporada": 9,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 173,
      "idTemporada": 9,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 174,
      "idTemporada": 9,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 175,
      "idTemporada": 9,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 176,
      "idTemporada": 9,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 177,
      "idTemporada": 9,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 178,
      "idTemporada": 9,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 179,
      "idTemporada": 9,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 180,
      "idTemporada": 9,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 181,
      "idTemporada": 9,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 182,
      "idTemporada": 9,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 183,
      "idTemporada": 9,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 184,
      "idTemporada": 9,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 185,
      "idTemporada": 9,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 186,
      "idTemporada": 9,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 187,
      "idTemporada": 9,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 188,
      "idTemporada": 9,
      "numeroCapitulo": 23,
      "tituloCapitulo": "Episodio 23",
      "duracionMinutos": 22
    },
    {
      "idCapitulo": 189,
      "idTemporada": 10,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 190,
      "idTemporada": 10,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 191,
      "idTemporada": 10,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 192,
      "idTemporada": 10,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 193,
      "idTemporada": 10,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 194,
      "idTemporada": 10,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 195,
      "idTemporada": 10,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 196,
      "idTemporada": 10,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 197,
      "idTemporada": 10,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 198,
      "idTemporada": 10,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 199,
      "idTemporada": 10,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 200,
      "idTemporada": 10,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 201,
      "idTemporada": 10,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 202,
      "idTemporada": 10,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 203,
      "idTemporada": 10,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 204,
      "idTemporada": 10,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 205,
      "idTemporada": 10,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 206,
      "idTemporada": 10,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 207,
      "idTemporada": 10,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 208,
      "idTemporada": 10,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 209,
      "idTemporada": 10,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 210,
      "idTemporada": 10,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 211,
      "idTemporada": 10,
      "numeroCapitulo": 23,
      "tituloCapitulo": "Episodio 23",
      "duracionMinutos": 43
    },
    {
      "idCapitulo": 212,
      "idTemporada": 11,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 213,
      "idTemporada": 11,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 214,
      "idTemporada": 11,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 215,
      "idTemporada": 11,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 216,
      "idTemporada": 11,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 217,
      "idTemporada": 11,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 218,
      "idTemporada": 11,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 219,
      "idTemporada": 11,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 220,
      "idTemporada": 11,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 221,
      "idTemporada": 11,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 222,
      "idTemporada": 11,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 223,
      "idTemporada": 11,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 224,
      "idTemporada": 11,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 225,
      "idTemporada": 11,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 226,
      "idTemporada": 11,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 227,
      "idTemporada": 11,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 228,
      "idTemporada": 11,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 229,
      "idTemporada": 11,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 230,
      "idTemporada": 11,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 231,
      "idTemporada": 11,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 232,
      "idTemporada": 11,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 233,
      "idTemporada": 11,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 234,
      "idTemporada": 11,
      "numeroCapitulo": 23,
      "tituloCapitulo": "Episodio 23",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 235,
      "idTemporada": 11,
      "numeroCapitulo": 24,
      "tituloCapitulo": "Episodio 24",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 236,
      "idTemporada": 11,
      "numeroCapitulo": 25,
      "tituloCapitulo": "Episodio 25",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 237,
      "idTemporada": 11,
      "numeroCapitulo": 26,
      "tituloCapitulo": "Episodio 26",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 238,
      "idTemporada": 11,
      "numeroCapitulo": 27,
      "tituloCapitulo": "Episodio 27",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 239,
      "idTemporada": 11,
      "numeroCapitulo": 28,
      "tituloCapitulo": "Episodio 28",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 240,
      "idTemporada": 11,
      "numeroCapitulo": 29,
      "tituloCapitulo": "Episodio 29",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 241,
      "idTemporada": 11,
      "numeroCapitulo": 30,
      "tituloCapitulo": "Episodio 30",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 242,
      "idTemporada": 11,
      "numeroCapitulo": 31,
      "tituloCapitulo": "Episodio 31",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 243,
      "idTemporada": 11,
      "numeroCapitulo": 32,
      "tituloCapitulo": "Episodio 32",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 244,
      "idTemporada": 11,
      "numeroCapitulo": 33,
      "tituloCapitulo": "Episodio 33",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 245,
      "idTemporada": 11,
      "numeroCapitulo": 34,
      "tituloCapitulo": "Episodio 34",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 246,
      "idTemporada": 11,
      "numeroCapitulo": 35,
      "tituloCapitulo": "Episodio 35",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 247,
      "idTemporada": 11,
      "numeroCapitulo": 36,
      "tituloCapitulo": "Episodio 36",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 248,
      "idTemporada": 11,
      "numeroCapitulo": 37,
      "tituloCapitulo": "Episodio 37",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 249,
      "idTemporada": 11,
      "numeroCapitulo": 38,
      "tituloCapitulo": "Episodio 38",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 250,
      "idTemporada": 11,
      "numeroCapitulo": 39,
      "tituloCapitulo": "Episodio 39",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 251,
      "idTemporada": 11,
      "numeroCapitulo": 40,
      "tituloCapitulo": "Episodio 40",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 252,
      "idTemporada": 11,
      "numeroCapitulo": 41,
      "tituloCapitulo": "Episodio 41",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 253,
      "idTemporada": 11,
      "numeroCapitulo": 42,
      "tituloCapitulo": "Episodio 42",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 254,
      "idTemporada": 11,
      "numeroCapitulo": 43,
      "tituloCapitulo": "Episodio 43",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 255,
      "idTemporada": 11,
      "numeroCapitulo": 44,
      "tituloCapitulo": "Episodio 44",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 256,
      "idTemporada": 11,
      "numeroCapitulo": 45,
      "tituloCapitulo": "Episodio 45",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 257,
      "idTemporada": 11,
      "numeroCapitulo": 46,
      "tituloCapitulo": "Episodio 46",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 258,
      "idTemporada": 11,
      "numeroCapitulo": 47,
      "tituloCapitulo": "Episodio 47",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 259,
      "idTemporada": 11,
      "numeroCapitulo": 48,
      "tituloCapitulo": "Episodio 48",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 260,
      "idTemporada": 11,
      "numeroCapitulo": 49,
      "tituloCapitulo": "Episodio 49",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 261,
      "idTemporada": 11,
      "numeroCapitulo": 50,
      "tituloCapitulo": "Episodio 50",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 262,
      "idTemporada": 11,
      "numeroCapitulo": 51,
      "tituloCapitulo": "Episodio 51",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 263,
      "idTemporada": 11,
      "numeroCapitulo": 52,
      "tituloCapitulo": "Episodio 52",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 264,
      "idTemporada": 11,
      "numeroCapitulo": 53,
      "tituloCapitulo": "Episodio 53",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 265,
      "idTemporada": 11,
      "numeroCapitulo": 54,
      "tituloCapitulo": "Episodio 54",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 266,
      "idTemporada": 11,
      "numeroCapitulo": 55,
      "tituloCapitulo": "Episodio 55",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 267,
      "idTemporada": 11,
      "numeroCapitulo": 56,
      "tituloCapitulo": "Episodio 56",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 268,
      "idTemporada": 11,
      "numeroCapitulo": 57,
      "tituloCapitulo": "Episodio 57",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 269,
      "idTemporada": 11,
      "numeroCapitulo": 58,
      "tituloCapitulo": "Episodio 58",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 270,
      "idTemporada": 11,
      "numeroCapitulo": 59,
      "tituloCapitulo": "Episodio 59",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 271,
      "idTemporada": 11,
      "numeroCapitulo": 60,
      "tituloCapitulo": "Episodio 60",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 272,
      "idTemporada": 11,
      "numeroCapitulo": 61,
      "tituloCapitulo": "Episodio 61",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 273,
      "idTemporada": 11,
      "numeroCapitulo": 62,
      "tituloCapitulo": "Episodio 62",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 274,
      "idTemporada": 11,
      "numeroCapitulo": 63,
      "tituloCapitulo": "Episodio 63",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 275,
      "idTemporada": 11,
      "numeroCapitulo": 64,
      "tituloCapitulo": "Episodio 64",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 276,
      "idTemporada": 11,
      "numeroCapitulo": 65,
      "tituloCapitulo": "Episodio 65",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 277,
      "idTemporada": 11,
      "numeroCapitulo": 66,
      "tituloCapitulo": "Episodio 66",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 278,
      "idTemporada": 11,
      "numeroCapitulo": 67,
      "tituloCapitulo": "Episodio 67",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 279,
      "idTemporada": 11,
      "numeroCapitulo": 68,
      "tituloCapitulo": "Episodio 68",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 280,
      "idTemporada": 11,
      "numeroCapitulo": 69,
      "tituloCapitulo": "Episodio 69",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 281,
      "idTemporada": 11,
      "numeroCapitulo": 70,
      "tituloCapitulo": "Episodio 70",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 282,
      "idTemporada": 11,
      "numeroCapitulo": 71,
      "tituloCapitulo": "Episodio 71",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 283,
      "idTemporada": 11,
      "numeroCapitulo": 72,
      "tituloCapitulo": "Episodio 72",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 284,
      "idTemporada": 11,
      "numeroCapitulo": 73,
      "tituloCapitulo": "Episodio 73",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 285,
      "idTemporada": 11,
      "numeroCapitulo": 74,
      "tituloCapitulo": "Episodio 74",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 286,
      "idTemporada": 12,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 287,
      "idTemporada": 12,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 288,
      "idTemporada": 12,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 289,
      "idTemporada": 12,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 290,
      "idTemporada": 12,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 291,
      "idTemporada": 12,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 292,
      "idTemporada": 12,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 293,
      "idTemporada": 12,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 294,
      "idTemporada": 12,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 295,
      "idTemporada": 12,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 296,
      "idTemporada": 12,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 297,
      "idTemporada": 12,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 298,
      "idTemporada": 12,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 299,
      "idTemporada": 12,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 300,
      "idTemporada": 12,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 301,
      "idTemporada": 12,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 302,
      "idTemporada": 12,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 303,
      "idTemporada": 12,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 304,
      "idTemporada": 12,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 305,
      "idTemporada": 12,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 306,
      "idTemporada": 12,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 307,
      "idTemporada": 12,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 308,
      "idTemporada": 13,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 309,
      "idTemporada": 13,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 310,
      "idTemporada": 13,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 311,
      "idTemporada": 13,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 312,
      "idTemporada": 13,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 313,
      "idTemporada": 13,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 314,
      "idTemporada": 13,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 315,
      "idTemporada": 13,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 316,
      "idTemporada": 13,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 317,
      "idTemporada": 13,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 318,
      "idTemporada": 13,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 319,
      "idTemporada": 14,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 320,
      "idTemporada": 14,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 321,
      "idTemporada": 14,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 322,
      "idTemporada": 14,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 323,
      "idTemporada": 14,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 324,
      "idTemporada": 14,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 325,
      "idTemporada": 14,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 326,
      "idTemporada": 14,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 327,
      "idTemporada": 14,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 328,
      "idTemporada": 14,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 329,
      "idTemporada": 14,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 330,
      "idTemporada": 14,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 331,
      "idTemporada": 14,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 332,
      "idTemporada": 14,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 333,
      "idTemporada": 14,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 334,
      "idTemporada": 14,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 335,
      "idTemporada": 14,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 336,
      "idTemporada": 14,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 337,
      "idTemporada": 14,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 338,
      "idTemporada": 14,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 339,
      "idTemporada": 14,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 340,
      "idTemporada": 14,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 341,
      "idTemporada": 14,
      "numeroCapitulo": 23,
      "tituloCapitulo": "Episodio 23",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 342,
      "idTemporada": 14,
      "numeroCapitulo": 24,
      "tituloCapitulo": "Episodio 24",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 343,
      "idTemporada": 14,
      "numeroCapitulo": 25,
      "tituloCapitulo": "Episodio 25",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 344,
      "idTemporada": 14,
      "numeroCapitulo": 26,
      "tituloCapitulo": "Episodio 26",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 345,
      "idTemporada": 14,
      "numeroCapitulo": 27,
      "tituloCapitulo": "Episodio 27",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 346,
      "idTemporada": 14,
      "numeroCapitulo": 28,
      "tituloCapitulo": "Episodio 28",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 347,
      "idTemporada": 14,
      "numeroCapitulo": 29,
      "tituloCapitulo": "Episodio 29",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 348,
      "idTemporada": 14,
      "numeroCapitulo": 30,
      "tituloCapitulo": "Episodio 30",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 349,
      "idTemporada": 14,
      "numeroCapitulo": 31,
      "tituloCapitulo": "Episodio 31",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 350,
      "idTemporada": 14,
      "numeroCapitulo": 32,
      "tituloCapitulo": "Episodio 32",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 351,
      "idTemporada": 14,
      "numeroCapitulo": 33,
      "tituloCapitulo": "Episodio 33",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 352,
      "idTemporada": 14,
      "numeroCapitulo": 34,
      "tituloCapitulo": "Episodio 34",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 353,
      "idTemporada": 14,
      "numeroCapitulo": 35,
      "tituloCapitulo": "Episodio 35",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 354,
      "idTemporada": 14,
      "numeroCapitulo": 36,
      "tituloCapitulo": "Episodio 36",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 355,
      "idTemporada": 14,
      "numeroCapitulo": 37,
      "tituloCapitulo": "Episodio 37",
      "duracionMinutos": 23
    },
    {
      "idCapitulo": 356,
      "idTemporada": 15,
      "numeroCapitulo": 1,
      "tituloCapitulo": "Episodio 1",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 357,
      "idTemporada": 15,
      "numeroCapitulo": 2,
      "tituloCapitulo": "Episodio 2",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 358,
      "idTemporada": 15,
      "numeroCapitulo": 3,
      "tituloCapitulo": "Episodio 3",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 359,
      "idTemporada": 15,
      "numeroCapitulo": 4,
      "tituloCapitulo": "Episodio 4",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 360,
      "idTemporada": 15,
      "numeroCapitulo": 5,
      "tituloCapitulo": "Episodio 5",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 361,
      "idTemporada": 15,
      "numeroCapitulo": 6,
      "tituloCapitulo": "Episodio 6",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 362,
      "idTemporada": 15,
      "numeroCapitulo": 7,
      "tituloCapitulo": "Episodio 7",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 363,
      "idTemporada": 15,
      "numeroCapitulo": 8,
      "tituloCapitulo": "Episodio 8",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 364,
      "idTemporada": 15,
      "numeroCapitulo": 9,
      "tituloCapitulo": "Episodio 9",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 365,
      "idTemporada": 15,
      "numeroCapitulo": 10,
      "tituloCapitulo": "Episodio 10",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 366,
      "idTemporada": 15,
      "numeroCapitulo": 11,
      "tituloCapitulo": "Episodio 11",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 367,
      "idTemporada": 15,
      "numeroCapitulo": 12,
      "tituloCapitulo": "Episodio 12",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 368,
      "idTemporada": 15,
      "numeroCapitulo": 13,
      "tituloCapitulo": "Episodio 13",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 369,
      "idTemporada": 15,
      "numeroCapitulo": 14,
      "tituloCapitulo": "Episodio 14",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 370,
      "idTemporada": 15,
      "numeroCapitulo": 15,
      "tituloCapitulo": "Episodio 15",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 371,
      "idTemporada": 15,
      "numeroCapitulo": 16,
      "tituloCapitulo": "Episodio 16",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 372,
      "idTemporada": 15,
      "numeroCapitulo": 17,
      "tituloCapitulo": "Episodio 17",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 373,
      "idTemporada": 15,
      "numeroCapitulo": 18,
      "tituloCapitulo": "Episodio 18",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 374,
      "idTemporada": 15,
      "numeroCapitulo": 19,
      "tituloCapitulo": "Episodio 19",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 375,
      "idTemporada": 15,
      "numeroCapitulo": 20,
      "tituloCapitulo": "Episodio 20",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 376,
      "idTemporada": 15,
      "numeroCapitulo": 21,
      "tituloCapitulo": "Episodio 21",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 377,
      "idTemporada": 15,
      "numeroCapitulo": 22,
      "tituloCapitulo": "Episodio 22",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 378,
      "idTemporada": 15,
      "numeroCapitulo": 23,
      "tituloCapitulo": "Episodio 23",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 379,
      "idTemporada": 15,
      "numeroCapitulo": 24,
      "tituloCapitulo": "Episodio 24",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 380,
      "idTemporada": 15,
      "numeroCapitulo": 25,
      "tituloCapitulo": "Episodio 25",
      "duracionMinutos": 24
    },
    {
      "idCapitulo": 381,
      "idTemporada": 15,
      "numeroCapitulo": 26,
      "tituloCapitulo": "Episodio 26",
      "duracionMinutos": 24
    }
  ],
  "personas": [
    {
      "idPersona": 1,
      "nombre": "Christopher",
      "apellido": "Nolan",
      "fechaNacimiento": "1970-07-30",
      "nacionalidad": "Británica"
    },
    {
      "idPersona": 2,
      "nombre": "Leonardo",
      "apellido": "DiCaprio",
      "fechaNacimiento": "1974-11-11",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 3,
      "nombre": "Joseph",
      "apellido": "Gordon-Levitt",
      "fechaNacimiento": "1981-02-17",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 4,
      "nombre": "Elliot",
      "apellido": "Page",
      "fechaNacimiento": "1987-02-21",
      "nacionalidad": "Canadiense"
    },
    {
      "idPersona": 5,
      "nombre": "Frank",
      "apellido": "Darabont",
      "fechaNacimiento": "1959-01-28",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 6,
      "nombre": "Tim",
      "apellido": "Robbins",
      "fechaNacimiento": "1958-10-16",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 7,
      "nombre": "Morgan",
      "apellido": "Freeman",
      "fechaNacimiento": "1937-06-01",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 8,
      "nombre": "Bong",
      "apellido": "Joon-ho",
      "fechaNacimiento": "1969-09-14",
      "nacionalidad": "Surcoreana"
    },
    {
      "idPersona": 9,
      "nombre": "Song",
      "apellido": "Kang-ho",
      "fechaNacimiento": "1967-01-17",
      "nacionalidad": "Surcoreana"
    },
    {
      "idPersona": 10,
      "nombre": "Choi",
      "apellido": "Woo-shik",
      "fechaNacimiento": "1990-03-26",
      "nacionalidad": "Surcoreana"
    },
    {
      "idPersona": 11,
      "nombre": "Hayao",
      "apellido": "Miyazaki",
      "fechaNacimiento": "1941-01-05",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 12,
      "nombre": "Rumi",
      "apellido": "Hiiragi",
      "fechaNacimiento": "1987-08-01",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 13,
      "nombre": "Christian",
      "apellido": "Bale",
      "fechaNacimiento": "1974-01-30",
      "nacionalidad": "Británica"
    },
    {
      "idPersona": 14,
      "nombre": "Heath",
      "apellido": "Ledger",
      "fechaNacimiento": "1979-04-04",
      "nacionalidad": "Australiana"
    },
    {
      "idPersona": 15,
      "nombre": "Matthew",
      "apellido": "McConaughey",
      "fechaNacimiento": "1969-11-04",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 16,
      "nombre": "Anne",
      "apellido": "Hathaway",
      "fechaNacimiento": "1982-11-12",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 17,
      "nombre": "Damien",
      "apellido": "Chazelle",
      "fechaNacimiento": "1985-01-19",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 18,
      "nombre": "Miles",
      "apellido": "Teller",
      "fechaNacimiento": "1987-02-20",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 19,
      "nombre": "J.K.",
      "apellido": "Simmons",
      "fechaNacimiento": "1955-01-09",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 20,
      "nombre": "Lee",
      "apellido": "Unkrich",
      "fechaNacimiento": "1967-08-27",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 21,
      "nombre": "Anthony",
      "apellido": "Gonzalez",
      "fechaNacimiento": "2004-09-23",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 22,
      "nombre": "Gael",
      "apellido": "García Bernal",
      "fechaNacimiento": "1978-11-30",
      "nacionalidad": "Mexicana"
    },
    {
      "idPersona": 23,
      "nombre": "Phoebe",
      "apellido": "Waller-Bridge",
      "fechaNacimiento": "1985-07-14",
      "nacionalidad": "Británica"
    },
    {
      "idPersona": 24,
      "nombre": "Johan",
      "apellido": "Renck",
      "fechaNacimiento": null,
      "nacionalidad": "Sueca"
    },
    {
      "idPersona": 25,
      "nombre": "Jared",
      "apellido": "Harris",
      "fechaNacimiento": "1961-08-24",
      "nacionalidad": "Británica"
    },
    {
      "idPersona": 26,
      "nombre": "Stellan",
      "apellido": "Skarsgård",
      "fechaNacimiento": "1951-06-13",
      "nacionalidad": "Sueca"
    },
    {
      "idPersona": 27,
      "nombre": "Scott",
      "apellido": "Frank",
      "fechaNacimiento": null,
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 28,
      "nombre": "Anya",
      "apellido": "Taylor-Joy",
      "fechaNacimiento": "1996-04-16",
      "nacionalidad": "Británica"
    },
    {
      "idPersona": 29,
      "nombre": "Harry",
      "apellido": "Bradbeer",
      "fechaNacimiento": null,
      "nacionalidad": "Británica"
    },
    {
      "idPersona": 30,
      "nombre": "Hugh",
      "apellido": "Laurie",
      "fechaNacimiento": "1959-06-11",
      "nacionalidad": "Británica"
    },
    {
      "idPersona": 31,
      "nombre": "Robert Sean",
      "apellido": "Leonard",
      "fechaNacimiento": "1969-02-28",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 32,
      "nombre": "Andy",
      "apellido": "Samberg",
      "fechaNacimiento": "1978-08-18",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 33,
      "nombre": "Andre",
      "apellido": "Braugher",
      "fechaNacimiento": "1962-07-01",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 34,
      "nombre": "Terry",
      "apellido": "Crews",
      "fechaNacimiento": "1968-07-30",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 35,
      "nombre": "Simon",
      "apellido": "Baker",
      "fechaNacimiento": "1969-07-30",
      "nacionalidad": "Australiana"
    },
    {
      "idPersona": 36,
      "nombre": "Robin",
      "apellido": "Tunney",
      "fechaNacimiento": "1972-06-19",
      "nacionalidad": "Estadounidense"
    },
    {
      "idPersona": 37,
      "nombre": "Kōzō",
      "apellido": "Morishita",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 38,
      "nombre": "Tōru",
      "apellido": "Furuya",
      "fechaNacimiento": "1953-07-31",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 39,
      "nombre": "Masayuki",
      "apellido": "Kojima",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 40,
      "nombre": "Naoyoshi",
      "apellido": "Shiotani",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 41,
      "nombre": "Tomokazu",
      "apellido": "Seki",
      "fechaNacimiento": "1972-09-08",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 42,
      "nombre": "Tetsurō",
      "apellido": "Araki",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 43,
      "nombre": "Mamoru",
      "apellido": "Miyano",
      "fechaNacimiento": "1983-06-27",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 44,
      "nombre": "Shinichirō",
      "apellido": "Watanabe",
      "fechaNacimiento": "1965-05-24",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 45,
      "nombre": "Kōichi",
      "apellido": "Yamadera",
      "fechaNacimiento": "1961-09-10",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 46,
      "nombre": "Makoto",
      "apellido": "Shinkai",
      "fechaNacimiento": "1973-02-09",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 47,
      "nombre": "Ryūnosuke",
      "apellido": "Kamiki",
      "fechaNacimiento": "1993-05-19",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 48,
      "nombre": "Mone",
      "apellido": "Kamishiraishi",
      "fechaNacimiento": "1998-01-27",
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 49,
      "nombre": "Noriko",
      "apellido": "Hidaka",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 50,
      "nombre": "Yuria",
      "apellido": "Nara",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 51,
      "nombre": "Minami",
      "apellido": "Takayama",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    },
    {
      "idPersona": 52,
      "nombre": "Yōji",
      "apellido": "Matsuda",
      "fechaNacimiento": null,
      "nacionalidad": "Japonesa"
    }
  ],
  "lugares": [
    {
      "idLugar": 1,
      "nombre": "Netflix",
      "tipoLugar": "Streaming"
    },
    {
      "idLugar": 2,
      "nombre": "Max",
      "tipoLugar": "Streaming"
    },
    {
      "idLugar": 3,
      "nombre": "Disney+",
      "tipoLugar": "Streaming"
    },
    {
      "idLugar": 4,
      "nombre": "Prime Video",
      "tipoLugar": "Streaming"
    },
    {
      "idLugar": 5,
      "nombre": "Cinépolis Multiplaza",
      "tipoLugar": "Cine"
    },
    {
      "idLugar": 6,
      "nombre": "Cine Magaly",
      "tipoLugar": "Cine"
    },
    {
      "idLugar": 7,
      "nombre": "Casa propia",
      "tipoLugar": "Presencial"
    },
    {
      "idLugar": 8,
      "nombre": "Casa de terceros",
      "tipoLugar": "Presencial"
    },
    {
      "idLugar": 9,
      "nombre": "Crunchyroll",
      "tipoLugar": "Streaming"
    }
  ],
  "sesiones": [
    {
      "idSesion": 1,
      "idUsuario": 1,
      "idLugar": 7,
      "idPelicula": 1,
      "idCapitulo": null,
      "fechaVisualizacion": "2022-03-12T20:30:00",
      "completa": true
    },
    {
      "idSesion": 2,
      "idUsuario": 1,
      "idLugar": 2,
      "idPelicula": 1,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-07-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 3,
      "idUsuario": 1,
      "idLugar": 8,
      "idPelicula": 1,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-11-02T19:30:00",
      "completa": true
    },
    {
      "idSesion": 4,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": 5,
      "idCapitulo": null,
      "fechaVisualizacion": "2022-08-14T21:15:00",
      "completa": true
    },
    {
      "idSesion": 5,
      "idUsuario": 1,
      "idLugar": 5,
      "idPelicula": 5,
      "idCapitulo": null,
      "fechaVisualizacion": "2026-02-14T20:00:00",
      "completa": true
    },
    {
      "idSesion": 6,
      "idUsuario": 1,
      "idLugar": 5,
      "idPelicula": 6,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-12-06T18:00:00",
      "completa": true
    },
    {
      "idSesion": 7,
      "idUsuario": 1,
      "idLugar": 6,
      "idPelicula": 4,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-02-11T16:00:00",
      "completa": true
    },
    {
      "idSesion": 8,
      "idUsuario": 1,
      "idLugar": 3,
      "idPelicula": 8,
      "idCapitulo": null,
      "fechaVisualizacion": "2022-11-02T17:00:00",
      "completa": true
    },
    {
      "idSesion": 9,
      "idUsuario": 1,
      "idLugar": 2,
      "idPelicula": 12,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-04-02T16:00:00",
      "completa": true
    },
    {
      "idSesion": 10,
      "idUsuario": 1,
      "idLugar": 7,
      "idPelicula": 12,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-12-01T15:00:00",
      "completa": true
    },
    {
      "idSesion": 11,
      "idUsuario": 1,
      "idLugar": 2,
      "idPelicula": 14,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-04-09T16:30:00",
      "completa": true
    },
    {
      "idSesion": 12,
      "idUsuario": 1,
      "idLugar": 6,
      "idPelicula": 15,
      "idCapitulo": null,
      "fechaVisualizacion": "2025-03-22T18:00:00",
      "completa": true
    },
    {
      "idSesion": 13,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": 3,
      "idCapitulo": null,
      "fechaVisualizacion": "2021-05-15T22:00:00",
      "completa": true
    },
    {
      "idSesion": 14,
      "idUsuario": 2,
      "idLugar": 8,
      "idPelicula": 3,
      "idCapitulo": null,
      "fechaVisualizacion": "2022-06-03T20:00:00",
      "completa": true
    },
    {
      "idSesion": 15,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": 2,
      "idCapitulo": null,
      "fechaVisualizacion": "2021-09-18T21:30:00",
      "completa": true
    },
    {
      "idSesion": 16,
      "idUsuario": 2,
      "idLugar": 7,
      "idPelicula": 7,
      "idCapitulo": null,
      "fechaVisualizacion": "2022-01-29T20:00:00",
      "completa": true
    },
    {
      "idSesion": 17,
      "idUsuario": 2,
      "idLugar": 5,
      "idPelicula": 5,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-10-07T19:00:00",
      "completa": true
    },
    {
      "idSesion": 18,
      "idUsuario": 2,
      "idLugar": 6,
      "idPelicula": 1,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-03-09T18:30:00",
      "completa": true
    },
    {
      "idSesion": 19,
      "idUsuario": 2,
      "idLugar": 8,
      "idPelicula": 8,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-12-24T18:00:00",
      "completa": true
    },
    {
      "idSesion": 20,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": 12,
      "idCapitulo": null,
      "fechaVisualizacion": "2022-08-14T17:00:00",
      "completa": true
    },
    {
      "idSesion": 21,
      "idUsuario": 2,
      "idLugar": 8,
      "idPelicula": 13,
      "idCapitulo": null,
      "fechaVisualizacion": "2022-08-21T16:00:00",
      "completa": true
    },
    {
      "idSesion": 22,
      "idUsuario": 2,
      "idLugar": 7,
      "idPelicula": 15,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-05-06T20:00:00",
      "completa": true
    },
    {
      "idSesion": 23,
      "idUsuario": 2,
      "idLugar": 5,
      "idPelicula": 16,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-11-09T19:30:00",
      "completa": true
    },
    {
      "idSesion": 24,
      "idUsuario": 3,
      "idLugar": 3,
      "idPelicula": 8,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-11-12T16:30:00",
      "completa": true
    },
    {
      "idSesion": 25,
      "idUsuario": 3,
      "idLugar": 7,
      "idPelicula": 8,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-12-25T17:00:00",
      "completa": true
    },
    {
      "idSesion": 26,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": 4,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-01-20T20:00:00",
      "completa": true
    },
    {
      "idSesion": 27,
      "idUsuario": 3,
      "idLugar": 5,
      "idPelicula": 7,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-04-13T19:30:00",
      "completa": true
    },
    {
      "idSesion": 28,
      "idUsuario": 3,
      "idLugar": 7,
      "idPelicula": 3,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-08-17T21:00:00",
      "completa": true
    },
    {
      "idSesion": 29,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": 6,
      "idCapitulo": null,
      "fechaVisualizacion": "2025-02-15T20:30:00",
      "completa": true
    },
    {
      "idSesion": 30,
      "idUsuario": 3,
      "idLugar": 7,
      "idPelicula": 13,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-09-03T15:00:00",
      "completa": true
    },
    {
      "idSesion": 31,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": 14,
      "idCapitulo": null,
      "fechaVisualizacion": "2023-09-10T16:00:00",
      "completa": true
    },
    {
      "idSesion": 32,
      "idUsuario": 3,
      "idLugar": 6,
      "idPelicula": 16,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-06-15T20:00:00",
      "completa": true
    },
    {
      "idSesion": 33,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": 15,
      "idCapitulo": null,
      "fechaVisualizacion": "2025-05-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 34,
      "idUsuario": 3,
      "idLugar": 8,
      "idPelicula": 12,
      "idCapitulo": null,
      "fechaVisualizacion": "2025-08-02T14:00:00",
      "completa": true
    },
    {
      "idSesion": 35,
      "idUsuario": 4,
      "idLugar": 7,
      "idPelicula": 12,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-03-10T15:00:00",
      "completa": true
    },
    {
      "idSesion": 36,
      "idUsuario": 4,
      "idLugar": 2,
      "idPelicula": 1,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-04-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 37,
      "idUsuario": 4,
      "idLugar": 2,
      "idPelicula": 3,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-05-18T20:00:00",
      "completa": true
    },
    {
      "idSesion": 38,
      "idUsuario": 4,
      "idLugar": 5,
      "idPelicula": 6,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-12-07T18:00:00",
      "completa": true
    },
    {
      "idSesion": 39,
      "idUsuario": 4,
      "idLugar": 8,
      "idPelicula": 8,
      "idCapitulo": null,
      "fechaVisualizacion": "2024-12-24T18:00:00",
      "completa": true
    },
    {
      "idSesion": 40,
      "idUsuario": 4,
      "idLugar": 2,
      "idPelicula": 14,
      "idCapitulo": null,
      "fechaVisualizacion": "2025-01-12T16:00:00",
      "completa": true
    },
    {
      "idSesion": 41,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 1,
      "fechaVisualizacion": "2025-03-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 42,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 2,
      "fechaVisualizacion": "2025-03-01T21:30:00",
      "completa": true
    },
    {
      "idSesion": 43,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 3,
      "fechaVisualizacion": "2025-03-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 44,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 4,
      "fechaVisualizacion": "2025-03-02T21:30:00",
      "completa": true
    },
    {
      "idSesion": 45,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 5,
      "fechaVisualizacion": "2025-03-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 46,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 6,
      "fechaVisualizacion": "2025-03-08T21:30:00",
      "completa": true
    },
    {
      "idSesion": 47,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 7,
      "fechaVisualizacion": "2025-03-15T21:00:00",
      "completa": true
    },
    {
      "idSesion": 48,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 8,
      "fechaVisualizacion": "2025-03-15T21:30:00",
      "completa": true
    },
    {
      "idSesion": 49,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 9,
      "fechaVisualizacion": "2025-03-16T21:00:00",
      "completa": true
    },
    {
      "idSesion": 50,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 10,
      "fechaVisualizacion": "2025-03-16T21:30:00",
      "completa": true
    },
    {
      "idSesion": 51,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 11,
      "fechaVisualizacion": "2025-03-22T21:00:00",
      "completa": true
    },
    {
      "idSesion": 52,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 12,
      "fechaVisualizacion": "2025-03-22T21:30:00",
      "completa": true
    },
    {
      "idSesion": 53,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 1,
      "fechaVisualizacion": "2025-08-10T20:00:00",
      "completa": true
    },
    {
      "idSesion": 54,
      "idUsuario": 1,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 13,
      "fechaVisualizacion": "2025-10-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 55,
      "idUsuario": 1,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 14,
      "fechaVisualizacion": "2025-10-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 56,
      "idUsuario": 1,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 15,
      "fechaVisualizacion": "2025-10-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 57,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 13,
      "fechaVisualizacion": "2023-04-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 58,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 14,
      "fechaVisualizacion": "2023-04-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 59,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 15,
      "fechaVisualizacion": "2023-04-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 60,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 16,
      "fechaVisualizacion": "2023-04-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 61,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 17,
      "fechaVisualizacion": "2023-04-15T21:00:00",
      "completa": true
    },
    {
      "idSesion": 62,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 18,
      "fechaVisualizacion": "2024-06-01T20:00:00",
      "completa": true
    },
    {
      "idSesion": 63,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 19,
      "fechaVisualizacion": "2024-06-02T20:00:00",
      "completa": true
    },
    {
      "idSesion": 64,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 20,
      "fechaVisualizacion": "2024-06-08T20:00:00",
      "completa": true
    },
    {
      "idSesion": 65,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 21,
      "fechaVisualizacion": "2024-06-09T20:00:00",
      "completa": true
    },
    {
      "idSesion": 66,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 18,
      "fechaVisualizacion": "2025-01-04T20:00:00",
      "completa": true
    },
    {
      "idSesion": 67,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 19,
      "fechaVisualizacion": "2025-01-05T20:00:00",
      "completa": true
    },
    {
      "idSesion": 68,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 20,
      "fechaVisualizacion": "2025-01-11T20:00:00",
      "completa": true
    },
    {
      "idSesion": 69,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 21,
      "fechaVisualizacion": "2025-01-12T20:00:00",
      "completa": true
    },
    {
      "idSesion": 70,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 22,
      "fechaVisualizacion": "2025-01-18T20:00:00",
      "completa": true
    },
    {
      "idSesion": 71,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 23,
      "fechaVisualizacion": "2025-01-19T20:00:00",
      "completa": true
    },
    {
      "idSesion": 72,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 24,
      "fechaVisualizacion": "2025-01-25T20:00:00",
      "completa": true
    },
    {
      "idSesion": 73,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 1,
      "fechaVisualizacion": "2025-06-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 74,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 2,
      "fechaVisualizacion": "2025-06-07T21:30:00",
      "completa": true
    },
    {
      "idSesion": 75,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 3,
      "fechaVisualizacion": "2025-06-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 76,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 4,
      "fechaVisualizacion": "2025-06-08T21:30:00",
      "completa": true
    },
    {
      "idSesion": 77,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 5,
      "fechaVisualizacion": "2025-06-14T21:00:00",
      "completa": true
    },
    {
      "idSesion": 78,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 6,
      "fechaVisualizacion": "2025-06-14T21:30:00",
      "completa": true
    },
    {
      "idSesion": 79,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 7,
      "fechaVisualizacion": "2025-06-15T21:00:00",
      "completa": true
    },
    {
      "idSesion": 80,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 8,
      "fechaVisualizacion": "2025-06-15T21:30:00",
      "completa": true
    },
    {
      "idSesion": 81,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 25,
      "fechaVisualizacion": "2023-09-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 82,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 26,
      "fechaVisualizacion": "2023-09-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 83,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 27,
      "fechaVisualizacion": "2023-09-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 84,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 28,
      "fechaVisualizacion": "2023-09-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 85,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 29,
      "fechaVisualizacion": "2023-09-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 86,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 30,
      "fechaVisualizacion": "2023-09-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 87,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 31,
      "fechaVisualizacion": "2023-09-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 88,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 32,
      "fechaVisualizacion": "2023-09-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 89,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 33,
      "fechaVisualizacion": "2023-09-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 90,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 34,
      "fechaVisualizacion": "2023-09-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 91,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 35,
      "fechaVisualizacion": "2023-09-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 92,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 36,
      "fechaVisualizacion": "2023-09-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 93,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 37,
      "fechaVisualizacion": "2023-09-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 94,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 38,
      "fechaVisualizacion": "2023-09-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 95,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 39,
      "fechaVisualizacion": "2023-09-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 96,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 40,
      "fechaVisualizacion": "2023-09-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 97,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 41,
      "fechaVisualizacion": "2023-09-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 98,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 42,
      "fechaVisualizacion": "2023-09-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 99,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 43,
      "fechaVisualizacion": "2023-09-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 100,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 44,
      "fechaVisualizacion": "2023-09-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 101,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 45,
      "fechaVisualizacion": "2023-09-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 102,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 46,
      "fechaVisualizacion": "2023-09-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 103,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 47,
      "fechaVisualizacion": "2023-09-20T21:00:00",
      "completa": true
    },
    {
      "idSesion": 104,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 48,
      "fechaVisualizacion": "2023-09-20T21:40:00",
      "completa": true
    },
    {
      "idSesion": 105,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 49,
      "fechaVisualizacion": "2023-09-21T21:00:00",
      "completa": true
    },
    {
      "idSesion": 106,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 50,
      "fechaVisualizacion": "2023-09-21T21:40:00",
      "completa": true
    },
    {
      "idSesion": 107,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 51,
      "fechaVisualizacion": "2023-09-22T21:00:00",
      "completa": true
    },
    {
      "idSesion": 108,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 52,
      "fechaVisualizacion": "2023-09-22T21:40:00",
      "completa": true
    },
    {
      "idSesion": 109,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 53,
      "fechaVisualizacion": "2023-09-23T21:00:00",
      "completa": true
    },
    {
      "idSesion": 110,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 54,
      "fechaVisualizacion": "2023-09-23T21:40:00",
      "completa": true
    },
    {
      "idSesion": 111,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 55,
      "fechaVisualizacion": "2023-09-24T21:00:00",
      "completa": true
    },
    {
      "idSesion": 112,
      "idUsuario": 1,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 56,
      "fechaVisualizacion": "2023-09-24T21:40:00",
      "completa": true
    },
    {
      "idSesion": 113,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 319,
      "fechaVisualizacion": "2024-02-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 114,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 320,
      "fechaVisualizacion": "2024-02-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 115,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 321,
      "fechaVisualizacion": "2024-02-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 116,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 322,
      "fechaVisualizacion": "2024-02-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 117,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 323,
      "fechaVisualizacion": "2024-02-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 118,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 324,
      "fechaVisualizacion": "2024-02-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 119,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 325,
      "fechaVisualizacion": "2024-02-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 120,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 326,
      "fechaVisualizacion": "2024-02-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 121,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 327,
      "fechaVisualizacion": "2024-02-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 122,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 328,
      "fechaVisualizacion": "2024-02-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 123,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 329,
      "fechaVisualizacion": "2024-02-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 124,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 330,
      "fechaVisualizacion": "2024-02-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 125,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 331,
      "fechaVisualizacion": "2024-02-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 126,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 332,
      "fechaVisualizacion": "2024-02-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 127,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 333,
      "fechaVisualizacion": "2024-02-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 128,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 334,
      "fechaVisualizacion": "2024-02-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 129,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 335,
      "fechaVisualizacion": "2024-02-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 130,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 336,
      "fechaVisualizacion": "2024-02-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 131,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 337,
      "fechaVisualizacion": "2024-02-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 132,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 338,
      "fechaVisualizacion": "2024-02-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 133,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 339,
      "fechaVisualizacion": "2024-02-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 134,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 340,
      "fechaVisualizacion": "2024-02-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 135,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 341,
      "fechaVisualizacion": "2024-02-12T21:00:00",
      "completa": true
    },
    {
      "idSesion": 136,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 342,
      "fechaVisualizacion": "2024-02-12T21:40:00",
      "completa": true
    },
    {
      "idSesion": 137,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 343,
      "fechaVisualizacion": "2024-02-13T21:00:00",
      "completa": true
    },
    {
      "idSesion": 138,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 344,
      "fechaVisualizacion": "2024-02-13T21:40:00",
      "completa": true
    },
    {
      "idSesion": 139,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 345,
      "fechaVisualizacion": "2024-02-14T21:00:00",
      "completa": true
    },
    {
      "idSesion": 140,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 346,
      "fechaVisualizacion": "2024-02-14T21:40:00",
      "completa": true
    },
    {
      "idSesion": 141,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 347,
      "fechaVisualizacion": "2024-02-15T21:00:00",
      "completa": true
    },
    {
      "idSesion": 142,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 348,
      "fechaVisualizacion": "2024-02-15T21:40:00",
      "completa": true
    },
    {
      "idSesion": 143,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 349,
      "fechaVisualizacion": "2024-02-16T21:00:00",
      "completa": true
    },
    {
      "idSesion": 144,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 350,
      "fechaVisualizacion": "2024-02-16T21:40:00",
      "completa": true
    },
    {
      "idSesion": 145,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 351,
      "fechaVisualizacion": "2024-02-17T21:00:00",
      "completa": true
    },
    {
      "idSesion": 146,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 352,
      "fechaVisualizacion": "2024-02-17T21:40:00",
      "completa": true
    },
    {
      "idSesion": 147,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 353,
      "fechaVisualizacion": "2024-02-18T21:00:00",
      "completa": true
    },
    {
      "idSesion": 148,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 354,
      "fechaVisualizacion": "2024-02-18T21:40:00",
      "completa": true
    },
    {
      "idSesion": 149,
      "idUsuario": 1,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 355,
      "fechaVisualizacion": "2024-02-19T21:00:00",
      "completa": true
    },
    {
      "idSesion": 150,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 356,
      "fechaVisualizacion": "2025-06-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 151,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 357,
      "fechaVisualizacion": "2025-06-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 152,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 358,
      "fechaVisualizacion": "2025-06-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 153,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 359,
      "fechaVisualizacion": "2025-06-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 154,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 360,
      "fechaVisualizacion": "2025-06-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 155,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 361,
      "fechaVisualizacion": "2025-06-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 156,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 362,
      "fechaVisualizacion": "2025-06-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 157,
      "idUsuario": 1,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 363,
      "fechaVisualizacion": "2025-06-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 158,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 144,
      "fechaVisualizacion": "2022-03-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 159,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 145,
      "fechaVisualizacion": "2022-03-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 160,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 146,
      "fechaVisualizacion": "2022-03-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 161,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 147,
      "fechaVisualizacion": "2022-03-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 162,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 148,
      "fechaVisualizacion": "2022-03-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 163,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 149,
      "fechaVisualizacion": "2022-03-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 164,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 150,
      "fechaVisualizacion": "2022-03-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 165,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 151,
      "fechaVisualizacion": "2022-03-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 166,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 152,
      "fechaVisualizacion": "2022-03-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 167,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 153,
      "fechaVisualizacion": "2022-03-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 168,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 154,
      "fechaVisualizacion": "2022-03-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 169,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 155,
      "fechaVisualizacion": "2022-03-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 170,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 156,
      "fechaVisualizacion": "2022-03-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 171,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 157,
      "fechaVisualizacion": "2022-03-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 172,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 158,
      "fechaVisualizacion": "2022-03-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 173,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 159,
      "fechaVisualizacion": "2022-03-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 174,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 160,
      "fechaVisualizacion": "2022-03-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 175,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 161,
      "fechaVisualizacion": "2022-03-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 176,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 162,
      "fechaVisualizacion": "2022-03-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 177,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 163,
      "fechaVisualizacion": "2022-03-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 178,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 164,
      "fechaVisualizacion": "2022-03-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 179,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 165,
      "fechaVisualizacion": "2022-03-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 180,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 166,
      "fechaVisualizacion": "2022-04-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 181,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 167,
      "fechaVisualizacion": "2022-04-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 182,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 168,
      "fechaVisualizacion": "2022-04-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 183,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 169,
      "fechaVisualizacion": "2022-04-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 184,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 170,
      "fechaVisualizacion": "2022-04-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 185,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 171,
      "fechaVisualizacion": "2022-04-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 186,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 172,
      "fechaVisualizacion": "2022-04-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 187,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 173,
      "fechaVisualizacion": "2022-04-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 188,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 174,
      "fechaVisualizacion": "2022-04-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 189,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 175,
      "fechaVisualizacion": "2022-04-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 190,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 176,
      "fechaVisualizacion": "2022-04-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 191,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 177,
      "fechaVisualizacion": "2022-04-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 192,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 178,
      "fechaVisualizacion": "2022-04-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 193,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 179,
      "fechaVisualizacion": "2022-04-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 194,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 180,
      "fechaVisualizacion": "2022-04-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 195,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 181,
      "fechaVisualizacion": "2022-04-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 196,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 182,
      "fechaVisualizacion": "2022-04-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 197,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 183,
      "fechaVisualizacion": "2022-04-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 198,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 184,
      "fechaVisualizacion": "2022-04-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 199,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 185,
      "fechaVisualizacion": "2022-04-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 200,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 186,
      "fechaVisualizacion": "2022-04-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 201,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 187,
      "fechaVisualizacion": "2022-04-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 202,
      "idUsuario": 2,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 188,
      "fechaVisualizacion": "2022-04-12T21:00:00",
      "completa": true
    },
    {
      "idSesion": 203,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 356,
      "fechaVisualizacion": "2023-01-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 204,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 357,
      "fechaVisualizacion": "2023-01-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 205,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 358,
      "fechaVisualizacion": "2023-01-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 206,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 359,
      "fechaVisualizacion": "2023-01-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 207,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 360,
      "fechaVisualizacion": "2023-01-12T21:00:00",
      "completa": true
    },
    {
      "idSesion": 208,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 361,
      "fechaVisualizacion": "2023-01-12T21:40:00",
      "completa": true
    },
    {
      "idSesion": 209,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 362,
      "fechaVisualizacion": "2023-01-13T21:00:00",
      "completa": true
    },
    {
      "idSesion": 210,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 363,
      "fechaVisualizacion": "2023-01-13T21:40:00",
      "completa": true
    },
    {
      "idSesion": 211,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 364,
      "fechaVisualizacion": "2023-01-14T21:00:00",
      "completa": true
    },
    {
      "idSesion": 212,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 365,
      "fechaVisualizacion": "2023-01-14T21:40:00",
      "completa": true
    },
    {
      "idSesion": 213,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 366,
      "fechaVisualizacion": "2023-01-15T21:00:00",
      "completa": true
    },
    {
      "idSesion": 214,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 367,
      "fechaVisualizacion": "2023-01-15T21:40:00",
      "completa": true
    },
    {
      "idSesion": 215,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 368,
      "fechaVisualizacion": "2023-01-16T21:00:00",
      "completa": true
    },
    {
      "idSesion": 216,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 369,
      "fechaVisualizacion": "2023-01-16T21:40:00",
      "completa": true
    },
    {
      "idSesion": 217,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 370,
      "fechaVisualizacion": "2023-01-17T21:00:00",
      "completa": true
    },
    {
      "idSesion": 218,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 371,
      "fechaVisualizacion": "2023-01-17T21:40:00",
      "completa": true
    },
    {
      "idSesion": 219,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 372,
      "fechaVisualizacion": "2023-01-18T21:00:00",
      "completa": true
    },
    {
      "idSesion": 220,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 373,
      "fechaVisualizacion": "2023-01-18T21:40:00",
      "completa": true
    },
    {
      "idSesion": 221,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 374,
      "fechaVisualizacion": "2023-01-19T21:00:00",
      "completa": true
    },
    {
      "idSesion": 222,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 375,
      "fechaVisualizacion": "2023-01-19T21:40:00",
      "completa": true
    },
    {
      "idSesion": 223,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 376,
      "fechaVisualizacion": "2023-01-20T21:00:00",
      "completa": true
    },
    {
      "idSesion": 224,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 377,
      "fechaVisualizacion": "2023-01-20T21:40:00",
      "completa": true
    },
    {
      "idSesion": 225,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 378,
      "fechaVisualizacion": "2023-01-21T21:00:00",
      "completa": true
    },
    {
      "idSesion": 226,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 379,
      "fechaVisualizacion": "2023-01-21T21:40:00",
      "completa": true
    },
    {
      "idSesion": 227,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 380,
      "fechaVisualizacion": "2023-01-22T21:00:00",
      "completa": true
    },
    {
      "idSesion": 228,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 381,
      "fechaVisualizacion": "2023-01-22T21:40:00",
      "completa": true
    },
    {
      "idSesion": 229,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 212,
      "fechaVisualizacion": "2025-01-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 230,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 213,
      "fechaVisualizacion": "2025-01-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 231,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 214,
      "fechaVisualizacion": "2025-01-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 232,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 215,
      "fechaVisualizacion": "2025-01-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 233,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 216,
      "fechaVisualizacion": "2025-01-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 234,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 217,
      "fechaVisualizacion": "2025-01-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 235,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 218,
      "fechaVisualizacion": "2025-01-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 236,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 219,
      "fechaVisualizacion": "2025-01-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 237,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 220,
      "fechaVisualizacion": "2025-01-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 238,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 221,
      "fechaVisualizacion": "2025-01-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 239,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 222,
      "fechaVisualizacion": "2025-01-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 240,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 223,
      "fechaVisualizacion": "2025-01-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 241,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 224,
      "fechaVisualizacion": "2025-01-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 242,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 225,
      "fechaVisualizacion": "2025-01-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 243,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 226,
      "fechaVisualizacion": "2025-01-12T21:00:00",
      "completa": true
    },
    {
      "idSesion": 244,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 227,
      "fechaVisualizacion": "2025-01-12T21:40:00",
      "completa": true
    },
    {
      "idSesion": 245,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 228,
      "fechaVisualizacion": "2025-01-13T21:00:00",
      "completa": true
    },
    {
      "idSesion": 246,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 229,
      "fechaVisualizacion": "2025-01-13T21:40:00",
      "completa": true
    },
    {
      "idSesion": 247,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 230,
      "fechaVisualizacion": "2025-01-14T21:00:00",
      "completa": true
    },
    {
      "idSesion": 248,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 231,
      "fechaVisualizacion": "2025-01-14T21:40:00",
      "completa": true
    },
    {
      "idSesion": 249,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 232,
      "fechaVisualizacion": "2025-01-15T21:00:00",
      "completa": true
    },
    {
      "idSesion": 250,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 233,
      "fechaVisualizacion": "2025-01-15T21:40:00",
      "completa": true
    },
    {
      "idSesion": 251,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 234,
      "fechaVisualizacion": "2025-01-16T21:00:00",
      "completa": true
    },
    {
      "idSesion": 252,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 235,
      "fechaVisualizacion": "2025-01-16T21:40:00",
      "completa": true
    },
    {
      "idSesion": 253,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 236,
      "fechaVisualizacion": "2025-01-17T21:00:00",
      "completa": true
    },
    {
      "idSesion": 254,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 237,
      "fechaVisualizacion": "2025-01-17T21:40:00",
      "completa": true
    },
    {
      "idSesion": 255,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 238,
      "fechaVisualizacion": "2025-01-18T21:00:00",
      "completa": true
    },
    {
      "idSesion": 256,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 239,
      "fechaVisualizacion": "2025-01-18T21:40:00",
      "completa": true
    },
    {
      "idSesion": 257,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 240,
      "fechaVisualizacion": "2025-01-19T21:00:00",
      "completa": true
    },
    {
      "idSesion": 258,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 241,
      "fechaVisualizacion": "2025-01-19T21:40:00",
      "completa": true
    },
    {
      "idSesion": 259,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 242,
      "fechaVisualizacion": "2025-01-20T21:00:00",
      "completa": true
    },
    {
      "idSesion": 260,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 243,
      "fechaVisualizacion": "2025-01-20T21:40:00",
      "completa": true
    },
    {
      "idSesion": 261,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 244,
      "fechaVisualizacion": "2025-01-21T21:00:00",
      "completa": true
    },
    {
      "idSesion": 262,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 245,
      "fechaVisualizacion": "2025-01-21T21:40:00",
      "completa": true
    },
    {
      "idSesion": 263,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 246,
      "fechaVisualizacion": "2025-01-22T21:00:00",
      "completa": true
    },
    {
      "idSesion": 264,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 247,
      "fechaVisualizacion": "2025-01-22T21:40:00",
      "completa": true
    },
    {
      "idSesion": 265,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 248,
      "fechaVisualizacion": "2025-01-23T21:00:00",
      "completa": true
    },
    {
      "idSesion": 266,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 249,
      "fechaVisualizacion": "2025-01-23T21:40:00",
      "completa": true
    },
    {
      "idSesion": 267,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 250,
      "fechaVisualizacion": "2025-01-24T21:00:00",
      "completa": true
    },
    {
      "idSesion": 268,
      "idUsuario": 2,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 251,
      "fechaVisualizacion": "2025-01-24T21:40:00",
      "completa": true
    },
    {
      "idSesion": 269,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 286,
      "fechaVisualizacion": "2024-05-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 270,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 287,
      "fechaVisualizacion": "2024-05-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 271,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 288,
      "fechaVisualizacion": "2024-05-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 272,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 289,
      "fechaVisualizacion": "2024-05-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 273,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 290,
      "fechaVisualizacion": "2024-05-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 274,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 291,
      "fechaVisualizacion": "2024-05-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 275,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 292,
      "fechaVisualizacion": "2024-05-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 276,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 293,
      "fechaVisualizacion": "2024-05-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 277,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 294,
      "fechaVisualizacion": "2024-05-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 278,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 295,
      "fechaVisualizacion": "2024-05-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 279,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 296,
      "fechaVisualizacion": "2024-05-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 280,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 297,
      "fechaVisualizacion": "2024-05-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 281,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 298,
      "fechaVisualizacion": "2024-05-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 282,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 299,
      "fechaVisualizacion": "2024-05-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 283,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 300,
      "fechaVisualizacion": "2024-05-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 284,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 301,
      "fechaVisualizacion": "2024-05-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 285,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 302,
      "fechaVisualizacion": "2024-05-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 286,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 303,
      "fechaVisualizacion": "2024-05-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 287,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 304,
      "fechaVisualizacion": "2024-05-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 288,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 305,
      "fechaVisualizacion": "2024-05-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 289,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 306,
      "fechaVisualizacion": "2024-05-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 290,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 307,
      "fechaVisualizacion": "2024-05-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 291,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 308,
      "fechaVisualizacion": "2024-06-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 292,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 309,
      "fechaVisualizacion": "2024-06-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 293,
      "idUsuario": 2,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 310,
      "fechaVisualizacion": "2024-06-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 294,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 71,
      "fechaVisualizacion": "2024-08-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 295,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 72,
      "fechaVisualizacion": "2024-08-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 296,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 73,
      "fechaVisualizacion": "2024-08-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 297,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 74,
      "fechaVisualizacion": "2024-08-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 298,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 75,
      "fechaVisualizacion": "2024-08-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 299,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 76,
      "fechaVisualizacion": "2024-08-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 300,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 77,
      "fechaVisualizacion": "2024-08-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 301,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 78,
      "fechaVisualizacion": "2024-08-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 302,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 79,
      "fechaVisualizacion": "2024-08-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 303,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 80,
      "fechaVisualizacion": "2024-08-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 304,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 81,
      "fechaVisualizacion": "2024-08-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 305,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 82,
      "fechaVisualizacion": "2024-08-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 306,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 83,
      "fechaVisualizacion": "2024-08-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 307,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 84,
      "fechaVisualizacion": "2024-08-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 308,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 85,
      "fechaVisualizacion": "2024-08-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 309,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 86,
      "fechaVisualizacion": "2024-08-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 310,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 87,
      "fechaVisualizacion": "2024-08-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 311,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 88,
      "fechaVisualizacion": "2024-08-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 312,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 89,
      "fechaVisualizacion": "2024-08-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 313,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 90,
      "fechaVisualizacion": "2024-08-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 314,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 91,
      "fechaVisualizacion": "2024-08-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 315,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 92,
      "fechaVisualizacion": "2024-08-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 316,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 93,
      "fechaVisualizacion": "2024-08-12T21:00:00",
      "completa": true
    },
    {
      "idSesion": 317,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 94,
      "fechaVisualizacion": "2024-08-12T21:40:00",
      "completa": true
    },
    {
      "idSesion": 318,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 95,
      "fechaVisualizacion": "2024-08-13T21:00:00",
      "completa": true
    },
    {
      "idSesion": 319,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 96,
      "fechaVisualizacion": "2024-08-13T21:40:00",
      "completa": true
    },
    {
      "idSesion": 320,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 97,
      "fechaVisualizacion": "2024-08-14T21:00:00",
      "completa": true
    },
    {
      "idSesion": 321,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 98,
      "fechaVisualizacion": "2024-08-14T21:40:00",
      "completa": true
    },
    {
      "idSesion": 322,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 99,
      "fechaVisualizacion": "2024-08-15T21:00:00",
      "completa": true
    },
    {
      "idSesion": 323,
      "idUsuario": 3,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 100,
      "fechaVisualizacion": "2024-08-15T21:40:00",
      "completa": true
    },
    {
      "idSesion": 324,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 189,
      "fechaVisualizacion": "2025-02-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 325,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 190,
      "fechaVisualizacion": "2025-02-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 326,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 191,
      "fechaVisualizacion": "2025-02-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 327,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 192,
      "fechaVisualizacion": "2025-02-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 328,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 193,
      "fechaVisualizacion": "2025-02-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 329,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 194,
      "fechaVisualizacion": "2025-02-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 330,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 195,
      "fechaVisualizacion": "2025-02-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 331,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 196,
      "fechaVisualizacion": "2025-02-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 332,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 197,
      "fechaVisualizacion": "2025-02-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 333,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 198,
      "fechaVisualizacion": "2025-02-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 334,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 199,
      "fechaVisualizacion": "2025-02-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 335,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 200,
      "fechaVisualizacion": "2025-02-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 336,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 201,
      "fechaVisualizacion": "2025-02-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 337,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 202,
      "fechaVisualizacion": "2025-02-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 338,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 203,
      "fechaVisualizacion": "2025-02-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 339,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 204,
      "fechaVisualizacion": "2025-02-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 340,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 205,
      "fechaVisualizacion": "2025-02-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 341,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 206,
      "fechaVisualizacion": "2025-02-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 342,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 207,
      "fechaVisualizacion": "2025-02-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 343,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 208,
      "fechaVisualizacion": "2025-02-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 344,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 209,
      "fechaVisualizacion": "2025-02-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 345,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 210,
      "fechaVisualizacion": "2025-02-11T21:40:00",
      "completa": true
    },
    {
      "idSesion": 346,
      "idUsuario": 3,
      "idLugar": 2,
      "idPelicula": null,
      "idCapitulo": 211,
      "fechaVisualizacion": "2025-02-12T21:00:00",
      "completa": true
    },
    {
      "idSesion": 347,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 25,
      "fechaVisualizacion": "2025-09-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 348,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 26,
      "fechaVisualizacion": "2025-09-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 349,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 27,
      "fechaVisualizacion": "2025-09-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 350,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 28,
      "fechaVisualizacion": "2025-09-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 351,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 29,
      "fechaVisualizacion": "2025-09-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 352,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 30,
      "fechaVisualizacion": "2025-09-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 353,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 31,
      "fechaVisualizacion": "2025-09-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 354,
      "idUsuario": 3,
      "idLugar": 4,
      "idPelicula": null,
      "idCapitulo": 32,
      "fechaVisualizacion": "2025-09-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 355,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 18,
      "fechaVisualizacion": "2024-09-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 356,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 19,
      "fechaVisualizacion": "2024-09-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 357,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 20,
      "fechaVisualizacion": "2024-09-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 358,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 21,
      "fechaVisualizacion": "2024-09-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 359,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 22,
      "fechaVisualizacion": "2024-09-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 360,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 23,
      "fechaVisualizacion": "2024-09-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 361,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 24,
      "fechaVisualizacion": "2024-09-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 362,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 144,
      "fechaVisualizacion": "2024-06-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 363,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 145,
      "fechaVisualizacion": "2024-06-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 364,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 146,
      "fechaVisualizacion": "2024-06-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 365,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 147,
      "fechaVisualizacion": "2024-06-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 366,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 148,
      "fechaVisualizacion": "2024-06-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 367,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 149,
      "fechaVisualizacion": "2024-06-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 368,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 150,
      "fechaVisualizacion": "2024-06-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 369,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 151,
      "fechaVisualizacion": "2024-06-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 370,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 152,
      "fechaVisualizacion": "2024-06-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 371,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 153,
      "fechaVisualizacion": "2024-06-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 372,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 154,
      "fechaVisualizacion": "2024-06-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 373,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 155,
      "fechaVisualizacion": "2024-06-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 374,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 319,
      "fechaVisualizacion": "2025-04-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 375,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 320,
      "fechaVisualizacion": "2025-04-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 376,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 321,
      "fechaVisualizacion": "2025-04-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 377,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 322,
      "fechaVisualizacion": "2025-04-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 378,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 323,
      "fechaVisualizacion": "2025-04-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 379,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 324,
      "fechaVisualizacion": "2025-04-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 380,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 325,
      "fechaVisualizacion": "2025-04-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 381,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 326,
      "fechaVisualizacion": "2025-04-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 382,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 327,
      "fechaVisualizacion": "2025-04-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 383,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 328,
      "fechaVisualizacion": "2025-04-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 384,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 329,
      "fechaVisualizacion": "2025-04-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 385,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 330,
      "fechaVisualizacion": "2025-04-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 386,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 331,
      "fechaVisualizacion": "2025-04-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 387,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 332,
      "fechaVisualizacion": "2025-04-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 388,
      "idUsuario": 4,
      "idLugar": 1,
      "idPelicula": null,
      "idCapitulo": 333,
      "fechaVisualizacion": "2025-04-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 389,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 286,
      "fechaVisualizacion": "2025-07-01T21:00:00",
      "completa": true
    },
    {
      "idSesion": 390,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 287,
      "fechaVisualizacion": "2025-07-01T21:40:00",
      "completa": true
    },
    {
      "idSesion": 391,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 288,
      "fechaVisualizacion": "2025-07-02T21:00:00",
      "completa": true
    },
    {
      "idSesion": 392,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 289,
      "fechaVisualizacion": "2025-07-02T21:40:00",
      "completa": true
    },
    {
      "idSesion": 393,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 290,
      "fechaVisualizacion": "2025-07-03T21:00:00",
      "completa": true
    },
    {
      "idSesion": 394,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 291,
      "fechaVisualizacion": "2025-07-03T21:40:00",
      "completa": true
    },
    {
      "idSesion": 395,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 292,
      "fechaVisualizacion": "2025-07-04T21:00:00",
      "completa": true
    },
    {
      "idSesion": 396,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 293,
      "fechaVisualizacion": "2025-07-04T21:40:00",
      "completa": true
    },
    {
      "idSesion": 397,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 294,
      "fechaVisualizacion": "2025-07-05T21:00:00",
      "completa": true
    },
    {
      "idSesion": 398,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 295,
      "fechaVisualizacion": "2025-07-05T21:40:00",
      "completa": true
    },
    {
      "idSesion": 399,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 296,
      "fechaVisualizacion": "2025-07-06T21:00:00",
      "completa": true
    },
    {
      "idSesion": 400,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 297,
      "fechaVisualizacion": "2025-07-06T21:40:00",
      "completa": true
    },
    {
      "idSesion": 401,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 298,
      "fechaVisualizacion": "2025-07-07T21:00:00",
      "completa": true
    },
    {
      "idSesion": 402,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 299,
      "fechaVisualizacion": "2025-07-07T21:40:00",
      "completa": true
    },
    {
      "idSesion": 403,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 300,
      "fechaVisualizacion": "2025-07-08T21:00:00",
      "completa": true
    },
    {
      "idSesion": 404,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 301,
      "fechaVisualizacion": "2025-07-08T21:40:00",
      "completa": true
    },
    {
      "idSesion": 405,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 302,
      "fechaVisualizacion": "2025-07-09T21:00:00",
      "completa": true
    },
    {
      "idSesion": 406,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 303,
      "fechaVisualizacion": "2025-07-09T21:40:00",
      "completa": true
    },
    {
      "idSesion": 407,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 304,
      "fechaVisualizacion": "2025-07-10T21:00:00",
      "completa": true
    },
    {
      "idSesion": 408,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 305,
      "fechaVisualizacion": "2025-07-10T21:40:00",
      "completa": true
    },
    {
      "idSesion": 409,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 306,
      "fechaVisualizacion": "2025-07-11T21:00:00",
      "completa": true
    },
    {
      "idSesion": 410,
      "idUsuario": 4,
      "idLugar": 9,
      "idPelicula": null,
      "idCapitulo": 307,
      "fechaVisualizacion": "2025-07-11T21:40:00",
      "completa": true
    }
  ],
  "reparto": [
    {
      "idContenido": 1,
      "idPersona": 1,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 1,
      "idPersona": 2,
      "rol": "Actor",
      "personaje": "Dom Cobb"
    },
    {
      "idContenido": 1,
      "idPersona": 3,
      "rol": "Actor",
      "personaje": "Arthur"
    },
    {
      "idContenido": 1,
      "idPersona": 4,
      "rol": "Actor",
      "personaje": "Ariadne"
    },
    {
      "idContenido": 2,
      "idPersona": 5,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 2,
      "idPersona": 6,
      "rol": "Actor",
      "personaje": "Andy Dufresne"
    },
    {
      "idContenido": 2,
      "idPersona": 7,
      "rol": "Actor",
      "personaje": "Ellis Boyd Redding"
    },
    {
      "idContenido": 3,
      "idPersona": 8,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 3,
      "idPersona": 9,
      "rol": "Actor",
      "personaje": "Kim Ki-taek"
    },
    {
      "idContenido": 3,
      "idPersona": 10,
      "rol": "Actor",
      "personaje": "Kim Ki-woo"
    },
    {
      "idContenido": 4,
      "idPersona": 11,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 4,
      "idPersona": 12,
      "rol": "Actor",
      "personaje": "Chihiro Ogino"
    },
    {
      "idContenido": 5,
      "idPersona": 1,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 5,
      "idPersona": 13,
      "rol": "Actor",
      "personaje": "Bruce Wayne / Batman"
    },
    {
      "idContenido": 5,
      "idPersona": 14,
      "rol": "Actor",
      "personaje": "Joker"
    },
    {
      "idContenido": 6,
      "idPersona": 1,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 6,
      "idPersona": 15,
      "rol": "Actor",
      "personaje": "Joseph Cooper"
    },
    {
      "idContenido": 6,
      "idPersona": 16,
      "rol": "Actor",
      "personaje": "Amelia Brand"
    },
    {
      "idContenido": 7,
      "idPersona": 17,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 7,
      "idPersona": 18,
      "rol": "Actor",
      "personaje": "Andrew Neiman"
    },
    {
      "idContenido": 7,
      "idPersona": 19,
      "rol": "Actor",
      "personaje": "Terence Fletcher"
    },
    {
      "idContenido": 8,
      "idPersona": 20,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 8,
      "idPersona": 21,
      "rol": "Actor",
      "personaje": "Miguel Rivera"
    },
    {
      "idContenido": 8,
      "idPersona": 22,
      "rol": "Actor",
      "personaje": "Héctor"
    },
    {
      "idContenido": 9,
      "idPersona": 29,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 9,
      "idPersona": 23,
      "rol": "Actor",
      "personaje": "Fleabag"
    },
    {
      "idContenido": 10,
      "idPersona": 24,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 10,
      "idPersona": 25,
      "rol": "Actor",
      "personaje": "Valery Legasov"
    },
    {
      "idContenido": 10,
      "idPersona": 26,
      "rol": "Actor",
      "personaje": "Boris Shcherbina"
    },
    {
      "idContenido": 11,
      "idPersona": 27,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 11,
      "idPersona": 28,
      "rol": "Actor",
      "personaje": "Beth Harmon"
    },
    {
      "idContenido": 12,
      "idPersona": 11,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 12,
      "idPersona": 49,
      "rol": "Actor",
      "personaje": "Satsuki Kusakabe"
    },
    {
      "idContenido": 13,
      "idPersona": 11,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 13,
      "idPersona": 50,
      "rol": "Actor",
      "personaje": "Ponyo"
    },
    {
      "idContenido": 14,
      "idPersona": 11,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 14,
      "idPersona": 51,
      "rol": "Actor",
      "personaje": "Kiki"
    },
    {
      "idContenido": 15,
      "idPersona": 11,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 15,
      "idPersona": 52,
      "rol": "Actor",
      "personaje": "Ashitaka"
    },
    {
      "idContenido": 16,
      "idPersona": 46,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 16,
      "idPersona": 47,
      "rol": "Actor",
      "personaje": "Taki Tachibana"
    },
    {
      "idContenido": 16,
      "idPersona": 48,
      "rol": "Actor",
      "personaje": "Mitsuha Miyamizu"
    },
    {
      "idContenido": 17,
      "idPersona": 30,
      "rol": "Actor",
      "personaje": "Gregory House"
    },
    {
      "idContenido": 17,
      "idPersona": 31,
      "rol": "Actor",
      "personaje": "James Wilson"
    },
    {
      "idContenido": 18,
      "idPersona": 37,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 18,
      "idPersona": 38,
      "rol": "Actor",
      "personaje": "Seiya de Pegaso"
    },
    {
      "idContenido": 19,
      "idPersona": 32,
      "rol": "Actor",
      "personaje": "Jake Peralta"
    },
    {
      "idContenido": 19,
      "idPersona": 33,
      "rol": "Actor",
      "personaje": "Raymond Holt"
    },
    {
      "idContenido": 19,
      "idPersona": 34,
      "rol": "Actor",
      "personaje": "Terry Jeffords"
    },
    {
      "idContenido": 20,
      "idPersona": 35,
      "rol": "Actor",
      "personaje": "Patrick Jane"
    },
    {
      "idContenido": 20,
      "idPersona": 36,
      "rol": "Actor",
      "personaje": "Teresa Lisbon"
    },
    {
      "idContenido": 21,
      "idPersona": 39,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 22,
      "idPersona": 40,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 22,
      "idPersona": 41,
      "rol": "Actor",
      "personaje": "Shinya Kogami"
    },
    {
      "idContenido": 23,
      "idPersona": 42,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 23,
      "idPersona": 43,
      "rol": "Actor",
      "personaje": "Light Yagami"
    },
    {
      "idContenido": 24,
      "idPersona": 44,
      "rol": "Director",
      "personaje": null
    },
    {
      "idContenido": 24,
      "idPersona": 45,
      "rol": "Actor",
      "personaje": "Spike Spiegel"
    }
  ],
  "pendientes": [
    {
      "idUsuario": 1,
      "idContenido": 3,
      "fechaAgregado": "2025-09-01"
    },
    {
      "idUsuario": 1,
      "idContenido": 7,
      "fechaAgregado": "2025-09-01"
    },
    {
      "idUsuario": 1,
      "idContenido": 11,
      "fechaAgregado": "2025-11-20"
    },
    {
      "idUsuario": 1,
      "idContenido": 13,
      "fechaAgregado": "2025-12-02"
    },
    {
      "idUsuario": 1,
      "idContenido": 21,
      "fechaAgregado": "2026-01-10"
    },
    {
      "idUsuario": 1,
      "idContenido": 22,
      "fechaAgregado": "2026-01-10"
    },
    {
      "idUsuario": 2,
      "idContenido": 6,
      "fechaAgregado": "2024-07-15"
    },
    {
      "idUsuario": 2,
      "idContenido": 4,
      "fechaAgregado": "2024-07-15"
    },
    {
      "idUsuario": 2,
      "idContenido": 9,
      "fechaAgregado": "2025-02-10"
    },
    {
      "idUsuario": 2,
      "idContenido": 14,
      "fechaAgregado": "2025-06-18"
    },
    {
      "idUsuario": 2,
      "idContenido": 18,
      "fechaAgregado": "2025-06-18"
    },
    {
      "idUsuario": 3,
      "idContenido": 1,
      "fechaAgregado": "2025-03-05"
    },
    {
      "idUsuario": 3,
      "idContenido": 2,
      "fechaAgregado": "2025-03-05"
    },
    {
      "idUsuario": 3,
      "idContenido": 10,
      "fechaAgregado": "2025-07-22"
    },
    {
      "idUsuario": 3,
      "idContenido": 23,
      "fechaAgregado": "2025-10-01"
    },
    {
      "idUsuario": 3,
      "idContenido": 24,
      "fechaAgregado": "2025-10-01"
    },
    {
      "idUsuario": 4,
      "idContenido": 9,
      "fechaAgregado": "2025-02-14"
    },
    {
      "idUsuario": 4,
      "idContenido": 10,
      "fechaAgregado": "2025-02-14"
    },
    {
      "idUsuario": 4,
      "idContenido": 13,
      "fechaAgregado": "2025-03-03"
    },
    {
      "idUsuario": 4,
      "idContenido": 21,
      "fechaAgregado": "2025-08-09"
    },
    {
      "idUsuario": 4,
      "idContenido": 18,
      "fechaAgregado": "2025-08-09"
    }
  ],
  "calificaciones": [
    {
      "idUsuario": 1,
      "idContenido": 1,
      "puntuacion": 9,
      "comentario": "Un final abierto que invita a verla otra vez.",
      "fechaCalificacion": "2022-03-13"
    },
    {
      "idUsuario": 1,
      "idContenido": 5,
      "puntuacion": 10,
      "comentario": "El Joker de Heath Ledger es insuperable.",
      "fechaCalificacion": "2022-08-15"
    },
    {
      "idUsuario": 1,
      "idContenido": 6,
      "puntuacion": 9,
      "comentario": "Visualmente impresionante, mejor en pantalla de cine.",
      "fechaCalificacion": "2024-12-07"
    },
    {
      "idUsuario": 1,
      "idContenido": 4,
      "puntuacion": 8,
      "comentario": "Preciosa animación y mundo muy creativo.",
      "fechaCalificacion": "2023-02-12"
    },
    {
      "idUsuario": 1,
      "idContenido": 8,
      "puntuacion": 9,
      "comentario": "Me hizo llorar, gran música.",
      "fechaCalificacion": "2022-11-03"
    },
    {
      "idUsuario": 1,
      "idContenido": 9,
      "puntuacion": 10,
      "comentario": "Humor y drama perfectamente equilibrados.",
      "fechaCalificacion": "2025-03-23"
    },
    {
      "idUsuario": 1,
      "idContenido": 12,
      "puntuacion": 10,
      "comentario": "Reconfortante, la veo cada vez que necesito calma.",
      "fechaCalificacion": "2023-04-03"
    },
    {
      "idUsuario": 1,
      "idContenido": 14,
      "puntuacion": 9,
      "comentario": "Muy tierna y con una protagonista encantadora.",
      "fechaCalificacion": "2023-04-10"
    },
    {
      "idUsuario": 1,
      "idContenido": 15,
      "puntuacion": 9,
      "comentario": "Épica y con un mensaje profundo sobre la naturaleza.",
      "fechaCalificacion": "2025-03-23"
    },
    {
      "idUsuario": 1,
      "idContenido": 17,
      "puntuacion": 9,
      "comentario": "Los casos son geniales y Hugh Laurie es magnífico.",
      "fechaCalificacion": "2023-09-25"
    },
    {
      "idUsuario": 1,
      "idContenido": 23,
      "puntuacion": 8,
      "comentario": "Muy bueno el duelo mental, decae un poco al final.",
      "fechaCalificacion": "2024-02-20"
    },
    {
      "idUsuario": 2,
      "idContenido": 3,
      "puntuacion": 10,
      "comentario": "Brillante crítica social con giros inesperados.",
      "fechaCalificacion": "2021-05-16"
    },
    {
      "idUsuario": 2,
      "idContenido": 2,
      "puntuacion": 10,
      "comentario": "Una historia de esperanza inolvidable.",
      "fechaCalificacion": "2021-09-19"
    },
    {
      "idUsuario": 2,
      "idContenido": 7,
      "puntuacion": 9,
      "comentario": "Intensa de principio a fin.",
      "fechaCalificacion": "2022-01-30"
    },
    {
      "idUsuario": 2,
      "idContenido": 5,
      "puntuacion": 8,
      "comentario": "Muy buena, aunque algo larga.",
      "fechaCalificacion": "2023-10-08"
    },
    {
      "idUsuario": 2,
      "idContenido": 1,
      "puntuacion": 7,
      "comentario": "Interesante pero confusa en algunas partes.",
      "fechaCalificacion": "2024-03-10"
    },
    {
      "idUsuario": 2,
      "idContenido": 10,
      "puntuacion": 9,
      "comentario": "Tensión constante y muy bien ambientada.",
      "fechaCalificacion": "2023-04-16"
    },
    {
      "idUsuario": 2,
      "idContenido": 8,
      "puntuacion": 8,
      "comentario": "Ideal para ver en familia.",
      "fechaCalificacion": "2023-12-25"
    },
    {
      "idUsuario": 2,
      "idContenido": 12,
      "puntuacion": 9,
      "comentario": "Un clásico lleno de magia.",
      "fechaCalificacion": "2022-08-15"
    },
    {
      "idUsuario": 2,
      "idContenido": 13,
      "puntuacion": 8,
      "comentario": "Colorida y divertida.",
      "fechaCalificacion": "2022-08-22"
    },
    {
      "idUsuario": 2,
      "idContenido": 15,
      "puntuacion": 8,
      "comentario": "Gran animación y banda sonora.",
      "fechaCalificacion": "2023-05-07"
    },
    {
      "idUsuario": 2,
      "idContenido": 16,
      "puntuacion": 9,
      "comentario": "Preciosa historia y música inolvidable.",
      "fechaCalificacion": "2024-11-10"
    },
    {
      "idUsuario": 2,
      "idContenido": 19,
      "puntuacion": 10,
      "comentario": "La mejor comedia policial, Holt es genial.",
      "fechaCalificacion": "2022-04-13"
    },
    {
      "idUsuario": 2,
      "idContenido": 24,
      "puntuacion": 10,
      "comentario": "Estilo y música únicos, un clásico del anime.",
      "fechaCalificacion": "2023-01-23"
    },
    {
      "idUsuario": 2,
      "idContenido": 21,
      "puntuacion": 10,
      "comentario": "Suspenso magistral, no puedo parar de verla.",
      "fechaCalificacion": "2025-01-30"
    },
    {
      "idUsuario": 2,
      "idContenido": 22,
      "puntuacion": 9,
      "comentario": "Distopía muy bien planteada.",
      "fechaCalificacion": "2024-06-05"
    },
    {
      "idUsuario": 3,
      "idContenido": 8,
      "puntuacion": 10,
      "comentario": "Mi película favorita de animación.",
      "fechaCalificacion": "2023-11-13"
    },
    {
      "idUsuario": 3,
      "idContenido": 4,
      "puntuacion": 10,
      "comentario": "Una obra maestra de Miyazaki.",
      "fechaCalificacion": "2024-01-21"
    },
    {
      "idUsuario": 3,
      "idContenido": 7,
      "puntuacion": 8,
      "comentario": "La escena final es increíble.",
      "fechaCalificacion": "2024-04-14"
    }
  ],
  "seguimientos": [
    {
      "idUsuario": 1,
      "idPersona": 1
    },
    {
      "idUsuario": 1,
      "idPersona": 2
    },
    {
      "idUsuario": 1,
      "idPersona": 23
    },
    {
      "idUsuario": 1,
      "idPersona": 11
    },
    {
      "idUsuario": 2,
      "idPersona": 8
    },
    {
      "idUsuario": 2,
      "idPersona": 1
    },
    {
      "idUsuario": 2,
      "idPersona": 7
    },
    {
      "idUsuario": 2,
      "idPersona": 44
    },
    {
      "idUsuario": 2,
      "idPersona": 46
    },
    {
      "idUsuario": 3,
      "idPersona": 11
    },
    {
      "idUsuario": 3,
      "idPersona": 17
    },
    {
      "idUsuario": 3,
      "idPersona": 28
    },
    {
      "idUsuario": 3,
      "idPersona": 47
    },
    {
      "idUsuario": 4,
      "idPersona": 11
    },
    {
      "idUsuario": 4,
      "idPersona": 1
    },
    {
      "idUsuario": 4,
      "idPersona": 34
    },
    {
      "idUsuario": 4,
      "idPersona": 32
    },
    {
      "idUsuario": 4,
      "idPersona": 43
    }
  ]
};

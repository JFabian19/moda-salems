export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "vestidos-elegantes",
    nombre: "Vestidos Elegantes",
    items: [
      {
        nombre: "Vestido Imperial Azul Marino",
        descripcion: "Vestido largo color azul marino, de estilo elegante y sobrio, con falda amplia, manga tres cuartos, lazo al cuello y detalle decorativo en la cintura. Ideal para eventos formales, cenas, ceremonias, reuniones elegantes o celebraciones especiales.",
        precio: "",
        imagen: ""
      },
      {
        nombre: "Vestido Azul Noche Perlado",
        descripcion: "Vestido largo color azul noche, con falda amplia, manga tres cuartos, detalles de encaje y aplicaciones tipo perla en la parte superior, acompañado de cinturón perlado. Ideal para eventos formales, bodas, galas, aniversarios y celebraciones elegantes.",
        precio: "",
        imagen: ""
      }
    ]
  },
  {
    id: "vestidos-de-gala",
    nombre: "Vestidos de Gala",
    items: [
      {
        nombre: "Vestido Celeste Larcomar",
        descripcion: "Vestido largo color celeste claro, con cuerpo de encaje, manga larga transparente, cinturón en la cintura and falda amplia de caída suave. Tiene una estética romántica, fresca y distinguida, ideal para fiestas, ceremonias, recepciones o eventos al atardecer.",
        precio: "",
        imagen: ""
      }
    ]
  },
  {
    id: "vestidos-con-encaje",
    nombre: "Vestidos con Encaje",
    items: [
      {
        nombre: "Vestido Borgoña Encanto Floral",
        descripcion: "Vestido largo color borgoña con parte superior de encaje floral, mangas transparentes y falda amplia. Su diseño transmite elegancia, feminidad y presencia, ideal para eventos de noche, celebraciones familiares, aniversarios o compromisos formales.",
        precio: "",
        imagen: ""
      },
      {
        nombre: "Vestido Verde Esmeralda Corazón",
        descripcion: "Vestido largo color verde esmeralda con cuerpo de encaje, manga tres cuartos, falda amplia y cinturón perlado con detalle de corazón. Es una prenda elegante, romántica y llamativa, pensada para fiestas, ceremonias, eventos especiales o celebraciones importantes.",
        precio: "",
        imagen: ""
      }
    ]
  },
  {
    id: "vestidos-de-fiesta",
    nombre: "Vestidos de Fiesta",
    items: [
      {
        nombre: "Vestido Borgoña Aurora",
        descripcion: "Vestido largo color borgoña con escote redondo, detalle de encaje en la parte superior, manga corta y falda amplia. Su diseño combina elegancia clásica con comodidad, ideal para eventos de noche, promociones, matrimonios, cenas o celebraciones formales.",
        precio: "",
        imagen: ""
      }
    ]
  },
  {
    id: "vestidos-clasicos",
    nombre: "Vestidos Clásicos",
    items: [
      {
        nombre: "Vestido Champagne Encaje Real",
        descripcion: "Vestido largo color champagne o beige dorado, con encaje delicado, manga larga, lazo en el cuello y cinturón delgado. Tiene una estética fina, suave y sofisticada, ideal para ocasiones elegantes, ceremonias religiosas, eventos familiares o reuniones formales.",
        precio: "",
        imagen: ""
      }
    ]
  },
  {
    id: "vestidos-satinados",
    nombre: "Vestidos Satinados",
    items: [
      {
        nombre: "Vestido Verde Oliva Satín",
        descripcion: "Vestido midi/largo color verde oliva con acabado satinado, manga corta abullonada, escote cuadrado y cinturón metálico decorativo. Su estilo es moderno, elegante y distinguido, ideal para cenas, reuniones, eventos de día o celebraciones semi formales.",
        precio: "",
        imagen: ""
      }
    ]
  },
  {
    id: "vestidos-romanticos",
    nombre: "Vestidos Románticos",
    items: [
      {
        nombre: "Vestido Celeste Princesa",
        descripcion: "Vestido largo color celeste pastel, sin mangas, con escote en V, cuerpo bordado y falda amplia de caída ligera. Transmite una imagen juvenil, delicada y romántica, ideal para fiestas, graduaciones, ceremonias, sesiones fotográficas o eventos especiales.",
        precio: "",
        imagen: ""
      }
    ]
  }
];

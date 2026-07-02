/**
 * Catálogo de productos por categoría.
 * Esta estructura está diseñada para escalar: agrega un nuevo objeto a `products`
 * y aparecerá automáticamente en /catalogo y en su categoría correspondiente.
 */

export type CategoryId =
  | "restaurantes"
  | "industria"
  | "seguridad"
  | "corporativo";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
  image: string;
  accent: string;
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  colors: string[];
  customization: string[];
};

export const CATEGORIES: Category[] = [
  {
    id: "restaurantes",
    name: "Restaurantes",
    short: "Hospitalidad",
    description:
      "Prendas resistentes y elegantes para cocinas profesionales, baristas y meseros. Telas que soportan el ritmo del servicio sin perder presencia.",
    image: "/__placeholder/restaurantes",
    accent: "01",
  },
  {
    id: "industria",
    name: "Industria & Gasolineras",
    short: "Operación pesada",
    description:
      "Uniformes industriales con tela de alta resistencia, reflejantes certificados y equipo de seguridad para entornos exigentes.",
    image: "/__placeholder/industria",
    accent: "02",
  },
  {
    id: "seguridad",
    name: "Seguridad",
    short: "Operativo",
    description:
      "Uniformes tácticos y operativos diseñados para movilidad, durabilidad y presencia profesional en todo turno.",
    image: "/__placeholder/seguridad",
    accent: "03",
  },
  {
    id: "corporativo",
    name: "Escuelas & Corporativo",
    short: "Imagen profesional",
    description:
      "Camisas, polos y uniformes administrativos para empresas, hoteles, clínicas, oficinas e instituciones educativas.",
    image: "/__placeholder/corporativo",
    accent: "04",
  },
];

const CUSTOM_BASE = ["Bordado computarizado", "Estampado DTF", "Logotipo a color", "Nombre / puesto"];

export const PRODUCTS: Product[] = [
  // Restaurantes
  { id: "filipina-chef", name: "Filipina para Chef", category: "restaurantes", description: "Manga larga, tela transpirable, doble botonadura y bolsillo bordado.", colors: ["Blanco", "Negro", "Carbón"], customization: CUSTOM_BASE },
  { id: "mandil", name: "Mandil profesional", category: "restaurantes", description: "Mandil de bib con bolsillos múltiples y tirantes ajustables.", colors: ["Negro", "Mezclilla", "Caqui"], customization: CUSTOM_BASE },
  { id: "pantalon-chef", name: "Pantalón para Chef", category: "restaurantes", description: "Pantalón cómodo de cocina, cintura elástica y refuerzos.", colors: ["Negro", "Pied de poule", "Cuadros"], customization: ["Bordado", "Nombre"] },
  { id: "toque", name: "Toque de Chef", category: "restaurantes", description: "Toque clásico de chef en algodón premium.", colors: ["Blanco", "Negro"], customization: ["Bordado"] },
  { id: "bandana", name: "Bandana", category: "restaurantes", description: "Bandana ajustable, ligera y duradera.", colors: ["Negro", "Vino", "Azul"], customization: ["Bordado", "Estampado DTF"] },
  { id: "mesero", name: "Uniforme de Mesero", category: "restaurantes", description: "Camisa, chaleco y delantal coordinados para servicio.", colors: ["Negro", "Vino", "Marino"], customization: CUSTOM_BASE },
  { id: "cocina", name: "Uniforme de Cocina", category: "restaurantes", description: "Set completo para línea de cocina: filipina + pantalón + mandil.", colors: ["Blanco / Negro"], customization: CUSTOM_BASE },

  // Industria
  { id: "overol", name: "Overol industrial", category: "industria", description: "Overol de una pieza con cierre central y bolsas reforzadas.", colors: ["Marino", "Gris", "Naranja", "Rojo"], customization: CUSTOM_BASE },
  { id: "camisola", name: "Camisola", category: "industria", description: "Camisola industrial de manga larga, tela gabardina resistente.", colors: ["Marino", "Gris", "Caqui"], customization: CUSTOM_BASE },
  { id: "cargo", name: "Pantalón Cargo", category: "industria", description: "Pantalón cargo con bolsas laterales y refuerzos en rodilla.", colors: ["Negro", "Caqui", "Marino"], customization: ["Bordado"] },
  { id: "docker", name: "Pantalón tipo Docker", category: "industria", description: "Pantalón docker formal para industria y servicios.", colors: ["Negro", "Caqui", "Gris"], customization: ["Bordado"] },
  { id: "reflejante", name: "Chaleco Reflejante", category: "industria", description: "Chaleco de alta visibilidad con cintas reflejantes certificadas.", colors: ["Naranja", "Amarillo"], customization: CUSTOM_BASE },
  { id: "botas", name: "Botas de Seguridad", category: "industria", description: "Botas dieléctricas con casquillo y suela antiderrapante.", colors: ["Negro", "Café"], customization: [] },
  { id: "casco", name: "Casco industrial", category: "industria", description: "Casco de protección con suspensión ajustable.", colors: ["Blanco", "Amarillo", "Azul", "Rojo"], customization: ["Calcomanía", "Logotipo"] },
  { id: "industrial-set", name: "Uniforme Industrial completo", category: "industria", description: "Camisola, pantalón cargo y chaleco reflejante coordinados.", colors: ["Marino / Gris"], customization: CUSTOM_BASE },

  // Seguridad
  { id: "tactico", name: "Pantalón Táctico", category: "seguridad", description: "Pantalón táctico con múltiples bolsas y tela ripstop.", colors: ["Negro", "Gris", "Verde"], customization: ["Bordado"] },
  { id: "comando", name: "Pantalón Comando", category: "seguridad", description: "Pantalón comando reforzado, ideal para operativos.", colors: ["Negro", "Verde militar"], customization: ["Bordado"] },
  { id: "chaleco-seg", name: "Chaleco operativo", category: "seguridad", description: "Chaleco con bolsas porta-equipo y velcro para parches.", colors: ["Negro", "Gris"], customization: CUSTOM_BASE },
  { id: "chamarra", name: "Chamarra táctica", category: "seguridad", description: "Chamarra resistente con cuello reforzado.", colors: ["Negro", "Marino"], customization: CUSTOM_BASE },
  { id: "gorra", name: "Gorra operativa", category: "seguridad", description: "Gorra estilo militar con cierre ajustable.", colors: ["Negro", "Marino", "Caqui"], customization: ["Bordado"] },
  { id: "operativo", name: "Uniforme Operativo", category: "seguridad", description: "Conjunto operativo completo: camisa + pantalón + gorra.", colors: ["Negro / Gris"], customization: CUSTOM_BASE },

  // Corporativo / Escolar
  { id: "escolar", name: "Uniforme escolar", category: "corporativo", description: "Uniforme escolar diario, telas resistentes al lavado intensivo.", colors: ["Marino", "Vino", "Gris", "Cuadros"], customization: ["Bordado de escudo"] },
  { id: "deportivo", name: "Uniforme deportivo", category: "corporativo", description: "Set deportivo de playera + short con tela técnica.", colors: ["A elección"], customization: CUSTOM_BASE },
  { id: "camisa-empresarial", name: "Camisa empresarial", category: "corporativo", description: "Camisa de vestir con bordado discreto del logotipo.", colors: ["Blanco", "Azul cielo", "Gris"], customization: ["Bordado"] },
  { id: "polo", name: "Playera Polo", category: "corporativo", description: "Polo piqué de algodón con bordado o estampado.", colors: ["Múltiples"], customization: CUSTOM_BASE },
  { id: "admin", name: "Uniforme administrativo", category: "corporativo", description: "Set ejecutivo: camisa + pantalón o falda + accesorios.", colors: ["A elección"], customization: CUSTOM_BASE },
  { id: "hotel", name: "Uniforme para hoteles", category: "corporativo", description: "Diseños para recepción, alimentos y bebidas, ama de llaves y conserjería.", colors: ["A elección"], customization: CUSTOM_BASE },
  { id: "clinica", name: "Uniforme para clínicas", category: "corporativo", description: "Filipinas médicas y pijamas quirúrgicas en telas antibacteriales.", colors: ["Vino", "Marino", "Verde quirúrgico"], customization: ["Bordado de logo"] },
  { id: "oficina", name: "Uniforme de oficina", category: "corporativo", description: "Línea corporativa para oficinas y áreas administrativas.", colors: ["A elección"], customization: CUSTOM_BASE },
];

export const productsByCategory = (id: CategoryId) =>
  PRODUCTS.filter((p) => p.category === id);

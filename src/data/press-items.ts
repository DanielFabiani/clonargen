export interface PressItem {
  id: string;
  title: string;
  url: string;
  image?: string;
  outlet?: string;
  date?: string;
  type?: "news" | "youtube" | "spotify";
}

export const PRESS_ITEMS: PressItem[] = [
  {
    id: "1",
    title: 'Clonaron en Chascomús un toro campeón',
    url: "https://www.lanacion.com.ar/ciencia/clonaron-en-chascomus-un-toro-campeon-nid1147939",
    outlet: "La Nación",
    type: "news",
  },
  {
    id: "2",
    title: 'La clonación es una herramienta biotecnológica',
    url: "https://www.lv16.com.ar/sg/nota-178424/la-clonacion-es-una-herramienta-biotecnologica-que-permite-optimizar-la-produccion-animal",
    outlet: "LV16",
    type: "news",
  },
  {
    id: "3",
    title: "Veterinaria al Desnudo",
    url: "https://open.spotify.com/episode/5dV3eWsbgGFYmUwDdVyB5V",
    outlet: "Podcast / Interview",
    type: "spotify",
  },
  {
    id: "4",
    title: "Clonación de caballos de polo",
    url: "https://diarioelnorte.com.ar/avance-o-controversia-la-creciente-industria-de-clonacion-de-caballos-de-polo/",
    outlet: "Diario El Norte",
    type: "news",
  },
  {
    id: "5",
    title: "Regresa el furor de la clonación de caballos",
    url: "https://www.bluradio.com/tecnologia/ciencia/regresa-el-furor-de-la-clonacion-de-caballos-este-es-el-metodo-que-usan-en-argentina-rs15",
    outlet: "Blu Radio",
    type: "news",
  },
  {
    id: "6",
    title: "Companies specialize in cloning horses",
    url: "https://www.youtube.com/watch?v=nDkOsK3m67Y",
    outlet: "Radio-Canada",
    type: "youtube",
  },
  {
    id: "7",
    title: "Visita inaugural Centro Neonatológico Clonargen",
    url: "https://www.youtube.com/watch?v=DOt5BAb5gEs",
    outlet: "Youtube",
    type: "youtube",
  },
  {
    id: "8",
    title: "Rosita",
    url: "https://www.leparisien.fr/societe/rosita-une-vache-clonee-pour-produire-du-lait-maternel-humain-11-06-2011-1489907.php",
    image: "/home/rodhesia.jpg",
    outlet: "Le Parisien",
    type: "news",
  },
  {
    id: "9",
    title: "Edición génica bovinos",
    url: "https://opia.fia.cl/601/w3-article-92650.html",
    outlet: "OPIA",
    type: "news",
  },
  {
    id: "10",
    title: "Edición génica en animales domésticos",
    url: "https://fontagro.org/es/proyectos/ediciongenica-conosur/novedades/reunion-anual-de-avance-de-actividades",
    outlet: "FONTAGRO",
    type: "news",
  },
  {
    id: "11",
    title: "La vaca sagrada",
    url: "https://www.revistaanfibia.com/la-vaca-sagrada/",
    outlet: "Revista Anfibia",
    type: "news",
  }
];

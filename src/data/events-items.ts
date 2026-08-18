export interface EventItem {
  id: string;
  category: "sports" | "academic";
  titleKey: string;
  locationKey: string;
  countryCode?: string; // Flag code or country identification
  dateOrYear?: string;
  descriptionKey?: string; // Reserved for future use
  // Active event fields
  isActive?: boolean; // Whether this event is currently live / upcoming
  activeTitleKey?: string; // Override title for the active event banner
  dateRangeKey?: string; // e.g. "7 – 11 de agosto, 2026"
  disciplineKey?: string; // e.g. "Salto" / "Show Jumping"
  url?: string; // Link to the event website
}

export const EVENTS_ITEMS: EventItem[] = [
  // Eventos Deportivos
  {
    id: "aachen",
    category: "sports",
    titleKey: "aachen-title",
    locationKey: "aachen-location",
    countryCode: "DE",
    descriptionKey: "aachen-desc",
    isActive: true,
    activeTitleKey: "aachen-active-title",
    url: "https://www.aachen2026.com/",
  },
  {
    id: "fieracavalli",
    category: "sports",
    titleKey: "fieracavalli-title",
    locationKey: "fieracavalli-location",
    countryCode: "IT",
    descriptionKey: "fieracavalli-desc",
  },
  {
    id: "dublin-horse-show",
    category: "sports",
    titleKey: "dublin-title",
    locationKey: "dublin-location",
    countryCode: "IE",
    descriptionKey: "dublin-desc",
    // Evento finalizado — Gallagher Dublin Horse Show 2026
    // Para reactivar, cambiar isActive a true
    isActive: false,
  },
  {
    id: "freio-de-ouro",
    category: "sports",
    titleKey: "freio-title",
    locationKey: "freio-location",
    countryCode: "BR",
    descriptionKey: "freio-desc",
  },
  {
    id: "polo-tournaments",
    category: "sports",
    titleKey: "polo-title",
    locationKey: "polo-location",
    countryCode: "INT",
    descriptionKey: "polo-desc",
  },
  {
    id: "corridas-bilbao",
    category: "sports",
    titleKey: "corridas-title",
    locationKey: "corridas-location",
    countryCode: "ES",
    descriptionKey: "corridas-desc",
  },

  // Participaciones Académicas
  {
    id: "biogensa-ecuador",
    category: "academic",
    titleKey: "biogensa-title",
    locationKey: "biogensa-location",
    countryCode: "EC",
    descriptionKey: "biogensa-desc",
  },
  {
    id: "universidad-quito",
    category: "academic",
    titleKey: "uniquito-title",
    locationKey: "uniquito-location",
    countryCode: "EC",
    descriptionKey: "uniquito-desc",
  },
  {
    id: "agro-connect",
    category: "academic",
    titleKey: "agroconnect-title",
    locationKey: "agroconnect-location",
    countryCode: "INT",
    descriptionKey: "agroconnect-desc",
  },
  {
    id: "sate",
    category: "academic",
    titleKey: "sate-title",
    locationKey: "sate-location",
    countryCode: "AR",
    descriptionKey: "sate-desc",
  },
  {
    id: "aave",
    category: "academic",
    titleKey: "aave-title",
    locationKey: "aave-location",
    countryCode: "AR",
    descriptionKey: "aave-desc",
  },
  {
    id: "equine-academy",
    category: "academic",
    titleKey: "equine-academy-title",
    locationKey: "equine-academy-location",
    countryCode: "US",
    descriptionKey: "equine-academy-desc",
  },
];

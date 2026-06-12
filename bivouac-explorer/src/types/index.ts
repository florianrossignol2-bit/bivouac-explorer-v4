export type Difficulty = "Facile" | "Moyenne" | "Difficile" | "Très difficile";
export type BivouacStatus = "Autorisé" | "Réglementé" | "Interdit" | "À vérifier";
export type BivouacVerdict = "Possible sous conditions" | "Possible à confirmer" | "Interdit sur certaines zones" | "Non conseillé / à vérifier";

export interface WaterPoint {
  id: string;
  name: string;
  type: "Lac" | "Ruisseau" | "Source" | "Fontaine";
  latitude: number;
  longitude: number;
  drinkable: "Potable" | "À filtrer" | "Non vérifié";
  description: string;
}

export interface Refuge {
  id: string;
  name: string;
  type: "Refuge gardé" | "Cabane" | "Abri";
  latitude: number;
  longitude: number;
  description: string;
  bookingRequired: boolean;
}

export interface BivouacSpot {
  id: string;
  name: string;
  trailId: string;
  location: string;
  image: string;
  latitude: number;
  longitude: number;
  altitudeM: number;
  status: BivouacStatus;
  description: string;
  waterNearby: boolean;
  waterInfo: string;
  refugeNearby: boolean;
  groundType: string;
  windExposure: "Faible" | "Moyenne" | "Forte";
  tentCapacity: string;
  accessTime: string;
  distanceFromStartKm: number;
  safetyTips: string[];
  leaveNoTraceTips: string[];
}

export interface Trail {
  id: string;
  name: string;
  slug: string;
  location: string;
  region: string;
  image: string;
  description: string;
  distanceKm: number;
  elevationGainM: number;
  duration: string;
  difficulty: Difficulty;
  minAltitudeM: number;
  maxAltitudeM: number;
  season: string[];
  routeType: "Boucle" | "Aller-retour" | "Traversée";
  startPoint: {
    name: string;
    description: string;
    latitude: number;
    longitude: number;
    parkingInfo: string;
  };
  bivouacStatus: BivouacStatus;
  bivouacVerdict: BivouacVerdict;
  bivouacSummary: string;
  allowedWhen: string[];
  forbidden: string[];
  protectedAreas: string[];
  sources: string[];
  waterPoints: WaterPoint[];
  refuges: Refuge[];
  bivouacSpots: BivouacSpot[];
  routeCoordinates: [number, number][];
  steps: string[];
  regulations: string;
  tips: string[];
}

export type PageName = "home" | "map" | "trails" | "bivouacs" | "favorites" | "checklist";

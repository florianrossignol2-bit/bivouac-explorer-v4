import { BivouacStatus, BivouacVerdict, Difficulty, Trail } from "../types";

export const statusClass = (status: BivouacStatus) => {
  switch (status) {
    case "Autorisé":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "Réglementé":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "Interdit":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-orange-100 text-orange-800 border-orange-200";
  }
};

export const difficultyClass = (difficulty: Difficulty) => {
  switch (difficulty) {
    case "Facile":
      return "bg-emerald-100 text-emerald-800";
    case "Moyenne":
      return "bg-sky-100 text-sky-800";
    case "Difficile":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-red-100 text-red-800";
  }
};

export const getTrailScore = (trail: Trail) => {
  let score = 0;
  if (trail.bivouacStatus === "Autorisé") score += 3;
  if (trail.bivouacStatus === "Réglementé") score += 2;
  if (trail.waterPoints.length > 0) score += 1;
  if (trail.refuges.length > 0) score += 1;
  return score;
};


export const verdictClass = (verdict: BivouacVerdict) => {
  switch (verdict) {
    case "Possible sous conditions":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "Interdit sur certaines zones":
      return "bg-red-100 text-red-800 border-red-200";
    case "Possible à confirmer":
      return "bg-amber-100 text-amber-800 border-amber-200";
    default:
      return "bg-orange-100 text-orange-800 border-orange-200";
  }
};

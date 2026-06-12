import { Heart, MapPin, Mountain, Route, Timer, Waves } from "lucide-react";
import { Trail } from "../types";
import Badge from "./Badge";
import { difficultyClass, statusClass } from "../utils";

interface TrailCardProps {
  trail: Trail;
  onOpen: (trail: Trail) => void;
  isFavorite: boolean;
  onFavorite: () => void;
}

export default function TrailCard({ trail, onOpen, isFavorite, onFavorite }: TrailCardProps) {
  return (
    <article className="overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition hover:-translate-y-1 hover:shadow-glow">
      <div className="relative h-48 overflow-hidden">
        <img src={trail.image} alt={trail.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        <button
          onClick={onFavorite}
          className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-forest-900 backdrop-blur transition hover:bg-white"
          aria-label="Ajouter aux favoris"
        >
          <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
        </button>
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <Badge className={difficultyClass(trail.difficulty)}>{trail.difficulty}</Badge>
          <Badge className={statusClass(trail.bivouacStatus)}>Bivouac {trail.bivouacStatus}</Badge>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-black text-forest-900">{trail.name}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-4 w-4" /> {trail.location}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-sand-50 p-3">
            <Route className="mb-1 h-4 w-4 text-forest-700" />
            <strong>{trail.distanceKm} km</strong>
            <span className="block text-slate-500">Distance</span>
          </div>
          <div className="rounded-2xl bg-sand-50 p-3">
            <Mountain className="mb-1 h-4 w-4 text-forest-700" />
            <strong>+{trail.elevationGainM} m</strong>
            <span className="block text-slate-500">Dénivelé</span>
          </div>
          <div className="rounded-2xl bg-sand-50 p-3">
            <Timer className="mb-1 h-4 w-4 text-forest-700" />
            <strong>{trail.duration}</strong>
            <span className="block text-slate-500">Durée</span>
          </div>
          <div className="rounded-2xl bg-sand-50 p-3">
            <Waves className="mb-1 h-4 w-4 text-forest-700" />
            <strong>{trail.waterPoints.length}</strong>
            <span className="block text-slate-500">Points d’eau</span>
          </div>
        </div>

        <button
          onClick={() => onOpen(trail)}
          className="w-full rounded-2xl bg-forest-900 px-5 py-3 font-bold text-white transition hover:bg-forest-700"
        >
          Voir les détails
        </button>
      </div>
    </article>
  );
}

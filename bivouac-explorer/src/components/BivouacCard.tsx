import { Heart, MapPin, Tent, Waves, Wind } from "lucide-react";
import { BivouacSpot } from "../types";
import Badge from "./Badge";
import { statusClass } from "../utils";
import { trails } from "../data/trails";

interface Props {
  spot: BivouacSpot;
  onOpen: (spot: BivouacSpot) => void;
  isFavorite: boolean;
  onFavorite: () => void;
}

export default function BivouacCard({ spot, onOpen, isFavorite, onFavorite }: Props) {
  const trail = trails.find((item) => item.id === spot.trailId);

  return (
    <article className="overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition hover:-translate-y-1 hover:shadow-glow">
      <div className="relative h-44 overflow-hidden">
        <img src={spot.image} alt={spot.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        <button
          onClick={onFavorite}
          className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-forest-900 backdrop-blur transition hover:bg-white"
          aria-label="Ajouter aux favoris"
        >
          <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
        </button>
        <div className="absolute bottom-4 left-4">
          <Badge className={statusClass(spot.status)}>{spot.status}</Badge>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-black text-forest-900">{spot.name}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-4 w-4" /> {spot.location}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-sand-50 p-3">
            <Tent className="mb-1 h-4 w-4 text-forest-700" />
            <strong>{spot.altitudeM} m</strong>
            <span className="block text-slate-500">Altitude</span>
          </div>
          <div className="rounded-2xl bg-sand-50 p-3">
            <Waves className="mb-1 h-4 w-4 text-forest-700" />
            <strong>{spot.waterNearby ? "Oui" : "Non"}</strong>
            <span className="block text-slate-500">Eau proche</span>
          </div>
          <div className="rounded-2xl bg-sand-50 p-3">
            <Wind className="mb-1 h-4 w-4 text-forest-700" />
            <strong>{spot.windExposure}</strong>
            <span className="block text-slate-500">Vent</span>
          </div>
          <div className="rounded-2xl bg-sand-50 p-3">
            <MapPin className="mb-1 h-4 w-4 text-forest-700" />
            <strong>{spot.distanceFromStartKm} km</strong>
            <span className="block text-slate-500">Du départ</span>
          </div>
        </div>

        <p className="text-sm text-slate-600">
          Randonnée associée : <strong>{trail?.name}</strong>
        </p>

        <button
          onClick={() => onOpen(spot)}
          className="w-full rounded-2xl bg-forest-900 px-5 py-3 font-bold text-white transition hover:bg-forest-700"
        >
          Voir le spot
        </button>
      </div>
    </article>
  );
}

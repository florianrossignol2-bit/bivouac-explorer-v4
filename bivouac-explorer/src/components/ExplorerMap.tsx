import { useMemo, useState } from "react";
import { CircleDot, Home, MapPinned, Mountain, Tent, Waves } from "lucide-react";
import { CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import { Trail, BivouacSpot } from "../types";
import { bivouacSpots, trails as allTrails } from "../data/trails";
import Badge from "./Badge";
import { statusClass } from "../utils";

const createIcon = (color: string) =>
  L.divIcon({
    className: "",
    html: `<div style="width:34px;height:34px;border-radius:999px;background:${color};box-shadow:0 12px 25px rgba(0,0,0,.25);border:3px solid white;display:flex;align-items:center;justify-content:center;color:white;font-weight:900;">•</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });

const startIcon = createIcon("#133B2A");
const bivouacIcon = createIcon("#D97706");
const refugeIcon = createIcon("#2563EB");
const waterIcon = createIcon("#0284C7");

interface Props {
  onOpenTrail: (trail: Trail) => void;
  onOpenSpot: (spot: BivouacSpot) => void;
}

export default function ExplorerMap({ onOpenTrail, onOpenSpot }: Props) {
  const [showTrails, setShowTrails] = useState(true);
  const [showBivouacs, setShowBivouacs] = useState(true);
  const [showWater, setShowWater] = useState(true);
  const [showRefuges, setShowRefuges] = useState(true);
  const [onlyAllowed, setOnlyAllowed] = useState(false);

  const trails = useMemo(() => {
    if (!onlyAllowed) return allTrails;
    return allTrails.filter((trail) => trail.bivouacStatus === "Autorisé" || trail.bivouacStatus === "Réglementé");
  }, [onlyAllowed]);

  const spots = useMemo(() => {
    if (!onlyAllowed) return bivouacSpots;
    return bivouacSpots.filter((spot) => spot.status === "Autorisé" || spot.status === "Réglementé");
  }, [onlyAllowed]);

  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 p-4">
        <MapPinned className="h-5 w-5 text-forest-800" />
        <h2 className="mr-auto font-black text-forest-900">Carte interactive</h2>
        <FilterButton active={showTrails} onClick={() => setShowTrails(!showTrails)} icon={<Mountain />}>Randos</FilterButton>
        <FilterButton active={showBivouacs} onClick={() => setShowBivouacs(!showBivouacs)} icon={<Tent />}>Bivouacs</FilterButton>
        <FilterButton active={showWater} onClick={() => setShowWater(!showWater)} icon={<Waves />}>Eau</FilterButton>
        <FilterButton active={showRefuges} onClick={() => setShowRefuges(!showRefuges)} icon={<Home />}>Refuges</FilterButton>
        <FilterButton active={onlyAllowed} onClick={() => setOnlyAllowed(!onlyAllowed)} icon={<CircleDot />}>OK/réglementé</FilterButton>
      </div>

      <div className="h-[68vh] min-h-[520px]">
        <MapContainer center={[42.88, -0.35]} zoom={10} scrollWheelZoom className="h-full w-full">
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {showTrails &&
            trails.map((trail) => (
              <div key={trail.id}>
                <Marker position={[trail.startPoint.latitude, trail.startPoint.longitude]} icon={startIcon}>
                  <Popup>
                    <PopupCard title={trail.name} label="Point de départ">
                      <p>{trail.startPoint.name}</p>
                      <p>{trail.distanceKm} km · +{trail.elevationGainM} m · {trail.duration}</p>
                      <Badge className={statusClass(trail.bivouacStatus)}>Bivouac {trail.bivouacStatus}</Badge>
                      <button onClick={() => onOpenTrail(trail)} className="mt-3 rounded-xl bg-forest-900 px-3 py-2 text-white">
                        Voir la fiche
                      </button>
                    </PopupCard>
                  </Popup>
                </Marker>

                <Polyline positions={trail.routeCoordinates} pathOptions={{ color: "#1B7148", weight: 4, opacity: 0.75 }} />
              </div>
            ))}

          {showBivouacs &&
            spots.map((spot) => (
              <Marker key={spot.id} position={[spot.latitude, spot.longitude]} icon={bivouacIcon}>
                <Popup>
                  <PopupCard title={spot.name} label="Spot bivouac">
                    <p>{spot.description}</p>
                    <Badge className={statusClass(spot.status)}>{spot.status}</Badge>
                    <button onClick={() => onOpenSpot(spot)} className="mt-3 rounded-xl bg-forest-900 px-3 py-2 text-white">
                      Voir le spot
                    </button>
                  </PopupCard>
                </Popup>
              </Marker>
            ))}

          {showWater &&
            trails.flatMap((trail) =>
              trail.waterPoints.map((water) => (
                <CircleMarker
                  key={water.id}
                  center={[water.latitude, water.longitude]}
                  radius={8}
                  pathOptions={{ color: "#0284C7", fillColor: "#38BDF8", fillOpacity: 0.75 }}
                >
                  <Popup>
                    <PopupCard title={water.name} label="Point d’eau">
                      <p>{water.type} · {water.drinkable}</p>
                      <p>{water.description}</p>
                    </PopupCard>
                  </Popup>
                </CircleMarker>
              ))
            )}

          {showRefuges &&
            trails.flatMap((trail) =>
              trail.refuges.map((refuge) => (
                <Marker key={refuge.id} position={[refuge.latitude, refuge.longitude]} icon={refugeIcon}>
                  <Popup>
                    <PopupCard title={refuge.name} label={refuge.type}>
                      <p>{refuge.description}</p>
                      <p>Réservation : {refuge.bookingRequired ? "conseillée/nécessaire" : "non indiquée"}</p>
                    </PopupCard>
                  </Popup>
                </Marker>
              ))
            )}
        </MapContainer>
      </div>
    </div>
  );
}

function FilterButton({ active, onClick, children, icon }: { active: boolean; onClick: () => void; children: string; icon: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1 rounded-full px-3 py-2 text-xs font-bold transition ${
        active ? "bg-forest-900 text-white" : "bg-slate-100 text-slate-500"
      }`}
    >
      <span className="h-3.5 w-3.5 [&>svg]:h-3.5 [&>svg]:w-3.5">{icon}</span>
      {children}
    </button>
  );
}

function PopupCard({ title, label, children }: { title: string; label: string; children: React.ReactNode }) {
  return (
    <div className="w-56 space-y-2">
      <p className="text-xs font-bold uppercase tracking-wide text-forest-700">{label}</p>
      <h3 className="text-base font-black text-forest-900">{title}</h3>
      <div className="space-y-2 text-sm text-slate-600">{children}</div>
    </div>
  );
}

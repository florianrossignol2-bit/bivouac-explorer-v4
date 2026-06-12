import { useMemo, useState } from "react";
import {
  Backpack,
  CheckCircle2,
  Compass,
  Heart,
  Home,
  ListFilter,
  Map,
  MapPin,
  Mountain,
  Search,
  ShieldAlert,
  Tent,
  Waves
} from "lucide-react";
import { bivouacSpots, trails } from "./data/trails";
import { BivouacSpot, Difficulty, PageName, Trail } from "./types";
import { getTrailScore, statusClass, verdictClass } from "./utils";
import { useFavorites } from "./hooks/useFavorites";
import Badge from "./components/Badge";
import WarningBanner from "./components/WarningBanner";
import TrailCard from "./components/TrailCard";
import BivouacCard from "./components/BivouacCard";
import ExplorerMap from "./components/ExplorerMap";

const pages: { id: PageName; label: string; icon: React.ReactNode }[] = [
  { id: "home", label: "Accueil", icon: <Home /> },
  { id: "map", label: "Carte", icon: <Map /> },
  { id: "trails", label: "Randonnées", icon: <Mountain /> },
  { id: "bivouacs", label: "Bivouacs", icon: <Tent /> },
  { id: "favorites", label: "Favoris", icon: <Heart /> }
];

export default function App() {
  const [page, setPage] = useState<PageName>("home");
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "Toutes">("Toutes");
  const [onlyBivouac, setOnlyBivouac] = useState(false);
  const [onlyWater, setOnlyWater] = useState(false);
  const [selectedTrail, setSelectedTrail] = useState<Trail | null>(null);
  const [selectedSpot, setSelectedSpot] = useState<BivouacSpot | null>(null);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const filteredTrails = useMemo(() => {
    return trails.filter((trail) => {
      const matchesQuery =
        trail.name.toLowerCase().includes(query.toLowerCase()) ||
        trail.location.toLowerCase().includes(query.toLowerCase()) ||
        trail.region.toLowerCase().includes(query.toLowerCase());
      const matchesDifficulty = difficulty === "Toutes" || trail.difficulty === difficulty;
      const matchesBivouac =
        !onlyBivouac || trail.bivouacStatus === "Autorisé" || trail.bivouacStatus === "Réglementé";
      const matchesWater = !onlyWater || trail.waterPoints.length > 0;
      return matchesQuery && matchesDifficulty && matchesBivouac && matchesWater;
    });
  }, [query, difficulty, onlyBivouac, onlyWater]);

  const favoriteTrails = trails.filter((trail) => favorites.some((fav) => fav.type === "trail" && fav.id === trail.id));
  const favoriteSpots = bivouacSpots.filter((spot) => favorites.some((fav) => fav.type === "bivouac" && fav.id === spot.id));

  const openTrail = (trail: Trail) => {
    setSelectedTrail(trail);
    setSelectedSpot(null);
  };

  const openSpot = (spot: BivouacSpot) => {
    setSelectedSpot(spot);
    setSelectedTrail(null);
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-24 text-slate-900 lg:pb-0">
      <DesktopNav page={page} setPage={setPage} />

      <main>
        {selectedTrail && (
          <TrailDetail
            trail={selectedTrail}
            onBack={() => setSelectedTrail(null)}
            onOpenSpot={openSpot}
            isFavorite={isFavorite(selectedTrail.id, "trail")}
            onFavorite={() => toggleFavorite(selectedTrail.id, "trail")}
            setPage={setPage}
          />
        )}

        {selectedSpot && (
          <SpotDetail
            spot={selectedSpot}
            onBack={() => setSelectedSpot(null)}
            isFavorite={isFavorite(selectedSpot.id, "bivouac")}
            onFavorite={() => toggleFavorite(selectedSpot.id, "bivouac")}
            setPage={setPage}
          />
        )}

        {!selectedTrail && !selectedSpot && (
          <>
            {page === "home" && (
              <HomePage
                query={query}
                setQuery={setQuery}
                setPage={setPage}
                openTrail={openTrail}
                openSpot={openSpot}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
              />
            )}

            {page === "map" && (
              <PageShell title="Carte interactive" subtitle="Visualise les départs, tracés, points d’eau, refuges et bivouacs.">
                <ExplorerMap onOpenTrail={openTrail} onOpenSpot={openSpot} />
              </PageShell>
            )}

            {page === "trails" && (
              <PageShell title="Randonnées" subtitle="Filtre les itinéraires selon le niveau, le bivouac, l’eau et la durée.">
                <Filters
                  query={query}
                  setQuery={setQuery}
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                  onlyBivouac={onlyBivouac}
                  setOnlyBivouac={setOnlyBivouac}
                  onlyWater={onlyWater}
                  setOnlyWater={setOnlyWater}
                />
                <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredTrails.map((trail) => (
                    <TrailCard
                      key={trail.id}
                      trail={trail}
                      onOpen={openTrail}
                      isFavorite={isFavorite(trail.id, "trail")}
                      onFavorite={() => toggleFavorite(trail.id, "trail")}
                    />
                  ))}
                </div>
              </PageShell>
            )}

            {page === "bivouacs" && (
              <PageShell title="Spots bivouac" subtitle="Compare les spots, l’accès, le statut légal, l’eau proche et l’exposition.">
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {bivouacSpots.map((spot) => (
                    <BivouacCard
                      key={spot.id}
                      spot={spot}
                      onOpen={openSpot}
                      isFavorite={isFavorite(spot.id, "bivouac")}
                      onFavorite={() => toggleFavorite(spot.id, "bivouac")}
                    />
                  ))}
                </div>
              </PageShell>
            )}

            {page === "favorites" && (
              <PageShell title="Favoris" subtitle="Retrouve rapidement les randonnées et bivouacs que tu as sauvegardés.">
                <section className="space-y-5">
                  <h2 className="text-2xl font-black text-forest-900">Randonnées favorites</h2>
                  {favoriteTrails.length === 0 && <EmptyState text="Aucune randonnée favorite pour le moment." />}
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {favoriteTrails.map((trail) => (
                      <TrailCard
                        key={trail.id}
                        trail={trail}
                        onOpen={openTrail}
                        isFavorite={isFavorite(trail.id, "trail")}
                        onFavorite={() => toggleFavorite(trail.id, "trail")}
                      />
                    ))}
                  </div>

                  <h2 className="pt-8 text-2xl font-black text-forest-900">Bivouacs favoris</h2>
                  {favoriteSpots.length === 0 && <EmptyState text="Aucun spot bivouac favori pour le moment." />}
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {favoriteSpots.map((spot) => (
                      <BivouacCard
                        key={spot.id}
                        spot={spot}
                        onOpen={openSpot}
                        isFavorite={isFavorite(spot.id, "bivouac")}
                        onFavorite={() => toggleFavorite(spot.id, "bivouac")}
                      />
                    ))}
                  </div>
                </section>
              </PageShell>
            )}

            {page === "checklist" && <ChecklistPage />}
          </>
        )}
      </main>

      <MobileNav page={page} setPage={setPage} />
    </div>
  );
}

function HomePage({
  query,
  setQuery,
  setPage,
  openTrail,
  openSpot,
  isFavorite,
  toggleFavorite
}: {
  query: string;
  setQuery: (value: string) => void;
  setPage: (value: PageName) => void;
  openTrail: (trail: Trail) => void;
  openSpot: (spot: BivouacSpot) => void;
  isFavorite: (id: string, type: "trail" | "bivouac") => boolean;
  toggleFavorite: (id: string, type: "trail" | "bivouac") => void;
}) {
  const popular = [...trails].sort((a, b) => getTrailScore(b) - getTrailScore(a)).slice(0, 3);
  const easyToPlan = [...trails]
    .sort((a, b) => (a.distanceKm + a.elevationGainM / 1000) - (b.distanceKm + b.elevationGainM / 1000))
    .slice(0, 3);
  const totalWaterPoints = trails.reduce((sum, trail) => sum + trail.waterPoints.length, 0);

  return (
    <>
      <section className="bg-outdoor-gradient px-4 pb-12 pt-8 text-white lg:px-8 lg:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <Badge className="mb-5 border-white/20 bg-white/10 text-white backdrop-blur">Nouvelle app outdoor</Badge>
              <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                Explore les randonnées, départs et spots bivouac.
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-white/75">
                Une base moderne pour organiser tes sorties : carte, tracés, dénivelé, eau, refuges, favoris et réglementation à vérifier.
              </p>

              <div className="mt-7 flex max-w-xl items-center gap-3 rounded-3xl bg-white p-2 shadow-glow">
                <Search className="ml-3 h-5 w-5 text-slate-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Rechercher une randonnée, un lac, une région..."
                  className="min-w-0 flex-1 bg-transparent py-3 text-slate-900 outline-none"
                />
                <button onClick={() => setPage("trails")} className="rounded-2xl bg-forest-900 px-5 py-3 font-bold text-white">
                  Explorer
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <QuickFilter onClick={() => setPage("trails")}>Bivouac réglementé</QuickFilter>
                <QuickFilter onClick={() => setPage("map")}>Carte interactive</QuickFilter>
                <QuickFilter onClick={() => setPage("checklist")}>Préparer sa sortie</QuickFilter>
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-white/15 bg-white/10 p-4 backdrop-blur">
              <div className="rounded-[2rem] bg-white p-4 text-forest-900 shadow-glow">
                <div className="h-64 overflow-hidden rounded-[1.5rem]">
                  <img
                    src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80"
                    alt="Montagne"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <HeroStat value={String(trails.length)} label="Randos" />
                  <HeroStat value={String(totalWaterPoints)} label="Points d’eau" />
                  <HeroStat value={String(bivouacSpots.length)} label="Bivouacs" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageShell title="Sélection populaire" subtitle="Des exemples de fiches prêtes à enrichir avec tes vraies données vérifiées.">
        <WarningBanner />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {popular.map((trail) => (
            <TrailCard
              key={trail.id}
              trail={trail}
              onOpen={openTrail}
              isFavorite={isFavorite(trail.id, "trail")}
              onFavorite={() => toggleFavorite(trail.id, "trail")}
            />
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-forest-900">Faciles pour organiser ton prochain bivouac</h2>
            <p className="text-slate-500">Des idées de sorties simples à comparer rapidement.</p>
          </div>
          <button onClick={() => setPage("checklist")} className="rounded-2xl bg-white px-4 py-3 font-bold text-forest-900 shadow-sm">
            Voir la checklist
          </button>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {easyToPlan.map((trail) => (
            <button
              key={trail.id}
              onClick={() => openTrail(trail)}
              className="rounded-[2rem] bg-white p-5 text-left shadow-soft transition hover:-translate-y-1"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-black text-forest-900">{trail.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{trail.location}</p>
                </div>
                <Badge className={statusClass(trail.bivouacStatus)}>{trail.bivouacStatus}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-3"><strong>{trail.distanceKm} km</strong><span className="block text-slate-500">Distance</span></div>
                <div className="rounded-2xl bg-slate-50 p-3"><strong>+{trail.elevationGainM} m</strong><span className="block text-slate-500">Dénivelé</span></div>
                <div className="rounded-2xl bg-slate-50 p-3"><strong>{trail.waterPoints.length}</strong><span className="block text-slate-500">Eau</span></div>
                <div className="rounded-2xl bg-slate-50 p-3"><strong>{trail.refuges.length > 0 ? "Oui" : "Non"}</strong><span className="block text-slate-500">Refuge</span></div>
              </div>
              <p className="mt-4 text-sm text-slate-600">Départ : {trail.startPoint.name}</p>
            </button>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-forest-900">Spots bivouac recommandés</h2>
            <p className="text-slate-500">Statut réglementaire toujours à vérifier avant départ.</p>
          </div>
          <button onClick={() => setPage("bivouacs")} className="rounded-2xl bg-white px-4 py-3 font-bold text-forest-900 shadow-sm">
            Voir tout
          </button>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {bivouacSpots.map((spot) => (
            <BivouacCard
              key={spot.id}
              spot={spot}
              onOpen={openSpot}
              isFavorite={isFavorite(spot.id, "bivouac")}
              onFavorite={() => toggleFavorite(spot.id, "bivouac")}
            />
          ))}
        </div>
      </PageShell>
    </>
  );
}

function PageShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-forest-900 md:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-slate-500">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

function DesktopNav({ page, setPage }: { page: PageName; setPage: (page: PageName) => void }) {
  return (
    <header className="sticky top-0 z-[1000] hidden border-b border-white/60 bg-sand-50/80 px-8 py-4 backdrop-blur lg:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <button onClick={() => setPage("home")} className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-900 text-white shadow-glow">
            <Compass className="h-5 w-5" />
          </div>
          <div className="text-left">
            <p className="text-lg font-black text-forest-900">Bivouac Explorer</p>
            <p className="text-xs text-slate-500">Randos · Carte · Bivouac</p>
          </div>
        </button>

        <nav className="flex items-center gap-2 rounded-full bg-white p-1 shadow-sm">
          {[...pages, { id: "checklist" as PageName, label: "Checklist", icon: <Backpack /> }].map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                page === item.id ? "bg-forest-900 text-white" : "text-slate-500 hover:text-forest-900"
              }`}
            >
              <span className="h-4 w-4 [&>svg]:h-4 [&>svg]:w-4">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function MobileNav({ page, setPage }: { page: PageName; setPage: (page: PageName) => void }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[1000] border-t border-slate-200 bg-white/95 px-2 pb-3 pt-2 shadow-[0_-10px_30px_rgba(0,0,0,.08)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {pages.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-bold ${
              page === item.id ? "bg-forest-900 text-white" : "text-slate-500"
            }`}
          >
            <span className="h-5 w-5 [&>svg]:h-5 [&>svg]:w-5">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Filters({
  query,
  setQuery,
  difficulty,
  setDifficulty,
  onlyBivouac,
  setOnlyBivouac,
  onlyWater,
  setOnlyWater
}: {
  query: string;
  setQuery: (value: string) => void;
  difficulty: Difficulty | "Toutes";
  setDifficulty: (value: Difficulty | "Toutes") => void;
  onlyBivouac: boolean;
  setOnlyBivouac: (value: boolean) => void;
  onlyWater: boolean;
  setOnlyWater: (value: boolean) => void;
}) {
  return (
    <div className="rounded-[2rem] bg-white p-4 shadow-soft">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto_auto] lg:items-center">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher..."
            className="w-full bg-transparent outline-none"
          />
        </div>

        <select
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value as Difficulty | "Toutes")}
          className="rounded-2xl bg-slate-50 px-4 py-3 font-bold outline-none"
        >
          <option>Toutes</option>
          <option>Facile</option>
          <option>Moyenne</option>
          <option>Difficile</option>
          <option>Très difficile</option>
        </select>

        <ToggleButton active={onlyBivouac} onClick={() => setOnlyBivouac(!onlyBivouac)}>
          Bivouac possible
        </ToggleButton>
        <ToggleButton active={onlyWater} onClick={() => setOnlyWater(!onlyWater)}>
          Point d’eau
        </ToggleButton>
      </div>
    </div>
  );
}

function ToggleButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-bold ${
        active ? "bg-forest-900 text-white" : "bg-slate-50 text-slate-600"
      }`}
    >
      <ListFilter className="h-4 w-4" />
      {children}
    </button>
  );
}

function TrailDetail({
  trail,
  onBack,
  onOpenSpot,
  isFavorite,
  onFavorite,
  setPage
}: {
  trail: Trail;
  onBack: () => void;
  onOpenSpot: (spot: BivouacSpot) => void;
  isFavorite: boolean;
  onFavorite: () => void;
  setPage: (page: PageName) => void;
}) {
  return (
    <section>
      <div className="relative h-[44vh] min-h-[360px] overflow-hidden">
        <img src={trail.image} alt={trail.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 text-white lg:px-8">
          <button onClick={onBack} className="mb-5 rounded-full bg-white/20 px-4 py-2 font-bold backdrop-blur">
            Retour
          </button>
          <div className="flex flex-wrap gap-2">
            <Badge className="border-white/20 bg-white/15 text-white">{trail.difficulty}</Badge>
            <Badge className={statusClass(trail.bivouacStatus)}>Bivouac {trail.bivouacStatus}</Badge>
          </div>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">{trail.name}</h1>
          <p className="mt-2 flex items-center gap-2 text-white/75">
            <MapPin className="h-5 w-5" /> {trail.location}
          </p>
        </div>
      </div>

      <PageShell title="Fiche randonnée" subtitle={trail.description}>
        <WarningBanner />

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <InfoGrid
              items={[
                ["Distance", `${trail.distanceKm} km`],
                ["Dénivelé +", `+${trail.elevationGainM} m`],
                ["Durée", trail.duration],
                ["Altitude max", `${trail.maxAltitudeM} m`],
                ["Type", trail.routeType],
                ["Saison", trail.season.join(", ")]
              ]}
            />

            <Panel title="Point de départ">
              <p className="font-bold text-forest-900">{trail.startPoint.name}</p>
              <p>{trail.startPoint.description}</p>
              <p className="rounded-2xl bg-slate-50 p-3 text-sm">
                GPS : {trail.startPoint.latitude}, {trail.startPoint.longitude}
              </p>
              <p>{trail.startPoint.parkingInfo}</p>
              <button onClick={() => setPage("map")} className="rounded-2xl bg-forest-900 px-5 py-3 font-bold text-white">
                Voir sur la carte
              </button>
            </Panel>

            <Panel title="Tracé étape par étape">
              <ol className="space-y-3">
                {trail.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-900 text-sm font-black text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Panel>

            <Panel title="Points d’eau">
              <div className="grid gap-3 md:grid-cols-2">
                {trail.waterPoints.map((water) => (
                  <div key={water.id} className="rounded-2xl bg-sky-50 p-4">
                    <Waves className="mb-2 h-5 w-5 text-sky-700" />
                    <h3 className="font-black text-slate-900">{water.name}</h3>
                    <p className="text-sm text-slate-600">{water.type} · {water.drinkable}</p>
                    <p className="mt-2 text-sm text-slate-600">{water.description}</p>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="Refuges / abris">
              <div className="grid gap-3 md:grid-cols-2">
                {trail.refuges.map((refuge) => (
                  <div key={refuge.id} className="rounded-2xl bg-sand-50 p-4">
                    <h3 className="font-black text-slate-900">{refuge.name}</h3>
                    <p className="text-sm text-slate-600">{refuge.type}</p>
                    <p className="mt-2 text-sm text-slate-600">{refuge.description}</p>
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <aside className="space-y-5">
            <button
              onClick={onFavorite}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-black text-forest-900 shadow-soft"
            >
              <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
              {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
            </button>

            <Panel title="Verdict bivouac">
              <Badge className={verdictClass(trail.bivouacVerdict)}>{trail.bivouacVerdict}</Badge>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{trail.bivouacSummary}</p>

              <div className="mt-4 space-y-3">
                <div>
                  <h3 className="mb-2 font-black text-forest-900">Possible seulement si...</h3>
                  <ul className="space-y-2">
                    {trail.allowedWhen.map((rule) => (
                      <li key={rule} className="rounded-2xl bg-emerald-50 p-3 text-sm">{rule}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 font-black text-forest-900">Interdit / à éviter</h3>
                  <ul className="space-y-2">
                    {trail.forbidden.map((rule) => (
                      <li key={rule} className="rounded-2xl bg-red-50 p-3 text-sm">{rule}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 font-black text-forest-900">Zones protégées</h3>
                  <ul className="space-y-2">
                    {trail.protectedAreas.map((area) => (
                      <li key={area} className="rounded-2xl bg-slate-50 p-3 text-sm">{area}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Panel>

            <Panel title="Organiser ce bivouac">
              <ul className="space-y-3">
                <li className="rounded-2xl bg-slate-50 p-3"><strong>Départ conseillé :</strong> {trail.startPoint.name}</li>
                <li className="rounded-2xl bg-slate-50 p-3"><strong>Où dormir :</strong> {trail.bivouacSpots.map((spot) => spot.name).join(", ")}</li>
                <li className="rounded-2xl bg-slate-50 p-3"><strong>Eau :</strong> {trail.waterPoints.length > 0 ? `${trail.waterPoints.length} point(s) d’eau à repérer` : "Pas de point d’eau indiqué"}</li>
                <li className="rounded-2xl bg-slate-50 p-3"><strong>Plan B :</strong> {trail.refuges.length > 0 ? trail.refuges[0].name : "Pas de refuge indiqué"}</li>
              </ul>
            </Panel>

            <Panel title="Réglementation">
              <ShieldAlert className="h-6 w-6 text-orange-600" />
              <p className="whitespace-pre-line">{trail.regulations}</p>
            </Panel>

            <Panel title="Spots bivouac associés">
              {trail.bivouacSpots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => onOpenSpot(spot)}
                  className="mb-3 w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 text-left transition hover:bg-white"
                >
                  <Badge className={statusClass(spot.status)}>{spot.status}</Badge>
                  <h3 className="mt-3 font-black text-forest-900">{spot.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{spot.accessTime} · {spot.distanceFromStartKm} km</p>
                </button>
              ))}
            </Panel>

            <Panel title="Conseils pratiques">
              <ul className="space-y-2">
                {trail.tips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </aside>
        </div>
      </PageShell>
    </section>
  );
}

function SpotDetail({
  spot,
  onBack,
  isFavorite,
  onFavorite,
  setPage
}: {
  spot: BivouacSpot;
  onBack: () => void;
  isFavorite: boolean;
  onFavorite: () => void;
  setPage: (page: PageName) => void;
}) {
  const trail = trails.find((item) => item.id === spot.trailId);

  return (
    <PageShell title={spot.name} subtitle={spot.description}>
      <button onClick={onBack} className="mb-5 rounded-full bg-white px-4 py-2 font-bold text-forest-900 shadow-sm">
        Retour
      </button>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <img src={spot.image} alt={spot.name} className="h-80 w-full rounded-[2rem] object-cover shadow-soft" />
          <InfoGrid
            items={[
              ["Statut", spot.status],
              ["Altitude", `${spot.altitudeM} m`],
              ["Accès", spot.accessTime],
              ["Depuis départ", `${spot.distanceFromStartKm} km`],
              ["Eau proche", spot.waterNearby ? "Oui" : "Non"],
              ["Exposition vent", spot.windExposure],
              ["Terrain", spot.groundType],
              ["Capacité", spot.tentCapacity]
            ]}
          />

          <Panel title="Détails du spot">
            <Badge className={statusClass(spot.status)}>{spot.status}</Badge>
            <p className="mt-3">Randonnée associée : <strong>{trail?.name}</strong></p>
            <p>Coordonnées GPS : {spot.latitude}, {spot.longitude}</p>
            <p>{spot.waterInfo}</p>
            <button onClick={() => setPage("map")} className="rounded-2xl bg-forest-900 px-5 py-3 font-bold text-white">
              Voir sur la carte
            </button>
          </Panel>
        </div>

        <aside className="space-y-5">
          <button
            onClick={onFavorite}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-black text-forest-900 shadow-soft"
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
            {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          </button>

          <Panel title="Résumé d’organisation">
            <ul className="space-y-3">
              <li className="rounded-2xl bg-slate-50 p-3"><strong>Accès :</strong> {spot.accessTime}</li>
              <li className="rounded-2xl bg-slate-50 p-3"><strong>Distance depuis le départ :</strong> {spot.distanceFromStartKm} km</li>
              <li className="rounded-2xl bg-slate-50 p-3"><strong>Eau à proximité :</strong> {spot.waterNearby ? spot.waterInfo : "Non indiquée"}</li>
              <li className="rounded-2xl bg-slate-50 p-3"><strong>Refuge :</strong> {spot.refugeNearby ? "Oui, à proximité" : "Non"}</li>
            </ul>
          </Panel>

          {trail && (
            <Panel title="Verdict bivouac">
              <Badge className={verdictClass(trail.bivouacVerdict)}>{trail.bivouacVerdict}</Badge>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{trail.bivouacSummary}</p>
            </Panel>
          )}

          <Panel title="Réglementation du secteur">
            <p className="whitespace-pre-line">{trail?.regulations ?? "Aucune information réglementaire disponible."}</p>
          </Panel>

          <Panel title="Sécurité">
            <ul className="space-y-2">
              {spot.safetyTips.map((tip) => (
                <li key={tip} className="flex gap-2">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Leave no trace">
            <ul className="space-y-2">
              {spot.leaveNoTraceTips.map((tip) => (
                <li key={tip} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
    </PageShell>
  );
}

function ChecklistPage() {
  const sections = [
    ["Matériel randonnée", ["Chaussures adaptées", "Carte hors ligne", "Batterie externe", "Lampe frontale"]],
    ["Matériel bivouac", ["Tente ou tarp", "Matelas", "Sac de couchage", "Vêtements chauds"]],
    ["Eau & nourriture", ["Filtre à eau", "Réserve d’eau", "Repas léger", "Barres énergétiques"]],
    ["Sécurité", ["Météo vérifiée", "Itinéraire partagé", "Trousse de secours", "Numéros d’urgence"]],
    ["Réglementation", ["Bivouac vérifié", "Feux interdits sauf preuve officielle", "Respect zones naturelles", "Zéro déchet"]]
  ];

  return (
    <PageShell title="Préparer sa sortie" subtitle="Une checklist simple pour éviter les oublis avant randonnée ou bivouac.">
      <WarningBanner />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {sections.map(([title, items]) => (
          <Panel key={title as string} title={title as string}>
            <ul className="space-y-3">
              {(items as string[]).map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                  <CheckCircle2 className="h-5 w-5 text-forest-700" />
                  {item}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </PageShell>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[2rem] bg-white p-5 shadow-soft">
      <h2 className="mb-4 text-xl font-black text-forest-900">{title}</h2>
      <div className="space-y-3 text-slate-600">{children}</div>
    </section>
  );
}

function InfoGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-[1.5rem] bg-white p-4 shadow-soft">
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-lg font-black text-forest-900">{value}</p>
        </div>
      ))}
    </div>
  );
}

function QuickFilter({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur">
      {children}
    </button>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-sand-50 p-4">
      <p className="text-2xl font-black text-forest-900">{value}</p>
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="rounded-[2rem] bg-white p-8 text-center font-bold text-slate-500 shadow-soft">{text}</div>;
}

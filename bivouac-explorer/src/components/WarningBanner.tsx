import { AlertTriangle } from "lucide-react";

export default function WarningBanner() {
  return (
    <div className="mx-auto mb-4 flex max-w-6xl items-start gap-3 rounded-3xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-900 shadow-sm">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
      <p>
        Les informations de bivouac, d’eau, de refuge et de réglementation doivent être vérifiées auprès des sources officielles avant chaque sortie.
      </p>
    </div>
  );
}

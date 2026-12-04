import type { bolygok } from "../types/api";

interface TorlesbolygoTableProps {
  adatok: bolygok[];
}

export function TorlesBolygoTable({ adatok }: TorlesbolygoTableProps) {
  if (adatok.length === 0) {
    return (
      <div className="alert alert-secondary mb-0">
        Nincs megjeleníthető adat. Kattints az <strong>API meghívása</strong> gombra!
      </div>
    );
  }

  return (
    <div>
      
    </div>
  );
}
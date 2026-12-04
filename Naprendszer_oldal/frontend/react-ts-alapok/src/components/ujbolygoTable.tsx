import type { bolygok } from "../types/api";

interface ujbolygoTableProps {
  adatok: bolygok[];
}

export function UjbolygoTable({ adatok }: ujbolygoTableProps) {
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
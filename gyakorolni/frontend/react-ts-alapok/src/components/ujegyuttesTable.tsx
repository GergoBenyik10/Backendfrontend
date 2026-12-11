import type { zenekarok } from "../types/api";
import "bootstrap/dist/css/bootstrap.css";

interface ujegyuttesTableProps{
  adatok: zenekarok[];
}

export function UjegyuttesTable({ adatok }: ujegyuttesTableProps) {
    console.log("Kapott adatok:", adatok);
    if (!adatok || adatok.length === 0) {
        return <p className="text-center mt-4">Nincsenek megjeleníthető adatok (vagy töltés alatt)...</p>;
      }
    return (
      <div className="container">
        
      </div>
    );
  }
import { useState } from "react";
import { API_BASE_URL, type bolygok } from "../types/api";
import {UjbolygoTable} from "../components/ujbolygoTable";

export function UjbolygoPage() {
  const [adatok, setAdatok] = useState<bolygok[]>([]);
  const [betoltes, setBetoltes] = useState(false);
  const [hiba, setHiba] = useState<string | null>(null);

  const apiHivas = async () => {
    setBetoltes(true);
    setHiba(null);
    try {
      const res = await fetch(`${API_BASE_URL}/bolygok`);
      if (!res.ok) throw new Error(`HTTP hiba: ${res.status}`);
      const json: bolygok[] = await res.json();
      setAdatok(json);
    } catch (err) {
      setHiba(err instanceof Error ? err.message : "Ismeretlen hiba történt.");
    } finally {
      setBetoltes(false);
    }
  };

  return (
    <section>
      
      <div className="mb-3">
        <button className="btn btn-primary" onClick={apiHivas} disabled={betoltes}>
          {betoltes ? "Betöltés..." : "API meghívása (GET /ujbolygo)"}
        </button>
      </div>
      {hiba && <div className="alert alert-danger">{hiba}</div>}
      <UjbolygoTable adatok={adatok}/>
    </section>
  );
}
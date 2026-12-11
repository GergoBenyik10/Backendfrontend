import { useState } from "react";
import { API_BASE_URL, type bolygok } from "../types/api";
import {UjbolygoTable} from "../components/ujbolygoTable";

export interface bolygo{
  bolygo_id?:number,
neve?:string,
tipus_id?:number,
tomeg?: Float32Array,
egyenlitori_sugar?: Float32Array,
holdak_szama?: Int16Array,
nap_tavolsag?: Float32Array,
fold_tavolsag?: Float32Array,
leiras?: string,
url?: string,
tipus_neve?:string
}

export function UjbolygoPage() {
  const [adatok, setAdatok] = useState<bolygok[]>([]);
  const [betoltes, setBetoltes] = useState(false);
  const [hiba, setHiba] = useState<string | null>(null);

  const apiHivas = async (ujAdat: bolygok) => {
    setBetoltes(true);
    setHiba(null);
    try {
      const res = await fetch(`${API_BASE_URL}/ujbolygo`, {
        method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
      });
      if (!res.ok) throw new Error(`HTTP hiba: ${res.status}`);
      const json: bolygo[] = await res.json();
      setAdatok(json);
    } catch (err) {
      setHiba(err instanceof Error ? err.message : "Ismeretlen hiba történt.");
    } finally {
      setBetoltes(false);
    }
  };
 
  return (
    <section>
      
      <UjbolygoTable adatok={adatok} onUjBolygo={apiHivas}/>
    </section>
  );
}
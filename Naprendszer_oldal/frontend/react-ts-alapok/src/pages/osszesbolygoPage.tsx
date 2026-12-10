import { useEffect,useState } from "react";
import { API_BASE_URL, type bolygok } from "../types/api";
import {BolygokTable} from "../components/BolygokTable";

export function OsszesbolygoPage() {
  const [adatok, setAdatok] = useState<bolygok[]>([]);
  const [betoltes, setBetoltes] = useState(false);
  const [hiba, setHiba] = useState<string | null>(null);

  const apiHivas = async () => {
    setBetoltes(true);
    setHiba(null);
    try {
      const res = await fetch(`http://localhost:3000/bolygok`);
      if (!res.ok) throw new Error(`HTTP hiba: ${res.status}`);
      const json: bolygok[] = await res.json();
      setAdatok(json);
    } catch (err) {
      setHiba(err instanceof Error ? err.message : "Ismeretlen hiba történt.");
    } finally {
      setBetoltes(false);
    }
  };
  useEffect(() => {
    apiHivas();
  }, []);
  return (
        <div className="row">
          
           <BolygokTable adatok={adatok}></BolygokTable>
           
      </div>
  );
}
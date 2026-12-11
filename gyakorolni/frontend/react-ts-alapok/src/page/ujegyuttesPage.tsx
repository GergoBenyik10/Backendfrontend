import { useEffect,useState } from "react";
import { API_BASE_URL, type zenekarok}from "../types/api";
import { UjegyuttesTable } from "../components/ujegyuttesTable";


export function ujegyuttesPage() {
  const [adatok, setAdatok] = useState<zenekarok[]>([]);
  const [betoltes, setBetoltes] = useState(false);
  const [hiba, setHiba] = useState<string | null>(null);

  const apiHivas = async () => {
    setBetoltes(true);
    setHiba(null);
    try {
      const res = await fetch(`${API_BASE_URL}/bolygok`);
      if (!res.ok) throw new Error(`HTTP hiba: ${res.status}`);
      const json: zenekarok[] = await res.json();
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
          
           <UjegyuttesTable adatok={adatok}></UjegyuttesTable>
           
      </div>
  );
}
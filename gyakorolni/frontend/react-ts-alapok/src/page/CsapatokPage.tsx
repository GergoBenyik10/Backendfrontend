import { useEffect,useState } from "react";
import { API_BASE_URL, type zenekarok}from "../types/api";
import { CsapatokTable } from "../components/CsapatokTable";
import { NavLink } from 'react-router-dom';

export function CsapatokPage() {
  const [adatok, setAdatok] = useState<zenekarok[]>([]);
  const [betoltes, setBetoltes] = useState(false);
  const [hiba, setHiba] = useState<string | null>(null);

  const apiHivas = async () => {
    setBetoltes(true);
    setHiba(null);
    try {
      const res = await fetch(`http://localhost:3000/zenekar`);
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
    <div className="container">
    <nav className="navbar navbar-expand-md navbar-light d-none d-md-block">
    <div className="container-fluid">
        <div className="collapse navbar-collapse" id="navbarRealEstateAgency">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                <li className="nav-item">
                    <NavLink className="nav-link active" to="/" end>
                    Kezdőoldal
            </NavLink>
                </li>
                <li className="nav-item">
                    <NavLink className="nav-link" to="/zenekar" end>
                    A rock zene nagy csapatai
            </NavLink>
                </li>
                
                <li className="nav-item">
                    <NavLink className="nav-link" to="/ujzenekar" end>
                    Együttes feltöltése
            </NavLink>
                </li>
            </ul>
        </div>
    </div>
</nav>
           <CsapatokTable adatok={adatok}></CsapatokTable>
           
      </div>
  );
}
import { useState } from "react";
import type { bolygok } from "../types/api";
import "bootstrap/dist/css/bootstrap.css";

interface ujbolygoTableProps {
  adatok: bolygok[];
  onUjBolygo: (ujAdat: bolygok) => void;
}


const kezdoAllapot: bolygok = {
  bolygo_id: undefined,
  neve: "",
  tipus_id: 0,
  tomeg: undefined,
  egyenlitori_sugar: undefined,
  holdak_szama: new Int16Array([0]),
  nap_tavolsag: undefined,
  fold_tavolsag: undefined,
  leiras: "",
  url: "",
  tipus_neve: undefined,
};

export function UjbolygoTable({ adatok, onUjBolygo }: ujbolygoTableProps) {
  const [ujBolygo, setUjBolygo] = useState<bolygok>(kezdoAllapot);

  const tipusNevek: Record<number, string> = {
    1: "Bolygó",
    2: "Törpebolygó",
    3: "Hold",
    4: "Csillag",
    5: "Kisbolygó",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!ujBolygo.tipus_id || ujBolygo.tipus_id === 0) {
      alert("Kérlek válassz égitest típust!");
      return;
    }

    onUjBolygo(ujBolygo);
    setUjBolygo(kezdoAllapot);
  };

  return (
    <div className="container">
      <h2 className="mb-4 text-center">Új égitest rögzítése</h2>
      <div className="row">
        <form
          onSubmit={handleSubmit}
          className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12"
        >
          
          <div className="mb-3">
            <label htmlFor="tipus_id" className="form-label">Égitest típusa</label>
            <select
              className="form-select"
              id="tipus_id"
              value={ujBolygo.tipus_id ?? 0}
              onChange={(e) => {
                const id = Number(e.target.value);
                setUjBolygo({
                  ...ujBolygo,
                  tipus_id: id,
                  tipus_neve: tipusNevek[id],
                });
              }}
            >
              <option value="0">Kérem válasszon</option>
              <option value="1">Bolygó</option>
              <option value="2">Törpebolygó</option>
              <option value="3">Hold</option>
              <option value="4">Csillag</option>
              <option value="5">Kisbolygó</option>
            </select>
          </div>

          
          <div className="mb-3">
            <label htmlFor="neve" className="form-label">Az égitest neve:</label>
            <input
              type="text"
              className="form-control"
              id="neve"
              value={ujBolygo.neve ?? ""}
              onChange={(e) => setUjBolygo({ ...ujBolygo, neve: e.target.value })}
              required
            />
          </div>

          
          <div className="mb-3">
            <label htmlFor="tomeg" className="form-label">Tömege:</label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="tomeg"
              value={ujBolygo.tomeg ? ujBolygo.tomeg[0] : ""}
              onChange={(e) =>
                setUjBolygo({
                  ...ujBolygo,
                  tomeg: e.target.value !== "" ? new Float32Array([Number(e.target.value)]) : undefined,
                })
              }
            />
          </div>

          
          <div className="mb-3">
            <label htmlFor="egyenlitori_sugar" className="form-label">Sugara az egyenlítőnél</label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="egyenlitori_sugar"
              value={ujBolygo.egyenlitori_sugar ? ujBolygo.egyenlitori_sugar[0] : ""}
              onChange={(e) =>
                setUjBolygo({
                  ...ujBolygo,
                  egyenlitori_sugar:
                    e.target.value !== "" ? new Float32Array([Number(e.target.value)]) : undefined,
                })
              }
            />
          </div>

          
          <div className="mb-3">
            <label htmlFor="holdak_szama" className="form-label">Holdak száma</label>
            <input
              type="number"
              step="1"
              className="form-control"
              id="holdak_szama"
              value={ujBolygo.holdak_szama ? ujBolygo.holdak_szama[0] : 0}
              onChange={(e) =>
                setUjBolygo({
                  ...ujBolygo,
                  holdak_szama: new Int16Array([Number(e.target.value)]),
                })
              }
            />
          </div>

          
          <div className="mb-3">
            <label htmlFor="nap_tavolsag" className="form-label">Távolság a Naptól</label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="nap_tavolsag"
              value={ujBolygo.nap_tavolsag ? ujBolygo.nap_tavolsag[0] : ""}
              onChange={(e) =>
                setUjBolygo({
                  ...ujBolygo,
                  nap_tavolsag:
                    e.target.value !== "" ? new Float32Array([Number(e.target.value)]) : undefined,
                })
              }
            />
          </div>

          
          <div className="mb-3">
            <label htmlFor="fold_tavolsag" className="form-label">Távolság a földtől</label>
            <input
              type="number"
              step="any"
              className="form-control"
              id="fold_tavolsag"
              value={ujBolygo.fold_tavolsag ? ujBolygo.fold_tavolsag[0] : ""}
              onChange={(e) =>
                setUjBolygo({
                  ...ujBolygo,
                  fold_tavolsag:
                    e.target.value !== "" ? new Float32Array([Number(e.target.value)]) : undefined,
                })
              }
            />
          </div>

          
          <div className="mb-3">
            <label htmlFor="leiras" className="form-label">Főbb tudnivaló az égitestről</label>
            <textarea
              className="form-control"
              id="leiras"
              rows={3}
              value={ujBolygo.leiras ?? ""}
              onChange={(e) => setUjBolygo({ ...ujBolygo, leiras: e.target.value })}
            ></textarea>
          </div>

          
          <div className="mb-3">
            <label htmlFor="url" className="form-label">Kép URL</label>
            <input
              type="text"
              className="form-control"
              id="url"
              value={ujBolygo.url ?? ""}
              onChange={(e) => setUjBolygo({ ...ujBolygo, url: e.target.value })}
            />
          </div>

          <div className="mb-3 text-center">
            <button type="submit" className="btn btn-secondary px-5">
              Feltöltés
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
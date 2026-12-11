import type { bolygok } from "../types/api";
import "bootstrap/dist/css/bootstrap.css";
import type {bolygo} from "../pages/ujbolygoPage"

interface BolygokTableProps {
  adatok: bolygo[];
  onUjBolygo: () => void;
}

export function BolygokTable({ adatok }: BolygokTableProps) {
    console.log("Kapott adatok:", adatok);
    if (!adatok || adatok.length === 0) {
        return <p className="text-center mt-4">Nincsenek megjeleníthető adatok (vagy töltés alatt)...</p>;
      }
    return (
      <div className="container">
        <h2 className="mb-4 text-center">Égitestek listája</h2>
        <div className="row">
          {adatok.map((bolygo, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4 mb-3">
              <div className="card border-light h-100">
                <div className="card-header bg-secondary text-white">
                  <span className="fw-bold">{bolygo.neve}</span>
                  <span className="float-end">{bolygo.tipus_neve}</span>
                </div>
                <div className="card-body">
                  <div className="card-text">
                    <p>Tömege: {bolygo.tomeg}</p>
                    <p>Egyenlítőnél sugara: {bolygo.egyenlitori_sugar}</p>
                    <p>Távolsága a naptól: {bolygo.nap_tavolsag}</p>
                    <p>Holdak száma: {bolygo.holdak_szama}</p>
                    <p>Távolsága a Földtől: {bolygo.fold_tavolsag}</p>
                    <p>Legfontosabbak róla: {bolygo.leiras}</p>
                  </div>
                </div>
                <img className="card-img-bottom p-2" alt="" src={bolygo.url.trim().replace("/600px-", "/500px-")}></img>
                <div className="card-footer text-center">
                  <a className="btn btn-outline-secondary px-4">
                    Az odautazáshoz szükséges idő
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
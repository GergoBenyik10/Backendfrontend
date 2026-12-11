import type { zenekarok } from "../types/api";
import "bootstrap/dist/css/bootstrap.css";


interface csapatokTableProps {
  adatok: zenekarok[];
}

export function CsapatokTable({ adatok }: csapatokTableProps) {
  if (!adatok || adatok.length === 0) {
    return <p className="text-center mt-4">Nincsenek megjeleníthető adatok (vagy töltés alatt)...</p>;
  }
    return (
      <div className="container">
        <h2 className="mb-4 text-center">A Rock and Roll nagyjai</h2>
        <div className="row">
        {adatok.map((zenekar, index) => (
            <div key={index} className="col-12 offset-md-1 col-md-10 offset-lg-0 col-lg-6 ">
                <div className="card border-light mb-3">
                    <div className="card-header bg-secondary">
                        <span className="fw-bold">{zenekar.nev}</span>
                        <span className="float-end">{zenekar.stilus_neve}</span>
                    </div>
                    <div className="card-body">
                        <p className="card-text"> 
                            <p>Származási helye: {zenekar.orszag}, {zenekar.varos}</p>
                            <p> Aktív évek: {zenekar.aktiv_evek}</p>
                            <p>Tagok:{zenekar.tagok}</p>
                            <p>Legsikeresebb album:{zenekar.legsikeresebb_album}</p>
                           
                        </p>
                    </div>
                    <img className="card-img-bottom p-2 img-fluid" alt="" src={zenekar.kep_url}/>
                    <div className="card-footer text-center">
                        <a id="gomb"className="btn btn-outline-secondary px-4" >
                            Aktív évek száma
                        </a>
                    </div>
                </div>
            </div>
            ))}
          </div>
        </div>
            
    );
  }
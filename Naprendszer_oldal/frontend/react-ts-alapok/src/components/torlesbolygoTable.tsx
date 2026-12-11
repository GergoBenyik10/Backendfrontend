import type { bolygok } from "../types/api";

interface TorlesbolygoTableProps {
  adatok: bolygok[];
}

export function TorlesBolygoTable({ adatok }: TorlesbolygoTableProps) {
  

  return (
    <div className="container">
        

        <h2 className="mb-4 text-center">Égitest törlése</h2>
        <div className="row">
            <div className="offset-lg-3 offset-md-2 col-lg-6 col-md-8 col-12">
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Az égitest neve</label>
                    <textarea className="form-control" id="name" rows={1}></textarea>
                </div>

                
                <div className="mb-3 text-center">
                    <button id="torol" className="btn btn-secondary px-5">Törlés</button>
                </div>
            </div>
        </div>
    </div>
  );
}
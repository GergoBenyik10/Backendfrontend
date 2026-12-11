import { NavLink } from 'react-router-dom';

export function KezdoPage() {
  

  return (
    
    

    <div className="start w-100">
        <h1 className="text-left pt-2 pt-lg-5">A naprendszer bolygói</h1>
        
        <div className="row">
            <div className="col-12 col-sm-6 text-center">     
          <NavLink className="btn btn-secondary " to="/torles/:word" end>
            Égitest törlése
          </NavLink>
            </div>
            <div className="col-12 col-sm-6 text-center">
                <NavLink className="btn btn-secondary " to="/ujbolygo" end>
            Új égitest feltöltése
          </NavLink>
            </div>
        </div>
    </div>

  );
}
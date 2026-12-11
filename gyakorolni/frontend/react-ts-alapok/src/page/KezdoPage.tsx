import '../App.css'
import "bootstrap/dist/css/bootstrap.css"
import { NavLink } from 'react-router-dom';

export function KezdoPage() {
  
  return (
    <div className="container">
    <nav className="navbar navbar-expand-md navbar-light d-none d-md-block">
        <div className="container-fluid">
            <div className="collapse navbar-collapse" id="navbarRealEstateAgency">
                <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <NavLink className="nav-link active"  to="/" end>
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

    <div className="start w-100">
        <h1 className="text-left pt-2 pt-lg-5">A rock zene nagy csapatai</h1>
        
        <div className="row">
            <div className="col-12 col-sm-6 text-center">
                <NavLink className="btn btn-secondary " to="/ujbolgo" end>
                    Együttes feltöltése
                </NavLink>
            </div>
            <div className="col-12 col-sm-6 text-center">
                
                <NavLink className="btn btn-secondary  " to="/ujbolygo" end>
                    Együttesek adatainak feltöltése
                </NavLink>
            </div>
        </div>
    </div>
</div>
  );
}
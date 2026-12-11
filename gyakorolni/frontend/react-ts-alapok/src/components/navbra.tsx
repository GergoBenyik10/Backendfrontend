import React from 'react';
import { NavLink } from 'react-router-dom';


const Navbar: React.FC = () => {
  return (
    <nav className="nav">
      
      <NavLink to="/" end>
            Kezdőoldal
          </NavLink>
      
      <NavLink to="/zenekar" end>
            A rock zene nagy csapatai
          </NavLink>
      
      <NavLink to="/ujzenekar" end>
            Együttes feltöltése
          </NavLink>
  
    </nav>
  );
};

export default Navbar;
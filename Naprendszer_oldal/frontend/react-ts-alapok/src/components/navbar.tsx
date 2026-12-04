import React from 'react';
import { NavLink } from 'react-router-dom';


const Navbar: React.FC = () => {
  return (
    <nav className="nav">
      
      <NavLink to="/" end>
            Kezdőoldal
          </NavLink>
      
      <NavLink to="/bolygok" end>
            A naprendszer égitestjei
          </NavLink>
      
      <NavLink to="/ujbolygo" end>
            Új égitest feltöltése
          </NavLink>
      
      <NavLink to="/torles/:word" end>
            Égitest törlése
          </NavLink>
      
    </nav>
  );
};

export default Navbar;
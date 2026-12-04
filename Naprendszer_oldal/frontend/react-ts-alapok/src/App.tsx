import { OsszesbolygoPage } from './pages/osszesbolygoPage';
import { UjbolygoPage } from './pages/ujbolygoPage';
import { TorlesbolygoPage } from './pages/torlesbolygo'
import "bootstrap/dist/css/bootstrap.css"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import './App.css'
import {KezdoPage} from './pages/kezdoPage';




function App() {
  return (
<BrowserRouter>
      <div className="container">
        
      <Navbar />
      <Routes>
            <Route path="/" element={<KezdoPage />} />
            <Route path="/bolygok" element={<OsszesbolygoPage />} />
            <Route path="/ujbolygo" element={<UjbolygoPage />} />
            <Route path="/torles/:word" element={<TorlesbolygoPage />} />
          </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
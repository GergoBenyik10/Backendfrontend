import "bootstrap/dist/css/bootstrap.css"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import {CsapatokPage} from "./page/CsapatokPage"
import {KezdoPage} from "./page/KezdoPage"

function App() {
  return (
<BrowserRouter>
      <div className="container">
        
      
      <Routes>
            <Route path="/" element={<KezdoPage />} />
            <Route path="/zenekar" element={<CsapatokPage />} />
            <Route path="/ujzenekar" element={<CsapatokPage />} />
          </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

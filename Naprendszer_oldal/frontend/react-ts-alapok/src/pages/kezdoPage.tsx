import { useState } from "react";
import { API_BASE_URL, type bolygok } from "../types/api";
import {BolygokTable} from "../components/BolygokTable";

export function KezdoPage() {
  

  return (
    
    

    <div className="start w-100">
        <h1 className="text-left pt-2 pt-lg-5">A naprendszer bolygói</h1>
        
        <div className="row">
            <div className="col-12 col-sm-6 text-center">
                <a className="btn btn-secondary " >Égitest törlése</a>
            </div>
            <div className="col-12 col-sm-6 text-center">
                <a className="btn btn-secondary " href="UjbolygoPage">Új égitest rögzítése</a>
            </div>
        </div>
    </div>

  );
}
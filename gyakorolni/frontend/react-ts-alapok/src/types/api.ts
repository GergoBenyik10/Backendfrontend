export interface zenekarok{
id?:number,
nev?:string,
stilus_id?:number,
orszag?:string,
varos?:string,
aktiv_evek?:number,
tagok?:string,
legsikeresebb_album?:string,
kep_url?:string
stilus_neve?:string
};

export const API_BASE_URL = 
import.meta.env.VITE_API_URL || "http://localhost:3000"
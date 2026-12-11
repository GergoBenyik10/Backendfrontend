export interface bolygok
{
bolygo_id?:number,
neve?:string,
tipus_id?:number,
tomeg?: Float32Array,
egyenlitori_sugar?: Float32Array,
holdak_szama?: Int16Array,
nap_tavolsag?: Float32Array,
fold_tavolsag?: Float32Array,
leiras?: string,
url?: string,
tipus_neve?:string
}

export const API_BASE_URL = 
import.meta.env.VITE_API_URL || "http://localhost:3000"
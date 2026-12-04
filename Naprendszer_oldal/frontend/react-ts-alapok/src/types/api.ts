export interface bolygok
{
bolygo_id?:Number,
neve?:string,
tipus_id?:Number,
tomeg?: Float32Array,
egyenlitori_sugar?: Float32Array,
holdak_szama?: Int16Array,
nap_tavolsag?: Float32Array,
fold_tavolsag?: Float32Array,
leiras?: string,
url?: string
}
export const API_BASE_URL =
import.meta.env.VITE_API_NULL || "http://localhost:3000"
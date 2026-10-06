export const API_ORIGIN=(import.meta.env?.VITE_API_URL||'').trim().replace(/\/+$/,'').replace(/\/api$/,'');
export function imageUrl(value,origin=API_ORIGIN){return typeof value==='string'&&value.startsWith('/api/images/')?`${origin}${value}`:value;}

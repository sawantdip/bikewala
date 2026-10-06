import {API_ORIGIN} from './urls';
export async function api(path,options={}){const token=sessionStorage.getItem('adminToken');const response=await fetch(`${API_ORIGIN}/api${path}`,{...options,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`} : {}),...options.headers}});if(response.status===204)return null;const data=await response.json();if(!response.ok)throw new Error(data.message||'Something went wrong');return data;}
export const money=value=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);

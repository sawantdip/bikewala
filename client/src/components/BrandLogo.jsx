import {imageUrl} from '../lib/urls';
import React,{useEffect,useState} from 'react';
export default function BrandLogo({image}){const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[image]);return <a className="logo" href="/" aria-label="Bikewala home"><img className="brand-logo-image" src={imageUrl(!failed&&image?image:'/logo.svg')} alt="" onError={()=>setFailed(true)}/><span className="brand-wordmark">BIKEWALA<sup>®</sup></span></a>}

import {imageUrl} from '../lib/urls';
import React,{useEffect,useState} from 'react';
export default function ReviewerAvatar({name,photo}){const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[photo]);return photo&&!failed?<img className="review-avatar review-photo" src={imageUrl(photo)} alt={name} loading="lazy" onError={()=>setFailed(true)}/>:<span className="review-avatar">{name.slice(0,1).toUpperCase()}</span>}

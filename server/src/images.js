import {z} from 'zod';
import {homepageDefaults} from '../../shared/homepage.js';
export const imageReference=z.string().max(2048).refine(value=>/^\/api\/images\/[a-f0-9]{24}$/.test(value)||(()=>{try{return new URL(value).protocol==='https:'}catch{return false}})(), 'Use an uploaded image or an HTTPS image URL');
export function decodeImage(value){
 if(typeof value!=='string')throw new Error('Choose a JPG, PNG or WebP image.');
 const match=value.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/);
 if(!match)throw new Error('Choose a JPG, PNG or WebP image.');
 const data=Buffer.from(match[2],'base64');
 if(data.length>5*1024*1024||data.length<12)throw new Error('Image must be between 12 bytes and 5 MB.');
 const valid=match[1]==='image/jpeg'?data.subarray(0,3).equals(Buffer.from([255,216,255])):match[1]==='image/png'?data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):data.toString('ascii',0,4)==='RIFF'&&data.toString('ascii',8,12)==='WEBP';
 if(!valid)throw new Error('File content does not match the image type.');
 return {data,contentType:match[1]};
}
const text=z.string().max(500);
export const settingsInput=z.object({heroTitle:z.string().min(1).max(500),heroSubtitle:z.string().min(1).max(500),contactEmail:z.string().email(),contactPhone:z.string().max(50),siteLogo:z.union([imageReference,z.literal('')]).default(''),heroImage:z.union([imageReference,z.literal('')]).default(''),journeyImage:z.union([imageReference,z.literal('')]).default(''),
 brands:z.array(z.string().trim().min(1).max(80)).max(20).default(homepageDefaults.brands),
 benefits:z.array(z.object({title:z.string().trim().min(1).max(120),description:z.string().trim().min(1).max(2000),icon:z.enum(['shield','compass','heart'])})).max(12).default(homepageDefaults.benefits),
 reviews:z.array(z.object({name:z.string().trim().min(1).max(100),bike:z.string().max(100).default(''),city:z.string().max(100).default(''),photo:z.union([imageReference,z.literal('')]).default(''),rating:z.number().int().min(1).max(5),text:z.string().trim().min(1).max(2000),published:z.boolean().default(true)})).max(30).default([]),
 ...Object.fromEntries(['brandEyebrow','brandTitle','experienceEyebrow','experienceTitle','experienceSubtitle','journeyEyebrow','journeyTitle','journeyButton','highlightsEyebrow','highlightsTitle','reviewsEyebrow','reviewsTitle','reviewsSubtitle'].map(key=>[key,text.default(homepageDefaults[key])]))
});

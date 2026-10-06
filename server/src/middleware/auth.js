import jwt from 'jsonwebtoken';
export function auth(req,res,next){try{const token=req.headers.authorization?.split(' ')[1];const payload=jwt.verify(token,process.env.JWT_SECRET,{algorithms:['HS256']});if(payload.role!=='admin')throw new Error();next();}catch{res.status(401).json({message:'Please sign in as an administrator.'});}}

import React from 'react';
export default function AvailabilityBadge({status='available'}){return <span className={`availability-badge ${status==='sold'?'sold':'available'}`}>{status==='sold'?'Sold':'Available'}</span>}

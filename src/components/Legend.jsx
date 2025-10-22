
import React from 'react';

export default function Legend(){
  return (
    <div style={{position:'absolute', right:20, bottom:20, background:'#071826', padding:12, borderRadius:8, color:'#fff', fontSize:12}}>
      <div style={{marginBottom:6,fontWeight:600}}>Legend</div>
      <div style={{display:'flex',alignItems:'center',gap:8}}>
        <div style={{width:18,height:10,background:'rgb(10,24,40)'}}></div><span style={{opacity:0.8}}>Low</span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:8}}>
        <div style={{width:18,height:10,background:'rgb(0,90,160)'}}></div><span style={{opacity:0.8}}>Medium</span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:8}}>
        <div style={{width:18,height:10,background:'rgb(0,180,255)'}}></div><span style={{opacity:0.8}}>High</span>
      </div>
    </div>
  )
}

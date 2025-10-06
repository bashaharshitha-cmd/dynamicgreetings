import React,{useState} from 'react'

function Dynamic() {
    let date=new Date();
    let currentTime= date.toLocaleTimeString();
 const[time,setTime]=useState(currentTime);
  setInterval(()=>{
    let date=new Date();
    let currentTime= date.toLocaleTimeString();
    setTime(currentTime);
  },1000);
  
  let hour=date.getHours();
  let mag;

  if(hour>5 &&hour<12){
    mag="GoodMorning"
  }
  if(hour>12 &&hour<16){
    mag="GoodAfterNoon"
  }
  if(hour>16 &&hour<21){
    mag="GoodEvening"
  }
  if( hour>21 ){
   mag="GoogNight"
  }

  return (
    <div className="container">
        <div >
            <h2>greeting message</h2>
        <h1>{time}</h1>
        <p>{mag}</p>

        </div>
    </div>
  );
};

export default Dynamic;
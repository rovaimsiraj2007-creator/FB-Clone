import React from "react";


function Cards(props){
    return(
        <div className="userCards">
        <div className="userCard-sec1"><img className="dpImage" src={props.dpPic} alt="" />
        <div className="userCard-sec1-inner">
            <h4>{props.name}</h4>
            <h6>{props.time}</h6>
        </div>
        </div>
        <p>{props.caption}</p>
        <img className="contImg" src={props.contPic} alt="" />
        </div>
    );

};

export default Cards;
import React from "react";
import blackicon from "./Assets/RightAside-Assets/black profile icon.png"

function RightAside(){
    return(
<div className="RightAside">
            <h5>Contacts</h5>
            <div className="Right-cont"><img src={blackicon} alt="profile" /><h3>AbuBakar</h3></div>
            <div className="Right-cont"><img src={blackicon} alt="profile" /><h3>Ahmed</h3></div>
            <div className="Right-cont"><img src={blackicon} alt="profile" /><h3>Muhammad</h3></div>
            <div className="Right-cont"><img src={blackicon} alt="profile" /><h3>Ali</h3></div>
            <div className="Right-cont"><img src={blackicon} alt="profile" /><h3>Abdullah</h3></div>
            <div className="Right-cont"><img src={blackicon} alt="profile" /><h3>Umer</h3></div>
            <div className="Right-cont"><img src={blackicon} alt="profile" /><h3>Hassan</h3></div>

</div>
    );
}
export default RightAside;
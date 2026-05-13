import React from "react";
import profileIcon from "./Assets/Header-Assets/rovaim img.jpeg"
import friendsicon from "./Assets/LeftAside-Assets/fb-friends-icon.png"
import savedicon from "./Assets/LeftAside-Assets/fb-saved-icon.png"
import memoriesicon from "./Assets/LeftAside-Assets/fb-memories-icon.png"
import video2 from "./Assets/LeftAside-Assets/fb-video2-icon.png"
import eventicon from "./Assets/LeftAside-Assets/fb-event-icon.png"
import marketplaceicon from "./Assets/LeftAside-Assets/fb-marketplace-icon.png"
import gameicon from "./Assets/LeftAside-Assets/fb-game-icon.png"


function LeftAside() {
    return (
        <div className="leftAside">
            <div className="left-cont"><img className="profilePic" src={profileIcon} alt="profile" /><h3>Rovaim Siraj</h3></div>
            <div className="left-cont"><img src={friendsicon} alt="profile" /><h3>Friends</h3></div>
            <div className="left-cont"><img src={savedicon} alt="profile" /><h3>Saved</h3></div>
            <div className="left-cont"><img src={memoriesicon} alt="profile" /><h3>Memories</h3></div>
            <div className="left-cont"><img src={video2} alt="profile" /><h3>Video</h3></div>
            <div className="left-cont"><img src={eventicon} alt="profile" /><h3>Events</h3></div>
            <div className="left-cont"><img src={marketplaceicon} alt="profile" /><h3>Marketplace</h3></div>
            <div className="left-cont"><img src={gameicon} alt="profile" /><h3>Gaming Video</h3></div>

        </div>
    );
}
export default LeftAside;
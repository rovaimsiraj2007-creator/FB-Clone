import React from "react";
import FacebookImage from "./Assets/Header-Assets/facebook logo.png";
import homeIcon from "./Assets/Header-Assets/fb home icon.png"
import bellIcon from "./Assets/Header-Assets/fb bell icon.png"
import videoIcon from "./Assets/Header-Assets/fb video icon.png"
// import profileIcon from "./Assets/Header-Assets/rovaim img.jpeg"
import groupsIcon from "./Assets/Header-Assets/fb groups icon.png"
import storeIcon from "./Assets/Header-Assets/fb store icon.png"
import messengerIcon from "./Assets/Header-Assets/fb messenger icon.png"
import settingIcon from "./Assets/Header-Assets/fb setting icon.png"


function Header() {
    return (
        <header>
            <div className="logoAndInput">
                <div className="Logo"><img src={FacebookImage} alt="facebook"/></div>
                <div className="search-box"><img src="ssss" alt=""/><input id="search" type="search" placeholder="🔍︎ Search Facebook" /></div>
            </div>
            <nav>
                <img src={homeIcon} alt="homeIcon"/>
                <img src={bellIcon} alt="bellIcon"/>
                <img src={videoIcon} alt="videosIcon"/>
                {/* <img className="profilePic" src={profileIcon} alt="profileIcon"/> */}
                <img src={storeIcon} alt="storeIcon"/>
                <img src={groupsIcon} alt="groupsIcon"/>
                <img src={messengerIcon} alt="messengerIcon"/>
            </nav>
            <div>
                <img src={settingIcon} alt="settingIcon"/>
            </div>
        </header>
    );
}
export default Header;
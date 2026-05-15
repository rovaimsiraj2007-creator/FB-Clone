import React from "react";
import profileIcon from "./Assets/Header-Assets/rovaim img.jpeg"
import photouploadicon from "./Assets/Main-Assets/fb-photo-upload-icon.png"
import Cards from "./cards"
// import Story from "./story"
// import Dp1 from "./Assets/Main-Assets/dp pic 1.webp"
import webImg1 from "./Assets/Main-Assets/image web development.jpg"
import webImg2 from "./Assets/Main-Assets/What-is-Web-Development.jpg"
import webImg3 from "./Assets/Main-Assets/coding.jpg"
import webImg4 from "./Assets/Main-Assets/Design-Fundamentals-in-Web-Development.jpg"


function Main() {
    return (
        <div className="Main">
            {/* <div className="stories">
            <Story bgPic={Dp1} name="story1" />    
            <Story bgPic={Dp1} name="story1" />
            <Story bgPic={Dp1} name="story1" />
            <Story bgPic={Dp1} name="story1" />
            <Story bgPic={Dp1} name="story1" />
            <Story bgPic={Dp1} name="story1" />
            <Story bgPic={Dp1} name="story1" />
            </div> */}
            <div className="main-sec-1"><img className="profilePic" src={profileIcon} alt="profile" /><input type="text" placeholder="What's on your mind, Rovaim?" /><img src={photouploadicon} alt="" /></div>

            <Cards dpPic={profileIcon} name="Rovaim Siraj" time="17 mins ." caption="Still learning, still building." contPic={webImg1}/>
            <Cards dpPic={profileIcon} name="Rovaim Siraj" time="18 mins ." caption="What Is Web Development?" contPic={webImg2}/>
            <Cards dpPic={profileIcon} name="Rovaim Siraj" time="19 mins ." caption="Turning ideas into reality through code." contPic={webImg3}/>           
            <Cards dpPic={profileIcon} name="Rovaim Siraj" time="20 mins ." caption="Design Fundamentals in Web Development." contPic={webImg4}/>

        </div>
    );
}
export default Main;    
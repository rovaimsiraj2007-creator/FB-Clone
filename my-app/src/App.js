import React from "react";
import "./App.css";
import Header from "./components/Header";
import LeftAside from "./components/LeftAside";
import Main from "./components/Main";
import RightAside from "./components/RightAside";
// import Footer from "./components/Footer";




function App() {
  return (
    <>
      <Header />
    <div className="middleContent">
      <LeftAside />
      <Main />
      <RightAside />
      </div>
      {/* <Footer /> */}
    </>
  );
}
export default App;
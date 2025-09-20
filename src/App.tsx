import React from "react";
import Navbar from "./Component/Navbar";
import { Hero } from "./Hero";
import {Alert  } from "./Component/Alert";

const App: React.FC = () => {

   
  return (
    <div >
      <Navbar />
      <Hero />
      <Alert />

    </div>
  );
};

export default App;

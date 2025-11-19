import React from "react";
import Header from "./components/header/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./components/home/Home";
import Detail from "./components/detail/Detail";
import Callaction from "./components/collaction/Callaction";
import Arena from "./components/arena/Arena";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/arena" element={<Arena/>} />
        <Route path="/collection" element={<Callaction/>} />
        <Route path="/detail/:name" element={<Detail />} />
      </Routes>
    </>
  );
};

export default App;

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./Component/Navbar/Navbar";
import Home from './Pages/Home/Home';
import VideoPage from './Pages/Video/Video';

const App = () => {

  const[sidebar, setSidebar] = useState(true);
  return (
    <BrowserRouter>
      <Navbar setSidebar={setSidebar}/>
      <Routes>
        <Route path="/" element={<Home sidebar={sidebar} />} />
        <Route path="/video/:categoryid/:videoid" element={<VideoPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

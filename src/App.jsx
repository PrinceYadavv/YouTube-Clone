import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./Component/Navbar/Navbar";
import Home from './Pages/Home/Home';
import VideoPage from './Pages/Video/Video';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/video/:categoryid/:videoid" element={<VideoPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

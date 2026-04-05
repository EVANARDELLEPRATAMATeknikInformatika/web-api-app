import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Detail from "./pages/detail";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Halaman Home */}
        <Route path="/" element={<Home />} />

        {/* Halaman Detail (dinamis pakai id) */}
        <Route path="/detail/:id" element={<Detail />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

import NavBare from "./layout/naveBare";
import IndexHome from "./pages/home/index";
import Footer from "./layout/footer";
import { Routes, Route } from "react-router-dom";
function App() {

  return (
    <>
      <NavBare />
      <Routes>
        <Route path="/" element={<IndexHome />}/>
        <Route path="/educational-content" element/>
      </Routes>
      <Footer />
    </>
  )
}

export default App

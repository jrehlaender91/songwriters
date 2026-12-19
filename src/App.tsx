import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Test from "./pages/Test";
import Resultado from "./pages/Resultado";
import Temario from "./pages/Temario";
import Tema from "./pages/Tema";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="test" element={<Test />} />
        <Route path="resultado" element={<Resultado />} />
        <Route path="temas" element={<Temario />} />
        <Route path="temas/:slug" element={<Tema />} />
      </Route>
    </Routes>
  );
}

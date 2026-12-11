import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Join from "./pages/Join";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="join" element={<Join />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

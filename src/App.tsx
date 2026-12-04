import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Candidates from "./pages/Candidates";
import Contacts from "./pages/Contacts";
import Home from "./pages/Home";
import Join from "./pages/Join";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="candidates" element={<Candidates />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="join" element={<Join />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Display from "./pages/Display";
import Insert from "./pages/Insert";
import Search from "./pages/Search";
import Update from "./pages/Update";
import Edit from "./pages/Edit";

const App = () => {
  return (
    <>
      <h1>This is App page</h1>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Display />} />
          
            <Route path="display" element={<Display />} />
            <Route path="insert" element={<Insert />} />
            <Route path="search" element={<Search />} />
            <Route path="update" element={<Update />} />
        
            <Route path="edit/:id" element={<Edit />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;

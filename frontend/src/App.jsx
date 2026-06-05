import AboutBlueCarbon from "./pages/AboutBlueCarbon";
import EditProject from "./pages/EditProject";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Registry from "./pages/Registry";
import AddProject from "./pages/AddProject";

function App() {
  return (
    <BrowserRouter>

      <nav className="bg-black text-white flex justify-between items-center px-10 py-6 border-b border-gray-800">

        <h1 className="text-2xl font-bold text-cyan-400">
          BlueTrace
        </h1>

        <div className="flex gap-8">

          <Link to="/">Home</Link>

          <Link to="/dashboard">Dashboard</Link>

          <Link to="/registry">Registry</Link>

          <Link to="/add-project">Add Project</Link>

        </div>

      </nav>

      <Routes>

        <Route
          path="/about-blue-carbon"
          element={<AboutBlueCarbon />}
        />

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/registry"
          element={<Registry />}
        />

        <Route
          path="/add-project"
          element={<AddProject />}
        />

        <Route
          path="/edit-project/:id"
          element={<EditProject />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
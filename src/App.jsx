import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import BuyerFMS from "./pages/BuyerFMS";
import Delegation from "./pages/Delegation";
import Checklist from "./pages/Checklist";

export default function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Dashboard />}
      />

      <Route
        path="/buyers"
        element={<BuyerFMS />}
      />

      <Route
        path="/delegation"
        element={<Delegation />}
      />

      <Route
        path="/checklist"
        element={<Checklist />}
      />

    </Routes>

  );

}
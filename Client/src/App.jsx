import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Layout";
import Dashboard from "./components/Dashboard/Dashboard";
import Workflow from "./components/Dashboard/Workflow/Workflow";
import Entitlement from "./components/Dashboard/Entitlement/Entitlement";
import Policy from "./components/Dashboard/Policy/Policy";
import Spocs from "./components/Dashboard/Spocs/Spocs";
import Approver from "./components/Dashboard/Approver/Approver";
import Sampling from "./components/Dashboard/Entitlement/Sampling/Sampling";
import Mobile_Internet from "./components/Dashboard/Entitlement/Mobile_Internet/Mobile_Internet";
import Disturbance_Allowance from "./components/Dashboard/Entitlement/Distrubance_Allowance/Disturbance_Allowance";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="/workflow" element={<Workflow />} />
          <Route path="/entitlement" element={<Entitlement />} />
          <Route path="/policy" element={<Policy />} />
          <Route path="/spocs" element={<Spocs />} />
          <Route path="/approver" element={<Approver />} />
          {/* Entitlement */}
          <Route path="/entitlement/sampling" element={<Sampling />} />
          <Route path="/entitlement/Mobile_Internet" element={<Mobile_Internet />} />
          <Route path="/entitlement/Disturbance_Allowance" element={<Disturbance_Allowance />} />

          {/* the below route is dynamic route */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

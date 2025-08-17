import "./App.css";

import Sidebar from "./components/bars/sidebar";
import Topbar from "./components/bars/topbar";
import Dashboard from "./components/dashboard/dashboard";

const App = () => {
  return (
    <>
      <Sidebar />
      <Topbar />
      <Dashboard />
    </>
  );
};

export default App;

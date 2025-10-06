import Home from "./pages/Home";
import { CompanyProvider } from "./context/CompanyContext";

function App() {
  return (
    <CompanyProvider>
      <Home />
    </CompanyProvider>
  );
}

export default App;

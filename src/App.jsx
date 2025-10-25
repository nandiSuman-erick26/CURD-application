import { RouterProvider } from "react-router-dom";
import Routes from "./routing/Route";
import { Toaster} from 'sonner';

// import "./App.css";

function App() {
  return (
    <>
    <Toaster position="top-right"/>
      <RouterProvider router={Routes} />
    </>
  );
}

export default App;

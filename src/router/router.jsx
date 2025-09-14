import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: < Hero />
      }, {
        path: "score",
        element: <SearchBar />
      }
    ]
  },
]);

export default router;

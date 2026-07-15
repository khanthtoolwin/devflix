import { NavigationBar } from "./components/NavigationBar";
import { Outlet } from "react-router-dom";
import { PageFooter } from "./components/PageFooter";
export default function App() {
  return (
    <>
      <div className="dark:bg-linear-to-tr from-indigo-700 to-black">
        <NavigationBar />
        <div className="container mx-auto max-w-7xl px-4 py-8 z-0 ">
          <Outlet />
        </div>
        <PageFooter />
      </div>
    </>
  );
}

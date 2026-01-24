import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const PublicLayout = () => {
  return (
    <>
      <Header />
      {/* offset for fixed header */}
      <main className="pt-16">
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;

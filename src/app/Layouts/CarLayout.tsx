import { Outlet } from "@tanstack/react-router";
import Footer from "./Footer";
import Header from "./Header";

const CarLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 container mx-auto p-4 mt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default CarLayout;

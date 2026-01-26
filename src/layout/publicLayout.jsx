import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header/header.jsx";
import Footer from "../components/Footer/footer.jsx";
import Middle from "../components/MainPage/Middle.jsx";

const PublicLayout = () => {
  const location = useLocation();
  const isAuth =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />

      <div className="relative flex-1 m-4 rounded-[20px] overflow-hidden">
        {/* Background */}
        <Middle />

        {/* Overlay */}
        {isAuth && (
          <div className="absolute inset-0 bg-black/40 z-10 rounded-[20px]" />
        )}

        {/* Auth Card */}
        {isAuth && (
          <div className="absolute inset-0 flex items-start justify-center pt-20 z-20">
            <Outlet />
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default PublicLayout;

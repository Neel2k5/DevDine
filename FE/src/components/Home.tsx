import { useState } from "react";
import DefaultPage from "./DefaultPage";
import MenuPage from "./MenuPage";
import ReservationsPage from "./ReservationPage";
import EventsPage from "./EventsPage";
import StaffAcessPortal from "./StaffAcessPortal";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import AuthVerifier from "./AuthVerifier";

const Home = () => {
  const pages = [
    <DefaultPage />,
    <MenuPage />,
    <ReservationsPage />,
    <EventsPage />,
  ];
  const [pageIndex, setPageIndex] = useState(0);

  return (
    // Navbar
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage/>}></Route>

        <Route path="/admin" element={
          <AuthVerifier>
          <StaffAcessPortal />
          </AuthVerifier>
          
          }></Route>
        <Route
          path="*"
          element={
            <div>
              <div className="z-50 fixed bg-white cursor-default w-screen h-20 shadow-2xl gap-3 ssm:gap-5 flex flex-row justify-center items-center">
                <div className="text-xl sm:text-3xl font-edu text-amber-600 font-semibold">
                  DevDine
                </div>
                <div
                  onClick={() => setPageIndex(0)}
                  className={`text-md sm:text-xl font-sans ${
                    pageIndex === 0 ? "text-amber-600" : "text-black"
                  } hover:text-amber-700`}
                >
                  home
                </div>
                <div
                  onClick={() => setPageIndex(1)}
                  className={`text-md sm:text-xl font-sans ${
                    pageIndex === 1 ? "text-amber-600" : "text-black"
                  } hover:text-amber-700`}
                >
                  menu
                </div>
                <div
                  onClick={() => setPageIndex(2)}
                  className={`text-md sm:text-xl font-sans ${
                    pageIndex === 2 ? "text-amber-600" : "text-black"
                  } hover:text-amber-700`}
                >
                  reservations
                </div>
                <div
                  onClick={() => setPageIndex(3)}
                  className={`text-md sm:text-xl font-sans ${
                    pageIndex === 3 ? "text-amber-600" : "text-black"
                  } hover:text-amber-700`}
                >
                  events
                </div>
              </div>
              <div className="overflow-auto pb-5">
                  {pages[pageIndex]}
              </div>
              
            </div>
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Home;

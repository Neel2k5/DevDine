import { useEffect, useState } from "react";
import MenuAdminPage from "./MenuAdminPage";
import EventAdminPage from "./EventAdminPage";

const StaffAcessPortal = () => {
  const pages = [<MenuAdminPage />,<>coming soon</>,<EventAdminPage/>];
  const [pageIndex, setPageIndex] = useState<number>(()=>{
    const pi =localStorage.getItem("pageidx");
    return pi!==null?Number.parseInt(pi):0;
  });
  
  useEffect(()=>{
    localStorage.setItem("pageidx",pageIndex.toString());
  },[pageIndex]);
  return (
    <div className="flex flex-col ">
      <div className="flex flex-row justify-center h-fit p-5 shadow-2xl w-screen">
        <div className="text-xl sm:text-3xl font-edu text-amber-600 font-semibold">
          DevDine
        </div>
        <div className="text-xl pl-6 sm:text-3xl  text-black font-semibold">
          Staff Portal
        </div>
      </div>
      <div className="flex">
        <div className="flex flex-row ">
          <div className="w-50 flex flex-col h-[calc(100vh-78px)] font-mono text-white bg-amber-600">
            <div
              onClick={() => setPageIndex(0)}
              className=" hover:bg-amber-700 flex p-5 text-2xl justify-center"
            >
              Menu
            </div>
            <div onClick={() => setPageIndex(1)} className="hover:bg-amber-700 flex p-5 text-2xl justify-center">
              Reservations
            </div>
            <div onClick={() => setPageIndex(2)} className="hover:bg-amber-700 flex p-5 text-2xl justify-center">
              Events
            </div>
          </div>
        </div>
        <div className="flex flex-1">{pages[pageIndex]}</div>
      </div>
    </div>
  );
};

export default StaffAcessPortal;

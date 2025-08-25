import { useEffect, useState } from "react";
import {menuHandler} from "../handlers/menuHandlers";
const MenuPage = () => {
  const [menuList,setMenuList] = useState<[]>([]);
  useEffect(() => {
    async function fetchEvents() {
      const data = await menuHandler(); // fetched from api
      setMenuList(data);
    }
    fetchEvents();
    
    
  }
    
    ,[]);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  function returnMenuItem(
    key: number,
    item: { name: string; description: string; price: number }
  ) {
    return (
      <div
        key={key}
        onClick={() =>
          selectedIndex === key ? setSelectedIndex(-1) : setSelectedIndex(key)
        }
        className={`flex flex-col hover:bg-amber-700 ${
          key === selectedIndex ? "bg-amber-700" : "bg-amber-600"
        }`}
      >
        <div className="flex flex-row justify-around py-2 w-100 sm:w-160 text-2xl">
          <div className="font-edu cursor-default  text-white ">{item.name}</div>
          <div className="font-semibold cursor-default text-white">{"$" + item.price}</div>
        </div>
        {key === selectedIndex ? (
          <div className="flex flex-row text-wrap cursor-default justify-center p-2 text-white bg-amber-900 m-1">
            <div>{`"` + item.description + `"`}</div>
          </div>
        ) : (
          ""
        )}
      </div>
    );
  }

  return (
    <div className="pt-17 w-screen pb-10 flex flex-col gap-1 justify-center items-center">
      <div className="pr-1 mt-10 mb-0 font-weight-400 text-2xl">Confused on what to order?</div>
      <div className="cursor-default  font-bold text-2xl sm:text-5xl text-amber-600 italic mb-10 ">
        Our Finest Picks
      </div>
      {menuList.map((v, i) => returnMenuItem(i, v))}
    </div>
  );
};

export default MenuPage;

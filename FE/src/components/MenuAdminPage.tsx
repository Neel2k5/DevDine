import { useEffect, useState } from "react";
import { menuHandlerStaff, menuUpdateStaff } from "../handlers/menuHandlers";
import { FaTrash } from "react-icons/fa6";

const MenuAdminPage = () => {
  const [data, setData] = useState<any[]>([]);
  const [dishName, setDishName] = useState("");
  const [dishDesc, setDishDesc] = useState("");
  const [dishPrice, setDishPrice] = useState(""); // keep as string
  const [addList, setAddList] = useState<
    { name: string; description: string; price: number }[]
  >([]);
  const [delList, setDelList] = useState<string[]>([]);

  useEffect(() => {
    async function f() {
      const tdata = await menuHandlerStaff();
      setData(tdata);
    }
    f();
  }, []);
  function handleCommit() {
    menuUpdateStaff(addList, delList)
      .then((success) => {
        if (success) {
          alert("Changes committed successfully!");
          setAddList([]);
          setDelList([]);
        }
      })
      .catch((err) => {
        console.error("Commit failed", err);
        alert("Commit failed");
      });
  }
  function handleDelete(dishName: string) {
    setData((p) => p.filter((v) => v.name !== dishName));

    setAddList((p) => p.filter((v) => v.name !== dishName));

    setDelList((p) =>
      addList.some((v) => v.name === dishName) ? p : [...p, dishName]
    );
  }

  function addName(name: string, description: string, price: string) {
    if (!name.trim() || !description.trim() || !price.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum)) {
      alert("Price must be a number");
      return;
    }

    if (data.some((dish) => dish.name === name)) {
      alert("A dish with this name already exists");
      return;
    }

    const newDish = { name, description, price: priceNum };

    setData((p) => [...p, newDish]);
    setAddList((p) => [...p, newDish]);

    setDishName("");
    setDishDesc("");
    setDishPrice("");
  }

  function returnMenuItemElement(
    key: number,
    name: string,
    description: string,
    price: string
  ) {
    return (
      <div
        key={key}
        className=" p-2 w-full flex flex-row  justify-between gap-5"
      >
        <div>
          <div className="flex flex-row gap-5">
            <div className="font-semibold">{name}</div>
            <div className="">{"$" + price}</div>
          </div>
          <div className="font-light">{description}</div>
        </div>
        <button
          onClick={() => handleDelete(name)}
          className=" text-white hover:bg-red-700 bg-red-600 outline-0 p-2 px-3"
        >
          <FaTrash />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 w-full h-full">
      <div className="flex text-3xl p-5 flex-row justify-center">
        <div className="font-semibold">Menu Control</div>
      </div>
      <div className="h-70 w-full bg-neutral-200 overflow-auto">
        {data.map((v, i) =>
          returnMenuItemElement(i, v.name, v.description, v.price)
        )}
      </div>
      <div className="flex">
        <div className="flex flex-col">
          <input
            value={dishName}
            onChange={(e) => setDishName(e.target.value)}
            placeholder="New Menu item Name..."
            className="w-150 mt-5 p-1 text-md ml-5 outline-amber-600 bg-neutral-100"
          />
          <input
            value={dishDesc}
            onChange={(e) => setDishDesc(e.target.value)}
            placeholder="New Menu item Description..."
            className="w-150 mt-1 p-1 text-md ml-5 outline-amber-600  bg-neutral-100"
          />
          <input
            value={dishPrice}
            onChange={(e) => setDishPrice(e.target.value)}
            placeholder="New Menu item Price..."
            className="w-150 mt-1 p-1 text-md ml-5 outline-amber-600 bg-neutral-100"
          />
        </div>
        <div className="mt-5 ml-10 ">
          <div className="text-3xl font-semibold">Update Menu</div>
          <button
            onClick={() => addName(dishName, dishDesc, dishPrice)}
            className="bg-amber-600 hover:bg-amber-700 active:bg-amber-500 px-3 py-1 mt-5 text-2xl text-white"
          >
            ADD
          </button>
          <button
            onClick={handleCommit}
            className="bg-green-600 hover:bg-green-700 active:bg-green-500 px-3 py-1 mt-5 ml-5 text-2xl text-white"
          >
            COMMIT
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuAdminPage;

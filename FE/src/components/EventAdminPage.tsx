import { useEffect, useState } from "react";
import { eventUpdateStaff,eventHandler } from "../handlers/eventHandlers";
import { FaTrash } from "react-icons/fa6";

const EventAdminPage = () => {
  const [data, setData] = useState<any[]>([]);
  const [eventName, setEventName] = useState("");
  const [eventTimeslot, setEventTimeslot] = useState("");
  const [eventDesc, setEventDesc] = useState("");
  const [addList, setAddList] = useState<
    { name: string; timeslot: string; description: string }[]
  >([]);
  const [delList, setDelList] = useState<string[]>([]);

  useEffect(() => {
    async function f() {
      const tdata = await eventHandler();
      setData(tdata);
    }
    f();
  }, []);

  function handleCommit() {
    eventUpdateStaff(addList, delList)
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

  function handleDelete(eventName: string) {
    setData((p) => p.filter((v) => v.name !== eventName));

    setAddList((p) => p.filter((v) => v.name !== eventName));

    setDelList((p) =>
      addList.some((v) => v.name === eventName) ? p : [...p, eventName]
    );
  }

  function addEvent(name: string, timeslot: string, description: string) {
    if (!name.trim() || !timeslot.trim() || !description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    if (data.some((ev) => ev.name === name)) {
      alert("An event with this name already exists");
      return;
    }

    const newEvent = { name, timeslot, description };

    setData((p) => [...p, newEvent]);
    setAddList((p) => [...p, newEvent]);

    setEventName("");
    setEventTimeslot("");
    setEventDesc("");
  }

  function returnEventElement(
    key: number,
    name: string,
    timeslot: string,
    description: string
  ) {
    return (
      <div
        key={key}
        className="p-2 w-full flex flex-row justify-between gap-5"
      >
        <div>
          <div className="flex flex-row gap-5">
            <div className="font-semibold">{name}</div>
            <div className="italic">{timeslot}</div>
          </div>
          <div className="font-light">{description}</div>
        </div>
        <button
          onClick={() => handleDelete(name)}
          className="text-white hover:bg-red-700 bg-red-600 outline-0 p-2 px-3"
        >
          <FaTrash />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 w-full h-full">
      <div className="flex text-3xl p-5 flex-row justify-center">
        <div className="font-semibold">Event Control</div>
      </div>
      <div className="h-70 w-full bg-neutral-200 overflow-auto">
        {data.map((v, i) =>
          returnEventElement(i, v.name, v.timeslot, v.description)
        )}
      </div>
      <div className="flex">
        <div className="flex flex-col">
          <input
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            placeholder="New Event Name..."
            className="w-150 mt-5 p-1 text-md ml-5 outline-amber-600 bg-neutral-100"
          />
          <input
            value={eventTimeslot}
            onChange={(e) => setEventTimeslot(e.target.value)}
            placeholder="New Event Timeslot..."
            className="w-150 mt-1 p-1 text-md ml-5 outline-amber-600 bg-neutral-100"
          />
          <input
            value={eventDesc}
            onChange={(e) => setEventDesc(e.target.value)}
            placeholder="New Event Description..."
            className="w-150 mt-1 p-1 text-md ml-5 outline-amber-600 bg-neutral-100"
          />
        </div>
        <div className="mt-5 ml-10">
          <div className="text-3xl font-semibold">Update Events</div>
          <button
            onClick={() => addEvent(eventName, eventTimeslot, eventDesc)}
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

export default EventAdminPage;

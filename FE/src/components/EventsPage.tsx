import { useEffect, useState } from "react";
import {eventHandler} from "../handlers/eventHandlers";
const EventsPage = () => {
  const [eventList, setEventList] = useState<any[]>([]);

  useEffect(() => {
    async function fetchEvents() {
      const data = await eventHandler(); // fetched from api
      setEventList(data);
    }
    fetchEvents();
    console.log(eventList);
    
  }, []);

  function eventCard(
    key: number,
    {
      name,
      timeslot,
      description,
    }: { name: string; timeslot: string; description: string }
  ) {
    return (
      <div
        id={key.toString()}
        className=" h-fit p-3 rounded-2xl hover:p-4 hover:bg-amber-500 text-wrap w-100 sm:w-150 justify-end bg-gradient-to-b from-amber-600 to bg-amber-700"
      >
        <h2 className="flex justify-end m-5 mb-0 shadow-2xl text-3xl  font-bold  text-white">
          {name}
        </h2>
        <h4 className="flex justify-end mx-5 mb-0  text-md  text-neutral-200">
          {timeslot}
        </h4>
        <div className="flex justify-center text-white">{description}</div>
      </div>
    );
  }
  return (
    <div className=" pt-17  mt-15 cursor-default w-screen h-fit gap-3 sm:gap-5 flex flex-col justify-center items-center">
      {eventList.map((value: any, index: number) => eventCard(index, value))}
    </div>
  );
};

export default EventsPage;

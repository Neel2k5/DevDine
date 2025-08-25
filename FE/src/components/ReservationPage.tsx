const mockTablesLeft = 7;

const ReservationPage = () => {
  const tablesLeft = mockTablesLeft; //fetch from api call

  return (
    <div className=" pt-17  w-screen cursor-default flex flex-col items-center justify-center">
      <div className=" flex flex-row mt-26 sm:mt-10">
        <div className="pr-1 font-weight-400 text-3xl">
          Need a Table pre-booked?
        </div>
      </div>
      <div className=" font-bold text-2xl sm:text-5xl text-amber-600 italic mb-10">
        We Got You Covered!
      </div>
      <div className="h-80 w-100 shadow-2xl z-50 outline-amber-600 outline-4 flex flex-col items-center justify-center rounded-2xl">
        <div className="text-xl font-semibold">Tables left:</div>
        <div className="text-3xl font-bold text-amber-600">
          <div>{tablesLeft}</div>
        </div>
        <div className="text-amber-600">Enter your details, and we will contact you shortly!</div>
        <input
          className="m-5 mb-1 outline-0 rounded-t-md w-90 py-2 px-5 bg-neutral-300"
          placeholder="name..."
        ></input>
        <input
          className="mx-5 mb-1 outline-0 w-90 py-2 px-5 bg-neutral-300"
          placeholder="email or phone number..."
        ></input>
        <input
          className="mx-5 outline-0  w-90 py-2 px-5 bg-neutral-300"
          placeholder="table for how many?..."
        ></input>
        <button className="p-3 mt-1 text-white hover:bg-amber-900 active:bg-amber-400 font-semibold bg-amber-600 w-90 rounded-b-md">
          Book A Reservation
        </button>
      </div>
    </div>
  );
};

export default ReservationPage;

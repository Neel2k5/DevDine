import Carousel from "./Carousel";

const DefaultPage = () => {
  return (
    <div className="pt-17 w-screen cursor-default flex flex-col justify-center items-center">
      <div className=" flex flex-row mt-26 sm:mt-10">
        <div className="pr-1 font-weight-400 text-4xl">Welcome to DevDine</div>
      </div>
      <div className="font-bold text-2xl sm:text-5xl text-amber-600 italic mb-10">
        We Deliver Elegance to tastebuds
      </div>
      {/* carousel */}
      <Carousel/>
    </div>
  );
};

export default DefaultPage;

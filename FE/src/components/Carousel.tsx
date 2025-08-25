import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import food1 from "/food1.webp";
import food2 from "/food2.jpg";
import food3 from "/food3.png";
import { useState } from "react";
const Carousel = () => {
  const images = [food1, food2, food3];
  const [imageSelection, setImageSelection] = useState(0);

  const handleIncDec = (mode: number) => {
    setImageSelection((prevIndex) => {

      if(mode==1){
        prevIndex=(prevIndex+1>images.length-1)?0:prevIndex+1;
      }else{
        prevIndex=(prevIndex-1<0)?images.length-1:prevIndex-1;
      }
      return prevIndex;
    });
  };

  return (
    <div className="relative h-80 w-100 sm:w-250 overflow-clip rounded-md">
      <img className="h-full w-full object-cover" src={images[imageSelection]}></img>
      <button
        onClick={() => handleIncDec(1)}
        className="bg-amber-500 outline-0 p-4 rounded-3xl hover:bg-amber-600 absolute z-50 top-1/2 right-1 text-white"
      >
        <FaArrowRight />
      </button>
      <button
        onClick={() => handleIncDec(0)}
        className="bg-amber-500 p-4 outline-0 hover:bg-amber-600 rounded-3xl absolute z-50 top-1/2 left-1 text-white"
      >
        <FaArrowLeft />
      </button>
    </div>
  );
};

export default Carousel;

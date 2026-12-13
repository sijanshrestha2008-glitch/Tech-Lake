import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const ImageComponent = ({ data }) => {
  return (
    <div className="w-full lg:flex-1">
      
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">

        <Carousel
          showThumbs={data.image.length > 1}
          showStatus={false}
          showIndicators={data.image.length > 1}
          infiniteLoop={data.image.length > 1}
          autoPlay={false}
          swipeable
          emulateTouch
          thumbWidth={70}
          selectedItem={0}
        >
          {data.image.map((itemImage, index) => (
            <div
              key={index}
              className="flex h-80 items-center justify-center bg-slate-50 md:h-420px"
            >
              <img
                src={itemImage}
                alt={`${data.productName} ${index + 1}`}
                className="h-full w-full object-contain p-6"
              />
            </div>
          ))}
        </Carousel>

      </div>

    </div>
  );
};

export default ImageComponent;
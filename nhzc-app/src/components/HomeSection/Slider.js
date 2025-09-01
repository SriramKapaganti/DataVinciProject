import React from "react";
import Slider from "react-slick";
import "./index.css";

const ImageSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  return (
    <div style={{ width: "80%", margin: "auto" }} className="Slider">
      <Slider {...settings}>
        <div>
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756633497/ManukaColorBottle_aixxsv.jpg"
            alt="slide1"
            className="Main-Slide"
          />
        </div>
      </Slider>
    </div>
  );
};

export default ImageSlider;

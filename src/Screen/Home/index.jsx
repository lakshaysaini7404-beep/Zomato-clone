import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { PersonCard } from "../../Component/Card";
import { FoodSlider } from "../../Component/Slider";
import { slider } from "../../Data/data";
import { Container } from "react-bootstrap";

export function Home() {
  const slides = [];

  for (let i = 0; i < slider.length; i += 6) {
    slides.push(slider.slice(i, i + 6));
  }
// const slides = slider.reduce((acc, item, index) => {
//   if (index % 6 === 0) {
//     acc.push(slider.slice(index, index + 6));
//   }
//   return acc;
// }, []);

  return (
    <Container> <h3>Inspiration for your first order</h3><br />
    <Swiper
      modules={[Navigation]}
      navigation
      slidesPerView={1}
      spaceBetween={20}
      
    >
       
      {slides.map((group, index) => (
        <SwiperSlide key={index} >
            {console.log(group)}
          <FoodSlider items={group} />
        </SwiperSlide>
      ))}
    </Swiper>
    <br />
    <h3>Yamuna Nagar, Haryana, India Restaurants</h3>
    <br />
    <PersonCard/>
    </Container>
  );
}
// import { Swiper,SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import { Col, Container, Row } from "react-bootstrap";
// import { Carousel } from "react-bootstrap";
// import { FoodSlider } from "../../Component/Slider";
// import { slider } from "../../Data/data";

// export function Home() {
//   return (
//     <>
//     <Swiper>
//         <Carousel>
//   <SwiperSlide></SwiperSlide>
//   <SwiperSlide></SwiperSlide>
  
// </Swiper>
//         {/* <FoodSlider/> */}
//     </>
//   );
// }
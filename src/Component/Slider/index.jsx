import { Row, Col } from "react-bootstrap";
export function FoodSlider({ items }) {
  return (
    <Row className="justify-content-center">
      {items.map((item) => (
        <Col key={item.id} xs={6} md={2} className="text-center">
          <img
            src={item.image}
            alt={item.title}
            className="img-fluid rounded-circle"
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
            }}
          />
          <h6 className="mt-2">{item.title}</h6>
        </Col>
      ))}
    </Row>
  );
}
//  import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import { slider } from "../../Data/data";
// import "../../CSS/swiper.css";
// import "swiper/css/navigation";
// import { Carousel } from "react-bootstrap";
// export function FoodSlider() {
//   return (
//     // <SwiperSlide style={{ width: "110px" }}>
//     //   <div className="category-card">
//     //     <img src={image} alt={name} />
//     //     <p>{name}</p>
//     //   </div>
//     // </SwiperSlide>
//     <>
//     <Carousel >
//         {slider.map((item) => (
//             item.key>6:(<SwiperSlide> 
//       <Carousel.Item key={item.id}>
//         <img src={item.image} alt={item.title} width="50px" height="50"/>
//         <Carousel.Caption>
//           <h3>
//            {item.title}
//           </h3>
//         </Carousel.Caption>
//       </Carousel.Item>
//      </SwiperSlide>):

//       </Carousel>
//          ))}
// </>
//   );
// }
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import list from "../assets/List.json";
import { Book } from "./Book";
import { Pagination } from "swiper/modules";

export const Freebook = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const freebooks = list.filter((book) => book.category === "Free");
    setBooks(freebooks);
    setLoading(false);
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }
  return (
    <>
      <h1 className="text-3xl font-bold text-center my-10">Free Books</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus non repellendus,<br/> ut totam labore obcaecati velit sit laudantium natus omnis delectus odio doloremque ipsum assumenda ratione optio consequuntur!<br/> Nobis, ducimus!</p>
      <div className="mt-10 px-6">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination]}
          className="mySwiper"
        >
          {books.map((book) => (
            <SwiperSlide key={book.id}>
              <Book data={book} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

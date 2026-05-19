import Card from "../MovieCard/Card";
import styles from "./SlideShow.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

function SlideShow({ title, movies }) {
  return (
    <div>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.row}>
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          spaceBetween={20}
          slidesPerView={5.4}
          breakpoints={{
            320: { slidesPerView: 2.8 },
            768: { slidesPerView: 3.8 },
            1024: { slidesPerView: 5.8 },
          }}
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <Card movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideShow;

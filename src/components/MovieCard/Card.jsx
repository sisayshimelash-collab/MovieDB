import styles from "./Card.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function Card({ movie }) {
  // console.log(movie)
  let genres = ["Adventure", "Action", "Thriller"];
  return (
    <div className={styles.cardWrapper}>
      {/* Poster Image */}
      <img
        className={styles.poster}
        src={`${IMAGE_BASE}${movie?.poster_path}`}
        alt=""
      />

      {/* Hover Card */}
      <div className={styles.hoverCard}>
        {/* Image */}
        <img
          className={styles.hoverImage}
          src={`${IMAGE_BASE}${movie?.poster_path}`}
          alt=""
        />

        {/* Badge */}
        <div className={styles.badge}>Recently added</div>

        {/* Button Row */}
        <div className={styles.buttonRow}>
          <FaCirclePlay className={styles.leftButton} color="white" size={28} />
          <BsPlusCircle className={styles.leftButton} color="white" size={28} />
          <GoCheckCircleFill
            className={styles.leftButton}
            color="white"
            size={28}
          />
          <IoIosArrowDropdownCircle
            className={styles.rightButton}
            color="white"
            size={32}
          />
        </div>

        {/* Metadata */}
        <div className={styles.metaRow}>
          <span>{movie?.quality}</span>
          <span>{movie?.category}</span>
          <span>{movie?.matureRating}</span>
        </div>

        {/* Genres */}
        <div className={styles.genre}>
          {genres.map((gen, index) => {
            return (
              <span key={index}>
                {gen}
                {index < genres.length - 1 && (
                  <span className={styles.dot}>•</span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Card;

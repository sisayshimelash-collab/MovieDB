import styles from "./Banner.module.css";
import BannerLogo from "../../assets/image/logo.png";
import { Play, Info } from "lucide-react";
import { useEffect, useState } from "react";
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/requestURL";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
  const [banner, setBanner] = useState([]);

  useEffect(() => {
    async function fetchBanner() {
      const bannerRequest = await movieInstance.get(
        requests.fetchNetflixOriginals,
      );

      setBanner(
        bannerRequest.data.results[
          Math.floor(Math.random() * bannerRequest.data.results.length)
        ],
      );
    }

    fetchBanner();
  }, []);

  console.log(banner)
  return (
    <div
      className={styles.banner}
      style={{
        backgroundImage: `url(${BANNER_BASE}${banner.backdrop_path})`,
      }}
    >
      <div className={styles.content}>
        {/* netflix logo */}
        <img src={BannerLogo} className={styles.logoImage} />

        {/* title */}
        <h1 className={styles.title}>{banner.name}</h1>

        {/* Description */}
        <h2 className={styles.description}>{banner.overview}</h2>

        {/* buttons */}
        <div className={styles.buttonContainer}>
          <button>
            <Play size={28} />
            Play
          </button>
          <button>
            <Info size={28} />
            My List
          </button>
        </div>
      </div>

      {/* fading */}
      <div className={styles.bottomFade}></div>
    </div>
  );
}

export default Banner;

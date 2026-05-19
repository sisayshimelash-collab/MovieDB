import { useEffect, useState } from "react";
import SlideShow from "../Slide/SlideShow";
import styles from "./RowDisplayer.module.css";
import { movieInstance } from "../../Utility/MovieInstance";
import movieRequest from "../../Utility/requestURL";
// import { movies } from "../../Data";

function RowDisplayer() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  const fetchMovies = async () => {
    const [
      trendingRes,
      netflixOriginalsRes,
      topRatedRes,
      actionRes,
      comedyRes,
      horrorRes,
      romanceRes,
      documentariesRes,
    ] = await Promise.all([
      movieInstance.get(movieRequest.fetchTrending),
      movieInstance.get(movieRequest.fetchNetflixOriginals),
      movieInstance.get(movieRequest.fetchTopRatedMovies),
      movieInstance.get(movieRequest.fetchActionMovies),
      movieInstance.get(movieRequest.fetchComedyMovies),
      movieInstance.get(movieRequest.fetchHorrorMovies),
      movieInstance.get(movieRequest.fetchRomanceMovies),
      movieInstance.get(movieRequest.fetchDocumentaries),
    ]);
    setMovies({
      trending: trendingRes.data.results,
      netflixOriginals: netflixOriginalsRes.data.results,
      topRated: topRatedRes.data.results,
      action: actionRes.data.results,
      comedy: comedyRes.data.results,
      horror: horrorRes.data.results,
      romance: romanceRes.data.results,
      documentaries: documentariesRes.data.results,
    });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMovies();
  }, []);

  return (
    <div className={styles.mainWrapper}>
      <SlideShow title="Trending Movies" movies={movies.trending} />
      <SlideShow title="Netflix Originals" movies={movies.netflixOriginals} />
      <SlideShow title="Top Rated" movies={movies.topRated} />
      <SlideShow title="Action" movies={movies.action} />
      <SlideShow title="Comedy" movies={movies.comedy} />
      <SlideShow title="Horror" movies={movies.horror} />
      <SlideShow title="Romance" movies={movies.romance} />
      <SlideShow title="Documentaries" movies={movies.documentaries} />
    </div>
  );
}

export default RowDisplayer;

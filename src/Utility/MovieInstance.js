import axios from "axios";

const movieInstance = axios.create({ baseURL: "https://api.themoviedb.org/3" });

export {movieInstance};

//https://api.themoviedb.org/3/discover/movie?api_key=f2ae7c71f9e61b33343c237ebcb9731c

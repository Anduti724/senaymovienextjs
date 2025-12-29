export const movieCategoryToEndpoint: Record<string, string> = {
  All: "/movie/popular",
  Action: "/discover/movie?with_genres=28",
  Drama: "/discover/movie?with_genres=18",
  Comedy: "/discover/movie?with_genres=35",
  Thriller: "/discover/movie?with_genres=53",
  Documentary: "/discover/movie?with_genres=99",
};

export const seriesCategoryToEndpoint: Record<string, string> = {
  All: "/tv/popular",
  Drama: "/discover/tv?with_genres=18",
  Comedy: "/discover/tv?with_genres=35",
  "Sci-Fi": "/discover/tv?with_genres=10765",
  Documentary: "/discover/tv?with_genres=99",
};

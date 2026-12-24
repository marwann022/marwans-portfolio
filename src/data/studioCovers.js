export const studioCovers = {
  vactives: '/covers/vactives.jpg',
  goldera: '/covers/goldera.jpg',
  smartmeet: '/covers/smartmeet.jpg',
  wecare: '/covers/wecare.jpg',
  hmz: '/covers/hmz.jpg',
  franchise212: '/covers/franchise212-studio.jpg',
  imdb: '/covers/imdb.jpg',
};

export function getStudioCover(id) {
  return Object.hasOwn(studioCovers, id) ? studioCovers[id] : null;
}

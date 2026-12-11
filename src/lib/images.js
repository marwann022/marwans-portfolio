import manifest from '@/data/imageManifest.json';

// Every screenshot goes through the generated derivatives in /opt.
// The manifest carries the real pixel dimensions so frames reserve space before the file lands.
export function shot(image, { sizes = '(max-width: 767px) 92vw, 45vw' } = {}) {
  const entry = manifest[image];
  if (!entry) return { src: image, srcset: undefined, width: undefined, height: undefined, ratio: undefined, sizes };
  const large = entry['1600'] || entry['800'];
  const small = entry['800'] || large;
  const srcset = large === small ? `${small} 800w` : `${small} 800w, ${large} ${entry.width <= 1600 ? entry.width : 1600}w`;
  return {
    src: large,
    srcset,
    sizes,
    width: entry.width,
    height: entry.height,
    ratio: entry.width && entry.height ? `${entry.width} / ${entry.height}` : undefined
  };
}

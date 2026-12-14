// If the visitor has asked their device to reduce motion, videos don't play by
// themselves: they wait for the play button. Everyone else gets autoplay as before.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
if (reduce.matches) {
  document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((v) => {
    v.removeAttribute('autoplay');
    v.pause();
    v.currentTime = 0;
  });
}

/* Picks ONE video file for the screen width (phone / tablet / desktop) and sets it once. */
(function () {
  var frame = document.querySelector('.video-ad .video-frame');
  if (!frame) return;
  var video = frame.querySelector('video');
  var btn = frame.querySelector('.video-sound');
  var base = frame.getAttribute('data-base') || 'assets/video/';
  var mq = window.matchMedia;
  var variant = 'desktop';
  if (mq && mq('(max-width: 600px)').matches) variant = 'phone';
  else if (mq && mq('(max-width: 1024px)').matches) variant = 'tablet';
  frame.setAttribute('data-variant', variant);
  video.setAttribute('poster', base + 'mdn-ad-' + variant + '-poster.jpg?v=20261216f');
  video.setAttribute('src', base + 'mdn-ad-' + variant + '.mp4?v=20261216f');
  video.setAttribute('data-loaded-variant', variant);

  var reduce = mq && mq('(prefers-reduced-motion: reduce)').matches;
  var on = btn.getAttribute('data-on'), off = btn.getAttribute('data-off');
  function label() { btn.textContent = video.muted ? on : off; btn.setAttribute('aria-pressed', video.muted ? 'false' : 'true'); }
  label();
  btn.addEventListener('click', function () {
    video.muted = !video.muted;
    if (!video.muted && video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    label();
  });
  video.addEventListener('volumechange', label);
  if (!reduce) {
    video.autoplay = true;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }
})();

/* New veils are two separately generated transparent panels (left + right),
   so the opening can start closed and part like a real veil. */
const veils = {
  home:       { left: 'veil-home-left.webp',       right: 'veil-home-right.webp' },
  fellowship: { left: 'veil-fellowship-left.webp', right: 'veil-fellowship-right.webp' },
  media:      { left: 'veil-media-left.webp',      right: 'veil-media-right.webp' }
};

export function veilSources(theme) {
  return ['left', 'right'].map(side => 'assets/' + veils[theme][side]);
}
export function veilSource(theme) {
  return veilSources(theme)[0];
}
export function veilPanels(theme, instance) {
  return ['left', 'right'].map(side =>
    `<img class="veil-panel veil-panel-${side}" src="assets/${veils[theme][side]}" alt="" aria-hidden="true" draggable="false">`
  ).join('');
}

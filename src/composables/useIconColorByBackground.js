import { ref, onMounted, onUnmounted } from 'vue';

/**
 * Composable to determine icon color based on page background color
 * @returns {import('vue').Ref<string>} Icon color ('black' or 'white')
 */
export function useIconColorByBackground() {
  const iconColor = ref('black');

  const calculateBrightness = () => {
    const bg = getComputedStyle(document.body).backgroundColor;
    const rgb = bg.match(/\d+/g)?.map(Number);

    if (!rgb || rgb.length < 3) return;

    const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
    iconColor.value = brightness > 125 ? 'black' : 'white';
  };

  onMounted(() => {
    calculateBrightness();
    window.addEventListener('resize', calculateBrightness);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', calculateBrightness);
  });

  return iconColor;
}

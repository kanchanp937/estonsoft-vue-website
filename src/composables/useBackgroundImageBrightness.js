import { ref, watchEffect } from 'vue';

/**
 * Composable to determine icon color based on background image brightness
 * @param {import('vue').Ref<string>} imageSrc - Reactive reference to the image source
 * @returns {import('vue').Ref<string>} Icon color ('black' or 'white')
 */
export function useBackgroundImageBrightness(imageSrc) {
  const iconColor = ref('black');

  watchEffect(() => {
    if (!imageSrc.value) return;

    const img = new Image();
    img.src = imageSrc.value;
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, 1, 1);

      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;

      iconColor.value = brightness > 125 ? 'black' : 'white';
    };
  });

  return iconColor;
}

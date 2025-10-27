// src/utils/loadIcons.js
export const loadSvgIcons = () => {
  // Adjust glob to match the actual folder name and return image srcs
  const modules = import.meta.glob('../assets/icon/*.svg', { eager: true });

  const icons = Object.entries(modules).map(([path, module]) => {
    const name = path
      .split('/')
      .pop()
      .replace('.svg', '')
      .replace(/[^a-zA-Z0-9]/g, '');

    return {
      name,
      // module.default is the resolved URL for the asset when using Vite
      src: module.default,
    };
  });

  return icons;
};

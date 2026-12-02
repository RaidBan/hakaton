const EchoAssets = (() => {
  const images = new Map();

  function image(path) {
    if (!images.has(path)) {
      const request = new Promise((resolve, reject) => {
        const bitmap = new Image();
        function finish(error) {
          clearTimeout(timer);
          bitmap.onload = bitmap.onerror = null;
          if (error) reject(error);
          else resolve(bitmap);
        }
        const timer = setTimeout(() => finish(new Error(`Превышено время загрузки ${path}`)), 30000);
        bitmap.onload = async () => {
          try {
            if (bitmap.decode) await bitmap.decode();
            finish();
          } catch (error) {
            finish(error);
          }
        };
        bitmap.onerror = () => finish(new Error(`Не удалось загрузить ${path}`));
        bitmap.src = path;
      }).catch(error => {
        images.delete(path);
        throw error;
      });
      images.set(path, request);
    }
    return images.get(path);
  }

  return { image, discard: path => images.delete(path) };
})();

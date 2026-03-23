export function removeCheckerboard(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i+1];
        const b = data[i+2];
        const a = data[i+3];
        
        if (a === 0) continue;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        
        const isGrey = Math.abs(r - 204) < 18 && Math.abs(g - 204) < 18 && Math.abs(b - 204) < 18;
        const isWhite = r > 240 && g > 240 && b > 240;
        
        if ((isWhite || isGrey) && max - min < 15) {
           data[i+3] = 0; // Make transparent
        }
      }
      
      ctx.putImageData(imgData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(url); // fallback
  });
}

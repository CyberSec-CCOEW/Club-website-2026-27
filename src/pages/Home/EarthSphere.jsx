import { useEffect, useRef } from 'react';
import earthTexture from './assets/blue-marble.png';
import { activeRouteAt, cities, lastRouteTime, routeDrawTime, routes, routeStartTime } from './earthNetwork.js';

const size = 384;
const center = size / 2;
const radius = center - 3;
const degrees = Math.PI / 180;
const tilt = 12 * degrees;
const sinTilt = Math.sin(tilt);
const cosTilt = Math.cos(tilt);
let texturePromise;

function loadTexture() {
  if (!texturePromise) {
    // NASA/Goddard Space Flight Center Scientific Visualization Studio.
    // Blue Marble data: Reto Stöckli (NASA/GSFC) and NASA Earth Observatory.
    // https://svs.gsfc.nasa.gov/2915/
    const image = new Image();
    image.src = earthTexture;
    texturePromise = image.decode().then(() => {
      const buffer = document.createElement('canvas');
      buffer.width = image.naturalWidth;
      buffer.height = image.naturalHeight;
      const context = buffer.getContext('2d', { willReadFrequently: true });
      if (!context) return null;
      context.drawImage(image, 0, 0);
      return {
        width: buffer.width,
        height: buffer.height,
        pixels: context.getImageData(0, 0, buffer.width, buffer.height).data,
      };
    }).catch(() => null);
  }
  return texturePromise;
}

function mapSphere(width, height) {
  const longitude = new Float32Array(size * size);
  const textureRow = new Int32Array(size * size).fill(-1);
  const illumination = new Float32Array(size * size);
  const atmosphere = new Float32Array(size * size);

  for (let row = 0; row < size; row++) {
    const y = (center - row) / radius;
    for (let column = 0; column < size; column++) {
      const x = (column - center) / radius;
      const distance = x * x + y * y;
      if (distance >= 1) continue;
      const z = Math.sqrt(1 - distance);
      const index = row * size + column;
      const latitude = Math.asin(y * cosTilt + z * sinTilt);
      longitude[index] = (Math.atan2(x, z * cosTilt - y * sinTilt) / (Math.PI * 2) + .5) * width;
      textureRow[index] = Math.min(height - 1, Math.floor((.5 - latitude / Math.PI) * height)) * width;
      const light = Math.max(0, -.46 * x + .5 * y + .73 * z);
      illumination[index] = .32 + light * .82;
      atmosphere[index] = (1 - z) ** 3 * (.25 + light * .75);
    }
  }
  return { longitude, textureRow, illumination, atmosphere };
}

function project([latitude, longitude], viewLongitude) {
  const lat = latitude * degrees;
  const lng = (longitude - viewLongitude) * degrees;
  const horizontal = Math.cos(lat) * Math.cos(lng);
  const up = Math.sin(lat) * cosTilt - horizontal * sinTilt;
  return {
    x: center + radius * Math.cos(lat) * Math.sin(lng),
    y: center - radius * up,
    z: Math.sin(lat) * sinTilt + horizontal * cosTilt,
  };
}

function drawNetwork(context, rotation, elapsed, labels) {
  const nodes = cities.map(city => project(city.coordinates, rotation));
  const currentRoute = activeRouteAt(elapsed);
  const activeCity = routes[currentRoute]?.[1];
  const litNodes = new Set();
  context.lineWidth = 1.35;
  context.shadowColor = '#69dfff';
  context.shadowBlur = 7;
  routes.forEach(([from, to], index) => {
    const progress = Math.min(1, (elapsed - routeStartTime(index)) / routeDrawTime);
    if (progress <= 0) return;
    litNodes.add(from);
    if (progress >= .72) litNodes.add(to);
    const a = nodes[from];
    const b = nodes[to];
    if (a.z < .04 || b.z < .04) return;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    const bend = Math.min(.2, 30 / (length || 1));
    const cx = (a.x + b.x) / 2 + dy * bend;
    const cy = (a.y + b.y) / 2 - dx * bend;
    // Split the quadratic curve so each connection draws towards its destination.
    const ux = a.x + (cx - a.x) * progress;
    const uy = a.y + (cy - a.y) * progress;
    const vx = cx + (b.x - cx) * progress;
    const vy = cy + (b.y - cy) * progress;
    const endX = ux + (vx - ux) * progress;
    const endY = uy + (vy - uy) * progress;
    context.strokeStyle = index === currentRoute ? '#b8f8ff' : index % 3 === 2 ? '#b49cf78a' : '#87bde391';
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.quadraticCurveTo(ux, uy, endX, endY);
    context.stroke();
    if (progress < 1) {
      context.beginPath();
      context.fillStyle = '#e3fbff';
      context.arc(endX, endY, 2.2, 0, Math.PI * 2);
      context.fill();
    }
  });

  for (const index of litNodes) {
    const { x, y, z } = nodes[index];
    if (z < .06) continue;
    const active = index === activeCity;
    context.fillStyle = active ? '#edfdff' : '#a8d8f8';
    context.beginPath();
    context.arc(x, y, active ? 3 : 2, 0, Math.PI * 2);
    context.fill();
    if (active) {
      context.strokeStyle = '#8ceeffb0';
      context.beginPath();
      context.arc(x, y, 6, 0, Math.PI * 2);
      context.stroke();
    }
  }
  context.shadowBlur = 0;
  if (labels) {
    const occupied = [];
    for (const index of [activeCity, ...litNodes].filter((city, i) => city !== undefined && (i === 0 || city !== activeCity))) {
      if (!litNodes.has(index)) continue;
      const { x, y, z } = nodes[index];
      if (z < .16) continue;
      const active = index === activeCity;
      const name = cities[index].name;
      context.font = active ? 'bold 12px monospace' : '10px monospace';
      const width = context.measureText(name).width;
      const left = Math.max(5, Math.min(size - width - 5, x > center ? x - width - 9 : x + 9));
      const line = [-8, 16, -22].map(offset => y + offset).find(top =>
        top > 14 && top < size - 5 && occupied.every(mark =>
          Math.abs(top - mark.top) > 13 || left + width + 5 < mark.left || left > mark.right + 5,
        ),
      );
      if (line === undefined) continue;
      occupied.push({ top: line, left, right: left + width });
      context.textAlign = 'left';
      context.lineWidth = 3;
      context.strokeStyle = '#061328';
      context.fillStyle = active ? '#d5fbff' : '#a4cdea';
      context.strokeText(name, left, line);
      context.fillText(name, left, line);
    }
  }
}

export default function EarthSphere({ startedAt, still, onReady }) {
  const canvas = useRef(null);

  useEffect(() => {
    let frame = 0;
    let disposed = false;
    const target = canvas.current;
    const context = target.getContext('2d');
    if (!context) return;

    loadTexture().then(texture => {
      if (!texture || disposed || (!still && startedAt === null)) return;
      const { width, height, pixels } = texture;
      const map = mapSphere(width, height);
      const image = context.createImageData(size, size);
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let last = -Infinity;

      function draw(now) {
        const elapsed = still || motion.matches ? lastRouteTime : Math.max(0, now - startedAt);
        if (now - last >= 38) {
          const rotation = 5 + elapsed * .0044;
          const offset = rotation / 360 * width;
          const output = image.data;
          for (let i = 0; i < map.textureRow.length; i++) {
            if (map.textureRow[i] < 0) continue;
            const sample = (map.textureRow[i] + Math.floor((map.longitude[i] + offset) % width)) * 4;
            const luminance = pixels[sample] * .25 + pixels[sample + 1] * .45 + pixels[sample + 2] * .3;
            const light = map.illumination[i];
            const rim = map.atmosphere[i];
            const pixel = i * 4;
            output[pixel] = (pixels[sample] * .56 + luminance * .24) * light + 20 * rim;
            output[pixel + 1] = (pixels[sample + 1] * .62 + luminance * .38) * light + 76 * rim;
            output[pixel + 2] = (pixels[sample + 2] * .68 + luminance * .52 + 22) * light + 120 * rim;
            output[pixel + 3] = 255;
          }
          context.putImageData(image, 0, 0);
          drawNetwork(context, rotation, elapsed, !still);
          if (last === -Infinity) onReady(true);
          last = now;
        }
        if (!still && !motion.matches) frame = requestAnimationFrame(draw);
      }

      frame = requestAnimationFrame(draw);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
    };
  }, [startedAt, still, onReady]);

  return <canvas className="vault-earth-canvas" ref={canvas} width={size} height={size} />;
}

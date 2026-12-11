export const cities = [
  { name: 'London', coordinates: [51.5, -.1] },
  { name: 'São Paulo', coordinates: [-23.6, -46.6] },
  { name: 'Lagos', coordinates: [6.5, 3.4] },
  { name: 'Johannesburg', coordinates: [-26.2, 28] },
  { name: 'Nairobi', coordinates: [-1.3, 36.8] },
  { name: 'Dubai', coordinates: [25.2, 55.3] },
  { name: 'Mumbai', coordinates: [19.1, 72.9] },
  { name: 'Delhi', coordinates: [28.6, 77.2] },
  { name: 'Singapore', coordinates: [1.35, 103.8] },
];

export const routes = [[0, 1], [0, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8]];
export const routeDrawTime = 520;
export const lastRouteTime = routeStartTime(routes.length - 1) + routeDrawTime;

export function routeStartTime(index) {
  return 2650 + index * 690;
}

export function activeRouteAt(elapsed) {
  return routes.findLastIndex((_, index) => elapsed >= routeStartTime(index));
}

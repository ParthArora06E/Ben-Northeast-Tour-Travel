const shimmerSvg = `
<svg width="40" height="50" xmlns="http://www.w3.org/2000/svg">
  <rect width="40" height="50" fill="#E7E3DB"/>
  <rect width="40" height="50" fill="#0E1726" fill-opacity="0.06"/>
</svg>`;

export const BLUR_DATA_URL = `data:image/svg+xml;base64,${
  typeof Buffer !== 'undefined'
    ? Buffer.from(shimmerSvg).toString('base64')
    : btoa(shimmerSvg)
}`;

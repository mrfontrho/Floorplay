import { L, O, P, R, lin, picture } from './kit';
import { FLOOR } from './tokens';

// Cached strips keep the flower clusters and light falloff out of the frame loop.
export function climbingRose(seed: number) {
  return picture(20, FLOOR, () => {
    let s = L('M13 0Q3 14 12 31T10 68', '#475632', 1.8);
    for (let i = 0; i < 11; i++) {
      const y = i * 6 + 2, x = 10 + Math.sin(i + seed) * 3;
      const d = i % 2 ? 1 : -1;
      s += P(`M${x} ${y}q${7*d} -3 ${7*d} 6q${-6*d} 0 ${-7*d} -6`, ['#456532','#85A735','#295937'][i % 3]);
      if ((i + seed) % 4 === 1 || i === seed) {
        s += O(x, y + 2, 3.5, '#B62753') + O(x - 2, y, 2.6, '#FF4871') +
          O(x + 2, y, 2.1, '#FF8D94') + O(x, y + 1, 1, '#FFE390');
      }
    }
    return s;
  });
}

export function beam(w: number, night: boolean) {
  return picture(w, 12, () => {
    if (night) return R(0, 3, w, 6, '#28162E') +
      R(0, 0, w, 6, lin('#FF1688', '#FF1688', true, 0, 0.65)) +
      R(0, 6, w, 6, lin('#FF1688', '#FF1688', true, 0.65, 0)) +
      R(0, 5, w, 1.2, '#FF90BA') + R(0, 8, w, 0.9, '#BB327D');
    let s = R(0, 3, w, 6, lin('#F29257', '#8D3822')) + R(0, 3, w, 1, '#FFD290') +
      R(0, 9, w, 3, lin('#462029', '#462029', true, 0.38, 0));
    for (let x = 2; x < w; x += 51) {
      s += P(`M${x} 5q18 2 44 0q-23 4 -44 0`, '#9D4429', { opacity: 0.48 }) +
        R(x, 4, 1, 4, '#994229') + O(x + 3, 5.6, 0.85, '#FFBF74');
    }
    return s;
  });
}

export function umbrella(pink: boolean) {
  return picture(26, 23, () =>
    L('M16 5V19q0 4 -3 1', '#EFC893', 1.2) +
    P('M0 10Q2 0 13 0T26 10Q22 7 18 10Q13 7 8 10Q4 7 0 10', pink ? '#F22287' : '#07A9BD') +
    P('M8 10Q9 1 13 0Q17 2 18 10Q13 7 8 10', pink ? '#FF87BC' : '#62F6FF') +
    L('M2 7Q11 -5 24 6', '#FFEBFC', 0.9));
}

// Ripples stay anchored in world space while the camera follows the tower.
export function pavement(c: CanvasRenderingContext2D, w: number, night: number, time: number) {
  c.save();
  if (night > 0) {
    c.globalCompositeOperation = 'lighter';
    for (const [i, color] of ['#FA197B', '#05C9F8', '#FF9028', '#FF368F', '#28BEFF'].entries()) {
      const x = [-4, w * 0.21, 112, w * 0.77, w + 4][i];
      c.fillStyle = color;
      for (let j = 0; j < 48; j++) {
        const t = time * 2 + i + j * 13.41;
        const length = 16 + 11 * Math.sin(t);
        c.globalAlpha = night * (1 - j / 55) * (j % 4 ? 0.43 : 0.98);
        c.fillRect(x + 5 * Math.sin(t * 2) - length / 2, 13 + j * 1.6, length, j % 4 ? 1.6 : 0.9);
      }
    }
    c.strokeStyle = '#98DCFF';
    c.lineWidth = 0.8;
    for (let i = 0; i < 22; i++) {
      const a = (time * 1.4 + i * 0.618) % 1;
      c.globalAlpha = night * (1 - a);
      c.beginPath();
      c.ellipse((i * 71) % (w + 60) - 30, 24 + i * 37 % 52, 8 * a, 2 * a, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }
  c.restore();
}

export function weather(c: CanvasRenderingContext2D, left: number, right: number, top: number, bottom: number, roof: number, w: number, night: number, time: number) {
  if (top >= bottom) return;
  c.save();
  // Keep precipitation outside the cutaway.
  c.beginPath();
  c.rect(left, top, right - left, bottom - top);
  c.clip();
  c.beginPath();
  c.rect(left, top, right - left, bottom - top);
  c.rect(-6, roof, w + 12, -roof);
  c.clip('evenodd');
  const span = right - left, height = bottom - top;
  if (night > 0) {
    c.strokeStyle = '#8FE8FF';
    c.lineWidth = 0.8;
    c.globalAlpha = night * 0.56;
    c.beginPath();
    for (let i = 0; i < 320; i++) {
      const fall = time * (245 + i % 5 * 36);
      const y = top + ((i * 171.37 + i * i * 0.157 + fall) % height);
      const x = right - (i * 97.5 + i * i * 1.313 + fall * 0.19) % span;
      c.moveTo(x, y);
      c.lineTo(x - 2, y + 11);
    }
    c.stroke();
  }
  c.globalAlpha = 1 - night;
  for (let i = 0; night < 1 && i < 29; i++) {
    const y = top + (i * 113.6 + time * (13 + i % 6)) % height;
    const x = (i % 2 ? w + 20 : -20) + Math.sin(time + i * 7) * 16 + Math.cos(i * 24) * 15;
    c.fillStyle = i % 2 ? '#FF5579' : '#FFA2AD';
    c.beginPath();
    c.ellipse(x, y, 2.6, 1.3, time + i, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

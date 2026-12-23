/* 첫 화면에서 문질러 지우는 공책. 캔버스 1px 이 도트 한 칸이고 화면에서는 두 배로 보인다.
   낙서 그림(foes.png)은 가로가 지워진 정도 다섯 단계, 세로가 낙서마다 움직임 두 장이다. */
import art from "@/data/art.json";

const CELL = 34;
const KINDS = art.foes[1] / CELL / 2;
/* 낙서마다 다 지우는 데 문질러야 하는 거리(도트) */
const TOUGH = [80, 62, 100, 120, 84, 66];
const CRUMB = ["#d9a3ae", "#b3919c", "#9da0b3", "#e8c3cb"];
const SMUDGE = ["#ff9db52e", "#26305c16", "#8b95ad24"];
/* 그려지는 시간, 다 지운 뒤 쉬는 시간, 손을 뗀 뒤 지우개가 저절로 움직일 때까지(초) */
const DRAW = 0.7;
const REST = 2.8;
const WAIT = 3;

type Foe = { kind: number; x: number; y: number; vx: number; vy: number; hp: number; age: number; hurt: number };
type Crumb = { x: number; y: number; vx: number; vy: number; t: number; size: number; color: string };

const rnd = (n: number) => Math.random() * n;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const load = (name: keyof typeof art) => {
  const image = new window.Image();
  image.src = `/images/art/${name}.png`;
  return image;
};

export class EraseBoard {
  private readonly ctx: CanvasRenderingContext2D;
  /* 가루와 번진 자국이 남는 층 */
  private readonly dust = document.createElement("canvas");
  private readonly pics = { foes: load("foes"), eraser: load("eraser"), pencil: load("pencil"), stamp: load("stamp-clean") };
  private foes: Foe[] = [];
  private crumbs: Crumb[] = [];
  private w = 0;
  private h = 0;
  private x = 0;
  private y = 0;
  private clock = 0;
  private idle = WAIT - 1.2;
  private rest = 0;
  private frame = 0;
  private last = 0;

  /* onWave: 다 지웠을 때 true, 새로 그렸을 때 false */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly calm: boolean,
    private readonly onWave: (cleared: boolean) => void,
  ) {
    this.ctx = canvas.getContext("2d")!;
  }

  resize(width: number, height: number) {
    const w = Math.floor(width / 2);
    const h = Math.floor(height / 2);
    if (w < CELL * 2 || h < CELL * 2 || (w === this.w && h === this.h)) return;
    const first = !this.w;
    this.w = w;
    this.h = h;
    this.canvas.width = this.dust.width = w;
    this.canvas.height = this.dust.height = h;
    this.canvas.style.width = `${w * 2}px`;
    this.canvas.style.height = `${h * 2}px`;
    this.ctx.imageSmoothingEnabled = false;
    for (const f of this.foes) this.keepIn(f);
    if (first) {
      this.x = w - 26;
      this.y = h - 20;
      this.scribble();
    }
    this.paint();
  }

  start() {
    if (this.frame) return;
    this.last = performance.now();
    const loop = (now: number) => {
      this.frame = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      if (!this.w) return;
      this.step(dt);
      this.paint();
    };
    this.frame = requestAnimationFrame(loop);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  /* 손가락이나 마우스. jump 면 문지르지 않고 옮기기만 한다 */
  pointer(x: number, y: number, jump = false) {
    this.idle = 0;
    this.moveTo(clamp(x, 0, this.w), clamp(y, 0, this.h), jump);
  }

  private scribble() {
    this.dust.getContext("2d")!.clearRect(0, 0, this.w, this.h);
    const n = clamp(Math.round((this.w * this.h) / 6000), 3, 12);
    this.foes = [];
    for (let i = 0, tries = 0; i < n && tries < 200; tries++) {
      const x = 40 + rnd(this.w - 62);
      const y = 44 + rnd(this.h - 54);
      if (this.foes.some((f) => Math.hypot(f.x - x, f.y - y) < 36)) continue;
      const turn = rnd(6.28);
      this.foes.push({ kind: (i + Math.floor(rnd(2))) % KINDS, x, y, vx: Math.cos(turn) * 9, vy: Math.sin(turn) * 6, hp: 1, age: -i * 0.16, hurt: 0 });
      i++;
    }
  }

  private keepIn(f: Foe) {
    if (f.x < 40 || f.x > this.w - 20) f.vx = Math.abs(f.vx) * (f.x < 40 ? 1 : -1);
    if (f.y < 42 || f.y > this.h - 8) f.vy = Math.abs(f.vy) * (f.y < 42 ? 1 : -1);
    f.x = clamp(f.x, 40, this.w - 20);
    f.y = clamp(f.y, 42, this.h - 8);
  }

  private moveTo(x: number, y: number, jump = false) {
    const far = Math.hypot(x - this.x, y - this.y);
    const n = jump ? 0 : Math.ceil(far / 5);
    for (let i = 1; i <= n; i++) this.rub(this.x + ((x - this.x) * i) / n, this.y + ((y - this.y) * i) / n, far / n);
    this.x = x;
    this.y = y;
  }

  private rub(x: number, y: number, far: number) {
    const near = this.foes.filter((f) => f.age > DRAW && Math.abs(f.x - x) < 20 && Math.abs(f.y - 13 - y) < 17);
    for (const f of near) {
      f.hp -= far / TOUGH[f.kind];
      f.hurt = 0.12;
      if (rnd(1) < 0.3) this.burst(x, y + 6, 1, 45);
      if (rnd(1) < 0.25) this.smudge(f.x, f.y - 10);
      if (f.hp <= 0) this.burst(f.x, f.y - 12, 14, 80);
    }
    if (near.some((f) => f.hp <= 0)) this.foes = this.foes.filter((f) => f.hp > 0);
    if (!this.foes.length && !this.rest) {
      this.rest = REST;
      this.onWave(true);
    }
  }

  private burst(x: number, y: number, n: number, speed: number) {
    for (let i = 0; i < n && this.crumbs.length < 160; i++) {
      const turn = rnd(6.28);
      const v = speed * (0.3 + rnd(1));
      this.crumbs.push({ x, y, vx: Math.cos(turn) * v, vy: Math.sin(turn) * v - 30, t: 0.3 + rnd(0.4), size: 1 + Math.floor(rnd(2.4)), color: CRUMB[Math.floor(rnd(4))] });
    }
  }

  private smudge(x: number, y: number) {
    const d = this.dust.getContext("2d")!;
    for (let i = 0; i < 6; i++) {
      d.fillStyle = SMUDGE[i % 3];
      d.fillRect(Math.round(x - 14 + rnd(22)), Math.round(y - 8 + rnd(18)), Math.round(6 + rnd(9)), 1);
    }
  }

  private step(dt: number) {
    this.clock += dt;
    this.idle += dt;
    for (const f of this.foes) {
      f.age += dt;
      f.hurt -= dt;
      if (this.calm || f.age < DRAW) continue;
      const slow = f.hurt > 0 ? 0.2 : 1;
      f.x += f.vx * dt * slow;
      f.y += f.vy * dt * slow;
      this.keepIn(f);
    }
    for (const c of this.crumbs) {
      c.t -= dt;
      c.vy += 210 * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      if (c.t > 0) continue;
      const d = this.dust.getContext("2d")!;
      d.fillStyle = c.color;
      d.fillRect(Math.round(c.x), Math.round(c.y), c.size, c.size);
    }
    this.crumbs = this.crumbs.filter((c) => c.t > 0);
    if (this.rest) {
      this.rest = Math.max(0, this.rest - dt);
      if (!this.rest) {
        this.scribble();
        this.onWave(false);
      }
    } else if (!this.calm && this.idle > WAIT) this.byItself(dt);
  }

  /* 가만히 두면 가장 가까운 낙서로 가서 문지른다 */
  private byItself(dt: number) {
    const ready = this.foes.filter((f) => f.age > DRAW);
    if (!ready.length) return;
    const far = (f: Foe) => Math.hypot(f.x - this.x, f.y - 13 - this.y);
    const f = ready.reduce((a, b) => (far(b) < far(a) ? b : a));
    const tx = f.x + Math.sin(this.clock * 13) * 13;
    const ty = f.y - 13 + Math.cos(this.clock * 6) * 5;
    const d = Math.hypot(tx - this.x, ty - this.y);
    const k = Math.min(1, (190 * dt) / (d || 1));
    this.moveTo(this.x + (tx - this.x) * k, this.y + (ty - this.y) * k);
  }

  private paint() {
    const { ctx, w, h, pics } = this;
    const rect = (x: number, y: number, a: number, b: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), a, b);
    };
    ctx.clearRect(0, 0, w, h);
    for (let y = 16; y < h; y += 13) rect(0, y, w, 1, "#c9d8ea");
    rect(18, 0, 1, h, "#eda9ae");
    rect(20, 0, 1, h, "#f3cfd0");
    ctx.drawImage(this.dust, 0, 0);

    for (const f of [...this.foes].sort((a, b) => a.y - b.y)) {
      if (f.age < 0) continue;
      const step = this.calm ? 0 : Math.floor(this.clock * 3 + f.kind) % 2;
      const x = Math.round(f.x) - CELL / 2 + (f.hurt > 0 && !this.calm ? (Math.floor(this.clock * 30) % 2) * 2 - 1 : 0);
      const y = Math.round(f.y) - CELL;
      const shown = this.calm ? CELL : Math.ceil(CELL * Math.min(1, f.age / DRAW));
      if (shown === CELL) rect(f.x - 10, f.y - 1, 20, 2, "#26305c22");
      ctx.drawImage(pics.foes, Math.min(4, Math.floor(f.hp * 5)) * CELL, (f.kind * 2 + step) * CELL, CELL, shown, x, y, CELL, shown);
      if (shown < CELL) ctx.drawImage(pics.pencil, Math.round(f.x + Math.sin(this.clock * 26) * 11), y + shown - 28);
    }
    for (const c of this.crumbs) rect(c.x, c.y, c.size, c.size, c.color);

    if (this.rest) {
      const t = REST - this.rest;
      const k = this.calm || t > 0.14 ? 1 : t < 0.05 ? 2.4 : t < 0.1 ? 1.6 : 0.94;
      const [a, b] = art["stamp-clean"].map((v) => Math.round(v * k));
      ctx.drawImage(pics.stamp, Math.round((w - a) / 2), Math.round((h - b) / 2), a, b);
    }
    ctx.drawImage(pics.eraser, Math.round(this.x) - 13, Math.round(this.y) - 9);
  }
}

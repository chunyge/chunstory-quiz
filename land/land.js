// 땅따먹기 공통 설정: 나라(모둠), 지도 칸, 지도 그리기
import { esc } from "../firebase.js";

// 다섯 나라 = 다섯 모둠
export const TEAMS = [
  { id: "goguryeo", name: "고구려", color: "#c0392b", mark: "高" },
  { id: "baekje",   name: "백제",   color: "#2471a3", mark: "百" },
  { id: "silla",    name: "신라",   color: "#c9970a", mark: "新" },
  { id: "goryeo",   name: "고려",   color: "#138d75", mark: "麗" },
  { id: "joseon",   name: "조선",   color: "#7d3c98", mark: "朝" }
];
export const TEAM = Object.fromEntries(TEAMS.map(t => [t.id, t]));

// 지도 칸 (실제 경계가 아니라 위치만 본뜬 타일 지도)
export const TILES = [
  { id: "yodong",   name: "요동",        x: 20,  y: 20 },
  { id: "manju",    name: "만주",        x: 160, y: 10 },
  { id: "baekdu",   name: "백두산",      x: 300, y: 30 },
  { id: "pyeongan", name: "평안",        x: 120, y: 120 },
  { id: "hamgyeong",name: "함경",        x: 270, y: 130 },
  { id: "hwanghae", name: "황해",        x: 70,  y: 225 },
  { id: "gyeonggi", name: "경기",        x: 200, y: 245 },
  { id: "gangwon",  name: "강원",        x: 330, y: 235 },
  { id: "chungcheong", name: "충청",     x: 170, y: 350 },
  { id: "jeolla",   name: "전라",        x: 120, y: 455 },
  { id: "gyeongsang", name: "경상",      x: 290, y: 400 },
  { id: "jeju",     name: "제주",        x: 90,  y: 585 },
  { id: "ulleung",  name: "울릉도·독도", x: 450, y: 300 }
];
const TW = 120, TH = 82;

// 지도 SVG. map = { tileId: teamId }, selectable = true면 고를 수 있는 칸에 표시
export function mapSvg(map = {}, selectable = null) {
  const cells = TILES.map(t => {
    const owner = map[t.id] ? TEAM[map[t.id]] : null;
    const can = selectable ? selectable(t.id) : false;
    const fill = owner ? owner.color : "#f4ead2";
    const ink = owner ? "#fff" : "#5b4a2e";
    return `<g class="tile${can ? " can" : ""}" data-tile="${t.id}">
      <rect x="${t.x}" y="${t.y}" width="${TW}" height="${TH}" rx="16" fill="${fill}"
        stroke="${can ? "#fff" : "#5b4a2e"}" stroke-width="${can ? 5 : 2}" ${can ? 'stroke-dasharray="10 6"' : ""}/>
      <text x="${t.x + TW / 2}" y="${t.y + (owner ? 34 : 48)}" text-anchor="middle" font-size="${t.name.length > 4 ? 17 : 22}" font-weight="800" fill="${ink}">${esc(t.name)}</text>
      ${owner ? `<text x="${t.x + TW / 2}" y="${t.y + 64}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${esc(owner.mark)} ${esc(owner.name)}</text>` : ""}
    </g>`;
  }).join("");
  return `<svg class="landmap" viewBox="0 0 590 680" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="590" height="680" rx="20" fill="#a9cce3"/>${cells}</svg>`;
}

export function countLand(map = {}) {
  const c = Object.fromEntries(TEAMS.map(t => [t.id, 0]));
  Object.values(map).forEach(id => { if (c[id] !== undefined) c[id]++; });
  return c;
}

export const LAND_CSS = `
.landmap { width: 100%; max-width: 560px; display: block; margin: 0 auto; }
.landmap .tile.can { cursor: pointer; }
.landmap .tile.can rect { animation: blink 1s infinite alternate; }
@keyframes blink { from { opacity: 1; } to { opacity: .55; } }
.teams { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 14px 0; }
.team { border-radius: 12px; padding: 10px; color: #fff; text-align: center; font-weight: bold; }
.team .nm { font-size: 1.4rem; }
.team .sub { font-size: .95rem; opacity: .95; }
.team.turn { outline: 6px solid #fff; }
.split { display: grid; grid-template-columns: 1.1fr 1fr; gap: 20px; align-items: start; }
.panel { background: #fff; color: #222; border-radius: 14px; padding: 18px; }
.turnbox { font-size: 1.6rem; font-weight: 900; text-align: center; padding: 14px; border-radius: 12px; color: #fff; margin-bottom: 12px; }
.pick { display: grid; grid-template-columns: 1fr; gap: 10px; }
.pick button { font-size: 1.4rem; padding: 16px; }
@media (max-width: 900px) { .split { grid-template-columns: 1fr; } .teams { grid-template-columns: repeat(3, 1fr); } }
`;

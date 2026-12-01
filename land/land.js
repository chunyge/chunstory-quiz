// 전쟁과 평화 공통 설정: 나라, 36개 땅, 지도 그리기
import { MAP_W, MAP_H, SPOTS, LAND_D, RIVER_D, GRAT_D, LABELS } from "./basemap.js?v=6";
export { MAP_W, MAP_H, SPOTS };

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// 나라 (모둠) — 기본 땅과 능력은 수업 자료의 '모둠별 국가' 표 그대로
// hi: 돌 윗면 밝은색, c: 본색, lo: 그늘색, ink: 글자색
export const TEAMS = [
  { id: "goguryeo", name: "고구려", ch: "고", hi: "#e7cff5", c: "#9b6bbf", lo: "#4d2a66", ink: "#fff",
    base: [25, 26, 27], power: "추가 공격력", detail: "추가 공격 1회 가능" },
  { id: "baekje", name: "백제", ch: "백", hi: "#c9f3fb", c: "#2aa8c4", lo: "#0d5566", ink: "#fff",
    base: [16, 17, 18], power: "해상 공격력", detail: "네모난 곳은 점프 점령 가능" },
  { id: "silla", name: "신라", ch: "신", hi: "#fff6c4", c: "#e2b92f", lo: "#8a6608", ink: "#4a3500",
    base: [1, 2, 3], power: "돌파 공격력", detail: "홀수 번호 점프 공격 가능, 네모 제외" },
  { id: "goryeo", name: "고려", ch: "려", hi: "#8a8f96", c: "#33373d", lo: "#0b0c0e", ink: "#fff",
    base: [4, 5, 6], power: "추가 방어력", detail: "1곳 방어 무료 or 추가 방어 1회 가능" },
  { id: "joseon", name: "조선", ch: "조", hi: "#ffe3e6", c: "#e0828f", lo: "#8c3440", ink: "#fff",
    base: [33, 34, 35], power: "돌파 공격력", detail: "짝수 번호 점프 공격 가능, 네모 제외" }
];
export const TEAM = Object.fromEntries(TEAMS.map(t => [t.id, t]));

// 학급 이름 → Firebase 키 (. # $ [ ] / 와 공백 정리)
export function classKey(name) {
  return String(name).trim().replace(/[.#$\[\]\/]/g, "").replace(/\s+/g, "_").slice(0, 30);
}

export function countLand(map = {}) {
  const c = Object.fromEntries(TEAMS.map(t => [t.id, 0]));
  Object.values(map || {}).forEach(id => { if (c[id] !== undefined) c[id]++; });
  return c;
}

// 돌 광택(그라디언트)·그림자 정의 — 돌을 그리는 SVG마다 한 번 넣음
export function stoneDefs(prefix = "s") {
  return TEAMS.map(t => `<radialGradient id="${prefix}-${t.id}" cx="35%" cy="30%" r="75%">
      <stop offset="0" stop-color="${t.hi}"/><stop offset=".45" stop-color="${t.c}"/><stop offset="1" stop-color="${t.lo}"/></radialGradient>`).join("") +
    `<filter id="${prefix}-sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#000" flood-opacity=".45"/></filter>`;
}

// 돌 하나
export function stone(team, x, y, r = 24, prefix = "s") {
  const t = TEAM[team];
  return `<g filter="url(#${prefix}-sh)"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${prefix}-${t.id})"/></g>
    <ellipse cx="${x - r * .28}" cy="${y - r * .42}" rx="${r * .42}" ry="${r * .2}" fill="#fff" opacity=".35"/>
    <text x="${x}" y="${y + r * .36}" text-anchor="middle" font-size="${r * 1.0}" font-weight="800" fill="${t.ink}"
      font-family="'Noto Serif KR','Nanum Myeongjo','Batang',serif">${esc(t.ch)}</text>`;
}

const MAP_CSS = `
  .sea{fill:url(#seaGrad)} .grat{fill:none;stroke:#9cc3d8;stroke-width:1;opacity:.18;stroke-dasharray:2 6}
  .land{fill:url(#landGrad);stroke:#b9a374;stroke-width:1.6;filter:url(#landSh)}
  .river{fill:none;stroke:#7fb2cc;stroke-width:2.2;stroke-linecap:round;opacity:.9}
  .lbl-land{font:700 46px 'Noto Serif KR','Nanum Myeongjo','Batang',serif;fill:#a48a5a;opacity:.38;letter-spacing:14px;text-anchor:middle}
  .lbl-sea{font:italic 600 30px 'Noto Serif KR','Nanum Myeongjo','Batang',serif;fill:#cfe6f2;opacity:.45;letter-spacing:10px;text-anchor:middle}
  .isle{fill:#efe4cb;stroke:#b9a374;stroke-width:1.2} .peak{fill:#ffffff;stroke:#8f7a52;stroke-width:1.5}
  .num-land{fill:#fffaf0;stroke:#8a6a3a;stroke-width:3}
  .num-sea{fill:rgba(255,255,255,.14);stroke:#d6ecf7;stroke-width:3;stroke-dasharray:7 5}
  .num-sq-land{fill:#fffaf0;stroke:#8a6a3a;stroke-width:3;stroke-dasharray:7 5}
  .num{font:800 24px 'Pretendard','Malgun Gothic',sans-serif;text-anchor:middle}
  .num.l{fill:#5a4320} .num.s{fill:#e8f5fb}
  .own-num{font:800 14px 'Pretendard','Malgun Gothic',sans-serif;text-anchor:middle;fill:#3b2a12}
  .badge{fill:#fffaf0;stroke:#8a6a3a;stroke-width:1.5}
  .spot.can{cursor:pointer} .spot.can:hover .hit{fill:rgba(255,214,120,.28)}
  .last{fill:none;stroke:#ffd36a;stroke-width:5;stroke-dasharray:9 6}
`;

// 네모 칸 가운데 육지에 있는 칸 (8, 25)
const onLand = no => ["8", "25"].includes(String(no));

// 지도 + 땅 표식 + 돌. map = { s번호: 나라id }
export function boardSvg(map = {}, clickable = false, lastSpot = null) {
  const marks = Object.entries(SPOTS).map(([no, [x, y, sq]]) => {
    const owner = map?.["s" + no];
    const mark = sq
      ? `<rect class="${onLand(no) ? "num-sq-land" : "num-sea"}" x="${x - 24}" y="${y - 24}" width="48" height="48" rx="9"/>`
      : `<circle class="num-land" cx="${x}" cy="${y}" r="25"/>`;
    return `<g class="spot${clickable ? " can" : ""}" data-no="${no}">
      <circle class="hit" cx="${x}" cy="${y}" r="34" fill="transparent"/>
      ${owner ? stone(owner, x, y, 31) + `<circle class="badge" cx="${x + 24}" cy="${y - 24}" r="12"/><text class="own-num" x="${x + 24}" y="${y - 19}">${no}</text>`
              : mark + `<text class="num ${sq && !onLand(no) ? "s" : "l"}" x="${x}" y="${y + 8}">${no}</text>`}
      ${String(lastSpot) === no ? `<circle class="last" cx="${x}" cy="${y}" r="37"/>` : ""}
    </g>`;
  }).join("");
  return `<svg class="board" viewBox="0 0 ${MAP_W} ${MAP_H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <style>${MAP_CSS}</style>
      <linearGradient id="seaGrad" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#1d4a66"/><stop offset="1" stop-color="#0d2a40"/></linearGradient>
      <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dcbc"/><stop offset="1" stop-color="#f5eedb"/></linearGradient>
      <filter id="landSh" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#04131f" flood-opacity=".55"/></filter>
      <clipPath id="frame"><rect width="${MAP_W}" height="${MAP_H}" rx="22"/></clipPath>
      ${stoneDefs("s")}
    </defs>
    <g clip-path="url(#frame)">
      <rect class="sea" width="${MAP_W}" height="${MAP_H}"/>
      <path class="grat" d="${GRAT_D}"/>
      <path class="land" d="${LAND_D}"/>
      <path class="river" d="${RIVER_D}"/>
      ${LABELS}
    </g>
    ${marks}
  </svg>`;
}

// 한반도 땅따먹기 공통 설정: 나라, 36개 땅, 학급 이름
import { esc } from "../firebase.js";

// 나라 (모둠) — 기본 땅과 능력은 수업 자료의 '모둠별 국가' 표 그대로
export const TEAMS = [
  { id: "goguryeo", name: "고구려", ch: "고", fill: "#d9c2ec", line: "#7b4a1e", ink: "#c0392b",
    base: [25, 26, 27], power: "추가 공격력", detail: "추가 공격 1회 가능" },
  { id: "baekje", name: "백제", ch: "백", fill: "#4cc3d9", line: "#17879c", ink: "#ffffff",
    base: [16, 17, 18], power: "해상 공격력", detail: "네모난 곳은 점프 점령 가능" },
  { id: "silla", name: "신라", ch: "신", fill: "#f3ee5d", line: "#b8b000", ink: "#7a6a00",
    base: [1, 2, 3], power: "돌파 공격력", detail: "홀수 번호 점프 공격 가능, 네모 제외" },
  { id: "goryeo", name: "고려", ch: "고", fill: "#1f1f1f", line: "#000000", ink: "#ffffff",
    base: [4, 5, 6], power: "추가 방어력", detail: "1곳 방어 무료 or 추가 방어 1회 가능" },
  { id: "joseon", name: "조선", ch: "조", fill: "#ffd3d3", line: "#222222", ink: "#222222",
    base: [33, 34, 35], power: "돌파 공격력", detail: "짝수 번호 점프 공격 가능, 네모 제외" }
];
export const TEAM = Object.fromEntries(TEAMS.map(t => [t.id, t]));

// 36개 땅의 위치 (map.png 1314×1490 픽셀 기준). sq = 네모(바다) 칸
export const MAP_W = 1314, MAP_H = 1490;
export const SPOTS = {
  1: [1043, 1107], 2: [1080, 1046], 3: [1068, 1177], 4: [992, 1200], 5: [962, 1146], 6: [921, 1200],
  7: [927, 1264], 8: [815, 1301, "sq"], 9: [767, 1424, "sq"], 10: [1270, 958, "sq"], 11: [833, 1198],
  12: [868, 1140], 13: [815, 1012, "sq"], 14: [962, 1057], 15: [891, 1094], 16: [880, 1035],
  17: [939, 975], 18: [845, 928], 19: [1010, 952], 20: [956, 852, "sq"], 21: [779, 875],
  22: [714, 833], 23: [702, 750], 24: [927, 657], 25: [1058, 568, "sq"], 26: [603, 589],
  27: [691, 539], 28: [207, 816, "sq"], 29: [278, 527], 30: [396, 362], 31: [620, 256],
  32: [991, 374], 33: [873, 214], 34: [974, 72], 35: [691, 67], 36: [1187, 326]
};

// 학급 이름 → Firebase 키 (. # $ [ ] / 와 공백 정리)
export function classKey(name) {
  return String(name).trim().replace(/[.#$\[\]\/]/g, "").replace(/\s+/g, "_").slice(0, 30);
}

export function countLand(map = {}) {
  const c = Object.fromEntries(TEAMS.map(t => [t.id, 0]));
  Object.values(map || {}).forEach(id => { if (c[id] !== undefined) c[id]++; });
  return c;
}

// 돌 하나 (SVG)
export function stone(team, x, y, r = 30) {
  const t = TEAM[team];
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${t.fill}" stroke="${t.line}" stroke-width="${r / 6}"/>
    <text x="${x}" y="${y + r * 0.38}" text-anchor="middle" font-size="${r * 1.05}" font-weight="900" fill="${t.ink}">${esc(t.ch)}</text>`;
}

// 지도 + 돌. map = { 번호: 나라id }
export function boardSvg(map = {}, clickable = false, lastSpot = null) {
  const marks = Object.entries(SPOTS).map(([no, [x, y]]) => {
    const owner = map?.["s" + no];
    return `<g class="spot${clickable ? " can" : ""}" data-no="${no}">
      <circle class="hit" cx="${x}" cy="${y}" r="40" fill="transparent"/>
      ${owner ? stone(owner, x, y) : ""}
      ${owner ? `<text x="${x}" y="${y - 36}" text-anchor="middle" font-size="22" font-weight="900" fill="#e67e22" stroke="#fff" stroke-width="5" paint-order="stroke">${no}</text>` : ""}
      ${String(lastSpot) === no ? `<circle cx="${x}" cy="${y}" r="42" fill="none" stroke="#e21b3c" stroke-width="6" stroke-dasharray="10 6"/>` : ""}
    </g>`;
  }).join("");
  return `<svg class="board" viewBox="0 0 ${MAP_W} ${MAP_H}" xmlns="http://www.w3.org/2000/svg">
    <image href="map.png" x="0" y="0" width="${MAP_W}" height="${MAP_H}"/>${marks}</svg>`;
}

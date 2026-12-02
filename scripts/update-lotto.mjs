// 동행복권에서 새 로또 회차를 받아 extra.json 뒤에 붙입니다.
// index.html 안에 들어 있는 회차(RAW) 다음 회차부터 확인합니다.
import { readFile, writeFile } from "node:fs/promises";

const html = await readFile("index.html", "utf8");
const m = html.match(/const RAW = "([^"]+)"/);
if (!m) throw new Error("index.html에서 기본 당첨번호(RAW)를 찾지 못했어요.");
const baseCount = m[1].split("|").length;

let extra = [];
try { extra = JSON.parse(await readFile("extra.json", "utf8")); } catch { extra = []; }
if (!Array.isArray(extra)) extra = [];

const API = n => `https://www.dhlottery.co.kr/lt645/selectPstLt645InfoNew.do?srchDir=center&srchLtEpsd=${n}`;
async function fetchList(n) {
  const res = await fetch(API(n), {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      "Accept": "application/json, text/javascript, */*; q=0.01",
      "Referer": "https://www.dhlottery.co.kr/lt645/stats",
      "X-Requested-With": "XMLHttpRequest",
    },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`동행복권 응답 오류 ${res.status}`);
  let j;
  try { j = JSON.parse(text); } catch { throw new Error("동행복권이 JSON 대신 다른 페이지를 돌려줬어요(접속 차단일 수 있어요): " + text.slice(0, 120)); }
  return j?.data?.list ?? [];
}

const valid = d => d.length === 7 && d.every(x => Number.isInteger(x) && x >= 1 && x <= 45) && new Set(d.slice(0, 6)).size === 6;
let next = baseCount + extra.length + 1;
const added = [];
for (let guard = 0; guard < 30; guard++) {
  const list = await fetchList(next);
  const hit = list.find(d => Number(d.ltEpsd) === next);
  if (!hit) break;
  const draw = [hit.tm1WnNo, hit.tm2WnNo, hit.tm3WnNo, hit.tm4WnNo, hit.tm5WnNo, hit.tm6WnNo, hit.bnsWnNo].map(Number);
  if (!valid(draw)) throw new Error(`제${next}회 번호가 이상해요: ${draw.join(",")}`);
  extra.push(draw); added.push(next); next++;
}

if (added.length) {
  await writeFile("extra.json", JSON.stringify(extra) + "\n");
  console.log(`추가한 회차: ${added.join(", ")}`);
} else {
  console.log(`새 회차 없음 (마지막: 제${next - 1}회)`);
}

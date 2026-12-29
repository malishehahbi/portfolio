import { Browser, sleep } from "file:///C:/Users/alimo/.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs";
const b = await Browser.launch({ width: 390, height: 900 });
const p = await b.newPage({ width: 390, height: 844 });
await p.goto("http://127.0.0.1:5173/en/", { settleMs: 2500 });
await sleep(800);
const out = await p.eval(() => {
  const res = [];
  document.querySelectorAll("section, footer, main > *, .board, .strip, .run, form, .credits, .footer__tile, .toolkit__band, .contact__form").forEach((el) => {
    const r = el.getBoundingClientRect();
    const top = r.top + scrollY;
    res.push({ tag: el.tagName + "." + (el.className || "").toString().split(" ").slice(0,2).join("."), top: Math.round(top), h: Math.round(r.height), bottom: Math.round(top + r.height) });
  });
  return { docH: document.documentElement.scrollHeight, res };
});
console.log("doc height", out.docH);
for (const r of out.res) console.log(`${r.top}-${r.bottom} (${r.h})  ${r.tag}`);
await b.close();

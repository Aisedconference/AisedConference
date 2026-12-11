const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const direct = fs.readFileSync(path.join(root, "speakers.html"), "utf8");
const published = fs.readFileSync(path.join(root, "speakers", "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("adds the two agenda-listed keynote speakers with supplied local portraits", () => {
  const keynotes = [
    {
      asset: "assets/yb-tuan-akmal-nasrullah-mohd-nasir.png",
      name: "YB Tuan Haji Akmal Nasrullah bin Haji Mohd Nasir",
      date: "2 Dec 26 (Wed) · 9.50 a.m.–10.10 a.m.",
      session: "Keynote Session 1",
      anchor: "keynote-session-1",
      title: "AI for Humanity: Shaping Sustainable and Inclusive Futures in the Age of Intelligent Transformation",
      role: "Minister of Economy, Malaysia",
    },
    {
      asset: "assets/maki-katsuno-hayashikawa.png",
      name: "Maki Katsuno-Hayashikawa",
      date: "2 Dec 26 (Wed) · 2.30 p.m.–3.15 p.m.",
      session: "Keynote Session 2",
      anchor: "keynote-session-2",
      title: "Future-Ready ASEAN: Developing Human Capital, Entrepreneurship and Innovation for the AI Era",
      role: "Director of UNESCO Multisectoral Regional Office in Jakarta / UNESCO Representative to Indonesia, Brunei, Malaysia, The Philippines and Timor Leste",
    },
    {
      asset: "assets/andrew-khoo-speaker.jpg",
      name: "Andrew Khoo",
      date: "3 Dec 26 (Thu) · 9.00 a.m.–9.45 a.m.",
      session: "Keynote Session 3",
      anchor: "keynote-session-3",
      title: "From Disruption to Transformation: Building Resilient Innovation Ecosystems in the AI Economy",
      role: "Chairman &amp; CEO, The MUI Group",
    },
  ];

  for (const keynote of keynotes) {
    assert.ok(fs.existsSync(path.join(root, keynote.asset)), `Missing portrait asset ${keynote.asset}`);
    for (const page of [direct, published]) {
      assert.match(page, new RegExp(`src=\"(?:\.\.\/)?${keynote.asset}\" alt=\"${keynote.name}\"`));
      assert.ok(page.includes(`<strong>${keynote.name}</strong>`), `Missing profile for ${keynote.name}`);
      assert.ok(page.includes(`href="${page === direct ? "programme/" : "../programme/"}#${keynote.anchor}"`), `Missing programme link for ${keynote.name}`);
      assert.ok(page.includes(`<span class="speaker-session-date">${keynote.date}</span>`), `Missing schedule timing for ${keynote.name}`);
      assert.ok(page.includes(`<p class="speaker-session-title">${keynote.title}</p>`), `Missing session title for ${keynote.name}`);
      assert.ok(page.includes(`<p>${keynote.role}</p>`), `Missing role for ${keynote.name}`);
      assert.ok(page.includes(`>${keynote.session}</a>`), `Missing session label for ${keynote.name}`);
    }
  }
});

test("removes speaker profiles absent from the 27 October schedule", () => {
  for (const page of [direct, published]) {
    assert.doesNotMatch(page, /Tan Sri Abd\. Rahman Mamat/);
    assert.doesNotMatch(page, /Dato’ Dr\. Ahmad Faisal Muhammad/);
  }
});

test("aligns forum directory timings and names with the current agenda", () => {
  for (const page of [direct, published]) {
    assert.match(page, /Forum 1 - 2nd Dec 26 \(Wed\)<\/span><span>Time: 10\.45 a\.m\.–12\.00 p\.m\./);
    assert.match(page, /Forum 2 - 2nd Dec 26 \(Wed\)<\/span><span>Time: 3\.30 p\.m\.–4\.45 p\.m\./);
    assert.match(page, /<strong>H\.E\. SHIKATA Noriyuki<\/strong>/);
    assert.match(page, /<strong>H\.E\. Dr\. KAROMIDIN GADOEV<\/strong>/);
    assert.match(page, /<strong>H\.E\. Jodi Robinson<\/strong>/);
    assert.match(page, /<strong>Ambassador Dato’ Aminahtun Karim<\/strong>/);
    assert.match(page, /<strong>Dato' Satinah Syed Saleh FCMI<\/strong>/);
  }
});

test("uses the standardised title punctuation across agenda-linked speaker names", () => {
  for (const name of [
    "Prof. Dato’ Dr. Nik Maheran Nik Muhammad",
    "Prof. Dato’ Dr. Ansary Ahmed",
    "Prof. Emeritus Datuk Ts. Ir. Dr. Siti Hamisah Binti Tapsir, FASc",
    "Adj. Prof. Dr. Behrang “Hani” Parhizkar",
    "Dr. Prakash Christiansen",
    "Prof. Dato’ Dr. Noor Azizi bin Ismail",
    "Dato’ Dr. Kamarul A Muhamed",
    "Adjunct Professor Dr. Kamarul Hisham Baginda, FCMI",
    "Prof. Dr. Noor Raihan Ab. Hamid",
    "Prof. Ts. Dr. Visweswara Rao Pasupuleti, FAPAS, FMSA, FIAAM",
    "Dr. Janeth Emanuel Kigobe",
  ]) assert.ok(published.includes(`<strong>${name}</strong>`), `Missing standardised title for ${name}`);
  const displayedNames = [...published.matchAll(/<strong>([^<]+)<\/strong>/g)].map((match) => match[1]).join("\n");
  assert.doesNotMatch(displayedNames, /(?<!Adjunct )Professor Dr\.|\bDr [A-Z]|\bProf [A-Z]|\bTs [A-Z]/);
});

test("provides a concise professional background for Dr. Kamarul Hisham Baginda in the speaker modal", () => {
  const biography = [
    "Malaysian strategist, institutional adviser and author",
    "Prime Minister’s Department, PETRONAS, Huawei Technologies Malaysia, PEMANDU, InvestKL, Invest Selangor and Caterpillar Indonesia",
    "founder of the Cooperative Leadership Doctrine",
  ];

  for (const page of [direct, published]) {
    for (const statement of biography) assert.ok(page.includes(statement), `Missing Kamarul biography statement: ${statement}`);
  }
});

test("provides concise background summaries for every other non-Royal speaker", () => {
  const speakers = [
    "Dato’ Steve Cheah", "Prof. Dato’ Dr. Ansary Ahmed", "Prof. Dato’ Dr. Nik Maheran Nik Muhammad",
    "YB Tuan Haji Akmal Nasrullah bin Haji Mohd Nasir", "Maki Katsuno-Hayashikawa", "Andrew Khoo",
    "Ambassador Dato’ Aminahtun Karim", "H.E. SHIKATA Noriyuki", "H.E. Jodi Robinson",
    "H.E. Dr. KAROMIDIN GADOEV", "Dato' Satinah Syed Saleh FCMI", "Sam Majid",
    "Adj. Prof. Dr. Behrang “Hani” Parhizkar", "Dr. Prakash Christiansen",
    "Prof. Emeritus Datuk Ts. Ir. Dr. Siti Hamisah Binti Tapsir, FASc", "Prof. Dato’ Dr. Noor Azizi bin Ismail",
    "Dato’ Dr. Kamarul A Muhamed", "Norman Matthieu Vanhaecke",
    "Dr. Janeth Emanuel Kigobe", "Ts. Zehan Teoh", "Dr. Dessy Aliandrina",
    "Prof. Dr. Noor Raihan Ab. Hamid", "Prof. Ts. Dr. Visweswara Rao Pasupuleti, FAPAS, FMSA, FIAAM",
  ];

  for (const page of [direct, published]) {
    for (const speaker of speakers) {
      assert.ok(page.includes(`"${speaker}": [`), `Missing modal biography for ${speaker}`);
    }
  }
});

test("keeps the responsive speaker-directory layout", () => {
  assert.match(css, /\.keynote-grid\s*\{[^}]*grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(320px,\s*1fr\)\)/s);
  assert.match(css, /\.forum-speaker-row\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(css, /\.speaker-session-link\s*\{/);
  assert.match(css, /\.speaker-session-date\s*\{/);
});

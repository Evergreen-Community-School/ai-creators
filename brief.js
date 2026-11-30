/* AI Creators · "Today's mission": the same clear brief at the top of every chapter,
   a reminder at the top of every mission, and the project strip (what you have, what you make today). */
(function(){
  const CH = +((location.pathname.match(/ch(\d+)\.html/) || [])[1] || 0);
  const DN = n => ({1:1, 13:2, 2:3, 3:4, 10:5, 11:6, 12:7, 18:8, 17:9, 19:10})[n] || n; /* file number → chapter number (AI Creators, 10 chapters) */
  const B = {
    1:{goal:"Discover what AI really is, and choose your part of the project.",
       make:[["🧭", "Your team and your part"], ["💡", "Your first idea for it"]],
       steps:["Play Real or AI?, and find the AI hidden in a normal day", "Learn how AI learns from examples", "Take the quick quiz", "Pick your team and your part, and write your first idea"],
       done:"", missions:{}},
    2:{goal:"Train a real AI with photos, test it, and try to trick it.",
       make:[["🤖", "An AI you trained yourself"], ["📊", "Its exam score"]],
       steps:["Learn the 3 steps: examples, training, testing", "Teach the AI 3 new things by drawing", "Test it with 10 new drawings and count its score", "Trick it with wrong examples, then fix it"],
       done:"Your AI's exam score is filled in, and your team and part are checked (part 08).",
       missions:{3:"Your output: your first real AI model, and your lab results.", 7:"Your output: your AI Trainer certificate 🏅"}},
    13:{goal:"Stay safe with AI, sign your AI Charter, and earn your AI Driving License.", make:[], steps:[], done:"",
       missions:{5:"Your output: your signed AI Safety Charter.", 6:"Your output: your AI Driving License 🪪"}},
    3:{goal:"Become a prompt engineer: give AI clear, smart instructions.", make:[], steps:[], done:"",
       missions:{3:"Your output: your Super Prompt (4 of 4 parts), tested in Gemini.", 4:"Your output: your first AI creation, improved and checked."}},
    11:{goal:"Invent a product and make its first AI commercial: a poster, a voice-over, a storyboard and a real 30-second video.", make:[], steps:[], done:"",
       missions:{3:"Your output: the same idea in different styles and camera angles, made in Adobe Express.", 4:"Your output: Deliverable 1, your advertisement poster, saved in your folder.", 5:"Your output: Deliverable 2, your advertising voice-over script and voice style.", 6:"Your output: your 4-scene storyboard, exactly 30 seconds.", 7:"Your output: your real 30-second video (MP4), saved in your folder.", 8:"Your output: My First AI Commercial, 100% produced."}},
    12:{goal:"Think like a programmer, program a smart classroom, and build your first program with AI.", make:[], steps:[], done:"",
       missions:{5:"Your output: a smart classroom program that passes 4 of 4 tests.", 6:"Your output: My First Smart System, a working HTML program, saved in your folder."}},
    14:{goal:"Find a real problem in your school, dig to its root cause, and plan a project to solve it.", make:[], steps:[], done:"",
       missions:{5:"Your output: 2 real observations, the problem you choose, and its root cause.", 6:"Your output: the idea you will build, because it attacks the root cause.", 7:"Your output: your School Innovation Brief, ready for prototyping in Chapter 9.", 8:"Your output: a better idea, after AI asked you good questions."}},
    15:{goal:"Build a real app that solves your school problem: design it, build it with AI, test it, and make Version 2.", make:[], steps:[], done:"",
       missions:{3:"Your output: your app, built with Gemini, running in the page.", 4:"Your output: Version 1, saved, after you changed one thing yourself.", 5:"Your output: a real test by a classmate, with a score and feedback.", 6:"Your output: Version 2, your final app, saved in your folder.", 7:"Your output: proof that your app meets your success criteria."}},
    16:{goal:"Use data and AI to understand an environmental problem at school, and plan a real impact.", make:[], steps:[], done:"",
       missions:{3:"Your output: your own analysis, and a check of the AI's numbers.", 4:"Your output: a realistic target and its impact over one school year.", 5:"Your output: 3 solutions compared, and your decision.", 6:"Your output: your Planet Impact Report."}},
    9:{goal:"Show everything you created this year: your AI Portfolio and a live 3-minute pitch of your school app.", make:[], steps:[], done:"",
       missions:{2:"Your output: your AI Portfolio, with your 7 creations.", 3:"Your output: your 3-minute pitch notes, in 5 parts.", 4:"Your output: a rehearsed pitch, checked by a partner."}},
 18:{goal:"Make a web page that is yours: your name, your sentences, your picture, your look, your button, and know where its files live.", make:[], steps:[], done:"",
       missions:{1:"Your output: your page with your name, your age, a few sentences about you, and a picture.", 2:"Your output: the same page with a look you chose: colours, font, size, a card in the middle, styled quiz buttons.", 3:"Your output: your quiz “How well do you know me?” built on your page: 6 questions, each with a right answer and two wrong ones, for your visitors to answer.", 4:"Your output: you renamed the picture file, saw the page lose it, and fixed the src.", 5:"Your output: your page saved in your folder."}},
    17:{goal:"Le Conjugueur : tu écris les règles du présent, l’IA écrit le code, et tu vérifies qu’elle les suit.", make:[], steps:[], done:"",
       missions:{1:"Ton résultat : tes trois verbes, tes six terminaisons pour -er et pour -ir, ton indice et ton test piège.", 2:"Ton résultat : ton application testée (4 tests), enregistrée en Version 1, et reliée à ta page comme page 2."}},
    19:{goal:"A classmate tests your app, you make Version 2, you learn where a visitor’s choice is saved, and you present it in 2 minutes.", make:[], steps:[], done:"",
       missions:{1:"Your output: what your classmate did, what you expected, what you will change.", 2:"Your output: Version 2 with one change, re-tested by the same classmate, saved.", 3:"Your output: three predictions checked: without Remember, with Remember, as a new visitor.", 4:"Your output: your link, your four sentences, said out loud in under 2 minutes."}}
  }[CH];
  if (!B) return;
  const raw = k => { try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } };
  const words = t => (t || "").trim().split(/\s+/).filter(Boolean).length;
  const css = document.createElement("style");
  css.textContent = ".mbrief{border:2px solid var(--green,#1E7A55);background:var(--panel,#fff);border-radius:16px;padding:18px 20px;margin:0 0 22px}" +
    ".mbrief .mh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}.mbrief .mh b{font:700 12px/1 var(--mono,monospace);letter-spacing:.12em;text-transform:uppercase;color:var(--green,#1E7A55)}" +
    ".mbrief .goal{font:700 22px/1.25 var(--display,inherit);margin:4px 0 14px;color:var(--ink,#13221C)}" +
    ".mbrief .mgrid{display:grid;grid-template-columns:1.1fr 1.3fr 1fr;gap:16px}.mbrief h4{margin:0 0 6px;font:700 12px/1 var(--mono,monospace);letter-spacing:.1em;text-transform:uppercase;color:var(--muted,#56665E)}" +
    ".mbrief .out{display:flex;gap:8px;align-items:flex-start;background:var(--green-soft,#E3F1E9);border-radius:10px;padding:8px 10px;margin:0 0 6px;font-weight:600;line-height:1.35}.mbrief .out span{font-size:20px;line-height:1}" +
    ".mbrief ol{margin:0;padding-left:20px;line-height:1.45}.mbrief ol li{margin:2px 0}.mbrief .done{margin:0;line-height:1.45}" +
    ".pstrip{display:flex;gap:6px;flex-wrap:wrap;margin-top:14px;padding-top:12px;border-top:1px solid var(--line,#D7DFD9)}.pstrip .ps{display:flex;align-items:center;gap:5px;font-size:13px;padding:5px 9px;border-radius:999px;border:1px solid var(--line,#D7DFD9);color:var(--muted,#56665E)}" +
    ".pstrip .ps.ok{background:var(--green-soft,#E3F1E9);border-color:var(--green,#1E7A55);color:var(--ink,#13221C)}.pstrip .ps.now{border:2px solid var(--gold,#C9932B);color:var(--ink,#13221C);font-weight:700}.pstrip .lbl{font:700 11px/1 var(--mono,monospace);letter-spacing:.1em;text-transform:uppercase;color:var(--muted,#56665E);align-self:center;margin-right:4px}" +
    ".mtask{display:flex;gap:10px;align-items:flex-start;border-left:4px solid var(--gold,#C9932B);background:var(--gold-soft,#FBF1DE);border-radius:10px;padding:10px 14px;margin:0 0 18px;font-weight:600;line-height:1.4;color:var(--ink,#13221C)}" +
    "@media (max-width:820px){.mbrief .mgrid{grid-template-columns:1fr}.mbrief .goal{font-size:19px}}";
  document.head.append(css);
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
  /* the 7 pieces of every student's project */
  const PIECES = [["card", "📝", "Design card", 3], ["pics", "🖼️", "Pictures", 11], ["page", "🚀", "School app", 15], ["pitch", "🎤", "Pitch", 9]];
  async function have(){
    const c = raw("ch3-card") || {}, s = raw("ch4-story") || {}, p = raw("ch9-pitch") || {};
    const h = {card:!!(c.name && c.i1 && c.i2 && c.i3), story:!!((s.title || "").trim() && words(s.text) >= 40), pitch:["p1", "p2", "p3", "p4", "p5"].filter(k => (p[k] || "").trim()).length >= 4};
    if (window.F && window.F.on && window.F.on() && raw("ai-lab-session")){
      try { const fs = await window.F.list(true), k = null, want = ["big"], ok = x => fs.some(f => f.slot === x);
        h.pics = want.every(ok); h.page = ok("page"); } catch(e){}
    }
    return h;
  }
  function strip(){
    const box = el("div", "pstrip"); box.append(el("span", "lbl", "My project"));
    const draw = async () => { const h = await have();
      box.replaceChildren(el("span", "lbl", "My project"), ...PIECES.map(([k, ic, name, ch]) => { const d = el("span", "ps" + (h[k] ? " ok" : "") + (ch === CH ? " now" : ""));
        d.append(el("span", null, h[k] ? "✓" : ic), el("span", null, name + (ch === CH && !h[k] ? " · today" : ""))); d.title = "Chapter " + DN(ch); return d; })); };
    draw(); document.addEventListener("evg-files", draw); addEventListener("hashchange", () => setTimeout(draw, 200));
    return box;
  }
  function brief(){
    const b = el("section", "mbrief"); b.setAttribute("aria-label", "Today's mission");
    const h = el("div", "mh"); h.append(el("b", null, "🎯 Today's mission · Chapter " + DN(CH))); b.append(h, el("p", "goal", B.goal));
    const g = el("div", "mgrid");
    const c1 = el("div"); c1.append(el("h4", null, "You will make")); B.make.forEach(([i, t]) => { const o = el("p", "out"); o.append(el("span", null, i), el("b", null, t)); c1.append(o); });
    const c2 = el("div"); c2.append(el("h4", null, "Steps")); const ol = el("ol"); B.steps.forEach(s => ol.append(el("li", null, s))); c2.append(ol);
    const c3 = el("div"); c3.append(el("h4", null, "Done when"), el("p", "done", "✓ " + B.done));
    g.append(c1, c2, c3); b.append(g);
    if (CH >= 3) b.append(strip());
    return b;
  }
  function place(){
    const s1 = document.getElementById("seg-1"); if (!s1 || s1.dataset.mdone) return; s1.dataset.mdone = "1";
    /* the big "Today's mission" box was removed (2026-11-13): only the short mission banners stay */
    Object.entries(B.missions || {}).forEach(([n, t]) => { const s = document.getElementById("seg-" + n); if (!s || s.querySelector(".mtask")) return;
      const m = el("div", "mtask"); m.append(el("span", null, "🎯"), el("span", null, t)); const lw = s.querySelector(".lower"); (lw ? lw.after(m) : s.prepend(m)); });
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", place); else place();
})();

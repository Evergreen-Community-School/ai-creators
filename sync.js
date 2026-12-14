/* Saves every chapter's progress to the student's account. Loaded at the end of each chapter page. */
(function(){
  var C = window.EVG_CLOUD || {}, on = !!(C.url && C.key), SESS = "ai-lab-session", RX = /^(ch\d+-|meet-ai-)/;
  var acc = null; try { acc = JSON.parse(localStorage.getItem(SESS) || "null"); } catch(e) {}
  var teach = false; try { teach = !!sessionStorage.getItem("evg-teacher"); } catch(e) {}
  if (on && !acc && !teach){ location.replace("index.html"); return; }
  var css = document.createElement("style");
  css.textContent = ".evg-back{font:700 14px/1 var(--body,system-ui);color:var(--green,#1E7A55);text-decoration:none;border:1px solid var(--line,#ccc);border-radius:8px;padding:7px 10px;white-space:nowrap}.evg-save{font:700 12px/1 var(--mono,monospace);color:var(--muted,#666);white-space:nowrap}.evg-save.warn{color:var(--onair,#c00)}.evg-clear{font:700 13px/1 var(--body,system-ui);color:var(--muted,#666);background:transparent;border:1px solid var(--line,#ccc);border-radius:8px;padding:7px 10px;white-space:nowrap;cursor:pointer}.evg-clear.arm{color:#fff;background:var(--onair,#c00);border-color:var(--onair,#c00)}.evg-clear[disabled]{opacity:.5;cursor:default}";
  document.head.appendChild(css);
  var wrap = document.querySelector(".top .wrap") || document.body;
  var back = document.createElement("a"); back.href = "index.html"; back.className = "evg-back"; back.textContent = "← All chapters";
  var save = document.createElement("span"); save.className = "evg-save";
  wrap.insertBefore(back, wrap.firstChild);
  var clock = wrap.querySelector(".clock"); if (clock) clock.insertBefore(save, clock.firstChild); else wrap.appendChild(save);
  function setSave(t, warn){ save.textContent = t; save.className = "evg-save" + (warn ? " warn" : ""); }
  if (!on){ setSave("Saved on this computer"); return; }
  if (!acc){ setSave("Teacher preview · not saved"); return; }
  setSave((acc.name || acc.username) + " · ☁ Checking…");
  function snap(){ var o = {}; for (var i = 0; i < localStorage.length; i++){ var k = localStorage.key(i); if (RX.test(k)) o[k] = localStorage.getItem(k); } return o; }
  var last = "", busy = false;   /* "" = push once on every page load, so work a previous page could not save is sent again */
  function push(keepalive){
    var s = snap(), j = JSON.stringify(s); if (j === last || busy) return; busy = true; if (last) setSave("Saving…");
    fetch(C.url.replace(/\/+$/, "") + "/rest/v1/rpc/ailab_course_save", {method:"POST", keepalive: !!keepalive && j.length < 60000,
      headers: Object.assign({"apikey": C.key, "Content-Type": "application/json"}, /^eyJ/.test(C.key) ? {"Authorization": "Bearer " + C.key} : {}),
      body: JSON.stringify({p_token: acc.token, p_data: s})})
    .then(function(r){ return r.text().then(function(t){ var m = null; try { m = JSON.parse(t); } catch(e) {} if (!r.ok) throw {code: (m && m.message) || ("http_" + r.status)}; }); })
    .then(function(){ last = j; setSave((acc.name || acc.username) + " · ☁ Saved"); })
    .catch(function(e){ if (e && e.code === "not_logged_in"){ setSave("Please log in again", true); setTimeout(function(){ location.href = "index.html"; }, 1500); } else setSave("Offline: will save later", true); })
    .then(function(){ busy = false; });
  }
  /* Clear: wipes THIS chapter's saved answers for the signed-in student. Two taps. Other chapters are untouched. */
  var chn = (location.pathname.match(/ch(\d+)\.html/) || [])[1];
  if (chn){
    var mine = new RegExp("^(ch" + chn + "-" + (chn === "1" ? "|meet-ai-" : "") + ")");
    var clr = document.createElement("button");
    clr.type = "button"; clr.className = "evg-clear"; clr.textContent = "Clear answers";
    clr.title = "Clears only this chapter, only for " + (acc.name || acc.username);
    var armed = false, timer;
    clr.onclick = function(){
      if (!armed){ armed = true; clr.classList.add("arm"); clr.textContent = "Tap again to clear";
        timer = setTimeout(function(){ armed = false; clr.classList.remove("arm"); clr.textContent = "Clear answers"; }, 4000); return; }
      clearTimeout(timer); armed = false; clr.disabled = true; clr.classList.remove("arm"); clr.textContent = "Clearing\u2026";
      var ks = []; for (var i = 0; i < localStorage.length; i++){ var k = localStorage.key(i); if (mine.test(k)) ks.push(k); }
      ks.forEach(function(k){ try { localStorage.removeItem(k); } catch(e) {} });
      last = ""; push();                                  /* send the emptied state up; the reload's pagehide pushes again */
      setTimeout(function(){ location.reload(); }, 800);
    };
    wrap.insertBefore(clr, back.nextSibling);
  }

  setInterval(push, 3000);
  addEventListener("pagehide", function(){ push(true); });
  document.addEventListener("visibilitychange", function(){ if (document.visibilityState === "hidden") push(true); });
})();

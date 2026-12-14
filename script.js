// ---------- 1. Data: edit these arrays to change the content ----------
const stories = [
  {user:"itsdougthepu", emoji:"🐶", bg:"linear-gradient(160deg,#7fe0d0,#2b6f8f)"},
  {user:"openaidalle",  emoji:"🎨", bg:"linear-gradient(160deg,#444,#000)"},
  {user:"lewishamilton",emoji:"🏁", bg:"linear-gradient(160deg,#f6d365,#fda085)"},
  {user:"wahab.xyz",    emoji:"😎", bg:"linear-gradient(160deg,#4facfe,#00c6fb)", seen:true},
  {user:"defavours",    emoji:"🎹", bg:"linear-gradient(160deg,#a18cd1,#fbc2eb)"},
  {user:"mkbhd",        emoji:"📱", bg:"linear-gradient(160deg,#434343,#e53935)", seen:true},
  {user:"discovery",    emoji:"🦅", bg:"linear-gradient(160deg,#5d7a99,#1c2a3a)"}
];

const posts = [
  {user:"lewishamilton", emoji:"🏁", verified:true, time:"5h", likes:741368,
   bg:"linear-gradient(160deg,#ffd200,#2f8f4e)", big:"🏎️", title:"Parabéns Ayrton",
   caption:"Parabéns Ayrton, minha inspiração sempre 🇧🇷💫", comments:13384, preview:[]},
  {user:"kurzgesagt", emoji:"🌍", verified:true, time:"8h", likes:6724,
   bg:"linear-gradient(160deg,#ff9a00,#ff5e3a)", big:"🧵", title:"STRING THEORY\nMaybe. REJECTED",
   caption:"For every video we upload to YouTube we create different versions of the final thumbnail. Careful, please don’t burn the final thumbnail with too many fire emojis, we still need that one! 🙏", comments:37,
   preview:[["kurzgesagt","@_cazme_ Careful, please don’t burn the final thumbnail with too many fire emojis 🙏"],["kurzgesagt","@xandrames2 🫡✨"]]},
  {user:"discovery", emoji:"🔭", verified:true, time:"2d", likes:78780,
   bg:"linear-gradient(160deg,#6f8cab,#26364a)", big:"🦅", title:"",
   caption:"If you had to choose, where would you be the fastest: air, land, or sea? 🌍", comments:456, preview:[]}
];

const suggestions = [
  ["imkir","Follows you","🧑"],["organic__al","Followed by chirag_singla17","🌿"],
  ["im_gr","Followed by chirag_singla17","🎧"],["abh952","Follows you","⚡"],["sakbrl","Follows you","🎯"]
];

// ---------- 2. Helpers ----------
const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("en-US");
const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/></svg>';
const check = '<svg class="verified" viewBox="0 0 24 24"><path d="M12 1l3 2 3.5-.5 1 3.5 3 2-1.5 3.3L22 15l-3 2-1 3.5-3.5-.5-2.5 2-3-2-3.5.5-1-3.5-3-2 1.5-3.3L2 9l3-2 1-3.5L9.5 4z"/><path d="M8 12l3 3 5-6" stroke="#fff" stroke-width="2"/></svg>';
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// ---------- 3. Render stories ----------
$("stories").innerHTML = stories.map((s,i) => `
  <button class="story ${s.seen ? "seen" : ""}" data-i="${i}">
    <div class="ring"><span style="background:${s.bg}">${s.emoji}</span></div><p>${s.user}</p></button>`).join("");

// ---------- 4. Render posts ----------
$("posts").innerHTML = posts.map((p,i) => `
  <article class="post" data-i="${i}">
    <div class="post-head">
      <div class="ring"><span style="background:${p.bg}">${p.emoji}</span></div>
      <span class="name">${p.user}</span>${p.verified ? check : ""}<span class="dot">• ${p.time}</span>
      <button class="spacer" aria-label="More options"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button>
    </div>
    <div class="media" style="background:${p.bg}">
      <div><div class="big">${p.big}</div>${p.title ? `<h3>${p.title.replace("\n","<br>")}</h3>` : ""}</div>
      <div class="burst">${heart}</div>
    </div>
    <div class="actions">
      <button class="like" aria-label="Like">${heart}</button>
      <button aria-label="Comment"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 01-11.5 7.2L3 21l1.8-6.5A8 8 0 1121 12z"/></svg></button>
      <button aria-label="Share"><svg viewBox="0 0 24 24"><path d="M22 3L2 10l8 3 3 8z"/></svg></button>
      <button class="save spacer" aria-label="Save"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-5-6 5z"/></svg></button>
    </div>
    <div class="meta">
      <div class="likes"><span class="count">${fmt(p.likes)}</span> likes</div>
      <div class="caption"><b>${p.user}</b> ${esc(p.caption.length > 70 ? p.caption.slice(0,70) : p.caption)}${p.caption.length > 70 ? '… <button class="more">more</button>' : ""}</div>
      <button class="viewall">View all ${fmt(p.comments)} comments</button>
      <div class="comments">${p.preview.map(c => `<p><b>${c[0]}</b> ${esc(c[1])}</p>`).join("")}</div>
      <div class="add-comment"><input placeholder="Add a comment…" aria-label="Add a comment"><button>Post</button></div>
    </div>
  </article>`).join("");

// ---------- 5. Render suggestions ----------
$("suggest").innerHTML = suggestions.map(s => `
  <div class="sug"><div class="pic">${s[2]}</div>
    <div style="flex:1;min-width:0"><div class="name">${s[0]}</div><div class="sub">${s[1]}</div></div>
    <button class="link follow">Follow</button></div>`).join("");

// ---------- 6. Interactions ----------
// Like / unlike a post and update its count
function setLiked(post, liked) {
  const p = posts[post.dataset.i];
  const btn = post.querySelector(".like");
  const was = btn.classList.contains("liked");
  if (was === liked) return;
  btn.classList.toggle("liked", liked);
  p.likes += liked ? 1 : -1;
  post.querySelector(".count").textContent = fmt(p.likes);
}

document.addEventListener("click", e => {
  const post = e.target.closest(".post");
  if (post && e.target.closest(".like")) setLiked(post, !post.querySelector(".like").classList.contains("liked"));
  if (post && e.target.closest(".save")) post.querySelector(".save").classList.toggle("saved");
  if (post && e.target.closest(".more")) {
    const p = posts[post.dataset.i];
    post.querySelector(".caption").innerHTML = `<b>${p.user}</b> ${esc(p.caption)}`;
  }
  const f = e.target.closest(".follow");
  if (f) { const on = f.textContent === "Follow"; f.textContent = on ? "Following" : "Follow"; f.classList.toggle("following", on); }
  const s = e.target.closest(".story");
  if (s) openStory(+s.dataset.i, s);
});

// Double-click the picture to like it, with a heart animation
document.querySelectorAll(".media").forEach(m => {
  m.addEventListener("dblclick", () => {
    const burst = m.querySelector(".burst");
    burst.classList.remove("go"); void burst.offsetWidth; burst.classList.add("go");
    setLiked(m.closest(".post"), true);
  });
});

// Add a comment (the Post button lights up when you type)
document.querySelectorAll(".add-comment").forEach(box => {
  const input = box.querySelector("input"), btn = box.querySelector("button");
  const send = () => {
    const text = input.value.trim();
    if (!text) return;
    box.parentElement.querySelector(".comments").insertAdjacentHTML("beforeend", `<p><b>upvox_</b> ${esc(text)}</p>`);
    input.value = ""; btn.classList.remove("on");
  };
  input.addEventListener("input", () => btn.classList.toggle("on", input.value.trim() !== ""));
  input.addEventListener("keydown", e => { if (e.key === "Enter") send(); });
  btn.addEventListener("click", send);
});

// Story viewer: shows a progress bar, then closes by itself
let timer;
function openStory(i, el) {
  const s = stories[i];
  $("storyCard").style.background = s.bg;
  $("storyEmoji").textContent = s.emoji;
  $("storyWho").textContent = s.user;
  $("viewer").classList.add("open");
  el.classList.add("seen");
  const bar = $("storyBar");
  bar.style.transition = "none"; bar.style.width = "0";
  void bar.offsetWidth;
  bar.style.transition = "width 4s linear"; bar.style.width = "100%";
  clearTimeout(timer);
  timer = setTimeout(closeStory, 4000);
}
function closeStory() { clearTimeout(timer); $("viewer").classList.remove("open"); }
$("closeStory").addEventListener("click", closeStory);
$("viewer").addEventListener("click", e => { if (e.target.id === "viewer") closeStory(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeStory(); });

// Light / dark switch
$("themeBtn").addEventListener("click", () => {
  const root = document.documentElement;
  const dark = getComputedStyle(root).getPropertyValue("--bg").trim() === "#000";
  root.dataset.theme = dark ? "light" : "dark";
});

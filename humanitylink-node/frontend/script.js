const API = "http://localhost:5000/api";

// ================= USER =================
const user = JSON.parse(localStorage.getItem("user"));
console.log("Script loaded", user);

// ================= LOGIN PROTECTION =================
const publicPages = ["index.html", "login.html", "register.html"];
const page = window.location.pathname.split("/").pop();

if (!publicPages.includes(page) && !user) {
  window.location.href = "login.html";
}

// ================= LOGIN =================

window.loginUser = async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(API + "/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.location.href = "feed.html";
    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
  }
};

// ================= LOGOUT =================
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// ================= PROFILE =================
function loadProfile() {
  if (!user) return;

  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const phoneEl = document.getElementById("phone");
  const bloodEl = document.getElementById("blood");

  if (nameEl) nameEl.innerText = user.firstName + " " + user.lastName;
  if (emailEl) emailEl.innerText = user.email;
  if (phoneEl) phoneEl.innerText = user.phone;
  if (bloodEl) bloodEl.innerText = user.bloodGroup;
}

// ================= FEED =================
async function loadFeed() {
  const container = document.getElementById("feed");
  if (!container) return;

  const res = await fetch(API + "/posts/all");
  const posts = await res.json();

  container.innerHTML = "";

  posts.forEach(post => {
    container.innerHTML += `
    <div class="card">

      <h3>${post.firstName} ${post.lastName}</h3>

      <p>${post.description}</p>

      ${post.image ? `<img class="post-img" src="http://localhost:5000/uploads/${post.image}">` : ""}

      <div class="actions">
        <button onclick="reactPost(${post.id})">⚡</button>
        <button onclick="toggleComments(${post.id})">💬</button>
        <button onclick="sharePost(${post.id})">🔗</button>
      </div>

      <div id="comments-${post.id}" class="comment-box" style="display:none">

        <div id="commentList-${post.id}"></div>

        <input id="input-${post.id}" placeholder="Write a comment..." />

        <button onclick="addComment(${post.id})">Send</button>

      </div>

    </div>
    `;
  });
}

// ================= REACT =================
async function reactPost(postId) {
  await fetch(API + "/reacts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      postId,
      userId: user.id
    })
  });

  loadFeed();
}

// ================= COMMENTS =================
function toggleComments(postId) {
  const box = document.getElementById(`comments-${postId}`);

  if (box.style.display === "none") {
    box.style.display = "block";
    loadComments(postId);
  } else {
    box.style.display = "none";
  }
}

async function loadComments(postId) {
  const container = document.getElementById(`commentList-${postId}`);

  const res = await fetch(API + "/comments/post/" + postId);
  const comments = await res.json();

  container.innerHTML = "";

  comments.forEach(c => {
    container.innerHTML += `<p>💬 ${c.comment}</p>`;
  });
}

// ================= ADD COMMENT =================
async function addComment(postId) {
  const input = document.getElementById(`input-${postId}`);
  const text = input.value;

  await fetch(API + "/comments/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      post_id: postId,
      user_id: user.id,
      comment: text
    })
  });

  input.value = "";
  loadComments(postId);
}

// ================= SHARE =================
function sharePost(id) {
  const link = window.location.href + "?post=" + id;
  navigator.clipboard.writeText(link);
  alert("Link copied");
}

// ================= CREATE POST (IMAGE FIXED) =================
async function createPost() {
  const formData = new FormData();

  formData.append("user_id", user.id);
  formData.append("description", document.getElementById("content").value);
  formData.append("category", document.getElementById("category").value);

  const file = document.getElementById("postImage")?.files[0];
  if (file) formData.append("image", file);

  await fetch(API + "/posts/create", {
    method: "POST",
    body: formData
  });

  window.location.href = "feed.html";
}

// ================= AI =================
async function askAI() {
  const question = document.getElementById("aiQuestion").value;
  const chat = document.getElementById("chatContainer");

  chat.innerHTML += `<div>${question}</div>`;

  const res = await fetch(API + "/ai/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });

  const data = await res.json();

  chat.innerHTML += `<div>${data.reply}</div>`;
}

// ================= NOTIFICATIONS =================
function checkNotifications() {
  fetch(API + "/notifications/unread")
    .then(res => res.json())
    .then(data => {
      const dot = document.querySelector(".notification-dot");
      if (dot && data.count > 0) {
        dot.style.display = "block";
      }
    });
}

// ================= AUTO LOAD =================
window.onload = () => {
  loadFeed();
  loadProfile();
  checkNotifications();
};
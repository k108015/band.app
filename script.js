let songs = JSON.parse(localStorage.getItem("songs")) || [];

function save() {
  localStorage.setItem("songs", JSON.stringify(songs));
}

function addSong() {
  const title = document.getElementById("songInput").value;
  const member = document.getElementById("memberInput").value;
  const memo = document.getElementById("memoInput").value;

  if (!title) return;

  songs.push({
    title: title,
    status: "未着手",
    members: member,
    memo: memo
  });

  document.getElementById("songInput").value = "";
  document.getElementById("memberInput").value = "";
  document.getElementById("memoInput").value = "";

  save();
  render();
}

function render() {
  const list = document.getElementById("songList");
  list.innerHTML = "";

  songs.forEach((s, i) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div><strong>${s.title}</strong></div>
      <div class="status status-${s.status}">進捗：${s.status}</div>
      <div>担当：${s.members}</div>
      <div>メモ：${s.memo}</div>

      <div class="actions">
        <button onclick="changeStatus(${i})">進捗変更</button>
        <button onclick="deleteSong(${i})">削除</button>
      </div>
    `;

    list.appendChild(li);
  });
}

function changeStatus(i) {
  const statuses = ["未着手", "練習中", "完了"];
  let index = statuses.indexOf(songs[i].status);
  songs[i].status = statuses[(index + 1) % 3];

  save();
  render();
}

function deleteSong(i) {
  songs.splice(i, 1);
  save();
  render();
}

render();
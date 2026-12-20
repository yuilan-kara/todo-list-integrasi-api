
const API_URL = "http://localhost:3000/api/todos";

const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");
const statusSelesai = document.querySelector("#status-selesai");

async function ambilTodos() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Gagal mengambil data");
    }

    const hasil = await response.json();

    tampilkanTodos(hasil.data);
    pesanError.textContent = "";

  } catch (error) {
    console.log(error);
    daftar.textContent = "Maaf, data gagal dimuat";
  }
}

function tampilkanTodos(data) {
  daftar.innerHTML = "";

  data.forEach((todo) => {
    const item = document.createElement("li");

    const teks = document.createElement("span");
    teks.textContent = todo.text;

    if (todo.completed) {
      teks.classList.add("selesai");
    }

    teks.addEventListener("click", () => {
      teks.classList.toggle("selesai");
      updateStatus();
    });

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.className = "tombol-hapus";
    btnHapus.textContent = "Hapus";

    btnHapus.addEventListener("click", () => {
      hapusTodo(todo.id);
    });

    item.appendChild(teks);
    item.appendChild(btnHapus);
    daftar.appendChild(item);
  });

  updateStatus();
}

async function tambahTodo(teks) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: teks })
    });

    if (!response.ok) {
      throw new Error("Gagal menambahkan tugas");
    }

    input.value = "";
    pesanError.textContent = "";

    await ambilTodos();

  } catch (error) {
    console.log(error);
    pesanError.textContent = "Gagal menambahkan tugas!";
  }
}

async function hapusTodo(id) {
  try {
    const response = await fetch(API_URL + "/" + id, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Gagal menghapus tugas");
    }

    pesanError.textContent = "";

    await ambilTodos();

  } catch (error) {
    console.log(error);
    pesanError.textContent = "Gagal menghapus tugas!";
  }
}

function updateStatus() {
  const total = daftar.querySelectorAll("li").length;
  const selesai = daftar.querySelectorAll(".selesai").length;

  if (total === 0) {
    statusSelesai.textContent = "";
  } else {
    statusSelesai.textContent =
      `${selesai} dari ${total} tugas selesai`;
  }
}

btnTambah.addEventListener("click", (e) => {
  e.preventDefault();

  const teks = input.value.trim();

  if (teks === "") {
    pesanError.textContent = "Tugas tidak boleh kosong!";
    return;
  }

  pesanError.textContent = "";
  tambahTodo(teks);
});

ambilTodos();

const API_URL = "http://127.0.0.1:5000/games";

function showMessage(text, type = "success") {
  const msgBox = document.getElementById("message-box");
  msgBox.textContent = text;
  msgBox.style.backgroundColor = type === "success" ? "#2ecc71" : "#e74c3c";
  msgBox.style.display = "block";
  setTimeout(() => {
    msgBox.style.display = "none";
  }, 3000);
}

function getBadgeClass(status) {
  if (status === "Quero Jogar") return "badge-quero-jogar";
  if (status === "Jogando") return "badge-jogando";
  return "badge-finalizado";
}

async function loadGames() {
  const grid = document.getElementById("games-grid");
  const loading = document.getElementById("loading");
  grid.innerHTML = "";
  loading.style.display = "block";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Erro ao buscar API");

    const games = await response.json();
    loading.style.display = "none";

    if (games.length === 0) {
      grid.innerHTML =
        '<div class="col-12 text-center text-muted"><p>Nenhum jogo cadastrado ainda. Adicione o seu primeiro!</p></div>';
      return;
    }

    games.forEach((game) => {
      const card = document.createElement("div");
      card.className = "col";
      card.innerHTML = `
                        <div class="card game-card h-100 p-3 shadow-sm">
                            <!-- Imagem no topo do card -->
                            <img src="${game.url_image || "https://via.placeholder.com/300x200/16213e/e94560?text=Sem+Imagem"}" alt="${game.title}" class="game-card-img" />
                            
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-start mb-2">
                                    <h5 class="card-title mb-0">${game.title}</h5>
                                    <span class="badge ${getBadgeClass(game.status)}">${game.status}</span>
                                </div>
                                <p class="card-text text-muted mb-1"><i class="fas fa-desktop"></i> ${game.platform}</p>
                            </div>
                            <div class="card-footer bg-transparent border-0 d-flex justify-content-between">
                                <button class="btn btn-sm btn-outline-info" onclick="openEditModal(${game.id})" title="Ver Detalhes">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <div>
                                    <button class="btn btn-sm btn-outline-warning" onclick="updateGameStatus(${game.id})" title="Mudar Status">
                                        <i class="fas fa-sync-alt"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger" onclick="deleteGame(${game.id})" title="Deletar">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
      grid.appendChild(card);
    });
  } catch (error) {
    loading.style.display = "none";
    showMessage(
      "Erro ao conectar com o servidor. A API está rodando?",
      "error",
    );
    console.error(error);
  }
}

async function checkGameDetails(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const game = await response.json();
    showMessage(`Informações recuperadas: ${game.title} (${game.status})`);
    return game;
  } catch (error) {
    showMessage("Erro ao buscar detalhes.", "error");
  }
}

async function addGame(event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const platform = document.getElementById("platform").value;
  const status = document.getElementById("status").value;
  const urlImage = document.getElementById("urlImage").value;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, platform, status, urlImage }),
    });

    if (response.ok) {
      showMessage("Jogo adicionado com sucesso!");
      document.getElementById("game-form").reset();
      loadGames();
    } else {
      showMessage("Erro ao adicionar o jogo.", "error");
    }
  } catch (error) {
    showMessage("Erro de conexão.", "error");
  }
}

async function updateGameStatus(id) {
  const newStatus = ["Quero Jogar", "Jogando", "Finalizado"];

  try {
    const resGet = await fetch(`${API_URL}/${id}`);
    const game = await resGet.json();

    let indexAtual = newStatus.indexOf(game.status);
    let proximoStatus = newStatus[(indexAtual + 1) % newStatus.length];

    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: proximoStatus }),
    });

    if (response.ok) {
      showMessage(`Status atualizado para: ${proximoStatus}`);
      loadGames();
    }
  } catch (error) {
    showMessage("Erro ao atualizar.", "error");
  }
}

async function deleteGame(id) {
  if (confirm("Tem certeza que deseja remover este jogo da sua lista?")) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        showMessage("Jogo removido!");
        loadGames();
      }
    } catch (error) {
      showMessage("Erro ao deletar.", "error");
    }
  }
}

async function openEditModal(id) {
  try {
    const game = await checkGameDetails(id);

    console.log({ game });

    // Preenche os inputs do Modal com os dados recuperados
    document.getElementById("edit-id").value = game.id;
    document.getElementById("edit-title").value = game.title;
    document.getElementById("edit-platform").value = game.platform;
    document.getElementById("edit-status").value = game.status;
    document.getElementById("edit-urlImage").value = game.url_image;
    // Abre o Modal na tela usando o Bootstrap via JavaScript
    const editModal = new bootstrap.Modal(document.getElementById("editModal"));
    editModal.show();
  } catch (error) {
    console.error(error);
    showMessage("Erro ao buscar detalhes para edição.", "error");
  }
}

async function saveEdit(event) {
  event.preventDefault();

  const id = document.getElementById("edit-id").value;
  const title = document.getElementById("edit-title").value;
  const platform = document.getElementById("edit-platform").value;
  const status = document.getElementById("edit-status").value;
  const urlImage = document.getElementById("edit-urlImage").value;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, platform, status, urlImage }),
    });

    if (response.ok) {
      showMessage("Jogo editado com sucesso!");

      const modalEl = document.getElementById("editModal");
      const modal = bootstrap.Modal.getInstance(modalEl);
      modal.hide();

      loadGames();
    } else {
      showMessage("Erro ao editar o jogo.", "error");
    }
  } catch (error) {
    showMessage("Erro de conexão.", "error");
  }
}

document.addEventListener("DOMContentLoaded", loadGames);

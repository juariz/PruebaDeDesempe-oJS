import { AuthService } from "../services/authService";


const routes = {
  "#/login": {
    render: () => `
      <div class="flex items-center justify-center h-screen bg-gray-100">
        <form id="login-form" class="bg-white p-8 rounded shadow-md w-80">
          <h2 class="text-2xl font-bold mb-4 text-center text-indigo-600">Cinema Riwi</h2>
          <div class="mb-4">
            <label class="block text-sm font-medium">Usuario</label>
            <input type="text" id="username" class="w-full border p-2 rounded mt-1" required>
          </div>
          <div class="mb-6">
            <label class="block text-sm font-medium">Contraseña</label>
            <input type="password" id="password" class="w-full border p-2 rounded mt-1" required>
          </div>
          <button type="submit" class="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700">Ingresar</button>
          <p id="error-msg" class="text-red-500 text-sm mt-2 hidden"></p>
        </form>
      </div>
    `,
    init: () => {
      document.getElementById("login-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const user = document.getElementById("username").value;
        const pass = document.getElementById("password").value;
        const errorMsg = document.getElementById("error-msg");

        try {
          await AuthService.login(user, pass);
          window.location.hash = "#/dashboard"; // Envía al panel principal
        } catch (err) {
          errorMsg.textContent = err.message;
          errorMsg.classList.remove("hidden");
        }
      });
    }
  },
  "#/dashboard": {
    private: true, 
    render: () => {
      const user = AuthService.getCurrentUser();
      return `
        <div class="p-6">
          <nav class="flex justify-between items-center bg-white p-4 shadow mb-6 rounded">
            <h1 class="text-xl font-bold">Cine Riwi - Panel de ${user?.role.toUpperCase()}</h1>
            <button id="logout-btn" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Cerrar Sesión</button>
          </nav>
          <div class="bg-white p-6 rounded shadow">
            <p class="text-lg">¡Bienvenido, <strong>${user?.username}</strong>!</p>
            <p class="text-gray-600 mt-2">Aquí aparecerán tus funciones y opciones según tu rol.</p>
          </div>
        </div>
      `;
    },
    init: () => {
      document.getElementById("logout-btn").addEventListener("click", () => {
        AuthService.logout();
      });
    }
  }
};

export const router = () => {
  const hash = window.location.hash || "#/login";
  const route = routes[hash];
  const appContainer = document.getElementById("app");

  
  if (!route) {
    appContainer.innerHTML = "<h1 class='p-6 text-2xl font-bold'>404 - Página no encontrada</h1>";
    return;
  }

  if (route.private && !AuthService.isAuthenticated()) {
    window.location.hash = "#/login"; // Bloquea acceso si no está logueado
    return;
  }

  if (hash === "#/login" && AuthService.isAuthenticated()) {
    window.location.hash = "#/dashboard"; // Si ya está logueado, salta el login
    return;
  }

  // --- RENDERIZADO DINÁMICO ---
  appContainer.innerHTML = route.render();
  if (route.init) route.init();
};

// Escuchar cambios de ruta en la URL
window.addEventListener("hashchange", router);

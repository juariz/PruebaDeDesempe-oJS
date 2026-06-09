const API_URL = "http://localhost:3000/users";

export const AuthService = {
  async login(username, password) {
    try {
      const response = await fetch(`${API_URL}?username=${username}&password=${password}`);
      const users = await response.json();

      if (users.length > 0) {
        const user = users[0];
        // Guardamos los datos de sesión de forma segura
        localStorage.setItem("user_session", JSON.stringify({
          id: user.id,
          username: user.username,
          role: user.role
        }));
        return user;
      }
      throw new Error("Credenciales incorrectas");
    } catch (error) {
      console.error("Error en login:", error);
      throw error;
    }
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem("user_session"));
  },

  logout() {
    localStorage.removeItem("user_session");
    window.location.hash = "#/login"; // Redirige de inmediato
  },

  isAuthenticated() {
    return this.getCurrentUser() !== null;
  }
};

export class UserService {
  #urlService = 'https://jsonplaceholder.typicode.com/users/';

  async obtenerUsuario(userId) {
    const response = await fetch(this.#urlService + userId);
    const json = await response.json(); // ✅
    return json;
  }
}
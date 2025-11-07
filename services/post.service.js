export class PostService {
  #urlService = 'https://jsonplaceholder.typicode.com/posts/';
  #urlComments = '/comments'; // ✅ sin barra final

  async obtenerPosts(postId) {
    const response = await fetch(this.#urlService + postId);
    const json = await response.json(); // ✅
    return json;
  }

  async obtenerComentarios(postId) {
    const response = await fetch(this.#urlService + postId + this.#urlComments);
    const json = await response.json(); // ✅
    return json;
  }
}
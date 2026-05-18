class UsuariosApi {
  constructor(request) {
    this.request = request;
  }
  listarUsuarios() {
    return this.request.get("/usuarios");
  }
  criarUsuario(payload) {
    return this.request.post("/usuarios", {
      data: payload,
    });
  }
  buscarUsuarioPorId(id){ 
    return this.request.get(`/usuarios/${id}`)
  }
  deleteUsers(id){
    return this.request.delete(`/usuarios/${id}`)
  }
}
module.exports = UsuariosApi
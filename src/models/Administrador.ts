class Administrador extends Usuario {
  constructor(nome, email, novoCodigoSeguranca) {
    super(nome, email); // chama o construtor da superclasse
    this.codigoSeguranca = novoCodigoSeguranca; // define novo código de segurança
  }
}

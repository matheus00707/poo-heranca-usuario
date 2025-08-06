import './App.css'
import { useEffect } from 'react'

// Superclasse Usuario
class Usuario {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
    this.senha = '123'; // senha padrão
  }

  autenticar(senha) {
    return this.senha === senha;
  }
}

// Subclasse Administrador
class Administrador extends Usuario {
  constructor(nome, email, novoCodigoSeguranca) {
    super(nome, email);
    this.codigoSeguranca = novoCodigoSeguranca;
  }
}

function App() {
  useEffect(() => {
    const usuario1 = new Usuario('João', 'joao@email.com');
    console.log(usuario1.autenticar('123')); // true
    console.log(usuario1.autenticar('senhaErrada')); // false

    const admin1 = new Administrador('Maria', 'maria@email.com', 'ABC123');
    console.log(admin1.nome); // Maria
    console.log(admin1.codigoSeguranca); // ABC123
  }, []);

  return (
    <div className="App">
      <h1>Verifique o console para os testes de autenticação</h1>
    </div>
  )
}

export default App

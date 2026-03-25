import { useEffect, useState, useRef } from "react";
import "./style.css";
import Trash from "../../assets/lixeira.avif";
import api from "../../services/api";

function Home() {
 
  const [users, setUsers] = useState([]);

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers() {
    try {
      const usersFromApi = await api.get("/usuarios");
      setUsers(usersFromApi.data); 
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    }
  }

  async function createUsers(){
    await api.post("/usuarios",{
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value,
    });
    getUsers();
  }

  async function deleteUsers(id) {
      await api.delete(`/usuarios/${id}`);
    getUsers();
      
  }
  
  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input name="name" type="text" placeholder="Nome" ref={inputName} />
        <input name="age" type="number" placeholder="Idade" ref={inputAge}/>
        <input name="email" type="email" placeholder="Email" ref={inputEmail} />
        <button type="button" className="btn-form" onClick={createUsers}>
          Cadastrar
        </button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>Nome: {user.name}</p>
            <p>Idade: {user.age}</p>
            <p>Email: {user.email}</p>
          </div>

          <button className="btn-trash" onClick={() => deleteUsers(user.id)}>
            <img src={Trash} className="img-trash" alt="Lixeira" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
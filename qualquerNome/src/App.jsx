// https://jsonplaceholder.typicode.com/users

 import { useState } from "react";

import axios from "axios";

 

export default function App() {

  const [usuarios, setUsuarios] = useState([]);

  const [loading, setLoading] = useState(false);

 

  async function buscarUsuarios() {

    setLoading(true);

    try {

      const response = await axios.get('https://jsonplaceholder.typicode.com/users');

      setUsuarios(response.data);

    } catch (error) {

      console.error("Erro!", error);

    } finally {

      setLoading(false);

    }

  }

 

  return ( 
    <div>

      <button onClick={buscarUsuarios}>Buscar usuários</button>


    {loading ? <p>Carregando...</p>: (
      usuarios.map(u => <div key={u.id}><hr/> Nome: {u.name} <br/> Email: {u.email} <br/> Cidade: {u.address.city}</div>) 
      )}

    </div>
   );

}


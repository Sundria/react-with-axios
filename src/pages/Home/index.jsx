import { useEffect, useState, useRef } from "react";
import "./style.css";
import api from "../../services/api.js";
function Home() {
  const [users, setUsers] = useState([]);

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers() {
    const usersFromApi = await api.get("/usuarios");
    setUsers(usersFromApi.data);
  }
  async function createUsers() {
    try {
      await api.post("/usuarios", {
        name: inputName.current.value,
        age: inputAge.current.value,
        email: inputEmail.current.value,
      });
    } catch (error) {
      return alert(error);
    }
    getUsers();
    inputName.current.value = "";
    inputAge.current.value = "";
    inputEmail.current.value = "";
  }

  async function deleteUser(id) {
    try {
      await api.delete(`/usuarios/${id}`);
    } catch (error) {
      return alert(error);
    }
    getUsers();
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="flex">
      <div className="container w-fit mx-auto">
        <form
          action=""
          className="flex flex-col gap-6 items-center mt-4 bg-cyan-950 p-4 rounded-2xl"
        >
          <h1 className="text-3xl text-teal-500 font-bold">
            Cadastro de Usuários
          </h1>
          <input
            type="text"
            name="nome"
            placeholder="Nome"
            ref={inputName}
            className="border w-full border-blue-400 rounded-full py-2 px-4 text-white outline-none"
          />
          <input
            type="text"
            inputMode="numericz"
            name="idade"
            placeholder="Idade"
            ref={inputAge}
            className="border w-full border-blue-400 rounded-full py-2 px-4 text-white outline-none"
            min={1}
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            ref={inputEmail}
            className="border w-full border-blue-400 rounded-full py-2 px-4 text-white outline-none"
          />
          <button
            type="button"
            onClick={createUsers}
            className="p-3 bg-zinc-600 cursor-pointer rounded-full w-full text-white hover:opacity-80"
          >
            Cadastrar
          </button>
        </form>
        {users.map((user) => (
          <div
            key={user.id}
            className="flex justify-between items-center p-4 mt-5 bg-cyan-950 rounded-2xl"
          >
            <div className="flex flex-col gap-1">
              <p className="font-bold text-amber-50">
                Nome: <span className="font-light">{user.name}</span>
              </p>
              <p className="font-bold text-amber-50">
                Idade: <span className="font-light">{user.age}</span>
              </p>
              <p className="font-bold text-amber-50">
                Email: <span className="font-light">{user.email}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => deleteUser(user.id)}
              className="cursor-pointer text-red-700 hover:opacity-80 h-min w-min"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-7"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;

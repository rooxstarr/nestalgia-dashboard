import "../styles/Personal.css"
import UsuarioCard from "../components/UsuarioCard";
import { Search } from "lucide-react"
import { useState } from "react";

// usuarios es una vista porque es una pantalla completa
// pero la tarjeta de cada usuario es un componente porque es una pieza que se repite dentro de esa pantalla

// como es un usuario en mi app, hago la interfaz lo más fácil posible y con mis nombres
interface Usuario {
    usuario: string;
    nombre: string;
    correo: string;
    foto: string;
    pais: string;
    fechaRegistro: string;
}

function Usuarios() {
    // lista de usuarios ya traducidos a mi forma. empieza vacía
    const [listaUsuarios, setListaUsuarios] = useState<Usuario[]>([]);
    const [busqueda, setBusqueda] = useState(""); // lo que se escribe en el buscador, también empieza vacío
    const [cargando, setCargando] = useState(false); // estamos cargando? pues al principio no

    // pide usuarios a la api, los traduce a mi forma y los guarda en el estado
    async function meterUsuarios() {
        setCargando(true);
        try {
            const respuesta = await fetch("https://randomuser.me/api/?results=48&nat=es,mx,fr,gb,us,br,de,nz,au,ca,ie,nl&seed=nestalgia");

            if (!respuesta.ok) {
                throw new Error("No se han podido cargar los usuarios");
            }

            const datos = await respuesta.json();
            console.log(datos);

            // mapeo: para cada usuario de la api creo un usuario con mis nombres
            const usuarios: Usuario[] = datos.results.map((usuarioAPI) => {
                const usuario: Usuario = {
                    usuario: usuarioAPI.login.username,
                    nombre: usuarioAPI.name.first + " " + usuarioAPI.name.last, // junto nombre y apellido
                    correo: usuarioAPI.email,
                    foto: usuarioAPI.picture.large,
                    pais: usuarioAPI.location.country,
                    // la fecha viene en formato raro, la paso a día/mes/año
                    fechaRegistro: new Date(usuarioAPI.registered.date).toLocaleDateString("es-ES")
                };
                return usuario;
            })

            setListaUsuarios(usuarios);

        } catch (error) {
            console.error(error);
        } finally {
            setCargando(false);
        }
    }

    // me quedo solo con los usuarios cuyo nombre de usuario tiene lo que he escrito (sin la @)
    const usuariosConFiltro = listaUsuarios.filter((usuario) => usuario.usuario.toLowerCase().includes(busqueda.replace("@", "").toLowerCase()))

    let mensajeDeCarga = null;

    if (cargando === true) {
        mensajeDeCarga = <p className="mensaje-carga">Cargando datos del servidor…</p>;
    }

    return (
        <div className="personal">
            <h2>Usuarios</h2>
            <p className="subtitulo">Todas las cuentas registradas en Nestalgia</p>

            <div className="barrita-busqueda">
                <div className="buscador">
                    <Search size={18} color="#4F72BD"></Search>
                    <input type="text" placeholder="Escribe el nombre de usuario" value={busqueda} onChange={(busqueda) => setBusqueda(busqueda.target.value)}></input>
                </div>

                <button onClick={() => meterUsuarios()}>Buscar usuarios</button>
            </div>
            {mensajeDeCarga}

            {listaUsuarios.length > 0 && busqueda !== "" && usuariosConFiltro.length === 0 && (
                <p className="sin-resultados">No existe ningún usuario con el nombre "{busqueda}"</p>
            )}

            <div className="empleados">
                {usuariosConFiltro.map((u) => <UsuarioCard key={u.usuario} usuario={u.usuario} nombre={u.nombre} correo={u.correo} foto={u.foto} pais={u.pais} fechaRegistro={u.fechaRegistro} />)}
            </div>
        </div>
    )
}

export default Usuarios;
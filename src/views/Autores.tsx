import "../styles/Autores.css"
import AutorCard from "../components/AutorCard";
import { Search } from "lucide-react"
import { useState } from "react";

// autores es una vista porque es una pantalla completa
// y la ficha de autor es un componente porque se repite dentro de ella

// así es un autor en mi app: con los datos que pidió alejandro y con mis nombres
interface Autor {
    nombre: string;
    nacimiento: string;
    obras: number;
    obraConocida: string;
}

function Autores() {
    // lista de autores ya traducidos a mi forma. empieza vacía
    const [listaAutores, setListaAutores] = useState<Autor[]>([]);
    const [busqueda, setBusqueda] = useState(""); // lo que se escribe en el buscador
    const [cargando, setCargando] = useState(false); // estamos cargando? al principio no
    const [aviso, setAviso] = useState(""); // mensaje para avisar de lo que pasa. empieza vacío

    // pide los autores a open library, los traduce a mi forma y los guarda en el estado
    async function buscarAutores() {
        // si no se ha escrito nada, aviso y no llamo a la api
        if (busqueda.trim() === "") {
            setAviso("Escribe el nombre de un autor para buscar");
            setListaAutores([]);
            return;
        }

        setAviso(""); // si se ha escrito algo, borro el aviso anterior
        setCargando(true);
        try {
            // pido solo 12 resultados para que vaya rápido
            const respuesta = await fetch(`https://openlibrary.org/search/authors.json?q=${busqueda}&limit=12`);

            if (!respuesta.ok) {
                throw new Error("No se han podido cargar los autores");
            }

            const datos = await respuesta.json();
            console.log(datos);

            // en open library los autores vienen dentro de docs
            // si la lista está vacía es que no ha encontrado ningún autor
            if (datos.docs.length === 0) {
                setListaAutores([]);
                setAviso(`No hay ningún autor que coincida con "${busqueda}"`);
                return;
            }

            // si a un autor le falta algún dato, pongo un texto por defecto para que no pete
            const autores: Autor[] = datos.docs.map((autorAPI) => {
                const autor: Autor = {
                    nombre: autorAPI.name,
                    nacimiento: autorAPI.birth_date ? autorAPI.birth_date : "fecha desconocida",
                    obras: autorAPI.work_count,
                    obraConocida: autorAPI.top_work ? autorAPI.top_work : "Desconocida"
                };
                return autor;
            })

            setListaAutores(autores);

        } catch (error) {
            console.error(error);
            setAviso("No se han podido cargar los autores.");
        } finally {
            setCargando(false);
        }
    }

    let mensajeDeCarga = null;

    if (cargando === true) {
        mensajeDeCarga = <p className="mensaje-carga">Cargando datos del servidor…</p>;
    }

    return (
        <div className="autores">
            <h2>Autores</h2>
            <p className="subtitulo">Consulta los autores, sus libros y su obra más conocida</p>
            <div className="barrita-busqueda">
                <div className="buscador">
                    <Search size={18} color="#4F72BD"></Search>
                    <input type="text" placeholder="Escribe el nombre del autor" value={busqueda} onChange={(busqueda) => setBusqueda(busqueda.target.value)}></input>
                </div>

                <button onClick={() => buscarAutores()}>Buscar autores</button>
            </div>
            {mensajeDeCarga}

            {aviso !== "" && <p className="sin-resultados">{aviso}</p>}

            <div className="lista-autores">
                {listaAutores.map((a) => <AutorCard nombre={a.nombre} nacimiento={a.nacimiento} obras={a.obras} obraConocida={a.obraConocida} />)}
            </div>
        </div>
    )
}

export default Autores;
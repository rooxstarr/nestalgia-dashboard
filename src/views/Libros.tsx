import "../styles/Libros.css"
import LibroCard from "../components/LibroCard";
import { Search } from "lucide-react"
import { useState } from "react";

// libros es una vista porque es una pantalla completa
// y la tarjeta de libro es un componente porque se repite dentro de ella

// así es un libro en mi app: con los datos que pidió alejandro y con mis nombres
interface Libro {
    titulo: string;
    autor: string;
    anio: string;
    genero: string;
    sinopsis: string;
    portada: string;
}

function Libros() {
    // lista de libros ya traducidos a mi forma. empieza vacía
    const [listaLibros, setListaLibros] = useState<Libro[]>([]);
    const [busqueda, setBusqueda] = useState(""); // lo que se escribe en el buscador
    const [cargando, setCargando] = useState(false); // estamos cargando? al principio no
    const [aviso, setAviso] = useState(""); // mensaje para avisar de lo que pasa. empieza vacío

    // la clave de google books la leo del .env (no está en el código ni en github)
    const clave = import.meta.env.VITE_GOOGLE_BOOKS_KEY;

    // pide los libros a google books, los traduce a mi forma y los guarda en el estado
    async function buscarLibros() {

        // si no se ha escrito nada, aviso y no llamo a la api
        if (busqueda.trim() === "") {
            setAviso("Escribe un título o ISBN para buscar");
            setListaLibros([]);
            return;
        }

        setAviso(""); // si se ha escrito algo, borro el aviso anterior

        setCargando(true);
        try {
            // con comillas invertidas meto en la url lo que se ha buscado y mi clave
            // pido solo 10 resultados para que vaya rápido
            const respuesta = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${busqueda}&maxResults=12&key=${clave}`);

            if (!respuesta.ok) {
                throw new Error("No se han podido cargar los libros");
            }

            const datos = await respuesta.json();
            console.log(datos);

            // si google no devuelve items es que no ha encontrado ningún libro
            if (!datos.items) {
                setListaLibros([]);
                setAviso(`No hay ningún libro que coincida con "${busqueda}"`);
                return;
            }

            // los libros vienen dentro de items, y los datos de cada libro dentro de volumeInfo
            // si a un libro le falta algún dato, pongo un texto por defecto para que no pete
            const libros: Libro[] = datos.items.map((libroAPI) => {
                const info = libroAPI.volumeInfo;
                const libro: Libro = {
                    titulo: info.title,
                    autor: info.authors ? info.authors.join(", ") : "Autor desconocido",
                    anio: info.publishedDate ? info.publishedDate.slice(0, 4) : "Sin fecha",
                    genero: info.categories ? info.categories[0] : "Sin género",
                    sinopsis: info.description ? info.description : "Sin sinopsis",
                    portada: info.imageLinks ? info.imageLinks.thumbnail.replace("http:", "https:") : ""
                };
                return libro;
            })

            setListaLibros(libros);

        } catch (error) {
            console.error(error);
            setAviso("No se han podido cargar los libros.");
        } finally {
            setCargando(false);
        }
    }

    let mensajeDeCarga = null;

    if (cargando === true) {
        mensajeDeCarga = <p className="mensaje-carga">Cargando datos del servidor…</p>;
    }

    return (
        <div className="libros">
            <h2>Libros</h2>
            <p className="subtitulo">Busca cualquier libro del catálogo por título o ISBN</p>
            <div className="barrita-busqueda">
                <div className="buscador">
                    <Search size={18} color="#4F72BD"></Search>
                    <input type="text" placeholder="Escribe el título o el ISBN" value={busqueda} onChange={(busqueda) => setBusqueda(busqueda.target.value)}></input>
                </div>

                <button onClick={() => buscarLibros()}>Buscar libros</button>
            </div>

            {mensajeDeCarga}
            {aviso !== "" && <p className="sin-resultados">{aviso}</p>}

            <div className="lista-libros">
                {listaLibros.map((l) => <LibroCard titulo={l.titulo} autor={l.autor} anio={l.anio} genero={l.genero} sinopsis={l.sinopsis} portada={l.portada} />)}
            </div>
        </div>
    )
}

export default Libros;
import "../styles/Sidebar.css";
import { useTemaStore } from "../store/useTemaStore";
import { Moon, Sun } from "lucide-react";

// una función que recibe el nombre de la sección y no devuelve nada
interface Props {
    setSeccion: (seccion: string) => void // aquí no pongo null porque los botones nuncah arán que sea null
}

function Sidebar({ setSeccion }: Props) {

    const tema = useTemaStore((s) => s.tema);
    const cambiarTema = useTemaStore((s) => s.cambiarTema);

    return (
        <div className="sidebar">
            {/* cuando hagan clic en este botón, ejecuta setSeccion('Personal') */}
            <button onClick={() => setSeccion("Libros")}>Libros</button>
            <button onClick={() => setSeccion("Autores")}>Autores</button>
            <button onClick={() => setSeccion("Usuarios")}>Usuarios</button>

            {/* solo el icono; el title es el texto que sale al pasar el ratón, para que se sepa qué hace */}
            <button className="boton-tema" title={tema === "claro" ? "Cambiar a modo oscuro" : "Cambiar a modo claro"} onClick={() => cambiarTema()}>
                {tema === "claro" ? <Moon /> : <Sun />}
            </button>
        </div>
    )
}

export default Sidebar;
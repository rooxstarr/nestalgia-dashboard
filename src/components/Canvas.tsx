import "../styles/Canvas.css";
import Autores from "../views/Autores";
import Libros from "../views/Libros";
import Usuarios from "../views/Usuarios";

// canvas necesita recibir una sección que puede ser un texto o nada
interface Props {
    seccion: string | null;
}

// si sección es igual a personal, entonces pinta la pantalla personal (así con todos)
function Canvas({ seccion }: Props) {
    return (
        <div className="canvas">
            {seccion === "Libros" && <Libros />}
            {seccion === "Autores" && <Autores />}
            {seccion === "Usuarios" && <Usuarios />}
        </div>
    )
}

export default Canvas;
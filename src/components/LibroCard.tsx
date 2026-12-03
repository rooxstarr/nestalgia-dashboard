import "../styles/LibroCard.css"

// la tarjeta necesita recibir esto de libros
interface Props {
    titulo: string;
    autor: string;
    anio: string;
    genero: string;
    sinopsis: string;
    portada: string;
}

// saco estos 6 datos y tienen la forma que dice mi lista de huequitos props
function LibroCard({ titulo, autor, anio, genero, sinopsis, portada }: Props) {
    return (
        <div className="tarjetaLibro">
            {/* si el libro no tiene portada, no pinto la imagen */}
            {portada !== "" && <img src={portada} alt={titulo}></img>}
            <h3>{titulo}</h3>
            <p className="autor">{autor} · {anio}</p>
            <p className="genero">{genero}</p>
            <p className="sinopsis">{sinopsis}</p>
        </div>
    )
}

export default LibroCard;
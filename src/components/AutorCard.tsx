import "../styles/AutorCard.css"

// la tarjeta necesita recibir esto de autores
interface Props {
    nombre: string;
    nacimiento: string;
    obras: number;
    obraConocida: string;
}

// saco estos 4 datos y tienen la forma que dice mi lista de huequitos props
function AutorCard({ nombre, nacimiento, obras, obraConocida }: Props) {

    // saco las iniciales del nombre: "J. R. R. Tolkien" → "JR"
    // separo el nombre por espacios, cojo la primera letra de cada palabra y me quedo con las 2 primeras
    const iniciales = nombre.split(" ").map((palabra) => palabra[0]).slice(0, 2).join("");

    return (
        <div className="tarjetaAutor">
            {/* parte izquierda: el círculo con las iniciales */}
            <div className="iniciales">{iniciales}</div>

            {/* parte derecha: los datos */}
            <div className="datosAutor">
                <h3>{nombre}</h3>
                <p className="nacimiento">Nació en {nacimiento}</p>
                <p className="obras">{obras} libros escritos</p>
                <p className="conocida">Su obra más conocida: <span>{obraConocida}</span></p>
            </div>
        </div>
    )
}

export default AutorCard;
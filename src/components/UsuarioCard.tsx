import "../styles/UsuarioCard.css"

// mi lista de huequitos
interface Props {
    usuario: string;
    nombre: string;
    correo: string;
    foto: string;
    pais: string;
    fechaRegistro: string;
}

// saco estos 6 datos y tienen la forma que dice mi lista de huequitos props
function UsuarioCard({ usuario, nombre, correo, foto, pais, fechaRegistro }: Props) {
    return (
        <div className="tarjetaUsuario">
            <img src={foto} alt={nombre}></img>
            <h3>{nombre}</h3>
            <p className="arroba">@{usuario}</p>
            <p>{correo}</p>
            <p className="textito">{pais} · Desde el {fechaRegistro}</p>
        </div>
    )
}

export default UsuarioCard
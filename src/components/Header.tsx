import "../styles/Header.css";
import { useState, useEffect } from "react";

function Header() {

    // esto me guarda la hora actual como texto
    const [hora, setHora] = useState(() => new Date().toLocaleTimeString());

    useEffect(() => {
        const reloj = setInterval(() => {
            setHora(new Date().toLocaleTimeString());
        }, 1000);

        // si el header desaparece paro el reloj
        return () => clearInterval(reloj);
    }, [])


    return (
        <div className="header">
            {/* agrupo el logo y los texxtos para que vayan juntitos a la izq */}
            <div className="marca">
                <img src="/nestalgia-cejitas.png" alt="Logo Nestalgia" className="logo"></img>
                {/* aquí agrupo el nombre y la frasecilla una debajo de la otra */}
                <div>
                    <h1>Nestalgia</h1>
                    <p className="eslogan">Panel de administración · Libros, autores y usuarios</p>
                </div>
            </div>
            {/* esto me pinta la variable hora */}
            <p className="hora">{hora}</p>
        </div>
    )
}

export default Header;
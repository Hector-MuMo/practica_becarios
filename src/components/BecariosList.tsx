import type { Becario } from '../types/becario'

import '../styles/becariosList.css'

interface BecariosListProps {
    becario: Becario
}

const BecariosList = ({becario}: BecariosListProps) => {
    return (
        <div className='becario-container'>
            <h3 className='becario-title'>{becario.name.first} {becario.name.last}</h3>
            <figure className='becario-picture'>
                <img src={becario.picture.large} alt={becario.name.first} />
            </figure>
            <div className='becario-info'>
                <li>
                    <span>Edad:</span> 
                    <p>{becario.registered.age}</p> 
                </li>
                <li>
                    <span>Telefono:</span> 
                    <p>{becario.cell}</p> 
                </li>
                <li>
                    <span>Correo:</span> 
                    <p>{becario.email}</p> 
                </li>
                <li>
                    <span>Ciudad:</span> 
                    <p>{becario.location.city}</p> 
                </li>
            </div>
        </div>
    )
}

export default BecariosList
import type { Becario } from '../types/becario'

import '../styles/becariosList.css'

interface BecariosListProps {
    becario: Becario
}

const BecariosList = ({becario}: BecariosListProps) => {
    return (
        <div className='becario-container'>
            <h3 className='becario-title'>Becario {becario.name}</h3>
            <div className='becario-info'>
                <li>
                    <span>Usuario:</span> 
                    <p>{becario.username}</p> 
                </li>
                <li>
                    <span>Telefono:</span> 
                    <p>{becario.phone}</p> 
                </li>
                <li>
                    <span>Correo:</span> 
                    <p>{becario.email}</p> 
                </li>
                <li>
                    <span>Ciudad:</span> 
                    <p>{becario.address.city}</p> 
                </li>
                <li>
                    <span>Empresa:</span> 
                    <p>{becario.company.name}</p> 
                </li>
            </div>
        </div>
    )
}

export default BecariosList
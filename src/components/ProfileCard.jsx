import './styles/ProfileCard.css';

const ProfileCard = ({ nombre, profesion, descripcion, avatar }) => {
    return (
        <div className='profile-card-container'>
            <div className='profile-card-encabezado'>
                <h3>Perfil</h3>
                {/* Usamos el path absoluto si la imagen está en public, o importación si está en assets */}
                <div className="status-dot"></div> 
            </div>
            
            <div className='profile-card-avatar-nombre'>
                <img className='avatar-mask' src={avatar} alt={nombre} />
                <div>
                    <h2 className="nombre-texto">{nombre}</h2>
                    <p className="profesion-texto">💻 {profesion}</p>
                </div>
            </div>
            
            <div className='profile-card-datos'>
                <p className="descripcion-texto">{descripcion}</p>
            </div>
            
            <div className='profile-card-botones'>
                <button className='boton-follow'>Seguir</button>
                <button className='boton-message'>Mensaje</button>
            </div>
        </div>
    )
}

export default ProfileCard;
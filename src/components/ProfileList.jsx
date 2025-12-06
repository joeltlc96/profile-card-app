import ProfileCard from './ProfileCard';
import './styles/ProfileCard.css'; 

const ProfileList = ({ perfiles }) => {
    return (
        <div className="lista-perfiles">
            {perfiles.map((perfil) => (
                <ProfileCard 
                    key={perfil.id}
                    nombre={perfil.nombre}
                    profesion={perfil.profesion}
                    descripcion={perfil.descripcion}
                    avatar={perfil.avatar}
                />
            ))}
        </div>
    );
};

export default ProfileList;
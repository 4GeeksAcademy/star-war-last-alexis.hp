import { useEffect, useState } from "react";
import { getPersonajesForId } from "../services/servicesApi";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";





export const PersonajesInfo = () => {

    const [personaje, setPersonaje] = useState(null);

    const navigate = useNavigate();

    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            const data = await getPersonajesForId(id);
            setPersonaje(data.result);
            console.log(data)
        };

        fetchData();
    }, [id]);


    return (
        <>


            {!personaje ? (
                <div class="loader">
                    <h1>Cargando Personaje</h1>
                </div>
            ) : (
                <div class="card w-50 mx-auto mt-2 text-center" >
                    <h3 class="card-header">{personaje.properties.name}</h3>
                    <div class="card-body">
                        <h4 class="card-title">{personaje.description}</h4>
                        <p class="card-text" style={{fontSize: "25px"}}>Cumpleaños: {personaje.properties.birth_year}</p>
                        <p class="card-text" style={{fontSize: "25px"}}>Color de ojos: {personaje.properties.eye_color}</p>
                        <p class="card-text" style={{fontSize: "25px"}}>Peso: {personaje.properties.mass}kg</p>
                        <p class="card-text" style={{fontSize: "25px"}}>Altura: {personaje.properties.height}cm</p>
                        <p class="card-text" style={{fontSize: "25px"}}>Color de piel: {personaje.properties.skin_color}</p>
                        <p class="card-text" style={{fontSize: "25px"}}>Genero: {personaje.properties.gender}</p>
                        <button type="button" onClick={() => navigate("/home")} class="btn btn-primary btn-sm ms-3 mb-3" style={{width: "100px"}}>VOLVER ATRAS</button>
                    </div>
                </div>
            )}
        </>

    );

};
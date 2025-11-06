import { useEffect, useState } from "react";
import { getplanetasForId } from "../services/servicesApi";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";





export const PlanetasInfo = () => {

    const [planeta, setplaneta] = useState(null);

    const navigate = useNavigate();

    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            const data = await getplanetasForId(id);
            setplaneta(data.result);
            console.log(data)
        };

        fetchData();
    }, [id]);


    return (
        <>


            {!planeta ? (
                <div class="loader">
                    <h1>Cargando planeta</h1>
                </div>
            ) : (
                <div className="card w-50 mx-auto mt-2 text-center">
                    <h3 className="card-header">{planeta.properties?.name}</h3>

                    <div className="card-body">
                        <h4 className="card-title">{planeta.description}</h4>
                        <p className="card-text" style={{fontSize: "25px" }}>Clima: {planeta.properties?.climate}</p>
                        <p className="card-text" style={{fontSize: "25px" }}>Terreno: {planeta.properties?.terrain}</p>
                        <p className="card-text" style={{fontSize: "25px" }}>Diámetro: {planeta.properties?.diameter} km</p>
                        <p className="card-text" style={{fontSize: "25px" }}>Población: {planeta.properties?.population}</p>
                        <p className="card-text" style={{fontSize: "25px" }}>Gravedad: {planeta.properties?.gravity}</p>
                        <p className="card-text" style={{fontSize: "25px" }}> Periodo orbital: {planeta.properties?.orbital_period} días</p>
                        <p className="card-text" style={{fontSize: "25px" }}>Rotación: {planeta.properties?.rotation_period} horas</p>
                        <p className="card-text" style={{fontSize: "25px" }}>Agua superficial: {planeta.properties?.surface_water}%</p>

                        <button
                            type="button"
                            onClick={() => navigate("/home")}
                            className="btn btn-primary btn-sm ms-3 mb-3"
                            style={{ width: "100px" }}
                        >
                            VOLVER ATRÁS
                        </button>
                    </div>
                </div>

            )}
        </>

    );

};
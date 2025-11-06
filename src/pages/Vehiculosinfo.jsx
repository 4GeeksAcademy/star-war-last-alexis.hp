import { useEffect, useState } from "react";
import { getVehiculosForId } from "../services/servicesApi";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";





export const VehiculosInfo = () => {

    const [vehiculo, setVehiculo] = useState(null);

    const navigate = useNavigate();

    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            const data = await getVehiculosForId(id);
            setVehiculo(data.result);
            console.log(data)
        };

        fetchData();
    }, [id]);


    return (
        <>


            {!vehiculo ? (
                <div class="loader">
                    <h1>Cargando Vehiculos</h1>
                </div>
            ) : (
                <div className="card w-50 mx-auto mt-2 text-center">
                    <h3 className="card-header">{vehiculo.properties?.name}</h3>

                    <div className="card-body">
                        <h4 className="card-title">{vehiculo.properties?.model}</h4>
                        <p className="card-text" style={{ fontSize: "22px" }}>Clase de vehículo: {vehiculo.properties?.vehicle_class}</p>
                        <p className="card-text" style={{ fontSize: "22px" }}>Fabricante: {vehiculo.properties?.manufacturer}</p>
                        <p className="card-text" style={{ fontSize: "22px" }}>Longitud: {vehiculo.properties?.length} m</p>
                        <p className="card-text" style={{ fontSize: "22px" }}>Velocidad máxima: {vehiculo.properties?.max_atmosphering_speed} km/h</p>
                        <p className="card-text" style={{ fontSize: "22px" }}>Capacidad de carga: {vehiculo.properties?.cargo_capacity} kg</p>
                        <p className="card-text" style={{ fontSize: "22px" }}>Tripulación: {vehiculo.properties?.crew}</p>
                        <p className="card-text" style={{fontSize: "22px" }}>Consumibles: {vehiculo.properties?.consumables}</p>
                        <p className="card-text" style={{fontSize: "22px" }}>Costo: {vehiculo.properties?.cost_in_credits}</p>
                        <button
                            type="button"
                            onClick={() => navigate("/home")}
                            className="btn btn-primary btn-sm mt-3"
                            style={{ width: "150px" }}
                        >
                            VOLVER ATRÁS
                        </button>
                    </div>
                </div>
            )}
        </>

    );

};
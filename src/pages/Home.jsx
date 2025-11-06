import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { getPersonajes, getPlanetas, getVehiculos } from "../services/servicesApi.jsx";
import { useNavigate } from "react-router-dom";




export const Home = () => {
	const { store, dispatch } = useGlobalReducer()

	const navigate = useNavigate();

	const [personajes, setPersonajes] = useState(null);
	const [planetas, setPlanetas] = useState(null);
	const [Vehiculos, setVehiculos] = useState(null);
	

	useEffect(() => {
		const fetchData = async () => {
			const planetas = await getPlanetas();
			console.log(planetas);
		};

		fetchData();
	}, []);

	useEffect(() => {
		const fetchData = async () => {
			const data = await getPersonajes();
			setPersonajes(data.results);
		};
		fetchData();
	}, []);

	useEffect(() => {
		const fetchData = async () => {
			const data = await getPlanetas();
			setPlanetas(data.results);
		};
		fetchData();
	}, []);

	
	useEffect(() => {
		const fetchData = async () => {
			const data = await getVehiculos();
			setVehiculos(data.results);
		};
		fetchData();
	}, []);

	


	return (
		<>
			<div className="container">
				<h1 className="mt-4">Personajes:</h1>
				<div className="row  d-flex justify-content-around mt-3">
					{!personajes ? (
						<div class="loader">
							<h1>Cargando Personajes</h1>
						</div>
					) : (personajes.map((personaje) => (
						<div key={personaje.uid} className="col-md-3 col-12 mt-2">
							<div className="card mi-caja-reservas" style={{ width: "18rem;" }}>
								<img className="border-bottom " src="/src/assets/img/Person.jpg" />
								<div>
									<h4 className="ms-3 mt-2">{personaje.name}</h4>
									<button type="button" onClick={() => navigate(`/personaje/${personaje.uid}`)} class="btn btn-primary btn-sm ms-3 mb-3" style={{ width: "100px" }}>VER MAS</button>
									<button type="button" onClick={() => dispatch({type: "add_favorito",payload: {name: personaje.name }})} class="btn btn-primary btn-sm ms-3 mb-3" style={{ width: "auto" }}>+❤️</button>
									
								</div>
							</div>
						</div>
					))
					)}

				</div>
			</div >
			<div className="container">
				<h1 className="mt-4">Planetas:</h1>
				<div className="row  d-flex justify-content-around mt-3">
					{!planetas ? (
						<div class="loader">
							<h1>Cargando Planetas</h1>
						</div>
					) : (planetas.map((planeta) => (
						<div key={planeta.uid} className="col-md-3 col-12 mt-2">
							<div className="card mi-caja-reservas" style={{ width: "18rem;" }}>
								<img className="border-bottom " src="/src/assets/img/planeta-removebg-preview.png" />
								<div>
									<h4 className="ms-3 mt-2">{planeta.name}</h4>
									<button type="button" onClick={() => navigate(`/planeta/${planeta.uid}`)} class="btn btn-primary btn-sm ms-3 mb-3" style={{ width: "100px" }}>VER MAS</button>
									<button type="button" onClick={() => dispatch({type: "add_favorito",payload: {name: planeta.name }})} class="btn btn-primary btn-sm ms-3 mb-3" style={{ width: "auto" }}>+❤️</button>
								</div>
							</div>
						</div>
					))
					)}

				</div>
			</div >
			<div className="container">
				<h1 className="mt-4">Vehiculos:</h1>
				<div className="row  d-flex justify-content-around mt-3">
					{!Vehiculos ? (
						<div class="loader">
							<h1>Cargando Vehiculos</h1>
						</div>
					) : (Vehiculos.map((vehiculo) => (
						<div key={vehiculo.uid} className="col-md-3 col-12 mt-2">
							<div className="card mi-caja-reservas" style={{ width: "18rem;" }}>
								<img className="border-bottom " src="/src/assets/img/Lunar-Rover-portada-1593613827-removebg-preview.png" />
								<div>
									<h4 className="ms-3 mt-2">{vehiculo.name}</h4>
									<button type="button" onClick={() => navigate(`/vehiculo/${vehiculo.uid}`)} class="btn btn-primary btn-sm ms-3 mb-3" style={{ width: "100px" }}>VER MAS</button>
									<button type="button" onClick={() => dispatch({type: "add_favorito",payload: {name: vehiculo.name }})} class="btn btn-primary btn-sm ms-3 mb-3" style={{ width: "auto" }}>+❤️</button>
								</div>
							</div>
						</div>
					))
					)}

				</div>
			</div >

		</>
	);
};              
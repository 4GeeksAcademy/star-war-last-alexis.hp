import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";



export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer()

	

	const Navigate = useNavigate();

	return (
		<>

			<nav className="navbar navbar-dark bg-dark">
				<div className="d-flex w-100 justify-content=between">
					<div>
						<img style={{ width: "5vw", marginLeft: "15px" }} onClick={() => Navigate("/home")} src="/src/assets/img/star-wars-logo-22-788051021-removebg-preview.png" />
					</div>
					<div class="btn-group dropstart ms-auto me-3">
						<button type="button" class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
							Dropstart
						</button>
						<ul class="dropdown-menu">
							{store.favoritos.length === 0 ? (
                                <li className="dropdown-item text-muted">No hay favoritos</li>
                            ) : (
                                store.favoritos.map((fav, i) => (
                                    <li key={i} className="dropdown-item d-flex">
                                        {fav.name}
										<p className="ms-2 mt-0 p-0 btn " onClick={()=> dispatch({type: "remove_favorito",payload: { name: fav.name }})}>🗑️</p>
                                    </li>
                                ))
                            )}
						</ul>
					</div>
				</div>
			</nav>

		</>
	);
};
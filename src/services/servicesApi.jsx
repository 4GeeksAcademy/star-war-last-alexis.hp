import React, { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

// PERSONAJES
export const getPersonajes = async () => {
	const response = await fetch("https://www.swapi.tech/api/people/")
	if (!response.ok) {
		console.log("Server Error")
        return("Fatal Error")

	}
	const data = await response.json()
	return data;
}

export const getPersonajesForId = async (id) => {
	const response = await fetch('https://www.swapi.tech/api/people/'+id)
	if (!response.ok) {
		console.log("Server Error")
        return("Fatal Error")

	}
	const data = await response.json()
	return data;
}

// PLANETAS

export const getPlanetas = async () => {
	const response = await fetch("https://www.swapi.tech/api/planets")
	if (!response.ok) {
		console.log("Server Error")
        return("Fatal Error")

	}
	const data = await response.json()
	return data;
}

export const getplanetasForId = async (id) => {
	const response = await fetch("https://www.swapi.tech/api/planets/"+id)
	if (!response.ok) {
		console.log("Server Error")
        return("Fatal Error")

	}
	const data = await response.json()
	return data;
}

// VEICULOS

export const getVehiculos = async () => {
	const response = await fetch("https://www.swapi.tech/api/vehicles")
	if (!response.ok) {
		console.log("Server Error")
        return("Fatal Error")

	}
	const data = await response.json()
	return data;
}

export const getVehiculosForId = async (id) => {
	const response = await fetch("https://www.swapi.tech/api/vehicles/"+id)
	if (!response.ok) {
		console.log("Server Error")
        return("Fatal Error")

	}
	const data = await response.json()
	return data;
}

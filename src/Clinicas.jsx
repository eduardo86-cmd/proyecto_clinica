import { useEffect, useState } from "react";

function Clinicas() {
    const [nombre, setNombre] = useState("");
    const [ciudad, setCiudad] = useState("");
    const [datos, setDatos] = useState([]);

    async function guardar(e) {
        e.preventDefault();
        await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
            },
            body: JSON.stringify({ nombre, ciudad }),
        });

        listado();
    }

    async function listado() {
        const res = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
                Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
            },
        });

        setDatos(await res.json());
    }

    useEffect(() => { listado(); }, []);

    return (
        <div>
            <h1>clinicas</h1>
            <form onSubmit={guardar}>
                <input placeholder="Nombre" onChange={(e)=>setNombre(e.target.value)} />
                <input placeholder="Ciudad" onChange={(e)=>setCiudad(e.target.value)} />
                <button>Guardar</button>
            </form>

            <h1>Listado Clínicas</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Ciudad</th>
                        </tr>
                </thead>
                <tbody>
                    {datos.map((c) => (
                        <tr key={c.id_clinica}>
                            <td>{c.id_clinica}</td>
                            <td>{c.nombre}</td>
                            <td>{c.ciudad}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Clinicas;
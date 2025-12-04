import { useEffect, useState } from "react";

function Pacientes() {
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [clinicaId, setClinicaId] = useState("");
    
    const [clinicas, setClinicas] = useState([]);
    const [datos, setDatos] = useState([]);

    const API = {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
    };

    async function guardar(e) {
        e.preventDefault();

        await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/pacientes", {
            method: "POST",
            headers: { "Content-Type": "application/json", ...API },
            body: JSON.stringify({
                nombre,
                telefono,
                id_clinica: clinicaId   // CLAVE FORÁNEA
            }),
        });

        listado();
    }

    async function listado() {
        const res = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/pacientes", {
            method: "GET",
            headers: { "Content-Type": "application/json", ...API },
        });

        setDatos(await res.json());
    }

    async function traerClinicas() {
        const res = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/clinicas", {
            method: "GET",
            headers: { "Content-Type": "application/json", ...API }
        });

        setClinicas(await res.json());
    }

    useEffect(() => {
        traerClinicas();
        listado();
    }, []);

    return (
        <div>
            <h1>ingrese los pacientes</h1>
            <form onSubmit={guardar}>
                <input placeholder="Nombre" onChange={(e)=>setNombre(e.target.value)} />
                <input placeholder="Teléfono" onChange={(e)=>setTelefono(e.target.value)} />

                <select onChange={(e)=>setClinicaId(e.target.value)} required>
                    <option value="">Seleccione la clínica</option>
                    {clinicas.map(c => (
                        <option key={c.id_clinica} value={c.id_clinica}>
                            {c.nombre}
                        </option>
                    ))}
                </select>

                <button>Guardar</button>
            </form>

            <h1>Listado Pacientes</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Clínica</th>
                        </tr>
                </thead>
                <tbody>
                    {datos.map(p => (
                        <tr key={p.id_paciente}>
                            <td>{p.id_paciente}</td>
                            <td>{p.nombre}</td>
                            <td>{p.telefono}</td>
                            <td>{p.id_clinica}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Pacientes;
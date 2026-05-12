import { useState } from "react"

function Profile(){
    const [email] = useState("micorreo@gmail.com")

    return(
        <div className="container-fluid my-5">
            <div className="card shadow p-4 mx-auto">
                <div className="text-center mb-4">

                    <h1 className="h3 mb-1">Mi perfil</h1>
                    <p className="text-muted mb-0">Información de tu cuenta</p>
                </div>

                <div className="border rounded p-3 mb-4 bg-light">
                    <p className="text-muted mb-1">Correo electrónico</p>
                    <p className="fw-bold mb-0">{email}</p>
                </div>

                <button type="button" className="btn btn-danger w-100">
                    Cerrar Sesión
                </button>
            </div>
        </div>
    )
}

export default Profile

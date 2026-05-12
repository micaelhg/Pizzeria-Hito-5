import { Link } from "react-router";

function NotFound() {
  return (
    <div className="container-fluid py-5 text-center">
        <div className="display-1 mb-3">🍕</div>
        <p className="text-danger fw-bold mb-2">Error 404</p>
        <p className="text-muted mb-4">
          La página que buscas no existe o no está disponible.
        </p>
        <Link to="/home" className="btn btn-danger px-4">
          Volver al inicio
        </Link>
      </div>
  );
}

export default NotFound;

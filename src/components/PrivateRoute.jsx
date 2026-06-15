import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const PrivateRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" />;

  try {
    const decoded = jwtDecode(token);
    return allowedRoles.includes(decoded.role) ? <Outlet /> : <Navigate to="/login" />;
  } catch {
    return <Navigate to="/login" />;
  }
};

export default PrivateRoute;
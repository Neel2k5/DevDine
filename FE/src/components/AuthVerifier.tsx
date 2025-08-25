
import { Navigate } from 'react-router-dom';
import Cookies from "js-cookie";

const AuthVerifier = ({children}:any) => {
    const token = Cookies.get("auth");
    if (!token){
        return <Navigate to="/login" replace></Navigate>
    }
  return (
    <div>{children}</div>
  )
}

export default AuthVerifier
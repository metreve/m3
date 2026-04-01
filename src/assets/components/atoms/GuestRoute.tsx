
import { Navigate } from "react-router-dom"
import { getSession } from "../../../auth"

function GuestRoute({ children }: { children: React.ReactNode }) {
  return getSession() ? <Navigate to="/main" replace /> : <>{children}</>
}

export default GuestRoute
import { Outlet } from "react-router"

export function DesignLayout() {
  return (
    <div className="iroha-container">
      <Outlet />
    </div>
  )
}

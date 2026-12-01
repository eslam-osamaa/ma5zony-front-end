import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import SideBar from "./SideBar";
import { useQuery } from "@tanstack/react-query";
import getUserProfile from "../services/getUserProfile";
import { useContext, useEffect, useState } from "react";
import { ToastContext } from "../App";
import AppLoadingSpinner from "../components/AppLoadingSpinner";
import { useDispatch } from "react-redux";
import { setUser } from "../store/slices/userProfileSlice";
const Layout = () => {
  const { data, isFetching, error, isError } = useQuery({
    queryKey: ["getUserProfile"],
    queryFn: () => getUserProfile(),
    retry: false,
  });
  const toast = useContext(ToastContext);
  useEffect(() => {
    if (isError) {
      toast.current.show({
        severity: "error",
        summary: "فشل",
        detail: error?.message || "حدث خطأ غير متوقع",
        life: 3000,
      });
    }
  }, [isError, error, toast]);
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (data?.data) {
      dispatch(setUser(data?.data));
    }
  }, [data, dispatch])
  return (
    <>
      <div className="w-100">
        <div className="side-bar d-flex w-100">
          <SideBar open={menuOpen} onNavigate={() => setMenuOpen(false)} />
          {menuOpen && (
            <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)} />
          )}
          <div className="main-content w-100" style={{ backgroundColor: "var(--main-bg)" }}>
            <NavBar onMenuClick={() => setMenuOpen((v) => !v)} />
            <Outlet />
          </div>
        </div>
      </div>
      <AppLoadingSpinner isLoading={isFetching} />
    </>
  );
};

export default Layout;

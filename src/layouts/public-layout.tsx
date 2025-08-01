
import {Footer } from "@/components/footer";
import Header from "@/components/ui/header";
import AuthHanlder from "@/handlers/auth-handler.tsx";
import { Outlet } from "react-router-dom";

export const PublicLayout = () => {
  return (
    <div className="w-full">
      {/* handler to store the user data */}
      <AuthHanlder />
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
};
import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import clsx from "clsx";
import User from "@/assets/icons/user";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAuthStore } from "@/store/auth/auth.store";

interface INavbarItemProps {
  label?: string;
  isActive?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

function NavbarItem({ label, onClick, isActive = false, children }: INavbarItemProps) {
  return (
    <li
      onClick={onClick}
      className={clsx("relative group overflow-hidden cursor-pointer px-4 py-2 text-gray-800 rounded-3xl", {
        "bg-neutral-400/40": isActive,
      })}
    >
      <span className="relative z-10">{label || children}</span>

      {!isActive && (
        <span className="absolute top-0 left-0 w-px h-px bg-neutral-400/40 rounded-full z-0 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-600 ease-out group-hover:w-[300%] group-hover:h-[300%]"></span>
      )}
    </li>
  );
}

export default function Navbar() {
  const [isHovered, setIsHovered] = useState(true);
  const [isUserClicked, setIsUserClicked] = useState(false);
  const {deauthenticate} = useAuthStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const logout = () => {
    navigate("/auth/login");
    deauthenticate();
    // Otra lógica de salida de sesión
  };
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsUserClicked(false);
      }}
      className="sticky top-0 z-1000"
    >
      {/* Zona activadora */}
      <div className="h-5 w-full bg-transparent" />
      <nav
        className={clsx(
          "absolute top-0 left-0 w-full flex justify-between items-center py-2 px-2 bg-neutral-200/40 backdrop-blur-[1px] border border-neutral-200/20 rounded-xl mt-2 z-50 transition-all duration-400",
          {
            "opacity-100 translate-y-0 pointer-events-auto": isHovered,
            "opacity-0 -translate-y-4 pointer-events-none": !isHovered,
          }
        )}
      >
        <div className="flex justify-center items-center gap-2">
          <img className="w-10 h-10" src="/images/isotipo-red.webp" alt="isotipo" />
          <img className="h-10" src="/images/logotipo-red.webp" alt="logotipo" />
        </div>

        <ul className="flex gap-8">
          <NavbarItem label="Dashboard" onClick={() => navigate("/panel")} isActive={pathname == "/panel"} />
          <NavbarItem label="Demandas" onClick={() => navigate("/demandas")} isActive={pathname == "/demandas"} />
          <NavbarItem label="Agenda" onClick={() => navigate("/agenda")} isActive={pathname == "/agenda"} />
        </ul>
        <div className="list-none">
          <NavbarItem isActive={isHovered && isUserClicked} onClick={() => setIsUserClicked(true)}>
            <Popover>
              <PopoverTrigger>
                <User />
              </PopoverTrigger>
              {isUserClicked && (
                <PopoverContent className="mt-5 z-2000 w-25">
                  <button className="cursor-pointer w-full" onClick={() => logout()}>
                    Salir
                  </button>
                </PopoverContent>
              )}
            </Popover>
          </NavbarItem>
        </div>
      </nav>
    </div>
  );
}

import { useNavigate } from "react-router";

export const Navbar = () => {
  
  const navigate = useNavigate();

  return (
    <>
      <nav className="flex justify-between items-center py-2 px-3 bg-neutral-200/20 backdrop-blur-[1px] border border-neutral-200/20 rounded-xl mt-2 mx-5">
        <div>
          <div className="flex justify-center">
            <img style={{ width: "40px", height: "40px" }} src="../src/assets/images/isotipo-red.webp" alt="isotipo" />
            <img
              style={{ width: "auto", height: "40px" }}
              src="../src/assets/images/logotipo-red.webp"
              alt="logotipo"
            />
          </div>
        </div>
        <div>
          <ul className="flex gap-8">
            <li onClick={() => navigate("/panel")} className="ho">Dashboard</li>
            <li onClick={() => navigate("/demandas")}>Demandas</li>
            <li onClick={()=>navigate("/agenda")}>Agenda</li>
          </ul>
        </div>
        <div></div>
      </nav>
    </>
  );
};

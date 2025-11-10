import { useNavigate } from "react-router-dom";

const Logo = () => {
  const navigate = useNavigate();
  return (
    <img
      onClick={()=>navigate('/')}
      src="/myntra12.png"
      alt="Logo"
      className="w-[5.5vh] h-auto cursor-pointer"
    />
  );
};

export default Logo;

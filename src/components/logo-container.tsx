import { Link } from "react-router-dom";

export const LogoContainer = () => {
  return (
    <Link to={"/"}>
      <img
        src="img/mike 222.jpg"
        alt=""
        className="min-w-10 min-h-10 object-contain"
      />
    </Link>
  );
};
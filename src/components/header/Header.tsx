import { Link } from "react-router-dom";
import scss from "./header.module.css";
const Header = () => {
  return (
    <header className={scss.container}>
      <div className="container">
        <div className={scss.content}>
          <Link to="/">
            <img
              src="https://next-pokemons-3vjh.vercel.app/_next/static/media/pokemonLogo.d16e31d0.svg"
              alt=""
              className={scss.logo}
            />
          </Link>
          <nav>
            <Link to="/arena">arena</Link>
            <Link to="/collection">collection</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

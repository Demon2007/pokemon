import { useEffect } from "react";
import { usePokemon } from "../hooks/pokemons/userPokemon";
import scss from "./home.module.scss";
import { Link } from "react-router-dom";

const Home = () => {
  const { getPokemons, pokemons } = usePokemon();
  useEffect(() => {
    getPokemons();
  }, []);
  return (
    <section id={scss.container}>
      <div className="container">
        <div className={scss.content}>
          {pokemons.map((el) => (
            <div className={scss.list}>
              <Link to={`/detail/${el.name}`}>
                <div className={scss.card}>
                  <div className={scss.text}>
                    <h3>{el.name}</h3>
                    <p className={scss.move}>Move to Pokemon</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;

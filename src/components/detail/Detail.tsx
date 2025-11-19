import { useParams } from "react-router-dom";
// Импортируем хук useParams из React Router.
// Он нужен, чтобы получить параметры из URL. Например: /detail/pikachu → name = "pikachu".
import scss from "./detail.module.scss";
import { usePokemon } from "../hooks/pokemons/userPokemon";
// Импортируем кастомный хук для работы с API покемонов.
// Он позволяет:
// получать данные покемона по имени (getPokemonByName)
// хранить последний загруженный покемон (pokemon)
import { useEffect } from "react";
// Импортируем React-хук useEffect, чтобы выполнять действия при изменении данных или при монтировании компонента.
import { useCollaction } from "../hooks/collaction/useCollaction";
// Импортируем кастомный хук для работы с коллекцией пойманных покемонов.
// Он даёт:
// addToCollaction(pokemon) → добавить покемона в коллекцию
// removeFromCollaction(name) → удалить покемона (в этом компоненте используется только add)

const Detail = () => {
  const { addToCollaction } = useCollaction();
  // Берём из хука функцию для добавления покемона в коллекцию.
  const { name } = useParams();
  //   Берём из URL параметр name.
  // Например, если URL /detail/pikachu, то name = "pikachu".
  // Нам нужно имя, чтобы запросить данные покемона из API.
  const { getPokemonByName, pokemon } = usePokemon();
  //   Берём из хука функцию и данные:
  // getPokemonByName(name) → функция, которая загружает покемона из API
  // pokemon → объект с данными покемона (спрайты, статы, способности, движения)
  useEffect(() => {
    getPokemonByName(name);
  }, [name]);
  //   useEffect срабатывает при загрузке компонента и при изменении name.
  // Когда компонент монтируется, мы вызываем getPokemonByName(name)
  // Это отправляет запрос к API и загружает данные выбранного покемона.
  console.log(pokemon);

  return (
    <section id={scss.detail}>
      <div className="container">
        <div className={scss.detail}>
          <div className={scss.item}>
            <div className={scss.pokemon}>
              <img src={pokemon?.sprites.back_default} alt="" />
              <h1>{pokemon?.name}</h1>
            </div>
          </div>
          <div className={scss.list}>
            <h2>Abilities:</h2>
            {pokemon?.abilities.map((el) => (
              // Abilities (способности покемона):
              // Заголовок Abilities:
              // pokemon?.abilities.map(...) → проходим по массиву способностей
              // Для каждой способности создаём блок div.abi и выводим h3 с именем способности
              // ?. гарантирует, что ошибки не будет, если данные ещё не загрузились
              <div className={scss.abi}>
                <h3>{el.ability.name}</h3>
              </div>
            ))}
          </div>
          <div className={scss.moves}>
            <h2>Moves:</h2>
            {pokemon?.moves.map((el) => (
              // Moves (движения покемона):
              // Заголовок Moves:
              // pokemon?.moves.map(...) → проходим по массиву движений
              // Для каждого движения создаём блок div.move с именем движения
              // Если движений много, сюда можно добавить скролл через CSS (overflow-y: auto)
              <div className={scss.move}>
                <h3>{el.move.name}</h3>
              </div>
            ))}
          </div>
          <button onClick={() => addToCollaction(pokemon)}>Catch</button>
          {/* Кнопка "Catch": По клику вызывается addToCollaction(pokemon) Покемон
          добавляется в коллекцию, хук автоматически обновляет состояние */}
        </div>
      </div>
    </section>
  );
};

export default Detail;

// import { usePokemon } from "../hooks/pokemons/userPokemon";
// import { useCollaction } from "../hooks/collaction/useCollaction";
// import { useEffect, useState } from "react";

// const Arena = () => {
//   const [name1, setName1] = useState<null | string>(null);
//   const [name2, setName2] = useState<null | string>(null);
//   const [pokemon1, setPokemon1] = useState();
//   const [pokemon2, setPokemon2] = useState();
//   const { getPokemonByName, pokemon } = usePokemon();
//   const { collactions } = useCollaction();
//   useEffect(() => {
//     getPokemonByName(name1);
//     setPokemon1(pokemon);
//   }, [name1]);
//   useEffect(() => {
//     getPokemonByName(name2);
//     setPokemon2(pokemon);
//   }, [name2]);
//   console.log(pokemon2);

//   return (
//     <div>
//       <select onChange={(e) => setName1(e.target.value)}>
//         {collactions?.map((item) => (
//           <option value={item.name}>{item.name}</option>
//         ))}
//       </select>
//       <div className="div">
//         <img src="" alt="" />
//         <h1>{pokemon1?.name}</h1>
//       </div>
//       <select onChange={(e) => setName2(e.target.value)}>
//         {collactions?.map((item) => (
//           <option value={item.name}>{item.name}</option>
//         ))}
//       </select>
//       {pokemon2?.name}
//     </div>
//   );
// };

// export default Arena;

import { usePokemon } from "../hooks/pokemons/userPokemon";
// Импортируем кастомный хук, который умеет: – получать Pokémon по имени  – отдавать данные (pokemon)
import { useCollaction } from "../hooks/collaction/useCollaction";
// Импортируем хук, чтобы взять список пойманных покемонов (collactions).
import { useEffect, useState } from "react";
// useState → хранить данные
// useEffect → выполнять действия при изменении данных
import scss from "./arena.module.scss";
// Подключаем CSS-модуль, чтобы стили работали только в этом компоненте..
const Arena = () => {
  const [name1, setName1] = useState<string | null>(null);
  //   Состояние для имени первого покемона.
  // Когда пользователь выбирает его в select → состояние обновится.
  const [name2, setName2] = useState<string | null>(null);
  //  То же самое, но для второго покемона.
  const [pokemon1, setPokemon1] = useState<any>(null);
  const [pokemon2, setPokemon2] = useState<any>(null);
  // Здесь будут храниться полные данные о покемоне, полученные из API.
  const [winner, setWinner] = useState<string | null>(null);
  // Сюда мы запишем, кто победил после боя.
  const { getPokemonByName, pokemon } = usePokemon();
  //   Достаём из кастомного хука:
  // – функцию getPokemonByName(name)
  // – объект pokemon — последний загруженный покемон
  // ВАЖНО: pokemon всегда содержит последнего загруженного.
  const { collactions } = useCollaction();
  // Достаем пойманных покемонов, чтобы показывать в select..
  useEffect(() => {
    if (name1) getPokemonByName(name1);
  }, [name1]);
  // Если выбрали первого покемона → загружаем его данные.
  // useEffect срабатывает каждый раз, когда меняется name1.
  useEffect(() => {
    if (name1 === pokemon?.name) {
      setPokemon1(pokemon);
    }
  }, [pokemon]);
  // Когда pokemon обновился (значит API вернул данные),
  // мы проверяем:

  // Если pokemon.name совпадает с name1,
  // значит — это данные первого покемона,
  // и мы записываем их в pokemon1.
  useEffect(() => {
    if (name2) getPokemonByName(name2);
  }, [name2]);
  // Та же логика, но загружаем второго покемона.
  useEffect(() => {
    if (name2 === pokemon?.name) {
      setPokemon2(pokemon);
    }
  }, [pokemon]);
  // Здесь заполняем pokemon2, когда данные обновились.
  const fight = () => {
    if (!pokemon1 || !pokemon2) return;
    // Если одного из покемонов нет → выходим, бой невозможен.
    const arr1 = pokemon1.stats.map((s) => s.base_stat);
    const arr2 = pokemon2.stats.map((s) => s.base_stat);
    //     Берём статы покемонов (HP, Attack, Defense и т.д.)
    // и делаем два массива чисел:
    const res = arr1.reduce(
      (acc, el, idx) => {
        if (el > arr2[idx]) {
          acc.pokemon1++;
        } else {
          acc.pokemon2++;
        }
        return acc;
      },
      { pokemon1: 0, pokemon2: 0 }
    );
    //     идём по каждому стату первого покемона
    // – сравниваем со статом второго в той же позиции
    // – у кого больше — тому +1 к очкам
    // – acc копит результат

    const finalWinner =
      res.pokemon1 > res.pokemon2 ? pokemon1.name : pokemon2.name;
    //     Если у первого больше побед → победитель первый.
    // Иначе — второй.
    setWinner(finalWinner);
    // Сохраняем имя победителя в state (чтобы отображалось на экране).
  };

  return (
    <div id={scss.arena}>
      <div className="container">
        <div className={scss.arena}>
          <div className={scss.selectBox}>
            <select onChange={(e) => setName1(e.target.value)}>
              <option>Выберите покемона</option>
              {collactions?.map((item) => (
                <option value={item.name}>{item.name}</option>
              ))}
            </select>

            <div className={scss.pokemonCard}>
              <img src={pokemon1?.sprites?.front_default} alt="" />
              <h1>{pokemon1?.name}</h1>
            </div>
          </div>

          <div className={scss.center}>
            <button className={scss.fightBtn} onClick={() => fight()}>
              🔥 БОЙ
            </button>

            {winner && (
              <h2 className={scss.result}>
                🏆 Победитель: <span>{winner}</span>
              </h2>
            )}
          </div>

          <div className={scss.selectBox}>
            <select onChange={(e) => setName2(e.target.value)}>
              <option>Выберите покемона</option>
              {collactions?.map((item) => (
                <option value={item.name} key={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <div className={scss.pokemonCard}>
              <img src={pokemon2?.sprites?.front_default} alt="" />
              <h1>{pokemon2?.name}</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Arena;

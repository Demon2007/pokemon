import { create } from "zustand";
// Импортируем функцию create из Zustand.
// Она позволяет создать глобальный store (состояние) в React.
// С помощью этого хука мы будем хранить покемонов и управлять их загрузкой.
import type { IGetPokemons, IPokemonState } from "./pokemon.types";
// IGetPokemons → тип данных, который возвращает API при запросе списка покемонов
// IPokemonState → тип состояния нашего store (какие поля и методы есть в Zustand)
import axios from "axios";
import { API } from "../../constant/API";

export const usePokemon = create<IPokemonState>((set) => ({
  pokemons: [],
  //   Поле pokemons — массив всех покемонов, который мы получаем из API.
  // Изначально пустой массив.
  pokemon: null,
  //   Поле pokemon — один выбранный покемон (например, когда пользователь выбирает из списка).
  // Изначально null, потому что ничего не выбрано.
  isLoading: false,
  //   Флаг isLoading — показывает, идёт ли загрузка данных.
  // Можно использовать, чтобы показывать спиннер или сообщение "Loading...".
  getPokemons: async () => {
    // Метод getPokemons — асинхронная функция для получения списка покемонов.
    set({ isLoading: true });
    // Сразу ставим isLoading: true, чтобы UI понимал, что данные загружаются.
    try {
      const response = await axios.get<IGetPokemons>(API);
      set({ pokemons: response.data.results, isLoading: false });
    } catch (error) {
      console.log(error);
    }
    //     Отправляем GET-запрос к API с помощью axios.get.
    // <IGetPokemons> → типизация ответа.
    // После получения данных:
    // response.data.results → массив покемонов
    // Сохраняем его в store через set({ pokemons: ..., isLoading: false })
    // Если произошла ошибка → выводим её в консоль.
  },

  getPokemonByName: async (name) => {
    // Метод getPokemonByName — асинхронная функция для получения одного покемона по имени.
    set({ isLoading: true });
    //     set({ isLoading: true });
    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );
      set({ pokemon: response.data, isLoading: true });
    } catch (error) {
      console.log(error);
    }
    //     Отправляем GET-запрос к API конкретного покемона по имени.
    // Например: https://pokeapi.co/api/v2/pokemon/pikachu
    // Полученные данные сохраняем в store: pokemon: response.data.
    // ⚠️ Внимание: здесь isLoading оставили true. Обычно после загрузки ставят false.
    // Если ошибка → выводим в консоль.
  },
}));

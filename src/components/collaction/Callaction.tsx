import React from "react";
import { useCollaction } from "../hooks/collaction/useCollaction";
// Импортируем кастомный хук useCollaction.
// Он отвечает за работу с коллекцией пойманных покемонов.
// Из него мы получаем:
// collactions → массив покемонов
// removeFromCollaction(name) → функцию удаления покемона по имени
import scss from "./callaction.module.scss";

const Callaction = () => {
  const { collactions, removeFromCollaction } = useCollaction();
// collactions → текущий список покемонов, которые пользователь поймал
// removeFromCollaction → функция, чтобы удалить покемона из коллекции
// Важно: хук следит за состоянием коллекции и автоматически обновляет компонент при изменении массива.
  return (
    <div>
      <div className={scss.collactions}>
        {collactions.map((item) => (
          // Используем map, чтобы пройтись по массиву пойманных покемонов. Для каждого item создаём карточку.
          <div className={scss.collaction}>
            <img src={item?.sprites.back_default} alt="" />
            {/* ?. → optional chaining, чтобы не упало, если sprites ещё не загрузился */}
            <h2>{item.name}</h2>
            <button onClick={() => removeFromCollaction(item.name)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Callaction;

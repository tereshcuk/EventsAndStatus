// Toolbar(компонент без состояния): отвечает за отображение панели с кнопками - фильтрами.Получает список фильтров, 
// информацию о выбранном фильтре и функцию для обработки клика.

import React from "react";

const Toolbar = ({ filters, selected, onSelectFilter }) => {
    return (
        <div className="toolbar">
            {filters.map((filter) => (
                <button
                    key={filter}
                    className={`filter ${selected === filter ? "active" : ""}`}
                    onClick={() => onSelectFilter(filter)}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
};

export default Toolbar;
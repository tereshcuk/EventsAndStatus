// Portfolio(компонент с состоянием): главный компонент, который управляет логикой всего приложения.
// Он хранит в себе состояние(активный фильтр) и передаёт данные и функции дочерним компонентам.


import React, { Component} from "react";
import Toolbar from "./Toolbar.jsx";
import ProjectList from "./ProjectList.jsx";

const projects = [{
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/mon.jpg",
    category: "Business Cards"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
    category: "Websites"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
    category: "Websites"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/codystretch.jpg",
    category: "Websites"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_003.jpg",
    category: "Business Cards"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290.png",
    category: "Websites"
}, 
// {
//     img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
//     category: "Websites"
// }, 
// {
//     img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
//     category: "Business Cards"
// },
 {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_1.png",
    category: "Websites"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_2.png",
    category: "Flayers"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/the_ninetys_brand.jpg",
    category: "Websites"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/dia.jpg",
    category: "Business Cards"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197.jpg",
    category: "Websites"
}, 
// {
//     img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
//     category: "Websites"
// },
 {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
    category: "Business Cards"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197_1.jpg",
    category: "Websites"
}, {
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_3.png",
    category: "Flayers"
}];

class Portfolio extends Component {
    constructor(props) {
        super(props);
        this.state = {
            activeFilter: "All",
            projects,
        };
    }

    handleFilterChange = (filter) => {
        this.setState({ activeFilter: filter });
    }

    render() {
        
        const { activeFilter, projects } = this.state;
        
        // Подготовка уникальных фильтров
        const uniqueCategories = ["All", ...new Set(projects.map(p => p.category))];

        // Фильтрация проектов
        const filteredProjects = activeFilter === "All"
            ? projects
            : projects.filter(p => p.category === activeFilter);

        return (
            <div className="portfolio">
                <Toolbar
                    filters={uniqueCategories}
                    selected={activeFilter}
                    onSelectFilter={this.handleFilterChange}
                />
                <ProjectList projects={filteredProjects} />
            </div>
        );
    }
}

export default Portfolio;


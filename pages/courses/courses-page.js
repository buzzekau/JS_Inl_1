import { 
    createCard, 
    createImage, 
    createTitle, 
    addImageNavigationClickHandler 
} from "../../scripts/dom.js";

import {
    listAllCourses, 
    listPopularCourses} 
    from "../../data/courses.js";

const coursesPopular = document.querySelector('#courses-popular');
const coursesOverview = document.querySelector('#courses-overview'); 

const initApp = () => {
    displayCourses(listAllCourses(), coursesOverview); 
    displayCourses(listPopularCourses(), coursesPopular);
}; 

const displayCourses = (courses, container) => {
    container.append(...mapCourses(courses));
    
    // Add click event listener to card to navigate to course details page
    const card = Array.from(document.querySelectorAll('.card'));
    addImageNavigationClickHandler(card, '../course-details/course-details.html');
}

const mapCourses = (courses) => {

    return courses.map((course) => {
        const courseCard = createCard(course.title);
        const courseImage = createImage(course.image, course.title);
        const courseTitle = createTitle(course.title);

        courseCard.appendChild(courseImage);
        courseCard.appendChild(courseTitle);

        return courseCard;
    });
};

document.addEventListener ('DOMContentLoaded', initApp);
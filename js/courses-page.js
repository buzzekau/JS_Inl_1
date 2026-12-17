import { createCard, createImage, createTitle } from "../scripts/dom.js";

import courses from "../data/courses.js";

const coursesPopular = document.querySelector('#courses-popular');
const coursesOverview = document.querySelector('#courses-overview'); 

const initApp = () => {
    displayCourseOverview(courses); 
}; 


// display all courses
const displayCourseOverview = (courses) => {  // send with courses as parameter, because the paramenter is used in the function
    // display with map function
    courses.map((course) => {
        // create a card for each course
        const courseCard = createCard();
        // add image to the card
        const courseImage = createImage(course.image, course.title);
        // create text that will be displayed in the card
        const courseTitle = createTitle(course.title);
        
        // add the image to the card
        courseCard.appendChild(courseImage);
        // add the text to the card
        courseCard.appendChild(courseTitle);
        // add card to the courses overview section
        coursesOverview.appendChild(courseCard);
    });
}



// display popular courses
const displayCoursesPopular = (courses) => {
    // filter the courses to only include popular courses
    const popularCourses = courses.filter((course) => course.isPopular === true);
};

document.addEventListener ('DOMContentLoaded', initApp);
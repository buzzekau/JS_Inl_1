import courses from "../data/courses.js";

const coursesPopular = document.querySelector('#courses-popular');
const coursesOverview = document.querySelector('#courses-overview'); 

const initApp = () => {
    // load all courses
    loadCoursesOverview(); 
    // load popular courses
    // loadCoursesPopular(); 
}; 

// Load all courses
const loadCoursesOverview = () => {
    // get list of courses 
    const courseList = courses;
    // send courses to display function
    displayCourseOverview(courseList); 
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

const createCard = () => {
    const card = document.createElement('div');
    card.classList.add('card');
    return card;
};

const createImage = (src, alt) => {
    const image = document.createElement('img');
    image.setAttribute('src', src);
    image.setAttribute('alt', alt);
    return image;
}

const createTitle = (title) => {
    const h3 = document.createElement('h3');
    h3.textContent = title;
    return h3;
}

// display popular courses
const displayCoursesPopular = (courses) => {
    // filter the courses to only include popular courses
    const popularCourses = courses.filter((course) => course.isPopular === true);
};

document.addEventListener ('DOMContentLoaded', initApp);
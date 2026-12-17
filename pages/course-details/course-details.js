import { getCourse } from "../../data/courses.js"; 

const detailsArea = document.querySelector('#course-details');

const initApp = () => {
    const courseTitle = new URLSearchParams(location.search).get('course-title'); // Get the course title from the URL query parameter
    const course = getCourse(courseTitle); // Get the course details based on the title

    detailsArea.innerHTML = createDisplay(course); // Display the course details in the details area
};

function createDisplay(course) {
    const html = `
            <a class="goback" href="../courses/courses.html">
                <i class="fa-regular fa-arrow-left-long"></i>
                <span>Back to courses</span>
            </a>

            <section class="card-course-details">
                <img src="${course.image}" alt="${course.title}">
                <div>
                    <h2>${course.title} (${course.number})</h2>
                    <p>${course.description}</p>
                    <p><strong>Length:</strong> ${course.length} days</p>
                    <p><strong>Start Date:</strong> ${course.startDate}</p>
                    <p><strong>End Date:</strong> ${course.endDate}</p>
                    <p><strong>Delivery:</strong> ${course.delivery.join(', ')}</p>
                </div>

                <button class="btn-enroll">Enroll Now</button>
            </section>
        `;
    return html;
}

document.addEventListener("DOMContentLoaded",initApp);
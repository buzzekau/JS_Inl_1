const userCoursesSection = document.getElementById("user-courses");

const initApp = () => {
    // Initialize the user dashboard
    displayUserCourses();
};

const displayUserCourses = () => { 
    const customers = JSON.parse(localStorage.getItem("customers"));
    const email = localStorage.getItem("currentCustomerEmail");
    const currentCustomer = customers.find(customer => customer.email === email);

    if (currentCustomer) {
        userCoursesSection.setAttribute("class", "card-course-details");
        userCoursesSection.innerHTML = `
            <h3>Welcome, ${currentCustomer.firstName} ${currentCustomer.lastName}</h3>
            <p>Your registered courses:</p>
            <ul>
            ${currentCustomer.courseRegistration.map(course => 
                `<li><strong>Course Title:</strong> ${course.title} 
                    <strong>Attendance:</strong> ${course.attendance}</li>`
                ).join("")}
            </ul>
        `;
    } else {
        window.location.href = "../courses/courses.html"; // Redirect to course page if no customer found  
    }   
}

document.addEventListener("DOMContentLoaded",initApp);
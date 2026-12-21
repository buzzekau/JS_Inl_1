const userCoursesSection = document.getElementById("user-courses");
const logoutLink = document.querySelector('a[href="../login/login.html"]');

const initApp = () => {
    // Initialize the user dashboard
    displayUserCourses();
    displayLogoutLink();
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

const displayLogoutLink = () => {
    logoutLink.innerText = "Logout";
    logoutLink.href = "../../index.html"; 
    logoutLink.addEventListener("click", handleLogout);
}

const handleLogout = () => {
    localStorage.removeItem("currentCustomerEmail");
    alert("You have successfully logged out and will be redirected to our home page.");
}

document.addEventListener("DOMContentLoaded",initApp);
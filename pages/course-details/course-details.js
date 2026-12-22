import { getCourse } from "../../data/courses.js"; 
import { customers, submitRegistrationForm, submitLoginForm } from "../../data/customers.js";

const detailsArea = document.querySelector('#course-details');
const enrollmentFormsArea = document.querySelector('#enrollment-forms');

const initApp = () => {
    const courseTitle = new URLSearchParams(location.search).get('course-title'); // Get the course title from the URL query parameter
    const course = getCourse(courseTitle); // Get the course details based on the title

    if (!localStorage.getItem("customers")) {
        localStorage.setItem("customers", JSON.stringify(customers));
    }

    detailsArea.innerHTML = createDisplay(course); // Display the course details in the details area

    document.addEventListener("click", (event) => { // Listen for click events on the document
        if (event.target.id === "create-account-button") {
            displayRegisterForm(course);
        } 
        if (event.target.id === "log-in-button") {
            displayLogInForm(course);
        }
    });

    enrollmentFormsArea.addEventListener("submit", (event) => {
        event.preventDefault(); // Prevent the default form submission behavior
        const form = event.target; // Get the form that was submitted
        if (form.id === "registration-form") {
            submitRegistrationForm(form); // Handle registration form submission
        } else if (form.id === "login-form") {
            submitLoginForm(form); // Handle login form submission
        }
    });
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
            </section>

            <section class="card-course-details">
                <h3>Register for this course</h3>
                <p>To register, please create a new account or log in if you already have one.</p>
                <div>
                    <button class="btn" id="create-account-button">Create account</button>
                    <button class="btn" id="log-in-button">Log in</button>
                </div>
            </section>
        `;
    return html;
}

function displayRegisterForm(course) {
    const attendanceOptions = 
        course.delivery.includes("classroom") && course.delivery.includes("distance") 
        ?  '<option value="classroom">Classroom</option><option value="distance">Distance</option>'
        :  '<option value="distance">Distance</option>';

        // Implementation for registering for a course
        // if clicked on "create-account-button" show the registration form with the attendance options
    const html = `
        <form id="registration-form">
            <h3>Register for this course & create an account</h3>
            
            <label for="courseRegistration">Course Registration: * </label>
            <input type="text" id="courseRegistration" name="courseRegistration" value="${course.title}">
                    
            <label for="lastName">Last Name: * </label>
            <input type="text" id="lastName" name="lastName" required>
                    
            <label for="firstName">First Name: * </label>
            <input type="text" id="firstName" name="firstName" required>

            <label for="address">Address: * </label>
            <input type="text" id="address" name="address" required>

            <label for="zip">Zip Code: * </label>
            <input type="text" id="zip" name="zip" required>

            <label for="city">City: * </label>
            <input type="text" id="city" name="city" required>

            <label for="country">Country: * </label>
            <input type="text" id="country" name="country" required>

            <label for="email">Email: * </label>
            <input type="email" id="email" name="email" required>

            <label for="phone">Phone: * </label>
            <input type="tel" id="phone" name="phone" required>

            <label for="attendance">Attendance: * </label>
            <select id="attendance" name="attendance" required>
                <option value="" placeholder="Select attendance">Select attendance</option>
                ${attendanceOptions}
            </select>

            <label for="password">Password: * </label>
            <input type="password" id="password" name="password" required>

            <label for="confirmAccountCreation">Confirm Account Creation: * </label>
            <div>
                <input type="checkbox" id="confirmAccountCreation" name="confirmAccountCreation" required>
                <span>I confirm that I want to create an account.</span>
            </div>

            <button type="submit" class="btn" id="submit-register">Register</button>
        </form>
     `;
    enrollmentFormsArea.innerHTML = html;
};

function displayLogInForm(course) {
    const attendanceOptions = 
        course.delivery.includes("classroom") && course.delivery.includes("distance") 
        ?  '<option value="classroom">Classroom</option><option value="distance">Distance</option>'
        :  '<option value="distance">Distance</option>';
    
        enrollmentFormsArea.innerHTML = `
        <form id="login-form">
            <h3>Register for this course via logging in to your account</h3>

            <label for="loginCourseRegistration">Course Registration: * </label>
            <input type="text" id="loginCourseRegistration" name="loginCourseRegistration" value="${course.title}">
            
            <label for="loginAttendance">Attendance: * </label>
            <select id="loginAttendance" name="loginAttendance" required>
                <option value="" placeholder="Select attendance">Select attendance</option>
                ${attendanceOptions}
            </select>

            <label for="loginEmail">Email: * </label>
            <input type="email" id="loginEmail" name="loginEmail" required>

            <label for="loginPassword">Password: * </label>
            <input type="password" id="loginPassword" name="loginPassword" required>

            <button type="submit" class="btn" id="submit-login">Log In</button>
        </form>
     `;
};

document.addEventListener("DOMContentLoaded",initApp);
// import courses array 
import { courses } from "../../data/courses.js";
import { customers } from "../../data/customers.js";

const adminOptionsSection = document.querySelector("#adminOptionsSection");
const addAdminOptionsSection = document.querySelector("#addAdminOptionsSection");

const initApp = () => {
    displayAdminOptions();
}

const displayAdminOptions = () => {
    const html = `
        <section class="card-course-details">
            <h3>Your Admin Options</h3>
            <p>You can either add a new course or view a list of participants.</p>
            <div>
                <button class="btn" id="addNewCourseBtn">Add New Course</button>
                <button class="btn" id="viewListOfParticipantsBtn">View List of Participants</button>
            </div>
        </section>
        `;
    adminOptionsSection.innerHTML = html;
};

const displayOptions = (event) => {
    if (event.target.id === "addNewCourseBtn") {
        displayAddCourseForm();
    }
    if (event.target.id === "viewListOfParticipantsBtn") {
        displayListOfParticipants();
    }
}

const displayAddCourseForm = () => {   
    createAddCourseForm();
}

const createAddCourseForm = () => {    
    if (!localStorage.getItem("courses")) {
        localStorage.setItem("courses", JSON.stringify(courses));
    }
    const storedCourses = JSON.parse(localStorage.getItem("courses"));
    const storedCoursesId = storedCourses.length + 1;

    const form = document.createElement("form");
    
    form.setAttribute("id", "addCourseForm");
    form.innerHTML = `
        <h3>Manage Courses</h3>
        <p>Here you can add a new course.</p>

        <label for="id">Course ID (will be auto-generated): * </label>
        <input type="number" id="id" name="id" value="${storedCoursesId}" required>

        <label for="title">Course Title: * </label>
        <input type="text" id="title" name="title" placeholder="Web History" required>

        <label for="description">Course Description: * </label>
        <textarea id="description" name="description" placeholder="This is a course about..." required></textarea>

        <label for="number">Course Number: * </label>
        <input type="text" id="number" name="number" placeholder="101" required>

        <label for="length">Course Length (days): * </label>
        <input type="number" id="length" name="length" placeholder="30" required>

        <label for="delivery">Course Delivery (multi-select possible): * </label>
        <select id="delivery" name="delivery" multiple required>
            <option value="classroom">Classroom</option>
            <option value="distance">Distance</option>
        </select>

        <label for="image">Course Image: * </label>
        <input type="text" id="image" name="image" placeholder="../../assets/images/course-image.svg" required>
        
        <label for="startDate">Course Start Date: * </label>
        <input type="date" id="startDate" name="startDate" placeholder="2027-06-01" required>

        <label for="endDate">Course End Date: * </label>
        <input type="date" id="endDate" name="endDate" placeholder="2027-07-01" required>

        <label for="isPopular">Is Popular: * </label>
        <select id="isPopular" name="isPopular" required>
            <option value="">Select popularity</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
        </select>

        <label for="price">Course Price (in SEK): </label>
        <input type="number" id="price" name="price" placeholder="9950">

        <button type="submit" class="btn">Add Course</button>
    `;

    addAdminOptionsSection.replaceChildren(form);
}

const saveAddCourseForm = (event) => {
    event.preventDefault();

    const form = document.querySelector("#addCourseForm");

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.delivery = formData.getAll("delivery"); // Get all selected delivery options as an array

    // Convert the isPopular value to a boolean
    data.isPopular = data.isPopular === "true";

    // Convert the id, length and price values to numbers
    data.id = Number(data.id);
    data.length = Number(data.length);
    data.price = Number(data.price);

    // check if course number is already taken
    const storedCourses = JSON.parse(localStorage.getItem("courses"));
    if (storedCourses.find(course => course.number === data.number)) {
        alert("Course number is already taken. Please choose a different number.");
        return;
    }
    
    localStorage.setItem("courses", JSON.stringify([...storedCourses, data]));

    form.reset();    

    alert("Course added successfully! Have a look at the course section.");

    window.location.href = "../courses/courses.html";
}

const displayListOfParticipants = () => {
    const html = `
        <section id="listOfParticipants" class="card-course-details">
            <h3>List of Participants</h3>
            <p>Here you can view a list of participants who have registered for courses.</p>
        </section>
    `;
    addAdminOptionsSection.innerHTML = html;

    const listOfParticipants = document.querySelector("#listOfParticipants");
    

    if (!localStorage.getItem("customers") && customers.length === 0) {
        const html = document.createElement("p");
        html.setAttribute("class", "card-course-details");
        html.innerHTML =`<p>No participants have registered for courses yet.</p>`;
        listOfParticipants.appendChild(html);

    } if (localStorage.getItem("customers")) {
        const storedCustomers = JSON.parse(localStorage.getItem("customers"));
        storedCustomers.forEach(customer => {
            const customerInfo = document.createElement("div");
            customerInfo.classList.add("card-course-details");
            customerInfo.innerHTML = `
                <h4>${customer.firstName} ${customer.lastName}</h4>
                <p>Email: ${customer.email}</p>
                <p>Registered Courses: ${customer.courseRegistration.map(course => `${course.title} (${course.attendance})`).join(", ")}</p>
            `;
            listOfParticipants.appendChild(customerInfo);
        });
    } else {
        customers.map(customer => {
        const customerInfo = document.createElement("div");
        customerInfo.classList.add("card-course-details");
        customerInfo.innerHTML = `
            <h4>${customer.firstName} ${customer.lastName}</h4>
            <p>Email: ${customer.email}</p>
            <p>Registered Courses: ${customer.courseRegistration.map(course => `${course.title} (${course.attendance})`).join(", ")}</p>
        `;
        listOfParticipants.appendChild(customerInfo);
        });
    };
};

addEventListener('DOMContentLoaded', initApp);
addEventListener('click', displayOptions)
addEventListener('submit', saveAddCourseForm);


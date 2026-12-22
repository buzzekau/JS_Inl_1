export const customers = [
    {
        address: "testStreet 123",
        city: "testCity",
        confirmAccountCreation: "on",
        country:"testCountry",
        courseRegistration:
            [{ title: "JavaScript Foundations", attendance: "distance" }],
        email: "test@mail.com",
        firstName: "testFirstName",
        lastName: "testLastName",
        password: "123",
        phone: "123456789", 
        zip: "12345",
    },
    {
        address: "testStreet 456",
        city: "testCity2",
        confirmAccountCreation: "on",
        country:"testCountry2",
        courseRegistration:
            [{ title: "JavaScript Foundations", attendance: "classroom" }],
        email: "test2@mail.com",
        firstName: "testFirstName2",
        lastName: "testLastName2",
        password: "123",
        phone: "123456789", 
        zip: "12345",
    },
    {
        address: "testStreet 789",
        city: "testCity3",
        confirmAccountCreation: "on",
        country:"testCountry3",
        courseRegistration:
            [{ title: "JavaScript Advanced", attendance: "classroom" }],
        email: "test3@mail.com",
        firstName: "testFirstName3",
        lastName: "testLastName3",
        password: "123",
        phone: "123456789", 
        zip: "12345",
    }
]
   

export const submitRegistrationForm = (form) => {

    const formData = new FormData(form); // Create a FormData object from the form
    const data = Object.fromEntries(formData.entries()); // Convert FormData to a plain object
    // changing data to accommodate multiple course registrations & attendance options by converting the courseRegistration string to an array
    const coursesRegistred = [{title: data.courseRegistration, attendance: data.attendance}]; // output: [{title: "Course Title", attendance: "Attendance Option"}]
    data.courseRegistration = coursesRegistred;
    // remove attendance from the data object since it's now included in the courseRegistration array
    delete data.attendance;

    // Retrieve the customers array from local storage
    const storedCustomers = JSON.parse(localStorage.getItem("customers"));

    // Check if the email already exists in the customers array
    const existingCustomer = storedCustomers.find(customer => customer.email === data.email);

    if (existingCustomer) {
        alert("This email is already registered. Please use a different email or log in.");
        return;
    }

    // save the updated customers array to local storage
    localStorage.setItem("customers", JSON.stringify([...storedCustomers, data]));

    // Save the current customer to local storage
    localStorage.setItem("currentCustomerEmail", data.email);

    alert("You have successfully registered for this course and created an account. Please check your dashboard for the course registration details.");

    // link to a new page after successful registration (e.g., a user dashboard or confirmation page)
    window.location.href = "../user-dashboard/user-dashboard.html"; // Redirect to the user dashboard page

}

export const submitLoginForm = (form) => {

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // changing data to accommodate multiple course registrations & attendance options by converting the courseRegistration string to an array
    const coursesRegistred = {title: data.loginCourseRegistration, attendance: data.loginAttendance};   

    // Retrieve the customers array from local storage
    const storedCustomers = JSON.parse(localStorage.getItem("customers")); // Retrieve customers from local storage

    // Find the customer with the matching email and password
    const customer = storedCustomers.find(customer => customer.email === data.loginEmail && customer.password === data.loginPassword);

    // Check if a matching customer is found
    if (!customer) {
        alert("Invalid email or password. Please try again.");
    
    // if a matching customer is found, check if the course title & attendance matches the one in the form
    } else if (customer && customer.courseRegistration.find(course => course.title === data.loginCourseRegistration && course.attendance === data.loginAttendance)) { 
        alert("You are already registered for this course. Find an overview of your registered courses in your dashboard.");
        window.location.href = "../user-dashboard/user-dashboard.html"; // Redirect to the user dashboard page
    
    // if a matching customer is found, the course title matches the existing entry, but the attendance does not match, it indicates an update.
    } else if (customer && customer.courseRegistration.find(course => course.title === data.loginCourseRegistration && course.attendance !== data.loginAttendance)) {
        
        customer.courseRegistration.find(course => course.title === data.loginCourseRegistration).attendance = data.loginAttendance; // Update the attendance option for the existing course registration
               // save the updated customers array to local storage
        localStorage.setItem("customers", JSON.stringify(storedCustomers));
        // Save the current customer's email to local storage
        localStorage.setItem("currentCustomerEmail", data.loginEmail);
        alert("You are already registered for this course with a different attendance option. Please check your dashboard for the updated registration.");
        window.location.href = "../user-dashboard/user-dashboard.html"; // Redirect to the user dashboard page

    // if a matching customer is found, but the course title does not match, it indicates a new registration for a different course.
    } else if (customer && !customer.courseRegistration.find(course => course.title === data.loginCourseRegistration)) {


        // an additional course title should be added to the existing customer array
        customer.courseRegistration.push(coursesRegistred); // Add the new course title to the existing customer's courseRegistration array
        // save the updated customers array to local storage
        localStorage.setItem("customers", JSON.stringify(storedCustomers));
        // Save the current customer's email to local storage
        localStorage.setItem("currentCustomerEmail", data.loginEmail);
        alert("You have successfully registered for a new course. Please check your dashboard for the updated course registration.");
        // the user should be redirected to the dashboard.
        window.location.href = "../user-dashboard/user-dashboard.html"; // Redirect to the user dashboard page
        
    }
}
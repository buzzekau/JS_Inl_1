const customers = [];

export const submitRegistrationForm = (form) => {

    const formData = new FormData(form); // Create a FormData object from the form
    const data = Object.fromEntries(formData.entries()); // Convert FormData to a plain object
    // changing data to accommodate multiple course registrations & attendance options by converting the courseRegistration string to an array
    const coursesRegistred = [{title: data.courseRegistration, attendance: data.attendance}]; // output: [{title: "Course Title", attendance: "Attendance Option"}]
    data.courseRegistration = coursesRegistred;
    // remove attendance from the data object since it's now included in the courseRegistration array
    delete data.attendance;

    // Add the new customer to the customers array
    customers.push(data);

    // save the updated customers array to local storage
    localStorage.setItem("customers", JSON.stringify(customers));

    // Save the current customer to local storage
    localStorage.setItem("currentCustomerEmail", data.email);

    // link to a new page after successful registration (e.g., a user dashboard or confirmation page)
    window.location.href = "../user-dashboard/user-dashboard.html"; // Redirect to the user dashboard page

}

export const submitLoginForm = (form) => {

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // changing data to accommodate multiple course registrations & attendance options by converting the courseRegistration string to an array
    const coursesRegistred = [{title: data.loginCourseRegistration, attendance: data.loginAttendance}];   

    // Retrieve the customers array from local storage
    const customers = JSON.parse(localStorage.getItem("customers")); // Retrieve customers from local storage

    // Find the customer with the matching email and password
    const customer = customers.find(customer => customer.email === data.loginEmail && customer.password === data.loginPassword);

    // Check if a matching customer is found
    if (!customer) {
        alert("Invalid email or password. Please try again.");
    
    // if a matching customer is found, check if the course title & attendance matches the one in the form
    } else if (customer && customer.courseRegistration.find(course => course.title === data.loginCourseRegistration && course.attendance === data.loginAttendance)) { 
        window.location.href = "../user-dashboard/user-dashboard.html"; // Redirect to the user dashboard page
    
    // if a matching customer is found, but the course title or attendance does not match, it indicates a new registration for a different course.
    } else {
        // an additional course title should be added to the existing customer array
        customer.courseRegistration.push({title: data.loginCourseRegistration, attendance: data.loginAttendance}); // Add the new course title to the existing customer's courseRegistration array
        // save the updated customers array to local storage
        localStorage.setItem("customers", JSON.stringify(customers));
        // Save the current customer's email to local storage
        localStorage.setItem("currentCustomerEmail", data.loginEmail);
        // the user should be redirected to the dashboard.
        window.location.href = "../user-dashboard/user-dashboard.html"; // Redirect to the user dashboard page
    }
}


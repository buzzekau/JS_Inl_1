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
    },
]
 
export const getCustomers = () => {
    const storedCustomers = localStorage.getItem("customers");
    return storedCustomers ? JSON.parse(storedCustomers) : [...customers];
}

export const storeCustomers = (customerList) => {
    localStorage.setItem("customers", JSON.stringify(customerList));
}

export const submitRegistrationForm = (form) => {
    const data = createObjectFromFormData(form);
    const coursesRegistred = [{title: data.courseRegistration, attendance: data.attendance}]; 
    data.courseRegistration = coursesRegistred;
    delete data.attendance;

    const storedCustomers = getCustomers();

    if (storedCustomers.find(customer => customer.email === data.email)) {
        alert("This email is already registered. Please use a different email or log in.");
        return;
    }

    storeCustomers([...storedCustomers, data]);
    localStorage.setItem("currentCustomerEmail", data.email);

    alert("You have successfully registered for this course and created an account. Please check your dashboard for the course registration details.");

    window.location.href = "../user-dashboard/user-dashboard.html"; 
}

export const submitLoginForm = (form) => {
    const data = createObjectFromFormData(form);
    const coursesRegistred = {title: data.loginCourseRegistration, attendance: data.loginAttendance};   
    const storedCustomers = getCustomers();
    const customer = storedCustomers.find(customer => customer.email === data.loginEmail && customer.password === data.loginPassword);

    if (!customer) {
        alert("Invalid email or password. Please try again.");
        return;

    } else if (customer && customer.courseRegistration.find(course => course.title === data.loginCourseRegistration && course.attendance === data.loginAttendance)) { 
        alert("You are already registered for this course. Find an overview of your registered courses in your dashboard.");
        localStorage.setItem("currentCustomerEmail", data.loginEmail);
        window.location.href = "../user-dashboard/user-dashboard.html"; 
    
    } else if (customer && customer.courseRegistration.find(course => course.title === data.loginCourseRegistration && course.attendance !== data.loginAttendance)) {
        customer.courseRegistration.find(course => course.title === data.loginCourseRegistration).attendance = data.loginAttendance; 
        storeCustomers(storedCustomers);
        localStorage.setItem("currentCustomerEmail", data.loginEmail);
        alert("You are already registered for this course with a different attendance option. Please check your dashboard for the updated registration.");
        window.location.href = "../user-dashboard/user-dashboard.html"; 

    } else if (customer && !customer.courseRegistration.find(course => course.title === data.loginCourseRegistration)) {
        customer.courseRegistration.push(coursesRegistred);
        storeCustomers(storedCustomers);
        localStorage.setItem("currentCustomerEmail", data.loginEmail);
        alert("You have successfully registered for a new course. Please check your dashboard for the updated course registration.");
        window.location.href = "../user-dashboard/user-dashboard.html";
    }
}

export const createObjectFromFormData = (form) => {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());    
    return data;
};
import { customers, getCustomers, storeCustomers, createObjectFromFormData } from "../../data/customers.js";

const initApp = () => {
    if (!getCustomers()) {
        storeCustomers(customers);
    }
}

const loggingIn = (e) => {
    e.preventDefault(); 

    const form = document.querySelector("#loggingInForm");

    const data = createObjectFromFormData(form);

    const storedCustomers = getCustomers();
    const customer = storedCustomers.find(customer => customer.email === data.loggingInEmail && customer.password === data.loggingInPassword);

    if (!customer) {
        alert("Invalid email or password. Please try again.");
    } else if (customer) {
        localStorage.setItem("currentCustomerEmail", data.loggingInEmail);
        alert("You have successfully logged in. Please check your dashboard for the course registration details.");
        window.location.href = "../user-dashboard/user-dashboard.html"; 
    }
}

document.addEventListener("DOMContentLoaded",initApp);
document.addEventListener("submit", loggingIn);
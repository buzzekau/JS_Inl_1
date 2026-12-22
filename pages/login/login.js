import { customers } from "../../data/customers.js";

const initApp = () => {
    if (!localStorage.getItem("customers")) {
        localStorage.setItem("customers", JSON.stringify(customers));
    }
}

const loggingIn = (e) => {
    e.preventDefault(); 

    const form = document.querySelector("#loggingInForm");

    const formData = new FormData(form); 
    const data = Object.fromEntries(formData.entries()); 

    const storedCustomers = JSON.parse(localStorage.getItem("customers"));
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
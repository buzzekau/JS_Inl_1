const initApp = () => {}

const loggingIn = (e) => {
    e.preventDefault(); 

    const form = document.getElementById("logging-in-form");

    const formData = new FormData(form); 
    const data = Object.fromEntries(formData.entries()); 
    console.log("Form data submitted:", data); // Log the form data for debugging

    const customers = JSON.parse(localStorage.getItem("customers"));
    
    const customer = customers.find(customer => customer.email === data.loggingInEmail && customer.password === data.loggingInPassword);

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
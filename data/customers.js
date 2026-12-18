const customers = [];

export const submitRegistrationForm = (form) => {

    const formData = new FormData(form); // Create a FormData object from the form
    const data = Object.fromEntries(formData.entries()); // Convert FormData to a plain object

    // Add the new customer to the customers array
    customers.push(data);

    console.log("Customers array:", customers); // Log the customers array to the console
}

export const submitLoginForm = (form) => {
    form.preventDefault(); // Prevent the default form submission behavior
}
export const courses = [
    {
        id: 1,
        title: 'JavaScript Foundations', // Kurstitel
        description: 'This is an introductionary course to JavaScript. It provides the basis for all following courses.',
        number: '101', // Kursnummer
        length: 35, // Antal dagar som kursen är
        delivery: ['classroom', 'distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/javascript-foundations.svg', // En bild som representerar kursen
        startDate: '2027-01-18',
        endDate: '2027-02-26', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: true,
    },
    {
        id: 2,
        title: 'JavaScript Advanced', // Kurstitel
        description: 'This is an advanced course in JavaScript. It builds upon the foundations laid in the introductory course.',
        number: '102', // Kursnummer
        length: 40, // Antal dagar som kursen är
        delivery: ['classroom', 'distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/javascript-advanced.svg', // En bild som representerar kursen
        startDate: '2027-03-01',
        endDate: '2027-04-09', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: false,
    },
    {
        id: 3,
        title: 'React Fundamentals', // Kurstitel
        description: 'This is an introductory course to React. It provides the basis for all following React courses.',
        number: '201', // Kursnummer
        length: 30, // Antal dagar som kursen är
        delivery: ['distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/react-fundamentals.svg', // En bild som representerar kursen
        startDate: '2027-04-12',
        endDate: '2027-05-21', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: false,
    },
    {
        id: 4,
        title: 'React Advanced', // Kurstitel
        description: 'This is an advanced course in React. It builds upon the foundations laid in the introductory course.',
        number: '202', // Kursnummer
        length: 30, // Antal dagar som kursen är
        delivery: ['distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/react-advanced.svg', // En bild som representerar kursen
        startDate: '2027-05-24',
        endDate: '2027-07-02', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: false,
    },
    {
        id: 5,
        title: 'Node.js Fundamentals', // Kurstitel
        description: 'This is an introductory course to Node.js. It provides the basis for all following Node.js courses.',
        number: '301', // Kursnummer
        length: 30, // Antal dagar som kursen är
        delivery: ['distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/node-fundamentals.svg', // En bild som representerar kursen
        startDate: '2027-07-05',
        endDate: '2027-08-13', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: false,
    },
    {
        id: 6,
        title: 'Node.js Advanced', // Kurstitel
        description: 'This is an advanced course in Node.js. It builds upon the foundations laid in the introductory course.',
        number: '302', // Kursnummer
        length: 30, // Antal dagar som kursen är
        delivery: ['distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/node-advanced.svg', // En bild som representerar kursen
        startDate: '2027-08-16',
        endDate: '2027-09-24', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: false,
    },
    {
        id: 7,
        title: 'Full Stack JavaScript', // Kurstitel
        description: 'This is a comprehensive course that covers both frontend and backend development using JavaScript.',
        number: '401', // Kursnummer
        length: 60, // Antal dagar som kursen är
        delivery: ['classroom', 'distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/full-stack-javascript.svg', // En bild som representerar kursen
        startDate: '2027-09-27',
        endDate: '2027-12-17', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: true,
    },
    {
        id: 8,
        title: 'JavaScript for Blockchain', // Kurstitel
        description: 'This course focuses on using JavaScript in blockchain development, covering smart contracts and decentralized applications.',
        number: '501', // Kursnummer
        length: 45, // Antal dagar som kursen är
        delivery: ['classroom', 'distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/javascript-blockchain.svg', // En bild som representerar kursen
        startDate: '2028-01-03',
        endDate: '2028-03-03', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: true,
    },
    {
        id: 9,
        title: 'JavaScript Testing and Debugging', // Kurstitel
        description: 'This course teaches best practices for testing and debugging JavaScript applications, including unit testing and integration testing.',
        number: '601', // Kursnummer
        length: 30, // Antal dagar som kursen är
        delivery: ['distance'], // Om den finns tillgänglig som klassrum och eller distanskurs
        image: '../../assets/images/javascript-testing.svg', // En bild som representerar kursen
        startDate: '2028-03-06',
        endDate: '2028-04-14', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: false,
    },
    {
        id: 10,
        title: 'JavaScript Performance Optimization', // Kurstitel
        description: 'This course focuses on techniques to optimize the performance of JavaScript applications, including code splitting and lazy loading.',
        number: '701', // Kursnummer
        length: 30, // Antal dagar som kursen är
        delivery: ['distance'], // Om den finns tillgänglig som klassrum och eller distanskurs 
        image: '../../assets/images/javascript-performance.svg', // En bild som representerar kursen 
        startDate: '2028-04-17',
        endDate: '2028-05-26', // Datum då kursen är planerad att genomföras
        // En möjlighet att boka sig för kursen via klassrum eller distans
        isPopular: false,
    },
];

const storedCourses = JSON.parse(localStorage.getItem("courses"));

export const getCourse = (title) => {
    let course;
    if (storedCourses) {
        course = storedCourses.find((course) => course.title === title);
    } else {
        course = courses.find((course) => course.title === title);
    }
    return course === undefined ? null : course;
};

export const listAllCourses = () => {
    // load coureses via localStorage
    if (storedCourses) {
        return storedCourses;
    } else {
        return courses;
    }
};

export const listPopularCourses = () => {
    if (storedCourses) {
        return storedCourses.filter(course => course.isPopular);
    }
    return courses.filter(course => course.isPopular); 
}

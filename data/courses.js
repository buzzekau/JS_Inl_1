export const courses = [
    {
        id: 1,
        title: 'JavaScript Foundations',
        description: 'This is an introductionary course to JavaScript. It provides the basis for all following courses.',
        number: '101',
        length: 35,
        delivery: ['classroom', 'distance'],
        image: '../../assets/images/javascript-foundations.svg',
        startDate: '2027-01-18',
        endDate: '2027-02-26',
        isPopular: true,
    },
    {
        id: 2,
        title: 'JavaScript Advanced',
        description: 'This is an advanced course in JavaScript. It builds upon the foundations laid in the introductory course.',
        number: '102',
        length: 40,
        delivery: ['classroom', 'distance'],
        image: '../../assets/images/javascript-advanced.svg',
        startDate: '2027-03-01',
        endDate: '2027-04-09',
        isPopular: false,
    },
    {
        id: 3,
        title: 'React Fundamentals',
        description: 'This is an introductory course to React. It provides the basis for all following React courses.',
        number: '201',
        length: 30,
        delivery: ['distance'],
        image: '../../assets/images/react-fundamentals.svg', 
        startDate: '2027-04-12',
        endDate: '2027-05-21',
        isPopular: false,
    },
    {
        id: 4,
        title: 'React Advanced', 
        description: 'This is an advanced course in React. It builds upon the foundations laid in the introductory course.',
        number: '202',
        length: 30,
        delivery: ['distance'],
        image: '../../assets/images/react-advanced.svg',
        startDate: '2027-05-24',
        endDate: '2027-07-02', 
        isPopular: false,
    },
    {
        id: 5,
        title: 'Node.js Fundamentals',
        description: 'This is an introductory course to Node.js. It provides the basis for all following Node.js courses.',
        number: '301',
        length: 30,
        delivery: ['distance'],
        image: '../../assets/images/node-fundamentals.svg', 
        startDate: '2027-07-05',
        endDate: '2027-08-13',
        isPopular: false,
    },
    {
        id: 6,
        title: 'Node.js Advanced',
        description: 'This is an advanced course in Node.js. It builds upon the foundations laid in the introductory course.',
        number: '302',
        length: 30,
        delivery: ['distance'],
        image: '../../assets/images/node-advanced.svg',
        startDate: '2027-08-16',
        endDate: '2027-09-24',
        isPopular: false,
    },
    {
        id: 7,
        title: 'Full Stack JavaScript', 
        description: 'This is a comprehensive course that covers both frontend and backend development using JavaScript.',
        number: '401',
        length: 60,
        delivery: ['classroom', 'distance'],
        image: '../../assets/images/full-stack-javascript.svg',
        startDate: '2027-09-27',
        endDate: '2027-12-17',
        isPopular: true,
    },
    {
        id: 8,
        title: 'JavaScript for Blockchain',
        description: 'This course focuses on using JavaScript in blockchain development, covering smart contracts and decentralized applications.',
        number: '501',
        length: 45,
        delivery: ['classroom', 'distance'],
        image: '../../assets/images/javascript-blockchain.svg', 
        startDate: '2028-01-03',
        endDate: '2028-03-03',
        isPopular: true,
    },
    {
        id: 9,
        title: 'JavaScript Testing and Debugging',
        description: 'This course teaches best practices for testing and debugging JavaScript applications, including unit testing and integration testing.',
        number: '601',
        length: 30,
        delivery: ['distance'],
        image: '../../assets/images/javascript-testing.svg',
        startDate: '2028-03-06',
        endDate: '2028-04-14', 
        isPopular: false,
    },
    {
        id: 10,
        title: 'JavaScript Performance Optimization',
        description: 'This course focuses on techniques to optimize the performance of JavaScript applications, including code splitting and lazy loading.',
        number: '701',
        length: 30, 
        delivery: ['distance'], 
        image: '../../assets/images/javascript-performance.svg', 
        startDate: '2028-04-17',
        endDate: '2028-05-26', 
        isPopular: false,
    },
];

const storedCourses = JSON.parse(localStorage.getItem("courses"));

export const getCourse = (title) => {
    return storedCourses ? storedCourses.find((course) => course.title === title) 
        : courses.find((course) => course.title === title);
};

export const listAllCourses = () => {
    return storedCourses || courses;
};

export const listPopularCourses = () => {
    return storedCourses ? storedCourses.filter(course => course.isPopular) 
        : courses.filter(course => course.isPopular);
}
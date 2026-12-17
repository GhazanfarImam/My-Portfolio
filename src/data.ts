export const PERSON = {
  name: "S M Ghazanfar Imam",
  title: "Java Backend Developer",
  email: "ghazanfar.ece@gmail.com",
  phone: "+91 99328 23683",
  location: "India",
  linkedin: "https://www.linkedin.com/in/sm-ghazanfar-imam-686356202/",
  github: "https://github.com/GhazanfarImam",
};

export const CONTACT = PERSON;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
];

export const SKILL_CATEGORIES = [
  { title: "Programming", skills: ["Java", "SQL"] },
  { title: "Java Ecosystem", skills: ["Core Java", "Java 8", "JDBC", "Collections", "Streams", "Lambdas", "Object-Oriented Programming"] },
  { title: "Backend", skills: ["Spring Framework", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "REST APIs"] },
  { title: "Microservices", skills: ["Eureka", "API Gateway", "Config Server", "RestTemplate", "OpenFeign", "WebClient"] },
  { title: "Data", skills: ["PostgreSQL", "MySQL", "Redis"] },
  { title: "Messaging & Systems", skills: ["Apache Kafka", "Event-Driven Architecture", "Saga Pattern", "Transactional Outbox Pattern"] },
  { title: "Resilience", skills: ["Resilience4j", "Circuit Breaker", "Retry", "Hibernate Second-Level Cache"] },
  { title: "Tools", skills: ["Git", "GitHub", "Maven", "Postman", "Docker", "IntelliJ IDEA"] },
];

type Project = {
  id: string;
  name: string;
  description: string;
  problem: string;
  architecture: string;
  architectureDescription: string;
  services?: string[];
  technologies: string[];
  features: string[];
  highlights?: string[];
  github: string | null;
  repositoryLabel?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "eventsphere",
    name: "EventSphere",
    description: "A smart event and venue coordination platform organized as three collaborating backend services.",
    problem: "Event planning needs coordinated venue availability, capacity checks and resource allocation across the event lifecycle.",
    architecture: "Three-service microservices architecture",
    architectureDescription: "Three independent services for Venue, Event and Resource management. Resume details also name Eureka, API Gateway, Config Server, synchronous REST clients and Kafka for asynchronous events.",
    services: ["Venue Service", "Event Service", "Resource Service"],
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "PostgreSQL", "Spring Cloud", "Eureka", "API Gateway", "Config Server", "RestTemplate", "OpenFeign", "WebClient", "Apache Kafka"],
    features: ["Venue registration and management", "Event creation and management", "Venue availability and capacity validation", "Resource registration and allocation", "Inter-service communication", "DTOs, ModelMapper and Bean Validation", "Custom exception handling"],
    github: "https://github.com/GhazanfarImam/eventsphere-config",
    repositoryLabel: "Configuration repository (partial)",
  },
  {
    id: "banking-management",
    name: "Banking Management System",
    description: "A Java backend for customer, account and transaction management.",
    problem: "The system models everyday banking operations with validated customer and account data and transaction handling.",
    architecture: "Layered Spring Boot application",
    architectureDescription: "The project brief identifies a Spring Boot, Spring Data JPA and Hibernate REST backend. More detailed implementation structure can be added after repository review.",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "PostgreSQL", "REST APIs", "ModelMapper", "Bean Validation"],
    features: ["Customer registration", "Bank account management", "Minimum initial deposit validation of ₹500", "Bank transactions", "DTOs and entity mapping", "Custom exception handling"],
    github: null,
  },
  {
    id: "flexishop",
    name: "FlexiShop",
    description: "A microservices-based e-commerce platform with Supplier, Admin, Reseller and Customer modules.",
    problem: "The platform groups e-commerce functions across multiple user roles and uses events for communication between services.",
    architecture: "Microservices with Kafka-based event communication",
    architectureDescription: "The project brief describes separate role-based modules and event communication. Service boundaries and implementation specifics are not expanded beyond the supplied information.",
    technologies: ["Java", "Spring Boot", "Apache Kafka", "REST APIs"],
    features: ["Product management across category and subcategory", "Supplier ticket creation and admin ticket status management", "Kafka-based notifications", "Unit testing, debugging and code reviews"],
    highlights: ["The resume lists contributions to Supplier, Reseller and Admin modules."],
    github: null,
  },
  {
    id: "afl-loan",
    name: "AFL Loan Origination & Management System",
    description: "An enterprise loan-management domain project in financial services, organized into six microservices.",
    problem: "Loan origination and lifecycle management span multiple business modules and stages.",
    architecture: "Six microservices",
    architectureDescription: "The resume names ACE, CPF, LOS, LMS, CMS and APF and describes backend workflows for authorization, loan origination and application processing.",
    services: ["ACE", "CPF", "LOS", "LMS", "CMS", "APF"],
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Angular", "Microservices", "Redis / EhCache", "JUnit", "Mockito", "Docker", "Kubernetes", "Jenkins"],
    features: ["Role and profile-based authorization APIs", "Collateral and technical/legal valuation workflows", "Validated file upload and download APIs", "Reference data caching", "Angular loan application screens"],
    highlights: ["The resume describes the role as Full Stack Developer."],
    github: null,
  },
];

export const PUBLIC_REPOS = [
  { name: "eventsphere-config", description: "Configuration files for event, notification, resource and venue services; not the complete application.", language: "YAML", url: "https://github.com/GhazanfarImam/eventsphere-config" },
  { name: "Concurrent_Event_Booking_System", description: "Core Java project; profile description mentions multithreading, collections and OOP.", language: "Java", url: "https://github.com/GhazanfarImam/Concurrent_Event_Booking_System" },
  { name: "Aircraft_Management_System", description: "Core Java project.", language: "Java", url: "https://github.com/GhazanfarImam/Aircraft_Management_System" },
  { name: "Employee_Management_System", description: "JDBC project.", language: "Java", url: "https://github.com/GhazanfarImam/Employee_Management_System" },
  { name: "Student_Course_Management_System", description: "JDBC and PostgreSQL project.", language: "Java", url: "https://github.com/GhazanfarImam/Student_Course_Management_System" },
  { name: "Student_Management_System", description: "Spring MVC project.", language: "Java", url: "https://github.com/GhazanfarImam/Student_Management_System" },
  { name: "Employee_Management_System_SpringCore", description: "Spring Core project.", language: "Java", url: "https://github.com/GhazanfarImam/Employee_Management_System_SpringCore" },
  { name: "hazelcast_implementation", description: "Java repository; profile page has no further description.", language: "Java", url: "https://github.com/GhazanfarImam/hazelcast_implementation" },
];

export const EDUCATION = [{
  degree: "Bachelor of Technology",
  branch: "Electronics and Communication Engineering",
  institution: "Asansol Engineering College",
  graduationYear: 2023,
  cgpa: "8.27",
}];

export const EXPERIENCE = {
  projects: [
    {
      title: "FlexiShop — Microservices-Based E-Commerce Application",
      role: "Backend Developer",
      type: "FREELANCE & PROJECT EXPERIENCE",
      summary: "Resume-described contributions to backend APIs and services supporting Supplier, Reseller and Admin modules.",
      highlights: [
        "Built product APIs for adding, updating, retrieving and filtering products by category and subcategory.",
        "Implemented supplier ticket creation and administrator ticket-status workflows.",
        "Integrated Kafka for event-driven communication and notifications.",
        "Participated in unit testing, debugging and code reviews.",
      ],
      technologies: ["Java", "Spring Boot", "Microservices", "REST APIs", "Apache Kafka", "JUnit", "Postman"],
    },
    {
      title: "AFL — Axis Finance Loan Origination & Management System",
      role: "Full Stack Developer",
      type: "FREELANCE & PROJECT EXPERIENCE",
      summary: "A lending platform described in the resume as six microservices: ACE, CPF, LOS, LMS, CMS and APF.",
      highlights: [
        "Developed REST APIs for role/profile-based authorization, loan origination workflows and application data processing.",
        "Implemented collateral and technical/legal valuation flows, including validated file uploads and downloads.",
        "Worked with Redis/EhCache for reference data and contributed to Angular loan application screens.",
        "Used JUnit, Mockito, Postman and Swagger; worked with Docker, Kubernetes and Jenkins deployment workflows.",
      ],
      technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Angular", "Microservices", "Redis", "EhCache", "JUnit", "Mockito", "Docker", "Kubernetes", "Jenkins"],
    },
  ],
  training: [
    { organization: "Test Yantra", title: "Backend Development Training", period: "June 2026 – Present", state: "IN PROGRESS" },
    { organization: "J Spider", title: "Software Development Training", period: "September 2025 – March 2026", state: "COMPLETED" },
  ],
};

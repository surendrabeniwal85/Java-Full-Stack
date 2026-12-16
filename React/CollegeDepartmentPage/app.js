// College Department Page
// Concepts: Components, Props, JSX, Objects, Arrays and map()

// Faculty data
const facultyData = [
    {
        id: 1,
        name: "Dr. Ananya Sharma",
        designation: "Head of Department",
        qualification: "Ph.D. in Computer Science",
        specialization: "Artificial Intelligence",
        initials: "AS"
    },
    {
        id: 2,
        name: "Prof. Rahul Mehta",
        designation: "Associate Professor",
        qualification: "Ph.D. in Data Science",
        specialization: "Machine Learning",
        initials: "RM"
    },
    {
        id: 3,
        name: "Dr. Priya Verma",
        designation: "Assistant Professor",
        qualification: "Ph.D. in Computer Engineering",
        specialization: "Web Technologies",
        initials: "PV"
    },
    {
        id: 4,
        name: "Prof. Arjun Singh",
        designation: "Assistant Professor",
        qualification: "M.Tech. in Computer Science",
        specialization: "Cloud Computing",
        initials: "AS"
    }
];

// Header Component
function Header(props) {
    return (
        <header className="header">
            <div className="container header-content">

                <a href="#home" className="brand">
                    <div className="brand-logo">J</div>

                    <div className="brand-text">
                        <h2>JECRC UNIVERSITY</h2>
                        <p>BUILD YOUR WORLD</p>
                    </div>
                </a>

                <div className="header-badge">
                    <span className="status-dot"></span>
                    Academic Excellence
                </div>

            </div>
        </header>
    );
}

// Navigation Component
function Navigation() {
    return (
        <nav className="navigation">
            <div className="container nav-content">
                <a href="#home" className="nav-link active">Home</a>
                <a href="#about" className="nav-link">About Department</a>
                <a href="#faculty" className="nav-link">Our Faculty</a>
                <a href="#programs" className="nav-link">Programs</a>
                <a href="#contact" className="nav-link">Contact</a>
            </div>
        </nav>
    );
}

// Department Information Component
function DepartmentInfo(props) {
    return (
        <section className="hero" id="home">
            <div className="container hero-content">

                <div className="hero-text">
                    <span className="eyebrow">
                        ENGINEERING & TECHNOLOGY
                    </span>

                    <h1>
                        Department of
                        <span className="highlight">
                            {" " + props.departmentName}
                        </span>
                    </h1>

                    <p className="hero-description">
                        Where curiosity meets technology. We help students
                        build strong foundations, explore innovative ideas,
                        and develop the skills to solve real-world problems.
                    </p>

                    <div className="hero-buttons">
                        <a href="#faculty" className="btn btn-primary">
                            Meet Our Faculty →
                        </a>

                        <a href="#about" className="btn btn-outline">
                            Explore Department
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div>
                            <h3>4+</h3>
                            <p>Faculty Members</p>
                        </div>

                        <div>
                            <h3>6+</h3>
                            <p>Learning Areas</p>
                        </div>

                        <div>
                            <h3>100%</h3>
                            <p>Learning Focus</p>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="visual-circle circle-one"></div>
                    <div className="visual-circle circle-two"></div>

                    <div className="visual-card">
                        <div className="visual-icon">⌘</div>

                        <p className="visual-label">THINK. BUILD. INNOVATE.</p>

                        <h2>Turning Ideas<br />Into Impact.</h2>

                        <div className="code-window">
                            <span className="code-dot red"></span>
                            <span className="code-dot yellow"></span>
                            <span className="code-dot green"></span>

                            <p>
                                <span>const</span> future = "bright";
                            </p>
                            <p>
                                <span>learn</span>();
                            </p>
                            <p>
                                <span>build</span>("something great");
                            </p>
                        </div>
                    </div>

                    <div className="floating-tag">
                        ✦ Innovation Starts Here
                    </div>
                </div>

            </div>
        </section>
    );
}

// About Department Component
function AboutDepartment(props) {
    return (
        <section className="about-section" id="about">
            <div className="container about-content">

                <div className="section-heading">
                    <span className="eyebrow">GET TO KNOW US</span>
                    <h2>More Than Just a Classroom</h2>
                    <p>
                        A place where knowledge grows into confidence
                        and students become future-ready professionals.
                    </p>
                </div>

                <div className="about-card">
                    <div className="about-icon">✦</div>

                    <h3>Our Vision</h3>

                    <p>
                        To create an inspiring learning environment where
                        students develop technical expertise, creativity,
                        ethical values, and a passion for lifelong learning.
                    </p>
                </div>

                <div className="about-card">
                    <div className="about-icon">◎</div>

                    <h3>Our Mission</h3>

                    <p>
                        To combine academic knowledge with practical
                        experience, collaborative projects, and emerging
                        technologies that prepare students for real-world
                        challenges.
                    </p>
                </div>

            </div>
        </section>
    );
}

// Faculty List Component
function FacultyList(props) {
    return (
        <section className="faculty-section" id="faculty">
            <div className="container">

                <div className="section-heading faculty-heading">
                    <span className="eyebrow">THE PEOPLE BEHIND THE LEARNING</span>

                    <h2>Meet Our Faculty</h2>

                    <p>
                        Great teachers do more than explain concepts.
                        They inspire questions, encourage ideas, and
                        help students discover what they are capable of.
                    </p>
                </div>

                <div className="faculty-grid">

                    {props.faculty.map((member) => (
                        <div className="faculty-card" key={member.id}>

                            <div className="faculty-top">
                                <div className="faculty-avatar">
                                    {member.initials}
                                </div>

                                <span className="faculty-badge">
                                    Faculty
                                </span>
                            </div>

                            <div className="faculty-details">
                                <h3>{member.name}</h3>

                                <p className="designation">
                                    {member.designation}
                                </p>

                                <div className="faculty-divider"></div>

                                <p className="qualification">
                                    <span>Qualification</span>
                                    {member.qualification}
                                </p>

                                <p className="specialization">
                                    <span>Specialization</span>
                                    {member.specialization}
                                </p>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}

// Programs Component
function Programs() {
    const programs = [
        {
            id: 1,
            icon: "01",
            title: "Computer Science",
            description: "Build a strong foundation in programming, algorithms and software development."
        },
        {
            id: 2,
            icon: "02",
            title: "Artificial Intelligence",
            description: "Explore intelligent systems, machine learning and data-driven solutions."
        },
        {
            id: 3,
            icon: "03",
            title: "Web Technologies",
            description: "Learn to create modern web applications using frontend and backend technologies."
        }
    ];

    return (
        <section className="programs-section" id="programs">
            <div className="container">

                <div className="section-heading">
                    <span className="eyebrow">LEARN BY DOING</span>
                    <h2>Explore Your Interests</h2>
                    <p>
                        Discover the technologies and skills that can
                        shape your professional journey.
                    </p>
                </div>

                <div className="program-grid">
                    {programs.map((program) => (
                        <div className="program-card" key={program.id}>
                            <span className="program-number">
                                {program.icon}
                            </span>

                            <h3>{program.title}</h3>
                            <p>{program.description}</p>

                            <a href="#faculty">Learn with our faculty →</a>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

// Footer Component
function Footer(props) {
    return (
        <footer className="footer" id="contact">
            <div className="container">

                <div className="footer-content">
                    <div>
                        <h2>JECRC UNIVERSITY</h2>

                        <p>
                            Department of {props.departmentName}
                        </p>

                        <p className="footer-message">
                            Learning together. Growing together.
                            Building a better tomorrow.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>

                        <a href="#home">Home</a>
                        <a href="#about">About Us</a>
                        <a href="#faculty">Faculty</a>
                        <a href="#programs">Programs</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} JECRC University
                        · Department of {props.departmentName}
                    </p>

                    <p>Designed with curiosity and care ✦</p>
                </div>

            </div>
        </footer>
    );
}

// Main App Component
function App() {
    const departmentName = "Computer Science & Engineering";

    return (
        <div>
            <Header departmentName={departmentName} />

            <Navigation />

            <main>
                <DepartmentInfo departmentName={departmentName} />

                <AboutDepartment departmentName={departmentName} />

                <FacultyList faculty={facultyData} />

                <Programs />
            </main>

            <Footer departmentName={departmentName} />
        </div>
    );
}

// Render the React App
const root = ReactDOM.createRoot(
    document.getElementById("root")
);

root.render(<App />);
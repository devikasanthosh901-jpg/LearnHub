import './App.css'
function App() {
  const courses = [
    {
      title: 'Web Development',
      category: 'Development',
      description: 'Learn HTML, CSS, JavaScript and React.',
      icon: '💻',
      lessons: '24 Lessons',
    },
    {
      title: 'Python Programming',
      category: 'Programming',
      description: 'Start programming with Python from scratch.',
      icon: '🐍',
      lessons: '18 Lessons',
    },
    {
      title: 'UI/UX Design',
      category: 'Design',
      description: 'Learn to design beautiful user experiences.',
      icon: '🎨',
      lessons: '20 Lessons',
    },
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">Learn<span>Hub.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">LEARN SOMETHING NEW EVERY DAY</p>

          <h1>
            Unlock Your Potential
            <br />
            With <span>LearnHub</span>
          </h1>

          <p className="hero-description">
            Explore courses, develop new skills and build
            a better future through learning.
          </p>

          <a href="#courses" className="explore-btn">
            Explore Courses →
          </a>
        </div>
      </section>

      <section className="courses-section" id="courses">
        <p className="section-tag">OUR COURSES</p>
        <h2>Explore Popular Courses</h2>
        <p className="section-description">
          Start learning with our specially selected courses.
        </p>

        <div className="course-container">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-icon">{course.icon}</div>

              <p className="course-category">
                {course.category}
              </p>

              <h3>{course.title}</h3>

              <p className="course-description">
                {course.description}
              </p>

              <div className="course-footer">
                <span>{course.lessons}</span>
                <button>View Course →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>Learning Made Simple.</h2>
        <p>
          LearnHub helps students discover knowledge,
          learn new skills and grow every day.
        </p>
      </section>

      <footer>
        <h3>LearnHub.</h3>
        <p>Learn today. Grow tomorrow.</p>
        <p>© 2026 LearnHub. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App


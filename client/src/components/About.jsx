import { useSelector } from 'react-redux';
import Header from './Header';

const MODULES = [
  {
    module: 'Login, registration, home layout',
    owner: 'Loay (16s2044)',
    built: 'Login and register screens, Discover home',
  },
  {
    module: 'Admin books workspace',
    owner: 'Loay (16s2044)',
    built: 'Book table, add/edit form, delete',
  },
  {
    module: 'Express server and MongoDB seed',
    owner: 'Loay (16s2044)',
    built: 'API routes, sample data, profile and password reset',
  },
  {
    module: 'Forgot password and shop coordinates',
    owner: 'Loay (16s2044)',
    built: 'Email reset; latitude and longitude on the book form',
  },
  {
    module: 'Profile editing',
    owner: 'Loay (16s2044)',
    built: 'Edit details, photo URL and password',
  },
  {
    module: 'Registration tests',
    owner: 'Loay (16s2044)',
    built: 'Registration.test.jsx',
  },
  {
    module: 'Book model',
    owner: 'Muayad (16S21164)',
    built: 'Book fields used by the catalogue and map',
  },
  {
    module: 'Google Map on book details',
    owner: 'Muayad (16S21164)',
    built: 'Map built from stored latitude and longitude',
  },
  {
    module: 'Login tests and test setup',
    owner: 'Muayad (16S21164)',
    built: 'Login.test.jsx, setup.js, Vitest config',
  },
  {
    module: 'Registration role options and routing',
    owner: 'Muayad (16S21164)',
    built: 'Reader/Writer radio buttons; App.jsx routes',
  },
  {
    module: 'Setting up docker files',
    owner: 'Muayad (16S21164)',
    built: 'Docker setup',
  },
];

const About = () => {
  const user = useSelector((state) => state.user.user);
  const isAdmin = user?.role === 'admin';

  return (
    <div className={`app-shell ${isAdmin ? 'admin-shell' : 'discover-shell'}`}>
      <Header variant={isAdmin ? 'admin' : 'default'} />
      <main className="page-body about-page">
        <section className="about-card about-hero-card">
          <p className="about-kicker">InkTalk</p>
          <h1>About the Developers</h1>
          <p>
            InkTalk is a full-stack MERN book community. Readers can discover
            titles, save books to a shelf, write reviews, and find a nearby
            bookshop on a map. Admins manage the catalog and user accounts.
          </p>
        </section>

        <section className="about-card">
          <h2>Team members</h2>
          <div className="about-dev-grid">
            <article className="about-dev-card">
              <h3>Loay</h3>
              <p className="about-dev-id">16s2044</p>
              <p className="about-dev-role">Role: Admin interaction</p>
              <p>
                Login, registration, Discover home, admin books,
                forgot password, profile editing, and registration tests.
              </p>
            </article>
            <article className="about-dev-card">
              <h3>Muayad</h3>
              <p className="about-dev-id">16S21164</p>
              <p className="about-dev-role">Role: Users interactions</p>
              <p>
                Login, registration, forgot password, homepage, Google Map, 
                login tests, auto test setup, docker setup.
              </p>
            </article>
          </div>
        </section>

        <section className="about-card">
          <h2>Key Modules</h2>
          <p className="about-note">
            Work was split between the two members. The table is based on the
            Git history at{' '}
            <a
              href="https://github.com/LoayAlhabsi/InkTalk"
              target="_blank"
              rel="noreferrer"
            >
              https://github.com/LoayAlhabsi/InkTalk
            </a>
            .
          </p>
          <div className="about-table-wrap">
            <table className="about-modules-table">
              <thead>
                <tr>
                  <th>Module</th>
                  <th>Owner</th>
                  <th>What was built</th>
                </tr>
              </thead>
              <tbody>
                {MODULES.map((row) => (
                  <tr key={row.module}>
                    <td>{row.module}</td>
                    <td>{row.owner}</td>
                    <td>{row.built}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="about-card">
          <h2>External References, Libraries &amp; AI Tools</h2>
          <p>
            <strong>Core Libraries &amp; Frameworks:</strong> React, Redux
            Toolkit, React Router, Axios, Formik, Yup, React Icons, Express,
            Mongoose, and Vite.
          </p>
          <p>
            <strong>External Services:</strong> MongoDB Atlas (database hosting)
            and Google Maps Embed (bookshop map).
          </p>
          <p>
            <strong>AI Tools Used:</strong> Cursor — used for code refactoring,
            debugging, and UI updates.
          </p>
          <p>
            <strong>Additional References:</strong> Official documentation for
            React, Redux Toolkit, React Router, Express, Mongoose, Vite, and
            Vitest.
          </p>
        </section>
      </main>
    </div>
  );
};

export default About;

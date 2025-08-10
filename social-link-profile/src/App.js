import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <main>
      <div className="main-container">
          <img src="/Images/avatar-jessica.jpeg" alt="An avatar off Jessica" />
          <h1 className="name"> Jessica Randall </h1>
          <p className="location"> London, United Kingdom </p>
          <p className="bio"> "Front-end developer and avid reader."</p>

        <div className="socialLinks-container">
          <button>GitHub</button>
          <button>Frontend Mentor</button>
          <button>LinkedIn</button>
          <button>Twitter</button>
          <button>Instagram</button>
        </div>
      </div>

      {/* <div class="attribution">
        Challenge by{"Olorufemi Olufiade "}
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="#">Your Name Here</a>.
      </div> */}
    </main>
  );
}

export default App;

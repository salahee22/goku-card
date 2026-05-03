import React, { Component } from "react";
import "./App.css";
import PersonCard from "./Components/PersonCard";
import img1 from "./kakarote.jpg";
 
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Son Goku",
        bio: "Born on Planet Vegeta, Goku is a Saiyan warrior sent to Earth as an infant. He possesses extraordinary strength, the ability to harness Ki energy, and an unbreakable spirit that has pushed the boundaries of power to protect the universe from every threat imaginable.",
        imgSrc: img1,
        profession: "Super Saiyan",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }
 
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({ timeSinceMount: prev.timeSinceMount + 1 }));
    }, 1000);
  }
 
  componentWillUnmount() {
    clearInterval(this.interval);
  }
 
  toggleShow = () => {
    this.setState((prev) => ({ shows: !prev.shows }));
  };
 
  formatTime(s) {
    const m = Math.floor(s / 60);
    return m > 0 ? `${m}m ${s % 60}s` : `${s}s`;
  }
 
  render() {
    const { Person, shows, timeSinceMount } = this.state;
    return (
      <div className="app">
        
        <div className="app__bg" />
        <div className="app__overlay" />
        <div className="app__aura" />
 
        <header className="app__header">
          
          <h1 className="app__title">Profile</h1>
        </header>
 
        <button
          className={`app__toggle-btn ${shows ? "app__toggle-btn--active" : ""}`}
          onClick={this.toggleShow}
          aria-expanded={shows}
          aria-label={shows ? "Hide profile" : "Reveal profile"}
        >
          <span className="btn__text">
            {shows ? "Hide Profile" : "Reveal Profile"}
          </span>
        </button>
 
        <div className={`app__card-wrapper ${shows ? "app__card-wrapper--visible" : ""}`}>
          {shows && <PersonCard person={Person} />}
        </div>
 
        <footer className="app__footer">
          <div className="timer">
            
            <div className="timer__info">
              <span className="timer__value">{this.formatTime(timeSinceMount)}</span>
              
            </div>
          </div>
        </footer>
      </div>
    );
  }
}
 
export default App;
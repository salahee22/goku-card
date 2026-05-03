import React, { Component } from "react";
import "./App.css";
import PersonCard from "./Components/PersonCard";
import img1 from "./kakarote.jpg"
 

class App extends Component {
  constructor(props) {
    super(props);
 
    this.state = {
      
      Person: {
        fullName: "Son Goku",
        bio: " Born on Planet Vegeta, Goku is a Saiyan warrior who was sent to Earth as a baby. He possesses incredible strength, speed, and the ability to harness energy for powerful attacks. Goku is known for his cheerful personality, insatiable appetite, and unwavering determination to protect his loved ones and the universe from various threats.",
        src: img1,
        profession: "Super Saiyan",
      },
 
      
      shows: false,
 
     
      timeSinceMount: 0,
    };
  }
 
  
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }
 
  
  componentWillUnmount() {
    clearInterval(this.interval);
  }
 

  toggleShow = () => {
    this.setState((prevState) => ({ shows: !prevState.shows }));
  };
 
  
  render() {
    const { Person, shows, timeSinceMount } = this.state;
 
    return (
      <div className="app">
        {/* ── Header ── */}
        <header className="app__header">
          
          <h1 className="app__title">Profile</h1>
          
        </header>
 
       
        <button
          className={`app__toggle-btn ${shows ? "app__toggle-btn--active" : ""}`}
          onClick={this.toggleShow}
          aria-expanded={shows}
        >
          <span className="btn__icon">{shows ? "✕" : ""}</span>
          <span className="btn__text">
            {shows ? "Hide Profile" : "Reveal Profile"}
          </span>
        </button>
 
        
        <div className={`app__card-wrapper ${shows ? "app__card-wrapper--visible" : ""}`}>
          {shows && <PersonCard person={Person} />}
        </div>
 
        {/* ── Timer ── */}
        <footer className="app__footer">
          <div className="timer">
            <span className="timer__pulse" />
            
            <span className="timer__value">{timeSinceMount}s</span>
            
          </div>
        </footer>
      </div>
    );
  }
}
 
export default App;

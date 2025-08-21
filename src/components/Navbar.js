import React from 'react';
import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <div>
      <nav className={`navbar navbar-expand-lg bg-body-tertiary`}>
    
<div className={`container-fluid navbar-${props.mode} ${props.mode === 'light' ? 'bg-light-gray' : 'bg-black'} p-1`}>
          <a className="navbar-brand" href="/">
            {props.title}
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link primary bs-light" href="/about">
                  {props.about}
                </a>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input style={{ backgroundColor: props.mode === 'dark' ? 'white' : '#fffffa', color: props.mode === 'dark' ? 'black' : 'white' }} className="form-control me-2" type="search" placeholder="" aria-label="Search" />
              <button className="btn btn-outline-primary" style={{ backgroundColor: props.mode === 'dark' ? 'white' : '#44a1a0', color: props.mode === 'dark' ? 'black' :'white', border: 'none' }} type="submit">
                Search
              </button>
            </form>
            <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
              <input className="form-check-input mx-2" onClick={props.toggleMode} type="checkbox" role="switch" id="flexSwitchCheckDefault" />
              <label className="form-check-label px-2" htmlFor="flexSwitchCheckDefault">
                Dark Mode
              </label>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  about: PropTypes.string.isRequired,
};

Navbar.defaultProps = {
  title: 'Set Title',
  about: 'Bolo Bhi',
};

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import NavDropdown from "react-bootstrap/NavDropdown";

import React, { Component } from "react";
import { Link } from 'react-router-dom';

export default class Nvbar extends Component {
    static propTypes = {};
    render() {
        return ( <
            Navbar expand = "lg"
            className = "navbar navbar-expand-lg navbar-dark bg-dark" >
            <
            Container >
            <
            Navbar.Brand href = "/" > News - Monkey < /Navbar.Brand>{" "} <
            Navbar.Toggle / >
            <
            Navbar.Collapse id = "basic-navbar-nav" >
            <
            Nav className = "me-auto" >
            <
            ul className = "navbar-nav me-auto mb-2 mb-lg-0 text-white-50" >

            <
            li className = "nav-item mx-3" > { " " } <
            Link className = "nav-link"
            to = "/business" > { " " }
            business { " " } <
            /Link> <
            /li> <
            li className = "nav-item mx-3" > { " " } <
            Link className = "nav-link"
            to = "/entertainment" > { " " }
            entertainment { " " } <
            /Link> <
            /li> <
            li className = "nav-item mx-3" > { " " } <
            Link className = "nav-link"
            to = "/general" > { " " }
            general { " " } <
            /Link> <
            /li> <
            li className = "nav-item mx-3" > { " " } <
            Link className = "nav-link"
            to = "/health" > { " " }
            health { " " } <
            /Link> <
            /li> <
            li className = "nav-item mx-3" > { " " } <
            Link className = "nav-link"
            to = "/science" > { " " }
            science { " " } <
            /Link> <
            /li> <
            li className = "nav-item mx-3" > { " " } <
            Link className = "nav-link"
            to = "/sport" > { " " }
            sport { " " } <
            /Link> <
            /li> <
            li className = "nav-item mx-3" > { " " } <
            Link className = "nav-link"
            to = "/technology" > { " " }
            technology { " " } <
            /Link> <
            /li> <
            /ul> <
            /Nav>{" "} <
            /Navbar.Collapse>{" "} <
            /Container>{" "} <
            /Navbar>
        );
    }
}
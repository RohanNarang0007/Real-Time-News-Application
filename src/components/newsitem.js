import React, { Component } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

export default class Newsitem extends Component {
    render() {
        let { title, decription, imageUrl, newsUrl, publishedAt, Author, Source } =
        this.props;
        return ( <
            div className = " " > { " " } <
            Card className = "shadow-lg p-3 mb-5 bg-body rounded" >
            <
            Card.Img variant = "top"
            src = { imageUrl }
            style = {
                { height: "200px", width: "auto" } }
            />{" "} <
            Card.Body >
            <
            span class = "position-absolute top-0  translate-middle badge rounded-pill bg-danger"
            style = {
                { left: "75%", zIndex: 1 } } >
            { Source } < span class = "visually-hidden" > unread messages < /span>{" "} <
            /span>{" "} <
            Card.Title > { title }... < /Card.Title>{" "} <
            Card.Text > { decription }... < /Card.Text>{" "} <
            div className = "card-text" >
            <
            small className = "text-body-secondary" > { " " } { new Date(publishedAt).toGMTString() } { " " } <
            p className = "text-primary" > { Author } < /p>{" "} <
            /small>{" "} <
            /div>{" "} <
            a href = { newsUrl }
            target = "_blank"
            className = "btn btn-sm btn-dark text-danger" >
            { " " }
            Read More { " " } <
            /a>{" "} <
            /Card.Body>{" "} <
            /Card>{" "} <
            /div>
        );
    }
}
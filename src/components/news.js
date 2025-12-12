import React, { Component } from "react";
import Newsitem from "./newsitem";
import Spinner from "./spinner";

import PropTypes from "prop-types";

export default class News extends Component {
  static defaultProps = {
    country: "us",
    PageSize: 6,
    category: "general",
  };

  static propTypes = {
    country: PropTypes.string,
    PageSize: PropTypes.number,
    category: PropTypes.string,
  };

  constructor() {
    super();
    console.log("Hello ji");
    this.state = {
      article: [],
      page: 1,
      loading: false,
    };
  }
  async componentDidMount() {
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=06e5caea844e4faeb6edaa80f01a442a&PageSize=${this.props.PageSize}`;
    this.setState({ loading: true });
    console.log(url);

    let data = await fetch(url);
    let paredData = await data.json();
    this.setState({ loading: false });
    console.log(paredData);
    this.setState({ article: paredData.articles });
  }
  newspre = async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=${
      this.props.country
    }&apiKey=06e5caea844e4faeb6edaa80f01a442a&Page=${
      this.state.page - 1
    }&PageSize=${this.props.PageSize}`;
    this.setState({ loading: true });
    console.log(url);
    let data = await fetch(url);
    let paredData = await data.json();
    this.setState({ loading: false });
    console.log(paredData);
    this.setState({ article: paredData.articles, page: this.state.page - 1 });
  };
  newsnext = async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=${
      this.props.country
    }&apiKey=06e5caea844e4faeb6edaa80f01a442a&Page=${
      this.state.page + 1
    }&PageSize=${this.props.PageSize}`;
    this.setState({ loading: true });
    console.log(url);
    let data = await fetch(url);
    let paredData = await data.json();
    this.setState({ loading: false });
    console.log(paredData);
    this.setState({ article: paredData.articles, page: this.state.page + 1 });
  };

  render() {
    return (
      <div className="container  ">
        <h2 className="text-center my-3"> News Monkey - Top Headline </h2>{" "}
        {this.state.loading && <Spinner />}{" "}
        <div className="d-flex d-flex justify-content-center align-items-center">
          <div className="row ">
            {" "}
            {!this.state.loading &&
              this.state.article.map((element) => {
                return (
                  <div
                    className="col-md-4 my-2 d-flex justify-content-center align-items-center "
                    key={element.url}
                  >
                    <Newsitem
                      title={
                        !element.title
                          ? element.title
                          : element.title.slice(0, 45)
                      }
                      decription={
                        !element.description
                          ? element.description
                          : element.description.slice(0, 85)
                      }
                      imageUrl={
                        !element.urlToImage
                          ? "https://th.bing.com/th?id=OIF.IwH%2fn2R3%2fan4oHCSD9lBxA&rs=1&pid=ImgDetMain&o=7&rm=3"
                          : element.urlToImage
                      }
                      newsUrl={element.url}
                      publishedAt={element.publishedAt}
                      Author={element.author}
                      Source={element.source.name}
                    />{" "}
                  </div>
                );
              })}{" "}
          </div>{" "}
        </div>{" "}
        <div className="container d-flex justify-content-between">
          <button
            disabled={this.state.page <= 1}
            type="button"
            onClick={this.newspre}
            className="btn btn-sm btn-dark my-2   "
          >
            {" "}
            Previous{" "}
          </button>{" "}
          <button
            disabled={this.state.page > 5}
            type="button"
            onClick={this.newsnext}
            className="btn btn-sm btn-dark my-2 "
          >
            {" "}
            Next{" "}
          </button>{" "}
        </div>{" "}
      </div>
    );
  }
}

import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Nvbar from "./components/Navbar";
import News from "./components/news";
import Newsitem from "./components/newsitem";
import { BrowserRouter, Routes, Route, Router , Switch} from "react-router-dom";

export default class App extends Component {
  render() {
    return (
      <>
        <BrowserRouter>
          <div>
            
              <Nvbar />
            <Routes>
              <Route exact path = "/" element={<News key="general" PageSize="7" category="general" />}/>
              <Route exact path = "/Sports" element={<News key="sports" PageSize="6" category="sports" />}/>
              <Route exact path = "/business" element={<News key="business" PageSize="6"  category="business" />}/>
              <Route exact path = "/entertainment" element={<News key="entertainment" PageSize="6"  category="entertainment" />}/>
              <Route exact path = "/general" element={<News key="general" PageSize="6"  category="general" />}/>
              <Route exact path = "/health" element={<News key="health" PageSize="6"  category="health" />}/>
              <Route exact path = "/science" element={<News key="science" PageSize="6"  category="science" />}/>
              <Route exact path = "/technology" element={<News key="technology" PageSize="6"  category="technology" />}/>
            </Routes>

            
            

        
            
          </div>
        </BrowserRouter>
      </>
    );
  }
}

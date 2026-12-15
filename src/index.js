import {isLocalPreview} from "./previewMode";
import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import * as serviceWorker from "./serviceWorker";
import {initAnalytics} from "./analytics";

ReactDOM.render(<App />, document.getElementById("root"));
if (!isLocalPreview) initAnalytics();

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
if (!isLocalPreview) serviceWorker.unregister();

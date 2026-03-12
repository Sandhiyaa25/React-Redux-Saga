import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import Dashboard from "./components/Dashboard";
import { GlobalStyle } from "./styles/Dashboard.styles";

export default function App() {
  return (
    <Provider store={store}>
      <GlobalStyle />
      <Dashboard />
    </Provider>
  );
}
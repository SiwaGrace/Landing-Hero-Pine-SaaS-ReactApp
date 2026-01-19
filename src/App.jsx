import React from "react";
import "./App.css";
import Header from "./components/Header";
import MiddlePart from "./components/MiddlePart";
import CardStar from "./components/CardStar";
import CardPeople from "./components/CardPeople";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Header />
      <MiddlePart />
      <CardStar />
      <CardPeople />
      <Footer />
    </div>
  );
};

export default App;

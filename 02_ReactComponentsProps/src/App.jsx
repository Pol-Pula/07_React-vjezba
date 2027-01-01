import { useState } from "react";
import UserCard from "./components/UserCard";
import Button from "./components/Button";
import ChildrenCard from "./components/ChildrenCard";
import "./App.css";

function Greeting(props) {
  return <h1>Hello {props.name}</h1>;
}

function Header() {
  return (
    <header>
      <h1>My Application</h1>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <p>Copyright 2026</p>
    </footer>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Greeting name="Pol" />
      <Greeting name="Sara" />
      <Greeting name="Marko" />
      <hr />
      <UserCard />
      <UserCard name="Sara" age="35" />
      <UserCard name="Pol" age={57 - 20} />
      <UserCard name={"Marko" + "Miletić"} age={37} />
      <hr />
      <Button />
      <Button label="Submit" />
      <Button label="Submit" variant="danger" />
      <Button label="Submit" variant="warning" />
      <hr />
      <ChildrenCard>
        <h2>Child 1</h2>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed
          provident ipsam quod alias itaque ut! Possimus, atque! Obcaecati qui
          corrupti cumque aperiam harum perferendis sint, molestias laborum?
          Temporibus, sit beatae?
        </p>
        <Button />
      </ChildrenCard>
      <ChildrenCard>
        <ul>
          <li>List item 1</li>
          <li>List item 2</li>
          <li>List item 3</li>
        </ul>
      </ChildrenCard>
      <Footer />
    </>
  );
}

export default App;

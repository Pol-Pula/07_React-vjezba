import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card"
import "./App.css";   // CSS možemo importati bez ikakvog export-a

function App() {
  const [count, setCount] = useState(0); // useState je tzv. hook u React-u,
  // a hook je samo funkcija koja odrađuje određeni zadatak
  // ( u ovom slučaju update-a našu varijablu, a ova nula ovdje je defaultna vrijednost).

  return (
    <main>
      <Header />
      <h1>Hello from React</h1>
      <p>This page render completly client side</p>
      <button type="submit" onClick={() => setCount(count + 1)}>
        Click me {count}
      </button>
      <Card title="Dobrodošli" />
      <Card title="Dobrodošli drugi put">
        <p>Moja poruka</p>
      </Card>
      <Card title="Treća primjena">
        <p>Još jedan primjer iste komponente</p>
      </Card>
      <Footer />
    </main>
  );
}

export default App;

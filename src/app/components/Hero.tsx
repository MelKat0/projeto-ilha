import Btn from "./Btn";
import "./Hero.css";

export default function Hero(){
  return(
    <section className="hero-section">
      <div className="hero-text"> 
        <h1 className="hero-title">Descubra um novo mundo com as belezas da Ilha Comprida</h1>
        <h2 className="hero-subtitle">Hospedagens exclusivas pacotes a partir de R$ 3.500,00</h2>
      </div>
      < Btn name="Me aventurar" />
    </section>
  );
}
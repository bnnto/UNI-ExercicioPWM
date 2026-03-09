import Image from "next/image";
import styles from "./ex2.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
        <div className={styles.divVermelho}></div>
        <div className={styles.divVerde}></div>
        <h1>Resposta: Porque o padding adiciona +25 de cada lado da largura deixando a div verde com 750px de largura.</h1>
    </main>
  );
}
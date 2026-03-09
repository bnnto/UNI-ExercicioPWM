import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.quadrado}>
        <h1>Exercícios - 10/03/26</h1>

        <div className={styles.links}>
          <a href="/ex1">Exercicio 1</a>
          <a href="/ex2">Exercicio 2</a>
          <a href="/ex3">Exercicio 3</a>
          <a href="/ex4">Exercicio 4</a>
        </div>
      </div>
    </main>
  );
}
import Image from "next/image";
import styles from "./ex3.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
        <div className={styles.paragrafo}>
            <p>Este é um parágrafo legal!!! Testando parágrafo, teste de parágrafo, sublinhado legal!!!</p><br></br>
        </div>
        <div className={styles.links}>
            <a href="https://google.com/">Entre no google!</a><br></br>
            <a href="https://github.com/">Entre no github!</a>
        </div>
    </main>
  );
}
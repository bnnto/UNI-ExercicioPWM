import Image from "next/image";
import styles from "./ex4.module.css";

export default function Home() {
  return (
    <>
        <main className={styles.main}>
            <div className={styles.calcado}>
                <img src="/calcado1.jpg"></img>
                <p>Nike Vermelho</p>
                <p>Preço: R$500.00</p>
            </div>
            <div className={styles.calcado}>
                <img src="/calcado2.jpg"></img>
                <p>Puma Branco</p>
                <p>Preço: R$259.00</p>
            </div>
            <div className={styles.calcado}>
                <img src="/calcado3.jpg"></img>
                <p>Nike Verde</p>
                <p>Preço: R$550.00</p>
            </div>
            <div className={styles.calcado}>
                <img src="/calcado4.jpg"></img>
                <p>Vans Vermelho</p>
                <p>Preço: R$159.00</p>
            </div>
            <div className={styles.calcado}>
                <img src="/calcado5.jpg"></img>
                <p>New Balance Verde</p>
                <p>Preço: R$959.00</p>
            </div>
        </main>
        <div className={styles.rodape}>
            <p>Loja DevCalçados</p>
        </div>
    </>
  );
}
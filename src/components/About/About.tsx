import Image from "next/image"
import styles from "./About.module.sass"

function About() {
  return (
    <section id="sobre" className={styles.about}>
      <div className={styles.about__container}>
        <div className={styles.about__content}>
          <h2 className={styles["about__section-title"]}>Sobre Mim</h2>

          <div className={styles["about__text-wrapper"]}>
            <div className={styles["about__who-content"]}>
              <h3>Quem sou</h3>
              <p>
                Meu nome é Rafael, tenho 23 anos e estudo programação há 4 anos.
                Atualmente, atuo como desenvolvedor front-end e estou estudando
                Java para me tornar um desenvolvedor full-stack.
              </p>
            </div>

            <div className={styles["about__profile-content"]}>
              <h3>Meu perfil</h3>
              <p>
                Sempre fui autodidata e gosto de anotar e organizar tudo o que
                estudo.
              </p>
            </div>

            <div className={styles["about__trajectory-content"]}>
              <h3>Minha trajetoria</h3>
              <p>
                Comecei minha jornada na programação no final de 2022, mas, em
                2023, entrei para o Exército, onde servi durante 3 anos. Após
                sair, decidi focar na minha carreira como desenvolvedor.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.about__visual}>
          <div className={styles["about__image-background"]}></div>

          <div className={styles["about__image-wrapper"]}>
            <Image
              src="/img/my-image.png"
              alt="Rafael Ott, desenvolvedor front-end"
              width={314}
              height={345}
              loading="eager"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

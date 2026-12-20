import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"
import { DiCss3, DiHtml5, DiReact } from "react-icons/di"
import { FaArrowDown, FaBootstrap, FaFileAlt } from "react-icons/fa"
import { FiMail } from "react-icons/fi"
import {
  IoLogoGithub,
  IoLogoJavascript,
  IoLogoLinkedin,
  IoLogoVue,
} from "react-icons/io5"
import { RiNextjsFill } from "react-icons/ri"
import { SiSass, SiTypescript } from "react-icons/si"
import styles from "./Home.module.sass"

function Home() {
  const iconList = [
    { svg: <DiHtml5 />, index: 0 },
    { svg: <DiCss3 />, index: 1 },
    { svg: <IoLogoJavascript />, index: 2 },
    { svg: <SiTypescript />, index: 3 },
    { svg: <DiReact />, index: 4 },
    { svg: <IoLogoVue />, index: 5 },
    { svg: <FaBootstrap />, index: 6 },
    { svg: <SiSass />, index: 7 },
    { svg: <RiNextjsFill />, index: 8 },
  ]

  return (
    <section id="inicio" className={styles.home}>
      <div className={styles.home__content}>
        <div className={styles.home__info}>
          <div className={styles["home__title-container"]}>
            <h1 className={styles.home__title}>
              <span>Rafael Ott</span>

              <span>Front End</span>

              <span>Developer</span>
            </h1>
          </div>

          <div className={styles["home__about-container"]}>
            <p className={styles.home__about}>
              Estudo programação há 4 anos e estou estudando Java para atuar
              como full-stack.
            </p>
          </div>

          <div className={styles.home__nav}>
            <Link
              href="#projetos"
              className={styles["home__project-section-link"]}
            >
              <span>Ver Projetos</span>

              <FaArrowDown />
            </Link>

            <Link
              href="#contato"
              className={styles["home__contact-section-link"]}
            >
              <FiMail />
            </Link>
          </div>
        </div>

        <div className={styles.home__visual}>
          <ul className={styles["home__tech-list"]}>
            {iconList.map((obj, _index, array) => (
              <li
                key={obj.index}
                style={
                  {
                    "--i": obj.index,
                    "--total": array.length,
                  } as CSSProperties
                }
              >
                {obj.svg}
              </li>
            ))}
          </ul>

          <div className={styles["home__image-container"]}>
            <div className={styles["home__image-wrapper"]}>
              <Image
                src="/img/my-image.png"
                alt="Minha imagem"
                width={200}
                height={220}
              />
            </div>
          </div>
        </div>
      </div>

      <ul className={styles["home__professional-link-list"]}>
        <li className={styles["home__professional-link-item"]}>
          <Link
            href="https://github.com/rafaelottdev"
            target="_blank"
            className={styles["home__professional-link"]}
          >
            <IoLogoGithub />

            <span>Github</span>
          </Link>
        </li>

        <li className={styles["home__professional-link-item"]}>
          <Link
            href="https://www.linkedin.com/in/rafael-ott-8435572b1/"
            target="_blank"
            className={styles["home__professional-link"]}
          >
            <IoLogoLinkedin />

            <span>Linkedin</span>
          </Link>
        </li>

        <li className={styles["home__professional-link-item"]}>
          <Link
            href="/curriculo.pdf"
            target="_blank"
            className={styles["home__professional-link"]}
          >
            <FaFileAlt />

            <span>Curriculo</span>
          </Link>
        </li>
      </ul>
    </section>
  )
}

export default Home

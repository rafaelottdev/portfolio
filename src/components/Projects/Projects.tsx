"use client"

import Link from "next/link"
import { useState } from "react"
import { FaArrowDown } from "react-icons/fa"
import Backend from "./categories/Backend"
import Featured from "./categories/Featured"
import Frontend from "./categories/Frontend"
import Fullstack from "./categories/Fullstack"

import styles from "./Projects.module.sass"

const categories = {
  featured: Featured,
  frontend: Frontend,
  backend: Backend,
  fullstack: Fullstack,
}

const subtitles = {
  featured: "Em Destaque",
  frontend: "Front End",
  backend: "Back End",
  fullstack: "Full Stack",
}

function Projects() {
  const [category, setCategory] = useState<keyof typeof categories>("featured")
  const SelectedCategory = categories[category]
  const SelectedSubtitle = subtitles[category]

  return (
    <section id="projetos" className={styles.projects}>
      <div className={styles.projects__container}>
        <div className={styles.about__header}>
          <div className={styles["about__title-container"]}>
            <h2>Projetos</h2>
            <h3>{SelectedSubtitle}</h3>
          </div>

          <nav className={styles.about__nav}>
            <button
              type="button"
              className={`
                ${styles["about__nav-button"]}
                ${category === "featured" && styles["about__nav-button--active"]}
              `}
              onClick={() => setCategory("featured")}
            >
              Destaque
            </button>

            <button
              type="button"
              className={`
                ${styles["about__nav-button"]}
                ${category === "frontend" && styles["about__nav-button--active"]}
              `}
              onClick={() => setCategory("frontend")}
            >
              Front-end
            </button>

            <button
              type="button"
              className={`
                ${styles["about__nav-button"]}
                ${category === "backend" && styles["about__nav-button--active"]}
              `}
              onClick={() => setCategory("backend")}
            >
              Back-end
            </button>

            <button
              type="button"
              className={`
                ${styles["about__nav-button"]}
                ${category === "fullstack" && styles["about__nav-button--active"]}
              `}
              onClick={() => setCategory("fullstack")}
            >
              Full-stack
            </button>
          </nav>
        </div>

        <SelectedCategory />

        <div className={styles.about__footer}>
          <div className={styles.about__line}></div>

          <Link href="#" className={styles["about__see-more-link"]}>
            <span>Ver Mais</span>

            <FaArrowDown />
          </Link>

          <div className={styles.about__line}></div>
        </div>
      </div>
    </section>
  )
}

export default Projects

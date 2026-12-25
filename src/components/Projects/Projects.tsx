"use client"

import Link from "next/link"
import { useState } from "react"
import { FaArrowDown } from "react-icons/fa"
import Backend from "./categories/Backend"
import Featured from "./categories/Featured"
import Frontend from "./categories/Frontend"
import Fullstack from "./categories/Fullstack"

// import styles from "./Projects.module.sass"

const categories = {
  featured: Featured,
  frontend: Frontend,
  backend: Backend,
  fullstack: Fullstack,
}

function Projects() {
  const [category, setCategory] = useState<keyof typeof categories>("featured")
  const SelectedCategory = categories[category]

  return (
    <section id="projetos">
      <div>
        <div>
          <div>
            <h2>Projetos</h2>
            <h3>Em Destaque</h3>
          </div>

          <nav>
            <button type="button" onClick={() => setCategory("featured")}>
              Destaque
            </button>

            <button type="button" onClick={() => setCategory("frontend")}>
              Front-end
            </button>

            <button type="button" onClick={() => setCategory("backend")}>
              Back-end
            </button>

            <button type="button" onClick={() => setCategory("fullstack")}>
              Full-stack
            </button>
          </nav>
        </div>

        <SelectedCategory />

        <div>
          <div></div>

          <Link href="#">
            <span>Ver Mais</span>

            <FaArrowDown />
          </Link>

          <div></div>
        </div>
      </div>
    </section>
  )
}

export default Projects

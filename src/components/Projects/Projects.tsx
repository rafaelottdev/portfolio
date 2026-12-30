import Link from "next/link"
import ProjectCard from "@/components/ProjectCard/ProjectCard"
import { FaArrowDown } from "react-icons/fa"
import styles from "./Projects.module.sass"

function Projects() {
  const projects = [
    {
      id: 1,
      name: "Mindlist",
      img: "/img/projects/mindlist.png",
      desc: "Gerenciador de tarefas para organizar projetos, listas e atividades, utilizando o banco de dados Neon. Crie tarefas, acompanhe seu progresso e mantenha tudo organizado em um só lugar.",
      techList: [
        {
          id: 1,
          techName: "Nextjs",
        },
        {
          id: 2,
          techName: "React",
        },
        {
          id: 3,
          techName: "Typescript",
        },
        {
          id: 4,
          techName: "Sass",
        },
        {
          id: 5,
          techName: "Neon",
        },
      ],
      githubLink: "https://github.com/rafaelottdev/mindlist-next",
      siteLink: "https://mindlist-next.vercel.app/account",
    },

    {
      id: 2,
      name: "Cinemidia",
      img: "/img/projects/cinemidia.png",
      desc: "Aplicação web para explorar filmes e séries, utilizando a API do TMDB. Pesquise títulos, assista a trailers, descubra lançamentos e organize seus favoritos em uma watchlist.",
      techList: [
        {
          id: 1,
          techName: "Nextjs",
        },
        {
          id: 2,
          techName: "React",
        },
        {
          id: 3,
          techName: "Typescript",
        },
        {
          id: 4,
          techName: "Sass",
        },
        {
          id: 5,
          techName: "TMDB API",
        },
      ],
      githubLink: "https://github.com/rafaelottdev/cinemidia-next",
      siteLink: "https://cinemidia-next.vercel.app/",
    },
  ]

  return (
    <section id="projetos" className={styles.projects}>
      <div className={styles.projects__container}>
        <div className={styles["projects__title-container"]}>
          <h2>Projetos</h2>
          <h3>Em Destaque</h3>
        </div>

        <ul className={styles["projects__list"]}>
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard
                name={project.name}
                image={project.img}
                desc={project.desc}
                techList={project.techList}
                githubLink={project.githubLink}
                siteLink={project.siteLink}
              />
            </li>
          ))}
        </ul>

        <div className={styles.projects__footer}>
          <div className={styles.projects__line}></div>

          <Link href="/projetos" className={styles["projects__see-more-link"]}>
            <span>Ver Mais</span>

            <FaArrowDown />
          </Link>

          <div className={styles.projects__line}></div>
        </div>
      </div>
    </section>
  )
}

export default Projects

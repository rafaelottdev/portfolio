import About from "@/components/About/About"
import Contact from "@/components/Contact/Contact"
import Header from "@/components/Header/Header"
import Home from "@/components/Home/Home"
import Projects from "@/components/Projects/Projects"
import Skills from "@/components/Skills/Skills"

function page() {
  return (
    <>
      <Header />

      <main style={{ paddingBottom: "100px" }}>
        <Home />

        <About />

        <Projects />

        <Skills />

        <Contact />
      </main>
    </>
  )
}

export default page

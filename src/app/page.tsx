import About from "@/components/About/About"
import Header from "@/components/Header/Header"
import Home from "@/components/Home/Home"
import Projects from "@/components/Projects/Projects"

function page() {
  return (
    <>
      <Header />

      <main style={{ paddingBottom: "100px" }}>
        <Home />

        <About />

        <Projects />
      </main>
    </>
  )
}

export default page

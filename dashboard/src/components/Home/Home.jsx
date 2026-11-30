import LeftPanel from "./LeftPanel.jsx";
import RightPanel from "./RightPanel.jsx";

function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-5 text-slate-100 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 xl:gap-8">
        <LeftPanel/>
        <RightPanel/>
      </div>
    </main>
  )
}

export default Home

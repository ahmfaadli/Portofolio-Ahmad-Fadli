
import { useState } from "react";
import ProjekCard from "./ProjectCard";
import projects from "../../data/Projects";

export default function Project() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Web Developer",
    "Mobile Developer",
    "UI/UX Design",
    "IoT Engineer",
    "Data Analyst",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => {
          switch (activeFilter) {
            case "Web Developer":
              return project.category === "Web Developer";

            case "Mobile Developer":
              return project.category === "Mobile Developer";

            case "UI/UX Design":
              return project.category === "UI/UX Design";

            case "IoT Engineer":
              return project.category === "IoT Engineer";

            case "Data Analyst":
              return project.category === "Data Analyst";

            default:
              return false;
          }
        });

  return (
    <section
      id="skills"
      className="
        min-h-screen
        bg-gradient-to-br
        from-[#0a0118]
        via-[#170036]
        to-[#26006a]
        px-4
        pt-20
        pb-20
        text-white
        sm:px-6
        sm:pt-20
        sm:pb-20
        lg:px-8
        lg:pt-20
        lg:pb-20
        max-lg:pt-16
        max-lg:pb-16
        max-md:pt-14
        max-md:pb-14
        max-sm:pt-12
        max-sm:pb-12
        max-[374px]:pt-10
        max-[374px]:pb-10
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div
          className="
            px-1
            text-center
          "
        >
          <h2
            className="
              mt-4
              text-3xl
              font-extrabold
              leading-tight
              sm:mt-10
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
            "
          >
            My Projects
          </h2>

          <p
            className="
              mx-auto
              mt-4
              max-w-3xl
              px-1
              text-sm
              leading-7
              text-gray-300
              sm:mt-10
              sm:px-4
              sm:text-base
              sm:leading-8
              lg:text-lg
            "
          >
            Explore my IT projects, showcasing my experience in software development,
            web development, UI/UX design, data visualization, and Internet of Things (IoT).
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="
            mt-8
            mb-8
            flex
            flex-wrap
            items-center
            justify-center
            gap-2
            sm:mt-10
            sm:mb-10
            sm:gap-3
          "
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`
                  rounded-full
                  border
                  px-4
                  py-2
                  text-xs
                  font-semibold
                  transition-all
                  duration-300
                  ease-in-out
                  sm:px-5
                  sm:py-2.5
                  sm:text-sm
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-white
                  ${
                    isActive
                      ? "border-blue-400 bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                      : "border-blue-400/30 bg-white/[0.03] text-gray-300 hover:border-blue-400/70 hover:bg-blue-500/15 hover:text-white"
                  }
                `}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          className="
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            sm:gap-6
            lg:grid-cols-3
            lg:gap-8
          "
        >
          {filteredProjects.map((project) => (
            <ProjekCard
              key={`${project.to}-${project.image}`}
              image={project.image}
              title={project.title}
              desc={project.desc}
              to={project.to}
              category={project.cardCategory || project.category}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-base font-medium text-gray-300">
              Belum ada proyek dalam kategori ini.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

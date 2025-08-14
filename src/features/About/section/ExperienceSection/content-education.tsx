export const ContentEducation = () => {
  return (
    <div className="text-primary">
      <h3 className="text-lg font-medium leading-loose text-secondary md:text-xl">
        Bachelorʼs Degree in Computer Science<br />
        <span className="text-base text-accent">
          {" "}
          @
          <a
            href="https://informatika.ums.ac.id"
            target="_blank"
            rel="noreferrer"
            className="text-underline"
          >
            Muhammadiyah Surakarta University
          </a>
        </span>
      </h3>
      <p className="pb-5 font-mono text-sm lg:text-base">Sep 2014 - Aug 2018</p>
      <ul className="flex list-inside list-disc flex-col gap-4 text-sm leading-relaxed lg:text-base">
        <li>
          Starting from the first semester, I realized that coding was my main
          goal in pursuing this major. Therefore, I began to learn about
          programming and fell in love with coding like React. ✨
        </li>
        <li>
          Gained a strong foundation in algorithms, data structures, 
          software engineering, and web technologies, with hands-on 
          experience in full-stack development.
        </li>
        <li>
          Completed projects involving cloud computing, database systems, 
          and agile methodologies, preparing for real-world software 
          development challenges.
        </li>
        
      </ul>
    </div>
  );
};

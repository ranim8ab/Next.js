export async function getServerSideProps() {
  return {
    props: {
      projects: ['Portfolio Website', 'Blog App', 'Next.js Practice App']
    }
  };
}

export default function Projects({ projects }) {
  return (
    <div>
      <h1>Projects</h1>
      <ul>
        {projects.map((project, i) => (
          <li key={i}>{project}</li>
        ))}
      </ul>
    </div>
  );
}

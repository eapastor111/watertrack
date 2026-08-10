import { projects } from "./projects.mjs";

function getProjectsByStatus(projects, status)
{
    return projects.filter((project) => project.status === status);
}

function getProjectById(projects, id)
{
    return projects.find((project) => project.id === id);
}

function getProjectSummaries(projects)
{
    return projects.map(({id,name,beneficiaries}) => 
    ({
        id,
        label: `${name} - ${beneficiaries} beneficiaries`,
    }));
}

function updateProjectStatus(projects, projectId, newStatus) {
  return projects.map((project) => {
    if (project.id === projectId) {
      return {
        ...project,
        status: newStatus,
      };
    }

    return project;
  });
}

function fetchProjects() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(projects);
    }, 1000);
  });
}

async function main() {
  try {
    const result = await fetchProjects();
    const inProg = getProjectsByStatus(result, "in_progress");
    console.log(getProjectSummaries(inProg.filter((project) => project.beneficiaries >= 1000)))
  } catch (error) {
    console.error("Could not load projects:");
    console.error(error);
  }


}


console.log(getProjectSummaries(projects));

updateProjectStatus(projects, 2, "changed");
console.log(projects[1].status)
main();








































/* TESTING USING FILTER, MAP, FIND, SPREADS, TEMPLATE LITERALS, DESTRUCTURING, PROMISES (RESOLVE/REJECT), TRY/CATCH



function fetchProjects() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error("Database unavailable"));
    }, 1000);
  });
}

async function main() {
  try {
    const result = await fetchProjects();

    console.log(result);
  } catch (error) {
    console.error("Could not load projects:");
    console.error(error);
  }
}

main();

console.log("2: Other code can run");



const projectLabels = projects.map( (project) => project.name + " - " + project.beneficiaries + " beneficiaries")
console.log(projectLabels);

const northProjects = projects.filter((project) => project.region === "North").map( (project) => project.name);
console.log(northProjects);

const proj4 = `${projects.find((project) => project.id === 4).name} serves ${projects.find((project) => project.id === 4).beneficiaries} people`;
console.log(proj4)

const updatedProjects = projects.map((project) => 
{
    project.id === 3;
    const updatedProj = {
        ...project,
        status: "in_progress",
    };
    return updatedProj;
})
console.log(projects.find((p) => p.id === 3).status);
console.log(updatedProjects.find((p) => p.id === 3).status);
*/
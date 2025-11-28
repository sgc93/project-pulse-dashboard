import { Project } from "@/types/Project";

import { Team } from "@/types/Team";
import { useQuery } from "@tanstack/react-query";

const url = "http://localhost:3001/api";

export const getProjects = async (
): Promise<Array<Project>> => {
  const response = await fetch(`${url}/projects`);
  return await response.json();
};

// function useFilter(filters: string[]) {
//   return useQuery({
//     queryKey: ["filter", filters],
//     queryFn: () => getProjects(filters),
//     enabled: !!filters,
//   });
// }

export const getProject = async (id: string): Promise<Project> => {
  const response = await fetch(`${url}/projects/${id}`);
  return await response.json();
};

export const getTeams = async (): Promise<Array<Team>> => {
  const response = await fetch(`${url}/team`);
  return await response.json();
};

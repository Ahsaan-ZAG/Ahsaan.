/** Add real projects here. Put screenshots in public/projects and use paths such as
 * /projects/screenshot.webp. Only add URLs and descriptions you can verify. */
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  url?: string;
  technologies?: string[];
  featured?: boolean;
}
export const projects: Project[] = [];

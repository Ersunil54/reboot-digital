
const WORDPRESS_URL = (
  process.env.WORDPRESS_URL || "https://dev.designsyouneed.com/"
).replace(/\/$/, "");

export type WordPressProject = {
  id: number;
  slug: string;
  date: string;
  link: string;
  status: string;

  title: {
    rendered: string;
  };

  content: {
    rendered: string;
  };

  excerpt: {
    rendered: string;
  };

  featured_media: number;

  acf?: {
    client_name?: string;
    project_category?: string;
    project_url?: string;
    project_year?: string;
    short_description?: string;
    technologies?: string;
    project_challenge?: string;
    project_solution?: string;
    project_results?: string;
  };

  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
      media_details?: {
        sizes?: {
          full?: {
            source_url?: string;
          };
          large?: {
            source_url?: string;
          };
        };
      };
    }>;
  };
};

async function wordpressFetch<T>(endpoint: string): Promise<T> {
  const response = await fetch(
    `${WORDPRESS_URL}/wp-json/wp/v2/${endpoint}`,
    {
      next: {
        revalidate: 300,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `WordPress API Error: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

export async function getProjects(): Promise<WordPressProject[]> {
  return wordpressFetch<WordPressProject[]>(
    "project?acf_format=standard&_embed&per_page=100"
  );
}

export async function getProjectBySlug(
  slug: string
): Promise<WordPressProject | null> {
  const projects = await wordpressFetch<WordPressProject[]>(
    `project?slug=${encodeURIComponent(slug)}&acf_format=standard&_embed`
  );

  return projects.length > 0 ? projects[0] : null;
}

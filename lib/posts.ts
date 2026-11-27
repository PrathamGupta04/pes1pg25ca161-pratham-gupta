export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "nextjs-routing",
    title: "Next.js Routing",
    date: "2026-11-10",
    author: "Pratham Gupta",
    summary: "How the App Router turns folders inside the app directory into routes of the website.",
    body: [
      "In the Next.js App Router every folder inside the app directory becomes a part of the URL. If we create app/about/page.tsx then the page is available at /about without writing any router configuration.",
      "A folder name written inside square brackets, like [slug], is a dynamic segment. The value from the URL is passed to the page as params, so one page file can show many different pages.",
      "Special files like layout.tsx and not-found.tsx are used for the common layout of all pages and for showing a proper page when the route does not exist.",
    ],
  },
  {
    slug: "server-components",
    title: "Server Components",
    date: "2026-11-14",
    author: "Pratham Gupta",
    summary: "Why components in the App Router run on the server by default and when we need 'use client'.",
    body: [
      "In the App Router all components are Server Components by default. They run on the server and only the HTML is sent to the browser, so less JavaScript is downloaded.",
      "Server Components can read data directly, for example from a database or from a local file, without making an extra API call from the browser.",
      "If a component needs useState, useEffect or event handlers like onClick then we add 'use client' at the top of that file. It is better to keep such components small.",
    ],
  },
  {
    slug: "api-basics",
    title: "API Basics",
    date: "2026-11-18",
    author: "Pratham Gupta",
    summary: "A short introduction to Route Handlers and HTTP status codes in a Next.js project.",
    body: [
      "Route Handlers are created in a file named route.ts inside the app/api folder. We export functions named GET, POST, PUT or DELETE to handle each type of request.",
      "Every response should have a correct status code. 200 means success, 201 means a new item was created, 400 means the input was wrong and 404 means the item was not found.",
      "Input coming from the user should always be checked on the server, even if the form already checks it in the browser.",
    ],
  },
  {
    slug: "static-generation",
    title: "Static Generation",
    date: "2026-11-22",
    author: "Pratham Gupta",
    summary: "Using generateStaticParams to build blog pages at build time instead of on every request.",
    body: [
      "When the list of pages is known before deployment we can generate them at build time. This is called Static Generation and the pages load very fast because they are plain HTML files.",
      "For a dynamic route we export a function called generateStaticParams. It returns an array of params, one for every page that should be built.",
      "When we run npm run build, Next.js shows these pages with a filled circle symbol which means SSG (prerendered as static HTML).",
    ],
  },
];

export function getAllPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

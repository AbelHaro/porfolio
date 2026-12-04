import { getCollection } from "astro:content";

export type BlogLanguage = "es" | "en";

export function blogPath(lang: BlogLanguage) {
  return lang === "en" ? "/en/blog" : "/blog";
}

export async function blogPosts(lang: BlogLanguage) {
  return getCollection(
    "blog",
    ({ id }) => id.startsWith("en/") === (lang === "en"),
  );
}

export async function blogRoutes(lang: BlogLanguage) {
  const [posts, translations] = await Promise.all([
    blogPosts(lang),
    blogPosts(lang === "en" ? "es" : "en"),
  ]);
  return posts.map((post) => {
    const slug = post.id.replace(/^en\//, "");
    return {
      params: { slug },
      props: {
        post,
        hasTranslation: translations.some(
          ({ id }) => id.replace(/^en\//, "") === slug,
        ),
      },
    };
  });
}

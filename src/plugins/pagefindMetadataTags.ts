import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(async (context) => {
    const { entry, head } = context.locals.starlightRoute;

    if (entry.data.tags) {
        head.push({
            tag: "meta",
            attrs: { 
                "data-pagefind-meta": "tags[content]", 
                content: entry.data.tags?.join(' ')
            }
        })
    }
});

// <div data-pagefind-meta="tags[content]" hidden>{frontmatter.tags.join(' ')}</div>

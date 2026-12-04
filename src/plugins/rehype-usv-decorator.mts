import { CONTINUE, visit } from 'unist-util-visit'
import type { Root, ElementContent} from 'hast'

export default function rehypeUSVAnnotator() {
  return (tree: Root) => {
    visit(tree, 'text', (node, index, parent) => {
      if (index === undefined || parent?.type !== 'element' || parent?.tagName === 'code')
        return CONTINUE
      
      const usvs = node.value.match(/(U\+[\da-fA-F]{4,6})/gi)
      if (usvs) {
        const fragments: ElementContent[] = node.value.split(/(U\+[\da-fA-F]{4,6})/i).filter(Boolean).map((fragment) =>
          fragment.startsWith('U+')
            ? {
              type: 'element',
              tagName: 'span',
              properties: {
                "data-usv": fragment.substring(2),
                "data-pagefind-index-attrs": "data-usv"
              },
              children: [{ type: 'text', value: fragment }]
            }
            : {
              type: 'text', value: fragment
            }
        )

        parent.children.splice(index, 1, ...fragments)
        return index + fragments.length
      }
      return CONTINUE
    })
  }
}

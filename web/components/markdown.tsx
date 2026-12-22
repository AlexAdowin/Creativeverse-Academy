import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import type { RootContent } from "mdast";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import type { Figure } from "@/lib/content";

type Props = { nodes: RootContent[]; figures: Record<string, Figure> };

export function Markdown({ nodes, figures }: Props) {
  const tree = unified().use(remarkRehype).runSync({ type: "root", children: nodes });
  const content = toJsxRuntime(tree, {
    Fragment, jsx, jsxs,
    components: {
      img({ src, alt }) {
        const figure = figures[String(src)]!;
        return (
          <picture>
            {figure.narrow && <source media="(max-width: 40rem)" srcSet={figure.narrow} />}
            <img src={figure.src} alt={alt} width={figure.width} height={figure.height} />
          </picture>
        );
      },
      table: ({ children }) => <div className="table-scroll" tabIndex={0}><table>{children}</table></div>,
    },
  });
  return <div className="prose">{content}</div>;
}

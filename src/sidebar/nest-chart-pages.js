// @ts-check
// Sommaire : les fiches des graphiques (id « graphique-… ») s’affichent sous la page
// « 2.5 Les graphiques » (id « produit-graphiques »), dans une catégorie repliable
// qui ouvre la page 2.5 quand on clique sur son titre.

const PARENT = 'produit-graphiques';
const CHILD = /^graphique-/;

const baseId = (id) => id.split('/').pop();

function nest(items, docs) {
  const out = items.map((it) => (it.type === 'category' ? { ...it, items: nest(it.items, docs) } : it));
  const parentIndex = out.findIndex((it) => it.type === 'doc' && baseId(it.id) === PARENT);
  if (parentIndex === -1) return out;
  const children = out.filter((it) => it.type === 'doc' && CHILD.test(baseId(it.id)));
  if (children.length === 0) return out;
  const parent = out[parentIndex];
  const doc = docs.find((d) => d.id === parent.id);
  const category = {
    type: 'category',
    label: parent.label ?? doc?.frontMatter?.sidebar_label ?? doc?.title ?? PARENT,
    link: { type: 'doc', id: parent.id },
    collapsible: true,
    collapsed: true,
    items: children,
  };
  return out.filter((it) => !children.includes(it)).map((it) => (it === parent ? category : it));
}

module.exports = async function sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
  const items = await defaultSidebarItemsGenerator(args);
  return nest(items, args.docs);
};

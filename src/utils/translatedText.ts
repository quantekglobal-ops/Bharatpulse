/**
 * Google Translate replaces each text node with a <font> element. React does not know this: it keeps
 * updating the node that was taken out, so a changed price would not show, and removing it would crash.
 * Google also translates a text node only once.
 *
 * These changes to the DOM methods remember what stands in for each of React's text nodes. When React
 * changes a text, the whole sentence is put back in new elements, which Google then translates.
 */

/** React's text node -> the node that is on the page in its place. */
const standIns = new WeakMap<Node, ChildNode>()
/** The reverse of `standIns`. */
const owners = new WeakMap<Node, Text>()
/** Texts that changed while Google was translating them. */
const outdated = new WeakSet<Node>()
/** <font> elements made by `renewText`, not by Google. */
const renewed = new WeakSet<Node>()

const { insertBefore, appendChild, removeChild, replaceChild } = Node.prototype
const nodeValue = Object.getOwnPropertyDescriptor(Node.prototype, 'nodeValue')!

/** React never creates <font> elements; Google and `renewText` do. */
const isFont = (node: Node | null) => node?.nodeName === 'FONT'
const isText = (node: Node | null): node is Text => node?.nodeType === Node.TEXT_NODE

function link(owner: Text, standIn: ChildNode) {
  standIns.set(owner, standIn)
  owners.set(standIn, owner)
}

/** Removes what stands in for `node`, and returns the parent it had. */
function removeStandIn(node: Node): Node | null {
  const standIn = standIns.get(node)
  const parent = standIn?.parentNode ?? null
  if (standIn && parent) removeChild.call(parent, standIn)
  standIns.delete(node)
  return parent
}

/** Puts the original text back in new elements. Google then works inside those, not on React's nodes. */
function renewText(parent: Node) {
  for (const child of [...parent.childNodes]) {
    const owner = owners.get(child) ?? (isText(child) ? child : undefined)
    if (owner) {
      const copy = document.createElement('font')
      copy.textContent = owner.data
      renewed.add(copy)
      link(owner, copy)
      replaceChild.call(parent, copy, child)
    } else if (isFont(child)) removeChild.call(parent, child)
  }
}

function insert(parent: Node, node: Node, before: Node | null) {
  if (before && isFont(before)) {
    // Google puts a text back in front of its translation, to translate it again.
    if (before.parentNode !== parent) return node
    if (standIns.get(node) === before) {
      standIns.delete(node)
      owners.delete(before)
    }
    return insertBefore.call(parent, node, before)
  }
  if (isFont(node)) {
    // Google adds the translation in front of the text that it removes next.
    if (before && before.parentNode !== parent) {
      outdated.add(before)
      return node
    }
    if (isText(before) && !isFont(parent)) link(before, node as ChildNode)
    return insertBefore.call(parent, node, before)
  }
  if (isFont(parent)) return insertBefore.call(parent, node, before)
  if (standIns.has(node)) removeStandIn(node)
  const position = before && before.parentNode !== parent ? (standIns.get(before) ?? before) : before
  insertBefore.call(parent, node, position)
  if (isText(node) && [...parent.childNodes].some(isFont)) renewText(parent)
  return node
}

/**
 * Google marks an element once its aria-label is translated, and then ignores everything that is added
 * inside it, such as search results. Without the mark it translates those too. Google's own elements
 * must keep their mark, or it would translate its translations again and again.
 */
const GOOGLE_MARK = '_gt_'

function clearGoogleMarks(changes: MutationRecord[]) {
  const checked = new Set<Node>()
  for (const { target, addedNodes } of changes) {
    const fromApp = [...addedNodes].some((node) => !isFont(node) || renewed.has(node))
    if (isFont(target) || !fromApp) continue
    for (let node: Node | null = target; node && !checked.has(node); node = node.parentNode) {
      checked.add(node)
      for (const name of Object.getOwnPropertyNames(node)) {
        if (name.startsWith(GOOGLE_MARK)) Reflect.deleteProperty(node, name)
      }
    }
  }
}

let installed = false

/** Lets React and Google Translate work on the same page. Call it before Google's script loads; repeats do nothing. */
export function keepTranslatedTextInSync() {
  if (installed) return
  installed = true

  // Observers run in the order they were created, so this one is ahead of Google's.
  new MutationObserver(clearGoogleMarks).observe(document.body, { childList: true, subtree: true })

  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, before: Node | null) {
    return insert(this, node, before) as T
  }
  Node.prototype.appendChild = function <T extends Node>(this: Node, node: T) {
    if (isFont(this) || !(isText(node) || standIns.has(node))) return appendChild.call(this, node) as T
    return insert(this, node, null) as T
  }
  Node.prototype.removeChild = function <T extends Node>(this: Node, node: T) {
    if (node.parentNode !== this && outdated.delete(node)) return node
    if (node.parentNode === this || standIns.get(node)?.parentNode !== this) {
      return removeChild.call(this, node) as T
    }
    removeStandIn(node)
    renewText(this)
    return node
  }
  Object.defineProperty(Node.prototype, 'nodeValue', {
    ...nodeValue,
    set(this: Node, value: string | null) {
      nodeValue.set!.call(this, value)
      if (!isText(this)) return
      const { parentNode } = standIns.get(this) ?? this
      if (parentNode && !isFont(parentNode)) renewText(parentNode)
    },
  })
}

// Small renderer-only corrections for platform-specific appearance controls
// and keyboard hints. Applied after theme-renderer-patches.mjs, which owns
// the complete Follow Omarchy row integration and placement.

export const menuRendererChanges = [
  ['hide native macOS font smoothing control off macOS',
    'lt=d.jsx(Kc,{control:yt,description:wt,searchId:"appearance-font-smoothing",title:Ye})',
    'lt=yu?d.jsx(Kc,{control:yt,description:wt,searchId:"appearance-font-smoothing",title:Ye}):null'],
  ['use a generic non-Mac file manager label in the editor list',
    'label:yu?"Finder":"File Explorer"',
    'label:yu?"Finder":"File manager"'],
  ['use a generic non-Mac file manager label in file actions',
    'children:yu?"Finder":"File Explorer"',
    'children:yu?"Finder":"File manager"'],
];

export function diagnoseMenuRenderer(source) {
  const collisions = [];
  for (const [name, before] of menuRendererChanges) {
    const count = source.split(before).length - 1;
    if (count !== 1) collisions.push({ name, count });
  }
  return collisions;
}

export function patchMenuRenderer(source) {
  let result = source;
  for (const [name, before, after] of menuRendererChanges) {
    if (result.split(before).length !== 2) {
      throw new Error(`Menu renderer patch precondition failed: ${name}`);
    }
    result = result.replace(before, after);
  }
  return result;
}

export function unpatchMenuRenderer(source) {
  let result = source;
  for (const [name, before, after] of [...menuRendererChanges].reverse()) {
    if (result.split(after).length !== 2) {
      throw new Error(`Menu renderer inverse precondition failed: ${name}`);
    }
    result = result.replace(after, before);
  }
  return result;
}

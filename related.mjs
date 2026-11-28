// Keep links close to the user's next task, such as checking an export or choosing a different output.
const groups = [
 ['step-to-3d-pdf','step-to-stl','step-to-obj','iges-to-step','prt-to-step'],
 ['3mf-to-stl','step-to-stl','step-to-obj','obj-to-skp'],
 ['dxf-to-svg','dxf-to-pdf','plt-to-pdf'],
 ['cdr-viewer','cdr-to-pdf','cdr-to-svg','cdr-to-png','cdr-to-ai','pdf-to-cdr'],
 ['hex-to-rgb','rgb-to-hex','hex-color-picker','image-color-picker'],
 ['rgba-to-hex','hex-to-rgba','hex-color-picker'],
 ['hsl-to-hex','hex-to-hsl','rgb-to-hsl','hsl-to-rgb'],
 ['rgb-to-cmyk','cmyk-to-rgb','hex-to-cmyk','cmyk-to-hex'],
 ['rgb-to-cmyk-image-converter','cmyk-checker','pdf-cmyk-checker','image-color-picker'],
 ['eml-to-pdf','msg-to-eml'],
 ['ofx-to-csv','qfx-to-csv']
];
export function relatedTools(tool, tools) {
 const ids = groups.filter(group => group.includes(tool.slug)).flat();
 const [source, target] = tool.slug.split('-to-');
 const reverse = target ? target+'-to-'+source : '';
 return [...new Set([reverse,...ids])]
   .filter(id => id !== tool.slug)
   .map(id => tools.find(item => item.slug === id))
   .filter(Boolean)
   .slice(0,3);
}

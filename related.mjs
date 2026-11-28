// Keep links close to the user's next task, such as checking an export or choosing a different output.
const groups = [
 ['json-to-yaml','yaml-to-json','json-to-toon','toon-to-json'],
 ['docx-to-markdown','pdf-to-markdown','epub-to-markdown','epub-to-txt'],
 ['parquet-to-csv','parquet-to-json','csv-to-parquet'],
 ['jxl-to-jpg','jxl-to-png','avif-to-webp','heic-to-avif'],
 ['caf-to-mp3','caf-to-wav','m4a-to-opus','wav-to-opus'],
 ['glb-to-stl','usdz-to-glb','3mf-to-stl'],
 ['svg-to-dxf','dxf-to-svg','dxf-to-pdf'],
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

// The page builder renders these same answers in the accordion and FAQPage data.
export const faqs = [
  [
    'How large a STEP file can I convert?',
    'The upload limit is 20 MB. The worker also limits a job to 120 seconds and one million triangles. A small file containing hundreds of repeated fasteners can still reach those limits. Try Draft quality first. If that fails, export only the subassembly your reviewer needs.'
  ],
  [
    'Does an inch model keep its size?',
    'The importer reads the unit recorded in the STEP file and converts coordinates to millimetres internally. Auto shows the bounding box in millimetres. Selecting inches changes the dimension readout. A bracket that is 2 inches wide should read about 50.8 mm in the same orientation.'
  ],
  [
    'Can a buyer rotate the file without CAD software?',
    'Yes. Download the PDF and open it in desktop Adobe Acrobat Reader. For a file from a trusted sender, approve 3D playback for that document if prompted, then click inside the model area and drag. Readers without 3D playback can display the static model illustration included on the page. A company policy can also disable 3D playback.'
  ],
  [
    'Where is my proprietary model processed?',
    'Selecting a file prepares it in your browser. Starting conversion sends it to the conversion server. The worker uses a temporary job folder and removes its working files when the job finishes, fails or times out. The PDF you download stays on your device. Check your company’s sharing rules before uploading a supplier or customer design.'
  ],
  [
    'Will the PDF include dimensions, tolerances and the assembly tree?',
    'The PDF contains a mesh for visual review. The results show the overall size on three axes. Send the released drawing or the original annotated model for datums, hole fits and geometric tolerances. This export does not carry the original feature history, assembly tree or editable manufacturing annotations.'
  ],
  [
    'Why are the edges of a circular hole faceted?',
    'The converter represents the curved face with triangles. Try Fine quality for a closer visual approximation, especially when viewing a radius at high magnification. A smaller mesh setting can improve the outline but cannot recover detail missing from the STEP export.'
  ]
];

export const guide = `
<section aria-labelledby="step-handoff">
  <h2 id="step-handoff">Sending a model for a supplier quote</h2>
  <p>Suppose you need a quote for a mounting bracket. The buyer wants to see which face carries the ribs and whether the rear holes are accessible. Send the 3D PDF so they can turn the bracket over. Include the released drawing for hole diameters, finishes and tolerances. A supplier programming a machining operation will also need the STEP model.</p>
  <p>Before sending the PDF, compare its overall size with a known dimension. A 100 mm span in the CAD model should still read about 100 mm when it lies along the same axis. If the part sits diagonally, the axis-aligned box can be wider than the dimension on the drawing. Open the downloaded PDF in the same desktop reader your supplier uses and check that the back face is visible when you rotate it.</p>
</section>
<section aria-labelledby="step-input">
  <h2 id="step-input">Choosing a STEP export from your CAD software</h2>
  <p>From SolidWorks, Fusion, Creo, CATIA, NX or Inventor, export the part or required assembly as STEP. Both <code>.step</code> and <code>.stp</code> are accepted. Renaming a native part file leaves its internal format unchanged. For an assembly, choose a self-contained export so the shape for each required component is in the file you upload.</p>
  <p>The STEP reader handles AP203 and AP214 geometry and supports parts of AP242. An application protocol describes what a STEP file can contain. The PDF exporter uses the faces it can turn into a mesh. An AP242 export can therefore give a useful visual model even when its attached dimensions, datum references and manufacturing notes do not transfer. See the <a href="https://dev.opencascade.org/doc/overview/html/occt_user_guides__step.html">Open CASCADE STEP reader documentation</a>.</p>
</section>
<section aria-labelledby="step-formats">
  <h2 id="step-formats">Which file should you send?</h2>
  <div class="table-scroll" tabindex="0" role="region" aria-label="Compare file formats">
    <table><caption>Geometry, units and intended recipient</caption>
      <thead><tr><th scope="col">File</th><th scope="col">Geometry and units</th><th scope="col">Open with</th><th scope="col">Useful for</th></tr></thead>
      <tbody>
        <tr><th scope="row">STEP</th><td>CAD faces and edges with a declared length unit</td><td>CAD software or a STEP viewer</td><td>Quoting from the original geometry, design exchange or machining preparation</td></tr>
        <tr><th scope="row">This 3D PDF</th><td>Faceted PRC model built from the STEP shape in millimetres</td><td>Desktop Acrobat Reader with trusted 3D content enabled</td><td>Turning a part over during a quote discussion or a shop-floor review</td></tr>
        <tr><th scope="row">STL</th><td>Triangle mesh. Agree on the length unit with the recipient.</td><td>A slicer or mesh editor</td><td>3D printing or a workflow that specifically requests triangles</td></tr>
      </tbody>
    </table>
  </div>
</section>
<section aria-labelledby="step-mesh">
  <h2 id="step-mesh">Choosing mesh quality and reading the preview</h2>
  <p>Start with Standard for an ordinary part review. Draft is useful for seeing the arrangement of a large assembly. Fine helps with curved handles, fillets and cylindrical bosses. The three settings request linear meshing tolerances of 0.5, 0.12 and 0.035 mm respectively. These values control how the model is drawn. Use the drawing tolerance for acceptance or inspection.</p>
  <p>After conversion, the on-page preview draws a sample of the mesh edges and shows the overall X, Y and Z dimensions. The PDF carries the embedded PRC model. Zooming into a smooth CAD surface can reveal small facets. For a shop-floor printout that needs a particular section, hole callout or signed revision, include the dimensioned drawing.</p>
</section>
<section aria-labelledby="step-reader">
  <h2 id="step-reader">Opening the interactive PDF</h2>
  <ol><li>Save the PDF to your computer and open it with desktop Acrobat Reader.</li><li>If Reader prompts you about multimedia and 3D, approve this document only when you trust its source.</li><li>Click the model area and drag to rotate. Check an underside or recess that the starting view hides.</li></ol>
  <p>If the model area stays empty in a browser, open the downloaded file in Reader. If an administrator has disabled 3D documents, ask the sender for a drawing or named views. See <a href="https://helpx.adobe.com/acrobat/using/enable-3d-content-pdf.html">Adobe’s document-level 3D playback instructions</a>.</p>
</section>`;

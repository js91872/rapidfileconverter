const repo = 'https://github.com/js91872/rapidfileconverter';
const issues = repo + '/issues';
const newIssue = issues + '/new';

export const info = {
  about: [
    'About Rapid File Converter',
    'Rapid File Converter helps people hand a file to someone who uses different software.',
    `<h2>What should the recipient be able to do?</h2>
    <p>A buyer may need to turn a bracket over on screen. A machinist may need its exact faces and edges. A print shop may need a CMYK TIFF with a particular press profile. The best format depends on that next step. Each converter explains what its output keeps, where information can be lost and how to check the result.</p>
    <h2>Inside the six tool collections</h2>
    <ul><li><a href="/hubs/cad/">CAD and 3D</a> covers model exchange, drawing exports and meshes for printing. The <a href="/step-to-3d-pdf/">STEP to 3D PDF page</a> includes a sample model and its PDF so you can check your viewer before sharing a design.</li>
    <li><a href="/hubs/coreldraw/">CorelDRAW tools</a> help check drawings, prepare print proofs and move artwork between applications.</li>
    <li><a href="/hubs/color/">Image and color tools</a> handle screen color values, image sampling and print profiles.</li>
    <li><a href="/hubs/files/">Other file tools</a> cover working files such as calendars, statements, email and subtitles.</li><li><a href="/hubs/ai-data/">AI and data tools</a> cover Markdown, JSON, YAML, TOON and Parquet.</li><li><a href="/hubs/audio/">Audio and media tools</a> convert recordings to MP3, WAV and Opus.</li></ul>
    <h2>How to check our work</h2>
    <p>The project is maintained through the js91872/rapidfileconverter repository on GitHub. The website and converter source are public. If a drawing comes out at the wrong scale, a date shifts or a guide describes an option you cannot find, a small reproducible example helps us trace the problem. <a href="${repo}">Browse the source on GitHub</a> or <a href="/contact/">report an issue</a>.</p>`
  ],
  contact: [
    'Contact and corrections',
    'Use the public project tracker to report a conversion problem, correct a guide or request a file format.',
    `<p><a href="${newIssue}">Open a GitHub issue</a> or <a href="${issues}">check existing reports</a>. Posting requires a GitHub account. Anyone can read the issue and its attachments.</p>
    <h2>What helps us reproduce a problem</h2>
    <ul><li>Give the converter name and the application that created your input. Include its version if you know it.</li><li>Describe one specific difference between the result you expected and the result you received. Copy any error message after removing identifying details.</li><li>For a scale issue, include a known measurement and its unit. For a print issue, name the expected page size or color profile. For a calendar issue, identify the time zone.</li><li>For a correction to a guide, include the page URL and the sentence you think needs changing.</li></ul>
    <h2>Sharing a test file</h2>
    <p>Use a made-up example such as a plain rectangle, a one-event calendar or a short subtitle track. Customer artwork, proprietary CAD models, email addresses, statements and GPS tracks can reveal more than the filename suggests. Keep those files out of the public tracker. If private follow-up is necessary, first ask for a suitable contact method using a general description only.</p>
    <p>To ask how a tool handles a file, start with the <a href="/privacy/">privacy policy</a>. You can raise a question in the tracker using the tool name alone.</p>`
  ],
  privacy: [
    'Privacy policy',
    'Some tools work entirely in the browser. Others send a file to a conversion worker when you start the job.',
    `<p>Updated <time datetime="2026-11-28">28 November 2026</time>.</p><h2>Where your input goes</h2>
    <ul><li><strong>Browser tools.</strong> Numeric color converters, the image color picker, VTT to SRT and the OFX and QFX statement converters process their inputs in the current tab. The conversion takes place on your device. The AI and data tools, specialist audio tools, JPEG XL, AVIF and HEIC converters, and GLB to STL, USDZ to GLB and SVG to DXF also process file contents locally. Their conversion libraries may be downloaded from our hosting infrastructure; this is not a file upload. Links that carry a color value to another converter can also leave that value in the page URL and browser history.</li>
    <li><strong>Server tools.</strong> CAD exports, online CorelDRAW conversions, TIFF color conversion, image and PDF color checks, and the calendar, email, embroidery and GPS file services send input to a conversion worker. A custom ICC profile selected for a TIFF conversion travels with the image. Some tools contact the service to check availability before you select a file.</li>
    <li><strong>Desktop options.</strong> Where a Windows script is offered for installed CorelDRAW, running the downloaded script uses your own copy of the application. Read the instructions beside that download to find the output.</li></ul>
    <h2>Working files and downloads</h2>
    <p>The online workers return the converted file or inspection report in their response. The service does not create a public sharing link or a file history for you to reopen later. CAD and drawing workers use temporary folders and remove working files after a completed request or a handled error. A worker interrupted by a system crash can leave temporary files until the temporary storage is cleared. The application provides no archive or file retrieval service.</p>
    <p>Downloads remain in the location you choose until you remove them. A converted message can still contain names, a GPX track can reveal a home address, and a document can carry identifying text even after conversion. Check the actual contents before forwarding the output. For confidential engineering work, check whether your organization allows processing on an external server.</p>
    <h2>Site visits, cookies and advertising</h2>
    <p>Serving the page and responding to requests exposes connection details such as an IP address, request time and page path to the hosting infrastructure. This release includes no analytics or Google AdSense scripts and sets no advertising cookies. There is no account to create on this site.</p>
    <h2>Questions and external sites</h2>
    <p>GitHub hosts the public source and issue tracker. An issue you submit there can remain visible independently of any temporary conversion job. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a> applies when you use GitHub. For a question about a converter, see <a href="/contact/">Contact and corrections</a>. Please keep private files and contact details out of a public issue.</p>`
  ],
  terms: [
    'Terms of use',
    'Use these tools for files you have permission to process and keep a copy of each original.',
    `<p>Updated <time datetime="2026-11-28">28 November 2026</time>.</p><h2>Your files and permissions</h2><p>You retain any rights you hold in your original file. Selecting Convert on a server tool asks the service to process the submitted content and return the result. Changing a format does not grant permission to reuse someone else’s design, font, photograph or attachment.</p><h2>Before uploading</h2>
    <p>Check the tool’s input formats, supported versions, size limit and processing location. Make sure you have permission to send a file to the service, including any supplier drawings, licensed artwork and personal records inside it. If your contract requires local processing, use a browser-only tool or an approved desktop application. The <a href="/privacy/">privacy policy</a> explains the distinction.</p>
    <h2>Check the result in its destination application</h2>
    <ul><li><strong>Manufacturing.</strong> Open the export, measure a known feature and check the revision. Use the released engineering drawing or approved model for manufacturing tolerances and acceptance.</li><li><strong>Print and artwork.</strong> Check page dimensions, fonts and colors against the source. Ask your print provider to confirm the required press profile.</li><li><strong>Calendars, messages and statements.</strong> Check recurring dates, attachments and transaction totals before importing a converted file into a system of record.</li></ul>
    <p>Some features have no equivalent in the destination format. An openable result can still lose a font, mesh detail, color profile, time zone or attachment. Keep the source available until the recipient confirms the handoff.</p>
    <h2>Availability and licensed software</h2>
    <p>Availability depends on the conversion engine, its installed components and the input file. A service can refuse an unreadable file or stop a job that exceeds its limits. Desktop methods identify the application you need. Where a method relies on CorelDRAW or another licensed application, use a copy you are authorized to run.</p>
    <p>Use the controls provided and respect file and job limits. For unexpected output, include the tool name and an example of the issue using the <a href="/contact/">contact instructions</a>.</p>`
  ]
};

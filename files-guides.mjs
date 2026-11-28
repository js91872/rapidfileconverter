export const fileGuides = {
  'ics-to-csv': `
<h2>Test a week with a schedule change</h2>
<p>Suppose a Tuesday meeting moves from 10:00 to 14:00 for one week, and the following week is cancelled. Choose Occurrences and a range that includes both Tuesdays. Find the meeting by its UID. The changed week should have one entry at 14:00 in the meeting’s own zone, and the cancelled week should have none. Select the meeting’s time zone for this check. Export again in the recipient’s zone if that is how they need to read the schedule.</p>
<p>A calendar can also contain a time with no zone attached. For a floating 09:00 event, selecting Toronto makes that 09:00 Toronto time. For a date-only birthday, check the date and the All day column. <a href="https://www.rfc-editor.org/rfc/rfc5545">iCalendar date and recurrence rules</a>.</p>`,

  'vtt-to-srt': `
<h2>Check one cue before importing the track</h2>
<p>A caption with the following start and end times should appear for exactly two seconds. In the SRT file, the hours field is explicit and the fraction uses a comma.</p>
<pre><code>WebVTT  01:23.450 --&gt; 01:25.450
SRT     00:01:23,450 --&gt; 00:01:25,450</code></pre>
<p>Play through a cue that starts near a scene change and another close to the end. A constant offset in the source will carry through. If the original uses a voice tag to distinguish two speakers, add a visible speaker label where the transcript needs one.</p>`,

  'ofx-to-csv': `
<h2>Check the account, currency and posted amounts</h2>
<p>For a checking account with a 125.00 deposit and a −42.50 purchase, the two transaction amounts should sum to 82.50 in that account’s currency. That figure is the net movement across the two rows. To get a closing balance, start with an opening balance covering the same dates and include all posted rows for that account.</p>
<p>If a download contains several accounts, first filter the Account and Currency columns. When importing into a spreadsheet, set Account, Transaction ID and Check number to text so values such as <code>000417</code> retain their leading zeros. The Posted date column gives the date recorded by the bank.</p>`,

  'qfx-to-csv': `
<h2>Working with a Quicken Web Connect download</h2>
<p>If your bank’s download menu offers “Quicken” or “Web Connect,” the resulting file typically has a <code>.qfx</code> extension. Use this converter when you need posted bank or credit-card rows in a spreadsheet. To import into Quicken itself, retain the original QFX file for its Web Connect import. <a href="https://info.quicken.com/win/importing-files-from-your-bank">Quicken’s bank import instructions</a>.</p>
<p>When a new download overlaps your previous one, compare Account and Transaction ID together before adding rows. Two equal card charges on the same date can be separate purchases. A QFX from an investment account can contain trades outside this converter’s supported statement types.</p>`,

  'fit-to-gpx': `
<h2>Inspect the first and last track points</h2>
<p>Open the downloaded GPX in a map viewer and zoom to both ends. Compare the trailhead and finish with the recorded activity. This export places the recorded coordinates in one track segment, so a gap in GPS reception may appear as a straight line between distant points. Use the source FIT for lap and sensor analysis.</p>
<p>The track can identify a home, workplace or routine starting point. Before sharing it publicly, inspect the map and trim any section you intended to keep private in a track editor.</p>`,

  'msg-to-eml': `
<h2>Open a converted message in its destination mail app</h2>
<p>Choose a representative message with a recipient, a copied recipient and one ordinary attachment. After conversion, open the EML and check the From, To, Cc and Date fields. Save the attachment to a temporary folder and compare its filename and size against the copy from the original message. A forwarded email saved as an attachment deserves its own check.</p>
<p>Converting the message can change its underlying encoding. If you need the original message for signature checks, or need Outlook-specific fields, keep the MSG alongside the EML.</p>`,

  'eml-to-pdf': `
<h2>What a purchase-order email looks like on paper</h2>
<p>Suppose the message says “See revised order” and carries a file named <code>PO-1042.pdf</code>. The generated PDF prints the email text and lists that filename. Open the original EML to retrieve the actual purchase order. If the reader needs both, send the order separately with the printable message.</p>
<p>Review messages where the useful information was in an image or HTML table. The export extracts readable text. A logo in a signature or details printed inside a screenshot may therefore be absent, and table columns can lose their visual alignment.</p>`,

  'pes-to-svg': `
<h2>Examine a small stitched letter</h2>
<p>Open the SVG and zoom into a broad letter stroke. You may see many closely spaced stitches crossing the stroke. Those are useful for reviewing how the digitized design was sewn. A cutter could follow every segment if you sent it this file, so derive and inspect a separate outline before using artwork for cutting.</p>
<p>Check thread changes against the source embroidery design and retain the PES for the machine. An SVG editor can stretch the preview, but a satisfactory embroidery size change also needs stitch density and underlay to be reconsidered in a digitizing program.</p>`
};

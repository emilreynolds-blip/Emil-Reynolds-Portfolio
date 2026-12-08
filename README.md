# Emil S. Reynolds Portfolio

Live website: https://emilreynolds-blip.github.io/Emil-Reynolds-Portfolio/

This static portfolio uses GitHub Pages and has no paid dependencies or required external APIs.

## Research And Perspectives (New Papers)

The homepage shows the three most recent papers. `research-and-perspectives.html` lists all papers in this collection, newest first, with topic filters. Each paper has a permanent page containing a summary, abstract, key takeaways, and links to its PDF and Word editions.

Existing technology and organizational development archives remain available from `papers.html`, `research.html`, and `organizational-development.html`.

## Adding A White Paper

1. Place the approved PDF and Word documents in `documents/`. Both files should have the same base filename.
2. Add an entry to `publications.json`, using an existing entry as the pattern. Supply its title, publication date, topics, summary, abstract, key takeaways, document filename without the extension, and a unique URL slug.
3. Run `node scripts/build-publications.cjs` from this folder. The script regenerates the homepage cards, complete collection, and individual paper pages. It checks that both document formats exist. Dates use the `YYYY-MM-DD` format and determine publication order.
4. Review the resulting pages. Commit the changed files and both documents to `main`. GitHub Pages publishes the updated website through the existing deployment process.

You can also provide the paper in this chat and request that it be added and published. Review and approve the paper itself before public release. No posting schedule or subscription service is required.

The metadata file is the source for the new collection. Keep the generation script and metadata together when copying the website. The published pages work without running a server or installing dependencies. Topic filtering requires browser JavaScript; all papers and downloads remain accessible without it.

## Other Pages

Project details: `dib-x.html`, `puca.html`, `rscu.html`, and `puca-guard.html`.

Professional profile: `career.html`, `education.html`, `resume.html`, `patents.html`, and `impact.html`.

Additional writing: `insights.html`.

## Content And Rights

Career, education, contact information, and LinkedIn come from the supplied executive résumé. Project milestones come from the supplied development records. Issued patents and SBIR awards are identified separately from original software and writing. DIB-X is attributed to Emil S. Reynolds as an independent development.

Original software and white papers are presented as proprietary and copyrighted. Paper dates and document contents are preserved. Short summaries and proposed takeaways should be checked against the full manuscript before publishing a new entry.

## Verification

The repository contains static HTML, CSS, JavaScript, an author photograph, and the complete PDF and Word document library. Verify internal links and anchors, paper ordering, topic filters, mobile layout, and downloads whenever publication content changes.

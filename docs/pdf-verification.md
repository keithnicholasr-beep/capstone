# PDF verification

Final handbook: 64 A4 pages, 20 chapter bookmarks and 99 link annotations. The PDF was generated from docs/project-handbook.md using docs/build_handbook.py. Body fonts are embedded Bitstream Vera; code uses Courier. License text is retained.

Checks performed: reopened with pypdf; extracted text from every page; confirmed no page had fewer than 100 extracted characters; checked the contents page and chapter bookmark count; rendered every page with Poppler; visually reviewed all page contact sheets and enlarged contents, setup/code and API-schema pages. No visible clipping, overlapping tables, broken screenshots or blank pages were observed in that review. Screenshots are actual local application captures with synthetic fixtures.

Corrections: removed cover/contents entries from the chapter TOC, embedded the body fonts, and replaced unconditional chapter page breaks with space-aware chapter starts to reduce sparse pages. The final PDF is 64 pages, reduced from an earlier 70-page layout.

Renderer note: Poppler emitted environment font-configuration warnings for Symbol and ArialUnicode; rendering completed and the inspected pages displayed the intended text. The PDF is not tagged for assistive technology. This visual check is not PDF accessibility certification. Review again after any source or layout change.

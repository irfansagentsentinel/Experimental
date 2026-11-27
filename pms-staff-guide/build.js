// Renders guide.html to a text-based PDF (searchable/AI-readable) with page numbers.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, 'guide.html'), { waitUntil: 'load' });
  await p.pdf({
    path: path.resolve(__dirname, 'Reef-Sentinel-PMS-Staff-Guide.pdf'),
    format: 'A4', printBackground: true, displayHeaderFooter: true,
    margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' },
    headerTemplate: '<div style="font-size:7px;width:100%;padding:0 16mm;color:#94a3b8;font-family:Inter,sans-serif;">Reef Sentinel PMS · Staff Guide &amp; AI Assistant Handbook</div>',
    footerTemplate: '<div style="font-size:7px;width:100%;padding:0 16mm;color:#94a3b8;font-family:Inter,sans-serif;text-align:right;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
  });
  await b.close();
})();

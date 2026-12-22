/* ============================================================================
   focus.js — industrial-engineering view of the portfolio.

   profile.js stays the full record. This file hides the finance and
   market material (the Markets sheet, certifications, the trading
   community, investing) so a reader looking for operations / supply-chain
   work sees that first. Nothing is rewritten into something untrue: the
   roles, dates and projects that stay are exactly as in profile.js.

   To show everything again, set HIDE_FINANCE to false (or remove the
   <script> tag for this file in index.html).
   ========================================================================= */
(function () {
  'use strict';
  var HIDE_FINANCE = true;

  var P = window.PROFILE;
  if (!P || !HIDE_FINANCE) return;

  /* cover */
  P.meta.chips = P.meta.chips.filter(function (c) { return c !== 'Markets'; });

  /* about: no trading community, no "years investing" */
  P.about.paragraphs = [
    P.about.paragraphs[0],
    "Outside class I build things and sell things. The biggest is ShifuWok, a data product that I built and run by myself. I also run BullzTCG, a trading-card business, and I coordinate the HIMTRI division that raises the BINECA 2026 event budget by selling.",
    P.about.paragraphs[2],
    "I'm looking for an internship from February 2027, full-time for up to 12 months, in operations, supply chain, data or product."
  ];
  P.about.numbers = [
    { v: "4",   l: "Businesses started" },
    { v: "4",   l: "Course projects" },
    { v: "5",   l: "Competition placings" },
    { v: "962", l: "Companies in my data pipeline" }
  ];
  P.about.interests = "Operations · Supply chain · Data · Product";

  /* education: leave out the broker-dealer training */
  P.education.other = P.education.other.filter(function (o) { return o.school !== 'Finplan'; });

  /* work sheets */
  P.work.forEach(function (w) {
    if (w.id === 'shifuwok') {
      w.lead = "A data product that I built and run by myself. It started as a tool for my own use.";
      w.steps = [
        { h: "Data",        t: "Covers all 962 listed companies, with prices and official announcements. Every number shows its source and date." },
        w.steps[1],
        { h: "In the open", t: "The rules behind each screen are published with their test results." },
        w.steps[3]
      ];
      delete w.note;
      w.chain = ["Tool for my own use", "Data for 962 companies", "Public product", "Agents shown in 3D"];
      w.images = [];
      delete w.link; delete w.linkLabel; delete w.link2; delete w.link2Label;
    }
    if (w.id === 'himtri-finance') {
      w.menu = "HIMTRI: BINECA";
      w.title = "Selling for HIMTRI events";
      w.meta = "HIMTRI BINUS · BINECA 2026";
      w.lead = "An Industrial Engineering student-association event where the division raises its own budget by selling.";
      w.steps = w.steps.slice(0, 3);
      w.images = [];
    }
  });

  /* the Markets sheet goes (sheets.js skips it when it is missing) */
  delete P.markets;

  /* skills: swap the market group for a plain business one */
  P.skills = P.skills.map(function (g) {
    if (g.title === 'Business & markets') {
      return { title: "Business", items: ["Business management", "Procurement & pricing", "Sales & marketing", "Project management"] };
    }
    return g;
  });

  /* contact */
  P.contact.blurb = P.contact.blurb.replace('in data, operations, product or finance', 'in operations, supply chain, data or product');
})();

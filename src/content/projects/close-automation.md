---
title: Controlled Close Automation
blurb: Python scripts, built with AI, for more than 20 recurring month-end close tasks, and a desktop invoicing tool a coworker can run. Built in my current role at a marketplace company.
description: Python scripts and a desktop invoicing tool I built with AI in my current role at a marketplace company. Code does the arithmetic, the source files are checked before anything is built, and a person reviews and posts. Described here in generalized form.
category: ai-automation
projectType: automation
year: 2026
plate: 1
figure:
  src: figures/close-automation.svg
  alt: Diagram of the close workflow, pull, check, build, review, post, with blockers sent back to the source and a record kept of every run
  caption: The workflow in generalized form. No company data is shown.
  ratio: '16/7'
tech:
  - Python
  - pandas
  - openpyxl
  - Tkinter
  - SQL
  - Claude Code
status: In monthly use
role: Designer and builder
scale:
  - Python scripts, built with AI, for more than 20 recurring close tasks
  - Journal entries, invoices, and account reconciliations
  - A desktop invoicing tool built so a coworker can run it
proof:
  - The invoicing tool checks the source files before it builds anything
  - No import file until a person approves the review; a changed source file means a new review
  - Each run is saved in its own folder with a record of its inputs, totals, and outputs
  - An inherited revenue process was rebuilt in Python and tied to a year of posted results before its first live close
artifact:
  label: Desktop invoicing tool
  detail: A window a coworker opens with a double-click. Pick the month, run the check, read the review package, then create the import file.
caseStudy:
  question: How can recurring close work be automated so every number can be checked and someone else can run it?
  data: The monthly source exports each task already uses, and the totals those systems report.
  method: Write each calculation as a script that runs the same way every month, check the inputs before building anything, stop on anything that fails, and leave review and posting to a person.
  signal: The value is not one script; it is the same checks on every script, so each one can be trusted and handed off.
  why: It is the work I do every month, and it puts accounting judgment and software built with AI in the same place.
featured: true
featuredRank: 1
---

## The problem

In most finance teams, recurring close work starts as a collection of spreadsheets, exports, and manual journal entries. Each task depends on memory: which file to use, which period to pick, who reviews the result, and where the evidence lives.

A marketplace makes this harder. Its revenue arrives as tens of thousands of transactions, not a handful of invoices, so close work has to be checked by rule, not by eye.

## The scripts

I have built Python scripts with AI for more than 20 of my recurring close tasks, from journal entries and invoices to account reconciliations. I use them in my close every month. AI writes the code. The code does the arithmetic, so the same files give the same answer every time, and I review the result before anything is posted.

In September 2026 I took over a monthly revenue process from a colleague. Before running a close on it, I had AI rebuild the workbook's calculations in Python and checked the rebuild against a year of past months; the totals tied in every one. It has run beside the workbook as a cross-check on each close since.

## The invoicing tool

One monthly invoicing process needed to be something a coworker could run, not only me. I built it as a desktop tool: a small window that opens with a double-click and needs only Python, with no other installs and no admin rights.

1. **Check** -- pick the month and run a read-only check of the source files. Anything that must be fixed is listed, and the final file is not built until it is fixed.
2. **Review** -- the tool builds a review package: the invoice workbook, a billing review, and a list of source exceptions. It deliberately contains no import file.
3. **Confirm** -- once the review is right, the tool creates the import file. If any source file changed after the review, it refuses and asks for a new review.
4. **Import** -- a person imports the file. The tool never posts anything itself.

Every run is saved in its own folder with a record of its input files, totals, and outputs. A failed run is set aside so it can't be mistaken for a good one. The tests include a full month's tie-out and a failed run.

## Teaching it

I lead the monthly AI sessions for my company's accounting and finance team, and in November 2026 I presented this method at a company-wide AI session.

## Where the AI belongs

AI writes the code and finds the data. It does not do the arithmetic and it does not post. Any step with one right answer, such as a total, a balance, or a match, is done by code that gives the same answer every time, and a person approves what goes into the books. The [method page](/alex-schulz/method/) has the full version.

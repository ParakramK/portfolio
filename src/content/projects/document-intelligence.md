---
title: Document Intelligence - Invoice Processing
summary: Enterprise invoice extraction with OCR and Mistral Vision, feeding SAP Business One Purchase Receipt workflows for Sarbottam Steels.
role: Team Lead, Backend & AI Engineering
date: 2025-11-01
tags: [Python, FastAPI, OCR, Mistral Vision, PostgreSQL, SAP Business One]
category: professional
client: Sarbottam Steels
featured: true
---

## Business problem

Sarbottam Steels processed purchase invoices by hand: accounts and store teams transcribed paper and scanned invoices into Purchase Receipt records. That meant slow entry, transcription mistakes, and no consistent link between the scanned document and the record in SAP Business One.

## Document processing workflow

Scanned invoices move through a staged pipeline - ingest, extraction, human review, then SAP sync:

<svg viewBox="0 0 640 120" role="img" aria-label="Invoice pipeline: ingest, OCR and vision extraction, review, SAP sync" class="border-line mt-6 w-full border p-2">
  <defs>
    <marker id="di-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" opacity="0.45" />
    </marker>
  </defs>
  <g font-family="monospace" font-size="11" text-anchor="middle" fill="currentColor">
    <rect x="8" y="34" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.3" />
    <text x="78" y="56">Ingest</text>
    <text x="78" y="72" opacity="0.6">scan + queue</text>
    <rect x="168" y="34" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.3" />
    <text x="238" y="56">Extract</text>
    <text x="238" y="72" opacity="0.6">OCR + vision</text>
    <rect x="328" y="34" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.3" />
    <text x="398" y="56">Review</text>
    <text x="398" y="72" opacity="0.6">human check</text>
    <rect x="488" y="34" width="140" height="52" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.3" />
    <text x="558" y="56">SAP sync</text>
    <text x="558" y="72" opacity="0.6">purchase receipt</text>
    <line x1="148" y1="60" x2="166" y2="60" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#di-arrow)" />
    <line x1="308" y1="60" x2="326" y2="60" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#di-arrow)" />
    <line x1="468" y1="60" x2="486" y2="60" stroke="currentColor" stroke-opacity="0.45" marker-end="url(#di-arrow)" />
  </g>
</svg>

Each stage is independently inspectable: the original scan is retained, the extracted fields are reviewable, and only verified records flow into SAP.

## OCR and vision-based extraction

An OCR pass combined with Mistral Vision handles layout-aware field extraction across printed invoices, poor-quality scans, and difficult handwriting. The pipeline is tuned for messy inputs - skewed pages, stamps, low contrast, mixed print and handwriting - rather than clean demo documents.

## Structured data extraction and validation

The system identifies the structured fields a Purchase Receipt needs:

- Invoice number.
- VAT distinction.
- Line items with quantities and relevant amounts.
- Invoice dates.

Extracted values are validated before they proceed - required fields must be present and internally consistent - and anything uncertain stays flagged for human review instead of being silently guessed.

## Date and Nepali Miti handling

Invoice dates are normalized into YYYY-MM-DD, including Nepali Miti dates where they appear on local invoices. Date handling is explicit because a wrong date on a Purchase Receipt corrupts downstream reporting, so ambiguous dates route to review rather than being auto-converted.

## SAP Purchase Receipt integration

Verified records sync into SAP Business One Purchase Receipt flows, mapping extracted invoice information onto SAP fields. SAP remains the system of record: the AI layer proposes structured data, and nothing enters SAP without review.

## Challenges with handwriting and inconsistent layouts

Extracting structured fields from scanned documents with mixed print and handwriting is inherently noisy: character confusion, inconsistent layouts across suppliers, and stamps overlapping line items. No claim of perfect extraction is made - the review step and audit trail exist precisely because errors are expected on this kind of input.

## My technical contribution and team leadership

- Led implementation of an enterprise invoice-processing solution for Sarbottam Steels by coordinating client requirements, guiding team members, and contributing to the AI and SAP integration work.
- Built the document-processing workflow by combining OCR with Mistral Vision extraction, a human review step, and SAP Business One Purchase Receipt sync.
- Clarified business requirements directly with the client and iterated on extraction output against real invoices.

## Processing volume and known results

- Processes approximately 50–60 invoices per day in production.
- Implemented and tested against approximately 2,000 printed/scanned invoices, with a tested potential capacity of approximately 200 documents per day. Actual daily volume and potential capacity are distinct figures - one is current use, the other is tested headroom.
- No accuracy percentages or time-savings figures are claimed.

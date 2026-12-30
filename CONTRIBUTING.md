# Contributing

1. Open an issue describing the problem, suggested improvement or calculation discrepancy. Include non-sensitive sample inputs, expected output, actual output and your browser.
2. Fork the project and create a descriptive branch.
3. Keep calculations in `calculations.js`; put bilingual labels, units and assumptions in `tools.js`. Avoid external dependencies unless justified.
4. Add regression tests to `tests/calculations.test.js` and run `npm test`. Manually check mobile layout, both languages, input validation, CSV and print.
5. Submit a pull request describing the changes, methodology, sources where relevant and testing performed. Do not hardcode changing government scheme rates without versioned authoritative references.

Be respectful and constructive. Do not share private personal or farm information, credentials or confidential records. Contributions are licensed under the MIT License. The maintainer reviews and merges changes at their discretion.

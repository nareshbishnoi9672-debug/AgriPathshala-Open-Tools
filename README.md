# AgriPathshala Open Tools

**Free bilingual agricultural calculators for India.** A lightweight, open-source toolkit for farmers, agricultural students, researchers, entrepreneurs and FPOs. हिंदी और अंग्रेज़ी में निःशुल्क कृषि गणना टूल।

[Live website (after GitHub Pages is enabled)](https://nareshbishnoi9672-debug.github.io/AgriPathshala-Open-Tools/) · [Report an issue](https://github.com/nareshbishnoi9672-debug/AgriPathshala-Open-Tools/issues)

## Features

- Ten interactive calculators with editable example inputs, live results and validation.
- Hindi / English language switch, mobile responsive layout, categories and search.
- Indian rupee formatting, CSV download and browser print / Save as PDF for every calculator.
- All calculation logic runs locally in the browser. No API key, analytics script, account or server database is required. The hosting provider may have its own access logs.
- Plain HTML, CSS and JavaScript; no dependencies or build step.

## Tools and methodology

| Tool | Calculation summary |
| --- | --- |
| Subsidy | Grant = min(total cost, eligible cost) × rate, capped at maximum subsidy. Equity and loan split remaining project cost. |
| Loan & EMI | Fixed monthly reducing-balance instalment: P × r / (1 − (1+r)^−n), with monthly rate r and n months. At zero interest, P/n. |
| Sheep & goat | Expected surviving offspring = breeding females × births per female × survival rate. Revenue uses sale fraction and sale price. Daily cost × average herd × 365 + other annual costs. |
| Dairy | Milk = milking animals × yield × milking days. Annual operating profit = milk revenue + other income − feed and other operating costs. |
| DPR financial planner | Capital and initial working capital sum to project cost. Grant and promoter equity reduce loan requirement. Calculates first-year debt service and indicative debt coverage, not certified DSCR. |
| FPO business | Members × annual produce × participation share = annual traded volume. Sales less procurement, handling and fixed cost yields operating profit. Break-even = fixed cost / positive unit contribution. |
| Land converter | Uses exact conventional SI factors: 1 international acre = 4,046.8564224 m²; 1 ft² = 0.09290304 m²; 1 yd² = 0.83612736 m²; 1 ha = 10,000 m². Local bigha size is user-defined. |
| Seed & nutrient | Seed = area × viable seed target / germination fraction × (1 + buffer fraction). Nutrient quantities = area × target rate. |
| Oil mill | Input kg = tonnes/day × operating days × utilization × 1,000. Oil and cake recovery determine annual sales. Cost includes raw material, processing and fixed costs. |
| Profit & ROI | Annual operating profit = revenue − cost. Margin = profit/revenue; ROI = profit/investment; simple payback = investment/positive annual profit. |

All rates and percentages are user inputs. The prefilled data are illustrative and **not** official subsidy rates, market quotations, agronomic advice or verified farm performance. These tools do not establish subsidy eligibility or loan approval. Bigha varies across locations. Profit is operating profit before items not entered (including taxes, finance costs and depreciation). A complete bank DPR needs additional technical, market, legal, cash-flow and risk analysis.

## Quick start

Extract the ZIP. Open `index.html` directly in a modern browser. Alternatively, from the extracted project directory:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000/`. Python is optional and only used for local hosting.

## Publish on GitHub Pages

1. Open your repository: https://github.com/nareshbishnoi9672-debug/AgriPathshala-Open-Tools
2. Extract the ZIP. Upload the files **inside** the extracted folder, not the ZIP itself, using **Add file → Upload files**. `index.html` must be at the repository root. Include the `tests` folder; keep the existing MIT license only if its ownership is correct.
3. Commit to `main`, or merge your changes to `main` if using a pull request.
4. Under **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. Wait for GitHub to report successful deployment.
5. The expected site URL is https://nareshbishnoi9672-debug.github.io/AgriPathshala-Open-Tools/ (not live until deployed).

If you have Git installed, clone the existing repository, copy the extracted files into the clone, inspect the diff, then commit and push. Do not overwrite an existing README or license without reviewing it.

## Project structure

```text
index.html          Page structure and metadata
style.css           Responsive and print styles
script.js           Bilingual interface, validation, export
calculations.js     Pure calculation functions (CommonJS / browser)
tools.js            Tool definitions and example input data
favicon.svg         Project icon
README.md           Documentation and methodology
LICENSE             MIT license
CONTRIBUTING.md     Contribution guidelines
SECURITY.md         Security reporting
CHANGELOG.md        Release notes
 tests/             Formula regression tests
package.json        Test command (no dependencies)
```

## Tests

Use Node.js 18+ (no installation of dependencies required):

```sh
npm test
```

Test cases cover all ten calculators and key formula edge cases. The UI also validates input limits and related values. Please independently verify formulas and test representative local data before using the output in a real project.

## Contributing

Bug reports, translations, accessibility improvements, formula corrections and new agricultural tools are welcome. Please see [CONTRIBUTING.md](CONTRIBUTING.md). Do not commit private farmer records or unpublished business data. This is an initial release; no adoption metrics or third-party usage are claimed.

## License

MIT — see [LICENSE](LICENSE).

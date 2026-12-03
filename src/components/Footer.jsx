export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <h3>What this covers in your coursework</h3>
        <ul>
          <li>
            <strong>Unit 3 — Collection, processing and preparation of data:</strong> 3.3.1 describing data preparation · 3.3.2 data transfer into a spreadsheet · 3.3.3 data cleansing (remove duplicates, length checks, type checks, sense checks).
          </li>
          <li>
            <strong>Unit 4 — The interpretation of data:</strong> 4.3.3 VLOOKUP and HLOOKUP · 4.3.4 COUNT, SUM, MEAN, MODE, MEDIAN and RANGE.
          </li>
        </ul>
        <p>
          Practice data taken from "Functions and Formula Recap" and "Unit 3 — Excel Practice 1". For your own questionnaire spreadsheet, screenshot each formula <em>and</em> its result as evidence in your Workbook Evidence document — formula view and results view both count.
        </p>
        <div className="credit">
          <div>
            Created by Angie Stainforth (<a href="mailto:angiestainforth@exe-coll.ac.uk">angiestainforth@exe-coll.ac.uk</a>). Released under{" "}
            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
              Creative Commons BY-NC-SA 4.0
            </a>{" "}
            — attribution required, non-commercial use only, share-alike.
          </div>
          <div>
            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
              <img src="/CC_BY_NC_SA.png" alt="Creative Commons BY-NC-SA 4.0" className="cc-badge" width="120" height="42" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

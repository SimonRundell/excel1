/**
 * A single-sheet, seeded, live spreadsheet for one practice worksheet.
 *
 * Wraps the xl project's Grid + FormulaBar + HyperFormula engine (see ./engine)
 * with just enough state to edit cells, resize columns/rows and delete a row
 * or column - without the sheet tabs, formatting toolbar, routing or backend
 * save that the full xl app also has, none of which this practice tool needs.
 *
 * @module spreadsheet/PracticeGrid
 */

import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react';
import Grid from './Grid.jsx';
import FormulaBar from './FormulaBar.jsx';
import { createEngine, structuralKey } from './engine/formulaEngine.js';
import { fromA1 } from './engine/cellAddress.js';
import { DEFAULT_SETTINGS } from './engine/formats.js';
import { deleteCol, deleteRow, setCellRaw, setColWidth, setRowHeight } from './engine/workbookModel.js';

function buildDoc(seed) {
  return { version: 1, settings: { ...DEFAULT_SETTINGS }, sheets: [seed] };
}

const PracticeGrid = forwardRef(function PracticeGrid({ seed, height = 260 }, ref) {
  const [doc, setDoc] = useState(() => buildDoc(seed));
  const [activeCell, setActiveCell] = useState(null);
  const [, setSelection] = useState([]);
  const [calcTick, setCalcTick] = useState(0);

  const structKey = structuralKey(doc);
  const [engine, setEngine] = useState(null);

  // Engine creation AND destruction live in the same effect, so a React
  // Strict Mode dev-time mount -> cleanup -> remount cycle creates a fresh
  // engine on remount rather than reusing one already destroyed by the
  // cleanup (which a separate useMemo + useEffect(destroy) pairing would,
  // since Strict Mode re-runs effects but not an unchanged useMemo).
  useEffect(() => {
    const e = createEngine(doc); // eslint-disable-line react-hooks/exhaustive-deps -- deliberately keyed by structKey only; cell edits go through e.setCell, not a rebuild
    setEngine(e);
    setCalcTick((t) => t + 1);
    return () => e.destroy();
  }, [structKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const sheet = doc.sheets[0];

  const applyCellChanges = useCallback(
    (changes) => {
      if (!engine) {
        return;
      }
      setDoc((prev) => {
        let d = prev;
        changes.forEach(({ a1, raw }) => {
          d = setCellRaw(d, 0, a1, raw);
        });
        return d;
      });
      changes.forEach(({ a1, raw }) => {
        const pos = fromA1(a1);
        if (pos) {
          engine.setCell(sheet.name, pos.row, pos.col, raw);
        }
      });
      setCalcTick((t) => t + 1);
    },
    [engine, sheet.name],
  );

  const handleColWidth = useCallback((letter, width) => {
    setDoc((prev) => setColWidth(prev, 0, letter, width));
  }, []);

  const handleRowHeight = useCallback((rowIndex, rowHeight) => {
    setDoc((prev) => setRowHeight(prev, 0, rowIndex, rowHeight));
  }, []);

  // Mutates the live engine, so this must run from the doc already in scope -
  // not a setDoc(prev => ...) updater, which React may invoke more than once.
  const handleDeleteRow = useCallback(
    (rowIndex) => {
      if (!engine) {
        return;
      }
      setDoc(deleteRow(doc, 0, rowIndex, engine));
      setActiveCell(null);
      setSelection([]);
      setCalcTick((t) => t + 1);
    },
    [doc, engine],
  );

  const handleDeleteColumn = useCallback(
    (colIndex) => {
      if (!engine) {
        return;
      }
      setDoc(deleteCol(doc, 0, colIndex, engine));
      setActiveCell(null);
      setSelection([]);
      setCalcTick((t) => t + 1);
    },
    [doc, engine],
  );

  useImperativeHandle(
    ref,
    () => ({
      getValue(a1) {
        const pos = fromA1(a1);
        return pos && engine ? engine.getValue(sheet.name, pos.row, pos.col) : null;
      },
      getRaw(a1) {
        const cell = sheet.cells[a1];
        return cell && cell.v != null ? String(cell.v) : '';
      },
    }),
    [engine, sheet],
  );

  const activeRaw = activeCell && sheet.cells[activeCell] && sheet.cells[activeCell].v != null ? String(sheet.cells[activeCell].v) : '';

  return (
    <div className="xl-practice-grid">
      <FormulaBar address={activeCell} raw={activeRaw} onCommit={(raw) => applyCellChanges([{ a1: activeCell, raw }])} />
      <div className="xl-practice-grid-area" style={{ height }}>
        {engine && (
          <Grid
            doc={doc}
            sheetIndex={0}
            engine={engine}
            calcTick={calcTick}
            activeCell={activeCell}
            onCellChanges={applyCellChanges}
            onActiveCell={setActiveCell}
            onSelection={setSelection}
            onColWidth={handleColWidth}
            onRowHeight={handleRowHeight}
            onDeleteRow={handleDeleteRow}
            onDeleteColumn={handleDeleteColumn}
          />
        )}
      </div>
    </div>
  );
});

export default PracticeGrid;

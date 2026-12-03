/**
 * HyperFormula ships without a MODE function. This registers one, following
 * the same pattern as HyperFormula's own built-in MEDIAN/LARGE/SMALL plugin,
 * so that =MODE(range) works like it does in real Excel.
 *
 * @module engine/modePlugin
 */

import { CellError, ErrorType, FunctionArgumentType, FunctionPlugin, HyperFormula } from 'hyperformula';

export class ModePlugin extends FunctionPlugin {
  mode(ast, state) {
    return this.runFunction(ast.args, state, this.metadata('MODE'), (...args) => {
      const values = this.arithmeticHelper.coerceNumbersExactRanges(args);
      if (values instanceof CellError) {
        return values;
      }
      if (values.length === 0) {
        return new CellError(ErrorType.NA);
      }
      const freq = new Map();
      let best = null;
      let bestCount = 0;
      values.forEach((v) => {
        const count = (freq.get(v) || 0) + 1;
        freq.set(v, count);
        if (count > bestCount) {
          bestCount = count;
          best = v;
        }
      });
      return best;
    });
  }
}

ModePlugin.implementedFunctions = {
  MODE: {
    method: 'mode',
    parameters: [{ argumentType: FunctionArgumentType.ANY }],
    repeatLastArgs: 1,
  },
};

let registered = false;

/** Registers the MODE plugin once, no matter how many engines get built. */
export function ensureModeRegistered() {
  if (registered) {
    return;
  }
  registered = true;
  HyperFormula.registerFunctionPlugin(ModePlugin, { enGB: { MODE: 'MODE' } });
}

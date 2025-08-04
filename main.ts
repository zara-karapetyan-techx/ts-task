import { add, subtract } from './math';
import { capitalize, logMessage } from './utils';

const sum = add(5, 3);
const difference = subtract(10, 4);
const word = capitalize("typescript");

logMessage(`Sum: ${sum}`);
logMessage(`Difference: ${difference}`);
logMessage(`Capitalized Word: ${word}`);

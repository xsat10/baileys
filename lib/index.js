import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.gray("-----------------------------------------\n"));

console.log(chalk.hex("#FFD700").bold(`⠀⠀⠀⠀
██╗  ██╗███████╗ █████╗ ████████╗
╚██╗██╔╝██╔════╝██╔══██╗╚══██╔══╝
 ╚███╔╝ ███████╗███████║   ██║
 ██╔██╗ ╚════██║██╔══██║   ██║
██╔╝ ██╗███████║██║  ██║   ██║
╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝   ╚═╝
⠀⠀⠀⠀
⊰─( 𝕩 ) XSAT ⵢ BAILEYS 」─⊱
`));
console.log(chalk.hex("#FFD700").bold.strikethrough("NEW VERSION"));

console.log(chalk.gray("--------------------------------------------\n"));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;
//# sourceMappingURL=index.js.map

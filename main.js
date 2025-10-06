const { program } = require('commander'); 
const fs = require('fs'); 

program
  .option('-i, --input <type>') 
  .option('-o, --output <type>') 
  .option('-d, --display') 
  .option('-D, --date') 
  .option('-a, --airtime <type>'); 
  
program.parse(process.argv);
const options = program.opts();

if (!options.input) {
  console.error('Error: Please, specify input file');
  process.exit(1);
}

if (!fs.existsSync(options.input)) {
  console.error('Error: Cannot find input file');
  process.exit(1);
}

let data = fs.readFileSync(options.input, 'utf-8'); 
let lines = data.trim().split('\n')
let flights = lines
  .filter(line => line.trim() !== '') 
  .map(line => JSON.parse(line));

if (options.airtime) {
  const minAirtime = Number(options.airtime);
  flights = flights.filter(f => Number(f.AIR_TIME) > minAirtime);
}
const print_flights = (flights) => {
  for (const f of flights) {
    if (options.date) {
      console.log(`${f.FL_DATE} ${f.AIR_TIME} ${f.DISTANCE}`);
    } else {
      console.log(`${f.AIR_TIME} ${f.DISTANCE}`);
    }
  }
};

print_flights(flights);

if (options.output) {
  const outputData = flights.map(f => `${f.FL_DATE} ${f.AIR_TIME} ${f.DISTANCE}`).join('\n');
  fs.writeFileSync(options.output, outputData, 'utf-8');
}
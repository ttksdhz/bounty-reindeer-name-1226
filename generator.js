// Santa's Backup Reindeer — entry line generator.
// The line is the whole entry: one joke, one breath, a name nobody else
// would have thought of. Drafted with groq-gpt-oss-120b via the free API
// gateway (see README.md).
export function entryLine() {
  return "Payroll Prancer, Overtime-Only Backup Reindeer – Santa's go-to when Rudolph's nose is out of juice.";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(entryLine());
}

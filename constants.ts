export function prepareInstructions(opts: { jobTitle: string; jobDescription: string }) {
  return `Analyze resume for job title: ${opts.jobTitle}. Job description: ${opts.jobDescription}`;
}

export default {};

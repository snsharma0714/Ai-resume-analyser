type Suggestion = string | { type: 'good' | 'improve'; tip: string };

const ATS = ({ score = 0, suggestions = [] }: { score?: number; suggestions?: Suggestion[] }) => {
  return (
    <div>
      <h3 className="text-xl font-semibold">ATS Score: {score}</h3>
      <ul>
        {suggestions.map((s, i) => (
          <li key={i} className="text-sm">
            {typeof s === 'string' ? s : `${s.type === 'good' ? 'Good:' : 'Improve:'} ${s.tip}`}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ATS;

const Summary = ({ feedback }: { feedback: any }) => {
  return (
    <div>
      <h3 className="text-xl font-semibold">Summary</h3>
      <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(feedback, null, 2)}</pre>
    </div>
  );
};

export default Summary;

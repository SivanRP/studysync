export default function GroupStudyPage({ params }: { params: { groupId: string } }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Study Timer</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="border rounded p-4">Timer panel</div>
        <div className="border rounded p-4">Live presence</div>
      </div>
    </div>
  );
}



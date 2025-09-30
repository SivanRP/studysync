import Link from 'next/link';

export default function GroupTasksPage({ params }: { params: { groupId: string } }) {
  const { groupId } = params;
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Tasks</h2>
        <Link href={`/groups/${groupId}/study`} className="text-sm underline">
          Go to Study
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="border rounded p-4">TODO</div>
        <div className="border rounded p-4">IN_PROGRESS</div>
        <div className="border rounded p-4">DONE</div>
      </div>
    </div>
  );
}



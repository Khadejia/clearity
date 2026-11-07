export default function Badge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={`badge ${ok ? 'ok' : 'no'}`}>
      {label}: {ok ? 'Pass' : 'Fail'}
    </span>
  );
}

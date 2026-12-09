export default function Loading({
  label = 'Loading'
}) {
  return <div className="loading" role="status"><span className="loading__dot" />{label}</div>;
}

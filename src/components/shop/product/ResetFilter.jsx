export default function ResetFilter({ setParams }) {
  const handleReset = () => {
    setParams({
      page: 1,
      limit: 12,
      trash: 0,
      status: 1
    });
  };

  return (
    <button
      onClick={handleReset}
      className="w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-bold shadow-lg hover:from-orange-400 hover:to-red-400 transition-all duration-300 hover:shadow-orange-500/50"
    >
      🔄 Reset Filter
    </button>
  );
}

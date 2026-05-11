import { useState } from "react";

export default function Search({setParams, params}) {
    const [searchKey, setSearchkey] = useState("");
    const handleSubmit = (e) =>{
        e.preventDefault();
        setParams((prev)=>({
            ...prev,
            name: searchKey
        }))
    }
  return (
    <div className="">
      <form className="grid gap-2 w-full" onSubmit={handleSubmit} >
        <input
          type="search"
          name="keyword"
          value={searchKey}
          placeholder="🔍 Tìm kiếm sản phẩm..."
          className="w-full px-4 py-3 bg-indigo-900/40 border border-blue-400/30 rounded-lg text-blue-100 placeholder-blue-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:border-emerald-400/60 transition-all duration-300 backdrop-blur-sm"
          onChange={(e) => setSearchkey(e.target.value)}
        />

        <button
          type="submit"
          className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-400 hover:to-cyan-400 transition-all duration-300 font-bold shadow-lg hover:shadow-blue-500/50"
        >
          🔎 Tìm kiếm
        </button>
      </form>
    </div>
  );
}
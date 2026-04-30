import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(6);
  const [totalPage, setTotalPage] = useState(0);
  const [sort, setSort] = useState("");
  const [q, setQ] = useState('react');

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(()=> {
    handleFetch();
  }, [perPage, q, page])

  const handleFetch = async () => {
    try {
      setLoading(true);
      const url = `https://api.github.com/search/repositories?page=${page}&per_page=${perPage}&q=${q}`;
      const response = await fetch(url);
      const json = await response.json();
      setData(json?.items || []);
      setFilteredData(json?.items || []);
      const totalPages = Math.ceil(json?.total_count / perPage);
      setTotalPage(totalPages);
    } catch (error) {
      alert(error?.message || error?.data?.message || 'Something went wrong');
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className='w-full h-full p-5'>
      <section>
        <h1 className='text-4xl text-blue-700 font-bold text-center'>Github Repo Search</h1>
        <div className="w-full flex flex-wrap justify-center my-5 items-center gap-5">
          <input className='p-3 border border-blue-500' type="search" onChange={(e)=> setQ(e.target.value)} name="q" id="q" value={q} placeholder='Query Search...' />
          <input className='p-3 border border-blue-500' type="number" min={6} name="perPage" id="perPage" placeholder='PerPage' value={perPage} onChange={(e)=> setPerPage(e.target.value)} />
          <select className='p-3 border border-blue-500' name="sort" id="sort" value={sort} onChange={(e)=> setSort(e.target.value)}>
            <option value="">Sort by Stars</option>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        {loading &&
          <div className="w-full text-5xl text-blue-500 text-center my-10 animate-bounce">
          Loading...
        </div>}

        {filteredData?.length ===0 && !loading &&
          <div className="w-full text-3xl text-blue-500 text-center my-10">
          Sorry, No data found
        </div>}


        {filteredData?.length > 0 && !loading &&
          <div className="w-full grid grid-cols-4 gap-5">
          {
            filteredData?.map((ele)=> (
              <div key={ele.id} className='border border-slate-500 overflow-hidden bg-slate-100 rounded-lg p-3 flex flex-col justify-center items-center gap-2'>
                <img className='w-50 h-50 rounded-full' src={ele.owner.avatar_url} alt={ele.full_name} width={200} height={200} />
                <h3 className='text-xl font-bold break-all truncate w-full'>{ele.full_name}</h3>
                <p className='w-full line-clamp-2'>{ele.description}</p>
                <p className='font-semibold'>Total Stars: <span className='font-normal'>{ele.stargazers_count}</span></p>
                <p className='font-semibold'>Total Forks: <span className='font-normal'>{ele.forks_count}</span></p>
              </div>
            ))
          }
        </div>}

        <div className="w-full flex flex-wrap justify-center items-center gap-4">
          {
            new Array(totalPage).fill(0)?.map((ele, ind)=> (
              <button  
              key={ind+1}
              disabled={page=== ind+1}
              onClick={()=> setPage(ind+1)}
              className={`p-1.5 text-sm bg-slate-100 text-slate-500 disabled:cursor-not-allowed cursor-pointer disabled:bg-slate-200`}>
                {ind+1}
              </button>
            ))
          }
        </div>
      </section>
    </main>
  )
}

export default App

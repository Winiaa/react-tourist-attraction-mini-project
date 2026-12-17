function SearchBar({ search, setSearch }) {
  return (
    <>
      <label>ค้นหาที่เที่ยว</label>

      <input
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </>
  );
}

export default SearchBar;
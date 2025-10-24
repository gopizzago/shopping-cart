
type SearchProps = {
  searchCourse: string;
  courseSearchUserFunction: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const SearchComponent:React.FC<SearchProps>=({ searchCourse, courseSearchUserFunction }) => 
    {
	return (
		<header className="App-header">
			<h1>Shopping Cart</h1>
			<div className="search-bar">
				<input
					type="text"
					placeholder="Search for GFG Products..."
					value={searchCourse}
					onChange={courseSearchUserFunction}
				/>
			</div>
		</header>
	);
}

export default SearchComponent;
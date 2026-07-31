import { useDispatch, useSelector } from "react-redux";
import { useRef, useState, useEffect} from "react";
import { RootState } from "../store/reducer";
import { setSearchTerm, clearSearch } from "../store/actions";
import { FilterStats } from "./FilterStats";

export const SearchFilter = () => {
  const searchTerm = useSelector((state: RootState) => state.filter.searchTerm);
  const dispatch = useDispatch();
  const inputRef = useRef<HTMLInputElement>(null);

  const [searchValue, setSearchValue] = useState(searchTerm);

   useEffect(() => {
    setSearchValue(searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchTerm(searchValue));
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue, dispatch]);

  const handleChange = (e) => {
setSearchValue(e.target.value)

  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(clearSearch());
  };

  const handleCancel = () => {
    dispatch(clearSearch());
    inputRef.current?.focus();
  };

  return (
    <> <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-input"
        ref={inputRef}
        type="text"
        name="name"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Поиск услуг..."
      />
      <button className="clear-search" type="button" onClick={handleCancel}>
        ✕
      </button>
    </form>
    {searchTerm && <FilterStats />}
    </>
   
  );
};

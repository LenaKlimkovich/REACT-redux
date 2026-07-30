import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import { RootState } from "../store/reducer";
import { setSearchTerm, clearSearch } from "../store/actions";

export const SearchFilter = () => {
  const searchTerm = useSelector((state: RootState) => state.filter.searchTerm);
  const dispatch = useDispatch();
  const inputRef = useRef<HTMLInputElement>(null);
  const handleChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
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
    <form className="search-form" onSubmit={handleSubmit}>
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
  );
};

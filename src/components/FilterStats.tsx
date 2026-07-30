import { useSelector } from "react-redux";
import { selectFilterStats } from "../store/selectors";

export const FilterStats = () => {
  const { found, total } = useSelector(selectFilterStats);
  if (found === 0) {
    return null;
  }
  return (
    <div className="search-stats">
      Найдено: {found} из {total} услуг
    </div>
  );
};

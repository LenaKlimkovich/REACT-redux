import "./index.css";
import { ServiceForm } from "./components/ServiceForm";
import { ServiceList } from "./components/ServiceList";
import { SearchFilter } from "./components/SearchFilter";
import { FilterStats } from "./components/FilterStats";

export default function App() {
  return (
    <div className="container">
      <ServiceForm />
      <SearchFilter />
      <FilterStats />
      <ServiceList />
    </div>
  );
}

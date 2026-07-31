import "./index.css";
import { ServiceForm } from "./components/ServiceForm";
import { ServiceList } from "./components/ServiceList";
import { SearchFilter } from "./components/SearchFilter";

export default function App() {
  return (
    <div className="container">
      <ServiceForm />
      <SearchFilter />
      <ServiceList />
    </div>
  );
}

import { useDispatch, useSelector } from "react-redux";
import { RootState, Service } from "../store/reducer";
import { startEditing, deleteService, clearForm } from "../store/actions";
import { selectFilteredServices } from "../store/selectors";

export const ServiceList = () => {
  const filteredServices = useSelector(selectFilteredServices);
  const editingId = useSelector((state: RootState) => state.form.editingId);
  const items = useSelector((state: RootState) => state.services.items);
  const dispatch = useDispatch();

  const handleDelete = (id: string) => {
    dispatch(deleteService(id));
    if (editingId === id) {
      dispatch(clearForm());
    }
  };

  const handleEdit = (service: Service) => {
    dispatch(startEditing(service));
  };

  if (filteredServices.length === 0 && items.length > 0) {
    return <p className="no-services">Услуги не найдены</p>;
  }

  return (
    <div className="service-table">
      <ul className="service-list">
        {filteredServices.map((item) => (
          <li
            className="service-item"
            key={item.id}
            style={{ margin: "10px 0" }}
          >
            <span
              style={{ fontWeight: editingId === item.id ? "bold" : "normal" }}
            >
              {item.name} {item.price} руб.
            </span>
            <div className="edit-btn">
              <img
                src="assets/public/pencil.png" 
                alt="Редактировать"
                width="24"
                height="24"
                onClick={() => handleEdit(item)}
                style={{ cursor: "pointer" }}
              />
            </div>
            <button
              className="delete-btn"
              onClick={() => handleDelete(item.id)}
              style={{ marginLeft: "5px", color: "black" }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

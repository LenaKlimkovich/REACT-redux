import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/reducer";
import {
  setFormField,
  addService,
  updateService,
  clearForm,
  setValidationErrors,
} from "../store/actions";

export const ServiceForm = () => {
  const { name, price, editingId, errors } = useSelector(
    (state: RootState) => state.form,
  );
  const dispatch = useDispatch();

  const validateForm = (name: string, price: string) => {
    const newErrors: { name?: string; price?: string } = {};

    if (!name.trim() || name.trim().length < 2) {
      newErrors.name =
        "Название услуги обязательно и должно составлять хотя бы 2 символа";
    }

    const parsedPrice = Number(price);
    if (!price.trim() || isNaN(parsedPrice) || parsedPrice <= 0) {
      newErrors.price = "Цена обязательна и должна быть числом больше 0";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name: field, value } = e.target;
    dispatch(setFormField(field as "name" | "price", value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm(name, price);
    if (Object.keys(validationErrors).length > 0) {
      dispatch(setValidationErrors(validationErrors));
      return;
    }

    if (editingId) {
      dispatch(updateService(editingId, name, Number(price)));
    } else {
      dispatch(addService(name, Number(price)));
    }

    dispatch(clearForm());
  };

  const handleCancel = () => {
    dispatch(clearForm());
  };

  return (
    <form className="service-form" onSubmit={handleSubmit}>
      <input
        className="service-name-input"
        type="text"
        name="name"
        value={name}
        placeholder="Введите название услуги"
        onChange={handleChange}
      />
      {errors.name && (
        <div className="error-name" style={{ color: "red", fontSize: "12px" }}>
          {errors.name}
        </div>
      )}
      <input
        className="service-price-input"
        type="text"
        name="price"
        value={price}
        placeholder="Введите стоимость услуги"
        onChange={handleChange}
      />
      {errors.price && (
        <div className="error-price" style={{ color: "red", fontSize: "12px" }}>
          {errors.price}
        </div>
      )}

      <button type="submit" className="submit-btn">
        Save
      </button>
      {editingId && (
        <button className="cancel-btn" type="button" onClick={handleCancel}>
          Cancel
        </button>
      )}
    </form>
  );
};

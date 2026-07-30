import { nanoid } from "nanoid";
import {
  ADD_SERVICE,
  UPDATE_SERVICE,
  DELETE_SERVICE,
  SET_FORM_FIELD,
  START_EDITING,
  CANCEL_EDITING,
  CLEAR_FORM,
  SET_VALIDATION_ERRORS,
  SET_SEARCH_TERM,
  CLEAR_SEARCH,
} from "./actions";

export interface Service {
  id: string;
  name: string;
  price: number;
}

export interface RootState {
  services: {
    items: Service[];
  };
  filter: {
    searchTerm: string;
  };
  form: {
    name: string;
    price: string;
    editingId: string | null;
    errors: {
      name?: string;
      price?: string;
    };
  };
}

const initialState: RootState = {
  services: {
    items: [],
  },
  filter: {
    searchTerm: "",
  },
  form: {
    name: "",
    price: "",
    editingId: null,
    errors: {},
  },
};

export const rootReducer = (state = initialState, action: any): RootState => {
  switch (action.type) {
    case ADD_SERVICE:
      return {
        ...state,
        services: {
          items: [
            ...state.services.items,
            {
              id: nanoid(),
              name: action.payload.name,
              price: action.payload.price,
            },
          ],
        },
      };
    case UPDATE_SERVICE:
      return {
        ...state,
        services: {
          items: state.services.items.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  name: action.payload.name,
                  price: action.payload.price,
                }
              : item,
          ),
        },
      };
    case DELETE_SERVICE:
      return {
        ...state,
        services: {
          items: state.services.items.filter(
            (item) => item.id !== action.payload.id,
          ),
        },
      };
    case SET_FORM_FIELD:
      return {
        ...state,
        form: {
          ...state.form,
          [action.payload.field]: action.payload.value,
          errors: { ...state.form.errors, [action.payload.field]: undefined },
        },
      };
    case START_EDITING:
      return {
        ...state,
        form: {
          name: action.payload.service.name,
          price: action.payload.service.price,
          editingId: action.payload.service.id,
          errors: {},
        },
      };

    case CANCEL_EDITING:
      return {
        ...state,
        form: {
          name: "",
          price: "",
          editingId: null,
          errors: {},
        },
      };

    case CLEAR_FORM:
      return {
        ...state,
        form: {
          name: "",
          price: "",
          editingId: null,
          errors: {},
        },
      };
    case SET_VALIDATION_ERRORS:
      return {
        ...state,
        form: {
          ...state.form,
          errors: action.payload.errors,
        },
      };
    case SET_SEARCH_TERM:
      return {
        ...state,
        filter: {
          searchTerm: action.payload.searchTerm,
        },
      };
    case CLEAR_SEARCH:
      return {
        ...state,
        filter: {
          searchTerm: "",
        },
      };
    default:
      return state;
  }
};

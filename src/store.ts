import { createStore } from "redux";



const initialState = {
  sidebarShow: true,
  isRouteFetched: false,
  availableRoutes: []
};

// eslint-disable-next-line no-unused-vars
type ChangeState = (state: any, args: any) => any;

const changeState: ChangeState = (state = initialState, { type, ...rest }) => {
  switch (type) {
    case "set":
      return { ...state, ...rest };
    case "setRoute":
      return { ...state, availableRoutes: rest.availableRoutes, isRouteFetched: true };
    default:
      return state;
  }
};

const store = createStore(changeState);

// store.subscribe(() => console.log(store.getState()))
export default store;

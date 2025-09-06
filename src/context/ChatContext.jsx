import { createContext, useReducer } from "react";

const ChatContext = createContext();

const initialState = {
  history: [],
};

const chatReducer = (state, action) => {
  switch (action.type) {
    case "ADD_QUERY":
      return {
        ...state,
        history: [...state.history, action.payload],
      };
    case "CLEAR_HISTORY":
      return initialState;
    default:
      return state;
  }
};

export const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContext;

import { createContext, useContext, useEffect, useReducer } from 'react';

const ReadingListContext = createContext(null);

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      if (state.some(book => book.id === action.payload.id)) return state;
      return [...state, action.payload];

    case 'REMOVE_BOOK':
      return state.filter(book => book.id !== action.payload);

    case 'CLEAR_LIST':
      return [];

    default:
      return state;
  }
}

function getInitialList() {
  try {
    return JSON.parse(localStorage.getItem('readingList')) || [];
  } catch {
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialList
  );

  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  const addBook = book => dispatch({ type: 'ADD_BOOK', payload: book });
  const removeBook = id => dispatch({ type: 'REMOVE_BOOK', payload: id });
  const clearReadingList = () => dispatch({ type: 'CLEAR_LIST' });

  return (
    <ReadingListContext.Provider
      value={{ readingList, addBook, removeBook, clearReadingList }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error('useReadingList must be used inside ReadingListProvider');
  }
  return context;
}

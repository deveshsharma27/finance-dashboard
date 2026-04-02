import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS, generateId } from '../data/mockData';

const AppContext = createContext(null);
const STORAGE_KEY = 'finDash_v2';

/* ── Persist / Load ──────────────────────────────── */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        transactions: Array.isArray(p.transactions) ? p.transactions : INITIAL_TRANSACTIONS,
        theme: p.theme || 'dark',
        role:  p.role  || 'admin',
      };
    }
  } catch { /* ignore */ }
  return null;
}

/* ── Initial State ───────────────────────────────── */
const BASE_STATE = {
  transactions: INITIAL_TRANSACTIONS,
  filters: {
    type:      'all',
    category:  'all',
    search:    '',
    dateFrom:  '',
    dateTo:    '',
    sortBy:    'date',
    sortOrder: 'desc',
  },
  role:                 'admin',
  theme:                'dark',
  activeTab:            'dashboard',
  editingTransaction:   null,
  showTransactionForm:  false,
  currentPage:          1,
  itemsPerPage:         10,
};

/* ── Reducer ─────────────────────────────────────── */
function reducer(state, { type, payload }) {
  switch (type) {

    case 'SET_TAB':
      return { ...state, activeTab: payload, currentPage: 1 };

    case 'SET_ROLE':
      return { ...state, role: payload, showTransactionForm: false, editingTransaction: null };

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [payload.key]: payload.value },
        currentPage: 1,
      };

    case 'RESET_FILTERS':
      return { ...state, filters: BASE_STATE.filters, currentPage: 1 };

    case 'SET_SORT': {
      const samefield = state.filters.sortBy === payload;
      return {
        ...state,
        filters: {
          ...state.filters,
          sortBy:    payload,
          sortOrder: samefield
            ? (state.filters.sortOrder === 'asc' ? 'desc' : 'asc')
            : 'desc',
        },
      };
    }

    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [{ ...payload, id: generateId() }, ...state.transactions],
        showTransactionForm: false,
      };

    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === payload.id ? { ...t, ...payload } : t
        ),
        showTransactionForm: false,
        editingTransaction:  null,
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== payload),
      };

    case 'SHOW_FORM':
      return { ...state, showTransactionForm: true, editingTransaction: payload || null };

    case 'HIDE_FORM':
      return { ...state, showTransactionForm: false, editingTransaction: null };

    case 'SET_PAGE':
      return { ...state, currentPage: payload };

    default:
      return state;
  }
}

/* ── Provider ────────────────────────────────────── */
export function AppProvider({ children }) {
  const saved   = loadState();
  const initial = saved ? { ...BASE_STATE, ...saved } : BASE_STATE;
  const [state, dispatch] = useReducer(reducer, initial);

  /* Persist theme, role, transactions */
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        transactions: state.transactions,
        theme:        state.theme,
        role:         state.role,
      }));
    } catch { /* quota exceeded or private browsing */ }
  }, [state.transactions, state.theme, state.role]);

  /* Sync theme to <html data-theme="..."> */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

/* ── Hook ────────────────────────────────────────── */
export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside <AppProvider>');
  return ctx;
}

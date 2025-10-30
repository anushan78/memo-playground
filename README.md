# ⚛️ React Memo Playground

A simple educational project built with **React + TypeScript + Vite** to understand how `useMemo`, `useCallback`, and `React.memo` work together to optimize performance and prevent unnecessary re-renders.

---

## 🚀 Features

✅ Demonstrates:

- `useMemo` — caching expensive calculations
- `useCallback` — caching function references
- `React.memo` — preventing child re-renders when props don’t change
- Re-render visualization using console logs

---

## 🧩 Tech Stack

- ⚡ Vite
- ⚛️ React 18 (with TypeScript)
- 🎨 Tailwind CSS (optional styling)

---

## 🧠 Concepts Explained

### 1. `useMemo`

Memoizes _values_ — React remembers the computed result until dependencies change.

```tsx
const value = useMemo(() => heavyCalculation(input), [input]);
```

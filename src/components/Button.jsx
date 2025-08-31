import React from 'react';

/**
 * Un componente de botón reutilizable.
 * @param {{ onClick: () => void, children: React.ReactNode }} props - Las propiedades del componente.
 */
export const Button = ({ onClick, children }) => {
  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
};
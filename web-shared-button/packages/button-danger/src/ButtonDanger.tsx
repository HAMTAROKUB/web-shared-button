import React from 'react'

interface ButtonDangerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function ButtonDanger({ children, style, ...props }: ButtonDangerProps) {
  return (
    <button
      style={{
        backgroundColor: '#ef4444',
        color: '#ffffff',
        padding: '8px 20px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 500,
        transition: 'background-color 0.2s',
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#dc2626'
        props.onMouseEnter?.(e)
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#ef4444'
        props.onMouseLeave?.(e)
      }}
      {...props}
    >
      {children}
    </button>
  )
}

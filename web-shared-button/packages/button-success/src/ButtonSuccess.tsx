import React from 'react'

interface ButtonSuccessProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function ButtonSuccess({ children, style, ...props }: ButtonSuccessProps) {
  return (
    <button
      style={{
        backgroundColor: '#22c55e',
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
        e.currentTarget.style.backgroundColor = '#16a34a'
        props.onMouseEnter?.(e)
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#22c55e'
        props.onMouseLeave?.(e)
      }}
      {...props}
    >
      {children}
    </button>
  )
}

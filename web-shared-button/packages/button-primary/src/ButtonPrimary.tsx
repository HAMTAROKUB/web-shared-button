import React from 'react'

interface ButtonPrimaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function ButtonPrimary({ children, style, ...props }: ButtonPrimaryProps) {
  return (
    <button
      style={{
        backgroundColor: '#3b82f6',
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
        e.currentTarget.style.backgroundColor = '#2563eb'
        props.onMouseEnter?.(e)
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#3b82f6'
        props.onMouseLeave?.(e)
      }}
      {...props}
    >
      {children}
    </button>
  )
}

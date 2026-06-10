import React, { Children } from 'react'

export const ScreenCountainer = ({children, className}) => {
  return (
    <div className={`w-full max-w-[1120px] mx-auto ${className}`}>
        {children}
    </div>
  )
}

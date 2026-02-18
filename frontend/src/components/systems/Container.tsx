import React from 'react'
import { cn } from '@/lib/utils'

const Container = ({ children, className }: { children?: React.ReactNode, className?: string }) => {
  return (
    <div className={cn("min-h-screen", className)}>{children}</div>
  )
}

export default Container
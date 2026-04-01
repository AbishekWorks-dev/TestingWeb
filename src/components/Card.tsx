import React from 'react'

// type Props = {
//     children : React.ReactNode,
//     className : string
// }
interface MyComponentProps {
  children: React.ReactNode;
  className : string
}

const Card = ({ children , className }: MyComponentProps) => {
  return (
    <div className={className}>{children}</div>
  )
}
export default Card;
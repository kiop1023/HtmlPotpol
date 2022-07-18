import React from 'react'
import styled from 'styled-components'

interface Props {
    stateColor: string
    text: string
    textColor?: string
}

export const Color:React.FunctionComponent<Props> = ({stateColor, text , textColor}) => {

  return (

        <Haha>

            <div className='red' style={{backgroundColor:`${stateColor}`}}/>
            <div style={{color:`${textColor}`}}>{text}</div>

         </Haha>

  )
}

export default Color

const Haha = styled.div`
    
    display: flex;
    padding-left: 30px;
    color: #5A607F;
.red{
    
    margin-right: 10px;
    margin-top: 6px;
    width: 10px;
    height: 10px;
    background: red 0% 0% no-repeat padding-box;
    border-radius: 6px;
    opacity: 1;
}
`

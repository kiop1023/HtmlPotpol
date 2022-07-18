import React from 'react'
import styled from 'styled-components'

interface Props {
    stateColor: string
    text: string
    textColor?: string
}

export const Fas:React.FunctionComponent<Props> = ({stateColor, text , textColor}) => {

  return (

        <Haha>

            <div className='red' style={{backgroundColor:`${stateColor}`}}/>
            <div style={{color:`${textColor}`}}>{text}</div>

         </Haha>

  )
}

export default Fas

const Haha = styled.div`
    display: flex;
    color: #5A607F;
.red{

    font-size: 5px;
    margin-top: 15px;
    opacity: 0.7;
}
`

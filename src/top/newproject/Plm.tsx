import React from 'react'
import styled from 'styled-components'

interface Props {
    stateColor: string
    text: string
}

export const Color:React.FunctionComponent<Props> = ({ text}) => {

return (

        <Ha>

            <div className='opp'>  {text}</div>
            </Ha>
) 
}

export default Color

const Ha = styled.div`
    
    display: flex;

.opp{
    font-size: 24px;
    font-weight: 700;
    padding: 15px 0 20px 5px;

}
`

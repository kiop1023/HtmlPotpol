import React,{useState} from "react";
import styled from "styled-components";
import Ekk from "./SideMenu/Ekk.svg";
import loplop from "./SideMenu/loplop.svg";
interface Data{
    stateText?:string
    firstWord: string
    firstText: string
    secondText: string
    fourText: string
    pop:string
    one:string
    lastDate: number
}

export const Pdata:React.FunctionComponent<Data> = ({ firstWord, firstText, secondText ,fourText,pop,lastDate}) =>{
    const [changeValue, setChangeValue] = useState<boolean>(false)
    console.log(changeValue);
    return(
        <Lo  
            
        style={{backgroundColor:
            `${ 
                firstWord === 'P-BAS'? '#54BEEA' :
                firstWord === 'R-BAS'? '#4AA261' :
                firstWord === 'C-BAS'? '#E79F3C' :
                firstWord === 'A-BAS'? '#6963B0' :
                firstWord === 'F-BAS'? '#cc5642' : ''
                }`
            }}
            >
                <div>
            <div 
                className='dkdk' 
                onClick={()=>setChangeValue(!changeValue)}   
                >{firstWord}</div> 
                        
            <div className="alclrp">{firstText}</div>
            <div className="alclrp">{secondText}</div>
                </div>
                
                <div className="dma"  onClick={()=>setChangeValue(!changeValue)}  
                    style={{ 
                        opacity:`${changeValue? '':'0'}` ,
                        overflow:`${changeValue? '':'hidden'}` 
                }}
                >Go  </div>
                                <div className="olo">
                                <div className="akwlakr">
                                <div className="all">
                                    <div className="opl">{fourText}</div>   
                                    <div className="plpl">15,000 대</div>
                                    <div style={{display:'flex'}}>
                                    <div className="gmgk" style={{color:`${lastDate>0? '#3DD598' : '#F0142F'}`}}
                                    >
                                        {Math.abs(lastDate).toFixed(1) + '%'}
                                        <img src={`${lastDate>0? Ekk : loplop}`} /></div>
                                    <div className="rjdml">than last year</div>
                                    </div>
                                </div>

                                <div className="wi">
                                    <div className="qpqp">데이터수집</div>
                                    <div className="dada">{pop}</div>
                                    <div style={{display:'flex'}}
                                    >
                                        <div  className="qpqpp"
                                                            style={{ 
                                                                opacity:`${changeValue? '':'0'}` ,
                                                                overflow:`${changeValue? '':'hidden'}` }}    
                                        >92%</div>
                                        <div className="rjdml"
                                                                style={{ 
                                                                    opacity:`${changeValue? '':'0'}` ,
                                                                    overflow:`${changeValue? '':'hidden'}` }}    
                                        >Accurate rate</div>
                                    </div>
                                    <div style={{gridGap:`${changeValue? '0 50px':'6px 50px'}`}} className="nnnn">
                                    {Array(20).fill('Data Type 01').map((v)=>(
                                        <div style={{ height:`${changeValue? '0':'16px'}` ,overflow:`${changeValue? 'hidden':''}` ,transform:`${changeValue? '' :''}` , transition:'all 0.5s'  }} >
                    {                       v}
                                        </div>
                                    ))}
                                    </div>
                                    </div>
                                </div>

            </div>
        </Lo>
    )
}
const Lo = styled.div`
                                height: 674px;
                                width: 248px;
                                margin: 0 5px 0 5px;
                                border-radius: 8px;
                                display: flex;
                                flex-direction: column;
                                justify-content: space-between;
                                background-color: royalblue;
            .alclrp{
                color: #F5F6FA;
                font-size: 14px;
            padding: 0 0 0 20px;
            }
.dkdk{
    margin-top: 10px;
    color: #FFFFFF;
    font-weight: bold;
    font-size: 30px;
    text-shadow: 0px 3px 6px #00000029;
    opacity: 1;
    padding: 0 0 0 20px;
}
    .all{
        
        margin-top: 20px;
        width: 248px;
        height: 150px;
        background: #FFFFFF ;
box-shadow: 0px 1px 4px #15223214;
border-radius: 6px;
opacity: 1;
    }
    .new{
        font-size: 16px;
        color: #5A607F;
        padding: 20px 103px 10px 20px;
    }
    .eo{
font-size: 28px;
font-weight: bold;
    }
    .wi{
        margin: 10px 0 10px 0;
        width: 248px;
    background: #FFFFFF;
box-shadow: 0px 1px 4px #15223214;
border-radius: 6px;
opacity: 1;
transition: all 1s;
    }
    .opl{
        color: #5A607F;
        font-size: 16px;
        padding: 20px 0 0 20px;
    }
    .plpl{
        color:  #131523;
        font-size: 28px;
        padding: 10px 0 0 20px;
        
        font-weight: bold;
        }
        .qpqpp{
            padding: 10px 0 0 20px;
            font-size: 13px;
            color: #3DD598;  
            transition: all 1s;
        }
        .gmgk{
            padding: 10px 0 0 20px;
            font-size: 16px;
            color: #3DD598;
        }
        .rjdml{
            padding: 10px 0 0 5px;
            font-size: 12px;
            color: #7E84A3;
            transition: all 1s;
        }
        .qpqp{
            padding: 20px 0 0 20px;
            color: #5A607F;
            font-size: 16px;
        }
        .dada{
            font-weight: bold;
            padding: 10px 0 0 20px;
            color: #131523;
            font-size: 28px;
        }
        .nnnn{
            display: grid;
            grid-template-columns: repeat(2, 80px);
            grid-gap: 6px 50px ;
            padding-left: 20px;
            padding-bottom: 8px;
            margin-top: 10px;
            color: #7E84A3;
            font-size: 12px;
        }
            .dma{
                border: 1px ;
                background: #FFFFFF ;
                border: 1px solid #D7DBEC;
                border-radius: 4px;
                opacity: 1;
                margin: 0px 0 50px 50px;
                font-weight: 600;
                font-size:15px;
                color: #5A607F;
                text-align: center;
                width: 56px;
                height: 27px;
            }
`
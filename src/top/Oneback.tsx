    import React from 'react';
    import styled from 'styled-components';
    import Mid from './img/Mid.png';
    import Dd from './img/Dd.png';
    import Left from './img/Left.png'
    import Logowhite from './img/Logowhite.svg';
    import Right from './Right.png';
    import Logoblue from './img/Logoblue.svg';
    import Down from './img/Down.png';

    const Oneback = () => {
        return(
                <div>
                    <Grp>
                        <img src={Mid}></img>
                        
                        <Nma>
                        <div className="mainheader">

                <h1 className="maintext">
                    
                    약관 동의</h1>
                        <div onClick={()=>window.location.href = '/'}>
                <div className="logo"><img src={Logoblue}></img></div>
                        </div>
            </div>
            <div className="small">
                <div className="smallbox"></div>
                <h2 className="smalltext">00약관</h2>
            </div>
            <div className="scroll">
                <div className="scrolltext">약관내용</div>
            </div>
            <div className='ehddml'>

            <div className='scrolldown'></div>

            <div className='ehddmlgksekrn'>
            <input type="checkbox"></input>
                동의합니다
                </div>
            </div>
                    <div className="small1">
                <div className="smallbox"></div>
                <h2 className="smalltext">00약관</h2>
            </div>
            <div className="scroll">
                <div className="scrolltext">약관내용</div>
            </div>
            <div className='ehddml'>

<div className='scrolldown'></div>
<div className='ehddmlgksekrn'>
    <input type="checkbox"></input>
    동의합니다
    </div>
</div>
            
            <button className="next"><h1> <div onClick={()=>window.location.href = '/login'}>다음</div></h1></button>
                        </Nma>
                                            </Grp> 
                </div>
        )
    }

    export default Oneback;

        const Grp = styled.div`
            width: 100%;
            height: 110%;
            display: flex;
        `
        const Nma = styled.div`
        
    position: absolute;
    display: flex;
    width: 1400px;
    height: 950px;
    background-color: white;
    top: 60%;
    left: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0px 5px 5px 0px #000000;
    flex-direction: column;
    padding-left: 50px;
    padding-right: 50px;
        

    .mainheader{
        
        display: flex;
        justify-content: space-between;
    }
    .logo{
        padding-top: 30px;
    }
    
    .small {
        display: flex;
        float: left;
        margin-top: 50px;
        align-items: center;
    }
    .small1{
        display: flex;
        float: left;
        margin-top: 30px;
        align-items: center;
    }
    .smallbox {
        background-color: blue;
        height: 25px;
        width: 25px;
        border-radius: 50%;
        align-items: center;
        justify-items: center;
        position: relative;
        border: none;
        top: 2px;
    }

        .smalltext {
            text-align: center;
            color: rgb(41, 41, 41);
            margin-left: 20px;
            align-content: center;
            justify-content: center;
        }
        
    .scroll {
        width: 1400px;
        height: 300px;
        overflow-y: scroll;
        border: 1px solid gray;
        display: block;
        margin-top: 20px;
    }

    .scrolltext {
        margin-top: 10px;
        margin-left: 10px;
    }
    
.next {
    width: 400px;
    height: 70px;
    border-radius: 5px;
    background-color: blue;
    color: white;
    border: none;
    font-weight: bold;
    align-content: center;
    justify-content: center;
    margin: 100px auto ;

}
.scrolldown {
        display: block;
        margin-left: 90%;
        margin-top: 20px;
    }

    .scrolltextdown {
        margin-top: 10px;
        margin-left: 80px;
    }
    .ehddml{
        display: flex;
    }
    .ehddmlgksekrn{
        padding-left: 10px;
        padding-top: 20px;
    }
    

        `
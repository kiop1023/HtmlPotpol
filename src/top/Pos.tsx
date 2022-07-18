import React,{useState} from 'react';
import styled from 'styled-components';
import Mid from './img/Mid.png';
import Dd from './img/Dd.png';
import Left from './img/Left.png'
import Logowhite from './img/Logowhite.svg';
import Right from './Right.png';
import Logoblue from './img/Logoblue.svg';
import Down from './img/Down.png';

const Pos = () => {
    const [changeValue, setChangeValue] = useState<boolean>(false)

    console.log(changeValue);
    
    return(
        <div>
                <Poss>
            <div>

 <div className='one'>
        <div className='login'>
            <div className='logoba'>

            <img style={{width:'230px' , height:'200px' }} src={Logoblue}
            onClick={()=>window.location.href = '/'}
            />
            </div>
            <form>
                <div>
                {/* {changeValue? 'true' : 'false'} */}
                </div>
                <p >관리자 로그인</p>
                <input placeholder="아이디를 입력해주세요."></input>
                <input placeholder="비밀번호를 입력하세요."></input>
                {/* <p onClick={()=>{setChangeValue(cur => !cur)}}>관리자 로그인</p> */}
                
                <h3>
                <div onClick={()=>window.location.href = '/'}>로그인</div></h3>
            </form>
        </div>
    </div>
    </div>
                </Poss>

            </div>
    )
}

export default Pos;

const Poss = styled.div`
    

.one {
    width: 100%;
    height: 100vh;
    color: #e0e0e0;
    
    background-image: url(${Mid});
    background-size: cover;
    background-position: center;
    display: flex;
}

.login {
    margin: 0 auto;
    align-self: center;
    width: 360px;
    height: 460px;
    background-color: #ffffff;
}
.logoba{
    padding-left: 53px;
}

form>p {
    font-size: 12px;
    color: black;
    font-weight: bold;
    margin: 0 auto;
    text-align: left;
    padding-left: 50px;
    padding-bottom: 10px;
}

form {
    width: inherit;
    font-weight: bold;
    margin: 0 auto;
    text-align: center;
}

form>input {
    width: calc(100% - 120px);
    font-size: 12px;
    padding: 10px;
    margin: 5px 0;
    border: 1px solid #343434;
    border-radius: 5px;
}

form>input::placeholder {
    color: gray;
    padding: 10px 0;
}

form>h3 {
    padding: 4px;
    margin: 5px 50px;
    border: 2px solid blue;
    border-radius: 8px;
    background-color: blue;
    color: white;
}

h3:hover {
    color: white;
}
    `
import React, {useState} from 'react';
import '../css/Login.css';


function Login(props) {
	const [id, setId] = useState('kmrjsals');
	const [pw, setPw] = useState('rjsals1106!');
	// 아이디, 비밀번호 일치하지 않을 시 '일치하지 않음'alert 띄워야 함.
	const idChange=(e)=>{
		setId(e.target.value);
	};
	const pwChange=(e)=>{
		setPw(e.target.value);
	}

	// 유효성 검사
	const dataSubmit=(e)=>{
		e.preventDefault();
		const hasSpace = /\s/g;
		if(hasSpace.test(id)){
			alert('아이디에 공백을 포함할 수 없습니다.');
			return;
		}
	}
	return (
		<div className='loginBox'>
			<form onSubmit={dataSubmit}>
				<legend>로그인</legend>
				{/* 아이디 적는 곳 */}
				<p>
					<input type='text' 
					name='id' 
					id='id' 
					placeholder='아이디를 입력해주세요' required
					minLength={8}
					maxLength={20}
					onChange={idChange}
					// value={formData.id}
					/>
				</p>
				{/* 비밀번호 적는 곳 */}
				<p>
					<input type='password'
					name='password' 
					id='password' 
					placeholder='비밀번호를 입력해주세요' required
					// onChange={pwChange}
					// value={formData.pw}
					/>
				</p>
				<p className="findMy">
					{/* a태그 대신 link 들어가야함 */}
					<span>아이디 찾기</span>
					<span>비밀번호 찾기</span>
				</p>
				<p>
				<button type='submit' class="login_btn">로그인</button>
				</p>
				<p>
				<button class="register_btn">회원가입</button>	
				</p>
			</form>

			<p>출력</p>
			<p>아이디{id} </p>
			<p>비밀번호{pw}</p>

		</div>
	);
}

export default Login;
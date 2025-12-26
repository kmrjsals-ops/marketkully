import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faMagnifyingGlass} from '@fortawesome/free-solid-svg-icons';
import {faLocationDot} from '@fortawesome/free-solid-svg-icons';
import {faHeart} from '@fortawesome/free-solid-svg-icons';
import {faCartShopping} from '@fortawesome/free-solid-svg-icons';
import {faBars} from '@fortawesome/free-solid-svg-icons';
import {categories} from '../Data';

function Header(props) {

	//메뉴 보일지 말지 결정하는 상태
	const [isMenuVisible, setIsMenuVisible] = useState(false);
	return (
		// 헤더 그리드 width 1050px
		<div className='header'>
			<p>
				<span>회원가입</span>
				<Link to='/login'>
				<span>로그인</span>
				</Link>
				<span>고객센터</span></p>

			{/* 마켓|뷰티 / 검색박스 / 위치,찜,장바구니 */}
			<div className='h_inner'>
				{/* 로고, 마켓|뷰티 */}
				<div className='logo'>
					<Link to="kmrjsals-ops/kdt20250814.git">
						<h1><img src={`${process.env.PUBLIC_URL}/images/logo.svg`} alt="banner" /></h1>
					</Link>
						<p><span>마켓컬리</span><span>뷰티컬리</span></p>
				</div>
				{/* 검색박스 */}
				<div className='searchBox'>
					<div className='search'>
					<input type='search' placeholder='검색어를 입력해주세요'/>
					<FontAwesomeIcon icon={faMagnifyingGlass} className='searchIcon'/>
					</div>
				</div>
				<div>
					<FontAwesomeIcon icon={faLocationDot} className='h_icon'/>
					<FontAwesomeIcon icon={faHeart} className='h_icon'/>
					<FontAwesomeIcon icon={faCartShopping} className='h_icon'/>
				</div>
			</div>
			{/* 헤더 네비게이션 영역 */}
			<nav className='naviGation'>
				{/* 카테고리 */}
				<div className='cateGory'
				onMouseEnter={()=> setIsMenuVisible(true)}
				onMouseLeave={()=> setIsMenuVisible(false)}>
					<FontAwesomeIcon icon={faBars} className='toggle'/>
					<span >카테고리</span>
				{/* 메뉴가 true일 때만 보여주는 드롭다운 박스 */}
				{isMenuVisible && (
					<div className="category-dropdown">
						<ul className="main-list">
							{categories.map((item)=>(
								<li key={item.id}>{item.name}</li>
							))}
						</ul>
					</div>
				)}
				</div>
				{/* 리스트 ul */}
				<div className="theme">
					<ul>
						<li>
							<Link to='/map'>신상품</Link>
						</li>
						<li><Link>베스트</Link></li>
						<li><Link>알뜰쇼핑</Link></li>
						<li><Link>특가/혜택</Link></li>
					</ul>
				</div>
				<div>
				{/* 샛별하루 배송안내 */}
				<Link to="/login" className="deliver">
				<p><span>샛별&middot;하루</span> 배송안내</p>
				</Link>
				</div>
			</nav>
		</div>
	);
}

export default Header;
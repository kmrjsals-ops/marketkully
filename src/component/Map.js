import React, {useState} from 'react';
import '../css/map.css'
import {Link} from 'react-router-dom';
import dummy2 from '../data/p_detail.json';


function Map(props) {

	const [selected, setSelected] = useState(0);


	return (
		<section className="map">
			<h2>신상품</h2>
			<div className="mapDetail">
				<ul>
					<li>
						<Link>
							인기신상랭킹
						</Link>
					</li>
					<li>
						<Link>
							제철신선
						</Link>
					</li>
					<li>
						<Link>
							입점특가
						</Link>
					</li>
					<li>
						<Link>
							요즘간식
						</Link>
					</li>
					<li>
						<Link>
							간편한끼
						</Link>
					</li>
					<li>
						<Link>
							주방리빙
						</Link>
					</li>
					<li>
						<Link>
							뷰티
						</Link>
					</li>
					<li>
						<Link>
							패션잡화
						</Link>
					</li>
				</ul>
			</div>
			<div className='container'>
			{/* 좌측 aside 영역 */}
			<div className='filter'>
			{/* 필터 */}
				<div>
					<div className='f_title'>
						<p>필터</p>
						<span>초기화</span>
					</div>
					<ul>
						<li>Kurly only</li>
						<li>감사대전</li>
					</ul>
				</div>
				{/* 카테고리 */}
				<div>
					<p>카테고리</p>
					<ul>
						<li>스킨케어&middot;케어&middot;메이크업</li>
						<li>면&middot;양념&middot;오일</li>
						<li>2025 감사대전</li>
						<li>헤어&middot;바디&middot;구강</li>
						<li>유아동</li>
					</ul>
				</div>
			</div>
			{/* 중앙 그리드 영역 */}
			<div>
				<div>
					<span>총 000건</span>
					<div>
					<span>추천순</span>
					<span>신상품순</span>
					<span>판매량순</span>
					<span>혜택순</span>
					<span>낮은 가격순</span>
					<span>높은 가격순</span>
					</div>
				</div>
				<ul className='product'>
					{dummy2.p_detail.map(p_detail=>(
					<li key={p_detail.id}>
						<Link to='/' title='상품상세'>
							<img src={`${process.env.PUBLIC_URL}${p_detail.img}`} alt='상품사진'/>
							<p>담기</p>
							<div className='explain'>
								<p>샛별배송</p>
								<p className='p_title2'>{p_detail.title}</p>
								<p className='p_text'>{p_detail.text}</p>
								<span className='p_nego'>{p_detail.discount}</span>
								<span className='p_price'>{p_detail.price.toLocaleString()}원</span>
							</div>
						</Link>
					</li>
					))}
					
				</ul>
			</div>
			</div>
		</section>
	);
}

export default Map;
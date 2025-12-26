import React from 'react';
import { SwiperSlide, Swiper } from 'swiper/react';
import 'swiper/css';
import {Pagination, Navigation, Scrollbar, Autoplay} from 'swiper/modules';
import '../css/Main.css';
import dummy from '../data/product.json';
import {Link} from 'react-router-dom'


function Main(props) {
	return (
		<>
		<section className='mainSwiper'>
			<Swiper
			modules={[Navigation,Pagination,Scrollbar,Autoplay]}
			spaceBetween={0}
			slidesPerView={1}

			autoplay={{delay:3000}}
			pagination={{clickable:true}}
			scrollbar={{draggable:true}}
			className="mslide">
				<SwiperSlide>
					<img src={`${process.env.PUBLIC_URL}/images/banner1.jpg`} alt="banner"/>
				</SwiperSlide>
				<SwiperSlide>
					<img src={`${process.env.PUBLIC_URL}/images/banner2.jpg`} alt="banner"/>
				</SwiperSlide>
				<SwiperSlide>
					<img src={`${process.env.PUBLIC_URL}/images/banner3.jpg`} alt="banner"/>
				</SwiperSlide>
				<SwiperSlide>
					<img src={`${process.env.PUBLIC_URL}/images/banner4.jpg`} alt="banner"/>
				</SwiperSlide>
			</Swiper>
		</section>

		<section className="cont1">
		<h3>인기 급상승! 연말 필수~56%</h3>
		<span>연말 모임 미식 메뉴부터 선물까지</span>
		<ul>
			{dummy.products.map(product=>(
				<li key={product.id}>
				<Link to='/' title='상품상세'>
				<img src={`${process.env.PUBLIC_URL}${product.img}`} alt='상품이미지' />
				<p>담기</p>
				<div>
				<p><span className='p_title'>
						{product.title}
						</span>
				</p>
				<p>
					<span className='p_nego'>{product.discount}</span>
					<span className='p_price'>{product.price.toLocaleString()}원</span>
					</p>
				</div>
				</Link>
			</li>
			))}
			
		</ul>
		</section>
		<section className="cont1">
		<h3>지금 가장 많이 담는 특가</h3>
		<span>꼭 담아야 할 추천 특가템 최대 60%OFF</span>
		<ul>
			{dummy.products2.map(product=>(
				<li key={product.id}>
				<Link to='/' title='상품상세'>
				<img src={`${process.env.PUBLIC_URL}${product.img}`} alt='상품이미지' />
				<p>담기</p>
				<div>
				<p><span className='p_title'>
						{product.title}
						</span>
				</p>
				<p>
					<span className='p_nego'>{product.discount}</span>
					<span className='p_price'>{product.price.toLocaleString()}원</span>
					</p>
				</div>
				</Link>
			</li>
			))}
			
		</ul>
		</section>
		<section className="cont1">
		<h3>2025 리빙 어워즈 특가</h3>
		<span>단 9일만! 최대 89% 할인</span>
		<ul>
			{dummy.products3.map(product=>(
				<li key={product.id}>
				<Link to='/' title='상품상세'>
				<img src={`${process.env.PUBLIC_URL}${product.img}`} alt='상품이미지' />
				<p>담기</p>
				<div>
				<p><span className='p_title'>
						{product.title}
						</span>
				</p>
				<p>
					<span className='p_nego'>{product.discount}</span>
					<span className='p_price'>{product.price.toLocaleString()}원</span>
					</p>
				</div>
				</Link>
			</li>
			))}
			
		</ul>
		</section>
		</>
	);
}

export default Main;
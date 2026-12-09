'use client';

import { useEffect, useRef, useState } from 'react';

const A = '/assets/';
const exhibits = [
  { title: 'Trống đồng', era: 'THẾ KỶ VII – I TCN', image: 'b8c95.png', quote: '“Đặt tay lên ngực trống đồng\nĐể nghe vọng tiếng Lạc Hồng nghìn năm”', credit: 'Trích thơ Nguyễn Trường Thọ', note: 'Mặt trống khắc hình ngôi sao nhiều cánh và chim Lạc — dấu ấn của nền văn minh lúa nước và khát vọng vươn cao của người Việt cổ.' },
  { title: 'Hai Bà Trưng', era: 'NĂM 40 – 43 SCN', image: 'f5d36.png', quote: '“Một xin rửa sạch nước thù,\nHai xin dựng lại nghiệp xưa họ Hùng,\nBa kẻo oan ức lòng chồng,\nBốn xin vẻn vẹn sở công lênh này”', credit: 'Trích lời Trưng Trắc', note: 'Hai Bà Trưng dựng cờ khởi nghĩa, để lại dấu ấn về ý chí giành lại giang sơn.' },
  { title: 'Thăng Long', era: 'NĂM 1010 – Thời Vua Lý Thái Tổ', image: '3644f.png', quote: '“Thăng Long, Hà Nội đô thành\nNước non ai vẽ nên tranh họa đồ\nCố đô rồi lại tân đô\nNghìn năm văn vật bây giờ vẫn đây”', credit: 'Ca dao, ngạn ngữ', note: 'Gặp lại Thăng Long, nơi lưu giữ những lớp ký ức của kinh đô Đại Việt.' },
  { title: 'Dấu ấn Tây Sơn', era: 'THẾ KỶ XVIII – Phong trào Tây Sơn', image: '5ace1.png', quote: '“Đánh cho lịch sử muôn đời biết nước Nam anh hùng là có chủ.”', credit: 'Trích lời vua Quang Trung', note: 'Một khung hình về tinh thần gìn giữ phong tục tổ tiên và bảo vệ độc lập dân tộc.' },
  { title: 'Hoàng thành Huế', era: 'NĂM 1802 – 1884', image: 'd1cba.png', quote: 'Hoàng thành Huế', credit: 'Dấu ấn triều Nguyễn', note: 'Kiến trúc cung đình lưu giữ ký ức về kinh đô Huế qua nhiều thế hệ.' },
  { title: 'Cách mạng tháng Tám', era: 'NĂM 1884 – 1945', image: '85d10.png', quote: 'Thời kỳ Pháp thuộc và phong trào giải phóng dân tộc', credit: 'Ký ức lịch sử Việt Nam', note: 'Những hình ảnh của một thời đấu tranh giành độc lập, được lưu lại để thế hệ hôm nay gặp lại.' },
  { title: 'Ngày thống nhất', era: 'NĂM 1954 – 1975', image: '57c75.png', quote: 'Kháng chiến chống Mỹ và thống nhất đất nước', credit: 'Ký ức lịch sử Việt Nam', note: 'Trân trọng hòa bình, ghi nhớ những người đã góp phần tạo nên ngày hôm nay.' },
  { title: 'Người gìn giữ ngày mai', era: 'THỜI NAY – Đổi Mới và Hội nhập', image: '553c0.png', quote: 'Vòng tròn thời gian khép lại: người chứng kiến hôm nay chính là người gìn giữ ngày mai.', credit: '“Khi nói lời tạm biệt lại chính là lời gặp lại”', note: 'Mang những ký ức vừa gặp vào hiện tại. Hành trình tiếp nối qua chính góc nhìn của bạn.' },
];
const storageKey = 'bye-bye-museum:photos:v1';

export default function Museum() {
  const [view, setView] = useState<'home' | 'journey' | 'gallery'>('home');
  const [current, setCurrent] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [flash, setFlash] = useState(false);
  const [status, setStatus] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    try { const data: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (Array.isArray(data)) setSaved([...new Set(data.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < exhibits.length))]); } catch { /* Storage is optional. */ }
    setReady(true);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* Keep the journey usable without storage. */ } }, [saved, ready]);
  useEffect(() => { heading.current?.focus(); window.scrollTo(0, 0); }, [view]);
  function capture() {
    if (!ready || saved.includes(current)) return;
    setSaved(previous => [...previous, current]); setFlash(true); setStatus(`Đã lưu trữ: ${exhibits[current].title}`);
    timer.current = setTimeout(() => setFlash(false), 240);
  }
  const exhibit = exhibits[current];
  return <main>
    <a className="skip-link" href="#content">Đi đến nội dung</a>
    {view === 'home' ? <>
      <section className="hero" id="content" aria-labelledby="museum-title">
        <img className="hero-frame" src={A + 'd7c6b.png'} alt="" />
        <p className="tagline">Chạm vào “lăng kính thời gian” khám phá ý nghĩa của lời “tạm biệt”</p>
        <h1 id="museum-title">BẢO TÀNG</h1>
        <img className="logo" src={A + 'b6763.png'} alt="88 — Bye Bye Museum" />
        <blockquote className="poem">“Gói ghém nghìn dặm vào ống kính<br />Hồn thiêng lưu giữ với đất trời<br />Rong chơi xuôi ngược trăm năm Việt<br />Gấm vóc non sông hóa rạng ngời”</blockquote>
        <img className="camera" src={A + '3a3e1.png'} alt="Máy ảnh cổ điển" />
        <button className="enter" onClick={() => setView('journey')}>VÀO HÀNH TRÌNH</button>
        <div className="hero-footer"><span>BYE BYE MUSEUM 2026</span><span>SẮT SON LỊCH SỬ – TỰ HÀO VĂN HOÁ 2026</span></div>
      </section>
      <section className="inspiration" aria-labelledby="inspiration-title">
        <img className="inspiration-bg" src={A + 'bbaf7.png'} alt="" />
        <div className="story"><p>Mượn hình ảnh và âm thanh của số 88 trong tiếng Trung, 88 phiên âm: (bàibai) và mượn phiên âm từ tiếng Anh: bye-bye. Tất cả đều mang ý nghĩa: tạm biệt.</p><p>Tạm biệt, thông thường, được hiểu là kết thúc.</p><p>Tham quan bảo tàng 88 “tạm biệt” giúp ta trả lời ý nghĩa “gặp lại”.</p><p>Gặp lại chính mình. Gặp lại chúng ta. Gặp lại tổ tiên. Gặp lại dân tộc. Gặp lại đất nước vinh hoa qua năm tháng lịch sử hào hùng.</p><p>Bảo tàng 88 – nằm ngang để thấy – ngàn năm. Ngàn năm yêu thương. Ngàn năm sinh trưởng. Ngàn năm gìn giữ bản sắc.</p><p>Bảo tàng 88 – không gian lưu trữ ký ức, di sản quý báu. 8 khung ảnh – 8 dấu ấn lịch sử và văn hoá biểu trưng của đất Việt.</p></div>
        <h2 id="inspiration-title">Cảm hứng chủ đạo</h2>
        <img className="temple" src={A + 'f730a.png'} alt="Kiến trúc cung đình Việt Nam" />
        <img className="pavilion" src={A + '111cb.png'} alt="Khuê Văn Các" />
        <img className="vietnam" src={A + 'b06a4.png'} alt="Bản đồ Việt Nam" />
        <img className="dragon dragon-left" src={A + '32f7e.png'} alt="" /><img className="dragon dragon-right" src={A + 'f0712.png'} alt="" />
      </section>
    </> : <div className="experience" id="content">
      <nav className="toolbar" aria-label="Điều hướng bảo tàng"><button onClick={() => setView('home')}>← Bảo tàng 88</button><span aria-live="polite">{saved.length} / 8 ký ức đã lưu</span><button onClick={() => setView(view === 'gallery' ? 'journey' : 'gallery')}>{view === 'gallery' ? 'Tiếp tục hành trình' : 'Phòng triển lãm'}</button></nav>
      {view === 'journey' ? <>
        <h1 ref={heading} tabIndex={-1} className="screen-title">Lăng kính thời gian</h1>
        <nav className="filmstrip" aria-label="Chọn khung ảnh">{exhibits.map((item, i) => <button key={item.image} aria-current={current === i ? 'step' : undefined} onClick={() => { setCurrent(i); setStatus(''); }} aria-label={`${i + 1}. ${item.title}${saved.includes(i) ? ' — đã lưu' : ''}`}><span>{String(i + 1).padStart(2, '0')}</span><span>{item.title}</span>{saved.includes(i) && <span aria-hidden="true">✓</span>}</button>)}</nav>
        <article className={`viewfinder ${flash ? 'flash' : ''}`} aria-label={exhibit.title}>
          <img className="viewfinder-frame" src={A + '53a04.png'} alt="" />
          <h2 className="era">{exhibit.era}</h2>
          <img className={`artifact artifact-${current}`} src={A + exhibit.image} alt={exhibit.title} />
          <blockquote className="exhibit-quote">{exhibit.quote}</blockquote><p className="credit">{exhibit.credit}</p>
          {saved.includes(current) && <span className="saved-badge">✓ ĐÃ LƯU TRỮ</span>}
        </article>
        <div className="capture-controls"><button disabled={current === 0} onClick={() => setCurrent(current - 1)}>← Trước</button><button className="capture" disabled={!ready || saved.includes(current)} onClick={capture}>{saved.includes(current) ? '✓ Đã lưu ảnh' : 'Chụp & lưu ký ức'}</button><button onClick={() => current === 7 ? setView('gallery') : setCurrent(current + 1)}>{current === 7 ? 'Xem triển lãm →' : 'Tiếp theo →'}</button></div>
        <details className="message" key={current}><summary>LỜI NHẮN GỬI CỦA TỪNG KHUNG ẢNH<img src={A + '90a08.svg'} alt="" /></summary><p>{exhibit.note}</p></details>
      </> : <section className="gallery"><p className="eyebrow">PHÒNG TRIỂN LÃM KÝ ỨC</p><h1 ref={heading} tabIndex={-1}>{saved.length === 8 ? 'Tạm biệt, để gặp lại.' : 'Những khoảnh khắc bạn giữ lại.'}</h1><p>{saved.length === 0 ? 'Bạn chưa lưu khung ảnh nào. Trở lại hành trình và chụp ký ức đầu tiên.' : `${saved.length} khung ảnh đã được lưu trên trình duyệt này. Mỗi khung ảnh là một lời gặp lại.`}</p><div className="gallery-grid">{exhibits.map((item, i) => <button className={saved.includes(i) ? 'photo collected' : 'photo'} key={item.image} onClick={() => { setCurrent(i); setView('journey'); }}>{saved.includes(i) ? <img src={A + item.image} alt={item.title} /> : <span className="empty-photo">{String(i + 1).padStart(2, '0')}</span>}<span>{item.title}</span><small>{saved.includes(i) ? '✓ Đã lưu trữ' : 'Khám phá khung ảnh →'}</small></button>)}</div><button className="capture" onClick={() => setView('journey')}>Trở lại hành trình</button></section>}
    </div>}
    <p className="sr-only" role="status">{status}</p>
  </main>;
}

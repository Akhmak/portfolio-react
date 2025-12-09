import React from 'react';
import { HashRouter, Routes, Route, NavLink, useParams, Link } from 'react-router-dom';
import { work_data } from './data';
import './App.css';

// 1. Компонент Шапки (Навигация)
const Header = () => {
    return (
        <header className="header container">
            <nav className="nav">
                <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
                <NavLink to="/works" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Works</NavLink>
                <a href="#" className="nav-link">Blog</a>
                <a href="#" className="nav-link">Contact</a>
            </nav>
        </header>
    );
};

// 2. Компонент Футера
const Footer = () => {
    return (
        <footer className="footer container">
            <div className="socials">
                <i className="fb-icon">f</i> {/* Здесь можно подключить FontAwesome */}
                <i className="insta-icon">in</i>
                <i className="tw-icon">tw</i>
                <i className="li-icon">Ln</i>
            </div>
            <p>Copyright ©2020 All rights reserved</p>
        </footer>
    );
};

// 3. Главная страница (Home)
const Home = () => {
    // Берем первые 2 работы для примера в секции Featured
    const recentWorks = work_data.slice(0, 2);

    return (
        <div className="page-content">
            <section className="hero container">
                <div className="hero-text">
                    <h1>Hi, I am John,<br />Creative Technologist</h1>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                    <button className="btn-primary">Download Resume</button>
                </div>
                <div className="hero-img">
                    <img src="https://i.pravatar.cc/300?img=12" alt="Avatar" />
                </div>
            </section>

            <section className="recent-posts-section">
                <div className="container">
                    <div className="section-header">
                        <h3>Recent posts</h3>
                        <a href="#">View all</a>
                    </div>
                    <div className="posts-grid">
                        <div className="post-card">
                            <h4>Making a design system from scratch</h4>
                            <div className="post-meta">12 Feb 2020 | Design, Pattern</div>
                            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                        </div>
                        <div className="post-card">
                            <h4>Creating pixel perfect icons in Figma</h4>
                            <div className="post-meta">12 Feb 2020 | Figma, Icon Design</div>
                            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="featured-works container">
                <h3>Featured works</h3>
                <div className="works-list">
                    {recentWorks.map(work => <WorkItem key={work.id} work={work} />)}
                </div>
            </section>
        </div>
    );
};

// 4. Компонент одной карточки работы (для списка)
const WorkItem = ({ work }) => {
    return (
        <div className="work-item">
            <img src={work.main_img} alt={work.title} className="work-thumb" />
            <div className="work-info">
                <h2>
                    <Link to={`/works/${work.id}`}>{work.title}</Link>
                </h2>
                <div className="work-badges">
                    <span className="year-badge">{work.year}</span>
                    <span className="category-text">{work.tags[0]}</span>
                </div>
                <p>{work.text}</p>
            </div>
        </div>
    );
};

// 5. Страница списка работ (Works)
const Works = () => {
    return (
        <div className="container page-content">
            <h1 className="page-title">Work</h1>
            <div className="works-list">
                {work_data.map(work => (
                    <WorkItem key={work.id} work={work} />
                ))}
            </div>
        </div>
    );
};

// 6. Детальная страница работы (WorkDetail)
const WorkDetail = () => {
    const { id } = useParams();
    // Ищем работу по ID. params возвращает строку, поэтому преобразуем в число
    const work = work_data.find(item => item.id === parseInt(id));

    if (!work) return <div className="container">Work not found</div>;

    // Функция для рендеринга динамического контента из массива
    const renderContent = (contentArray) => {
        return contentArray.map((block, index) => {
            const [type, value] = block;
            switch(type) {
                case 'h1': return <h2 key={index} className="detail-h1">{value}</h2>;
                case 'h2': return <h3 key={index} className="detail-h2">{value}</h3>;
                case 'img': return <img key={index} src={value} alt="Content" className="detail-img"/>;
                case 'text': return <p key={index} className="detail-text">{value}</p>;
                default: return null;
            }
        });
    };

    return (
        <div className="container work-detail-page">
            <h1 className="detail-title">{work.full_title}</h1>

            <div className="detail-meta">
                <span className="year-badge-red">{work.year}</span>
                <span className="detail-tags">{work.tags.join(', ')}</span>
            </div>

            <p className="detail-intro">{work.text}</p>

            <img src={work.main_img} alt={work.title} className="detail-main-img" />

            <div className="detail-content">
                {renderContent(work.content)}
            </div>
        </div>
    );
};

// Основной компонент App с настройкой роутинга
function App() {
    return (
        <HashRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/works" element={<Works />} />
                <Route path="/works/:id" element={<WorkDetail />} />
            </Routes>
            <Footer />
        </HashRouter>
    );
}

export default App;

import { Link } from 'react-router-dom';

function Home() {

    return (
        <div className="home">

            <section className="home-banner">

                <h1>Women Support and Awareness Portal</h1>

                <p>
                    Empowering women with information about their
                    rights, government schemes, helplines and
                    support organizations.
                </p>

                <Link to="/resources">
                    <button>Explore Resources</button>
                </Link>

            </section>

            <section className="home-content">

                <h2>Explore Our Resources</h2>

                <p>
                    Find useful information and support through
                    the following categories.
                </p>

                <div className="category-container">

                    <div className="category-card">
                        <h3>Women's Rights</h3>
                        <p>
                            Learn about women's legal rights,
                            equality and protection.
                        </p>
                        <Link to="/resources">View Resources</Link>
                    </div>

                    <div className="category-card">
                        <h3>Government Schemes</h3>
                        <p>
                            Discover government schemes and
                            benefits available for women.
                        </p>
                        <Link to="/resources">View Resources</Link>
                    </div>

                    <div className="category-card">
                        <h3>Helplines</h3>
                        <p>
                            Find important helpline numbers
                            for assistance and emergency support.
                        </p>
                        <Link to="/resources">View Resources</Link>
                    </div>

                    <div className="category-card">
                        <h3>Support Organizations</h3>
                        <p>
                            Explore organizations that provide
                            guidance and support for women.
                        </p>
                        <Link to="/resources">View Resources</Link>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;

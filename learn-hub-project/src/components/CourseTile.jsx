import BannerImage from "../images/Banner.svg";

export function Navbar() {
  return (
    <nav className="navbar catalog-nav" aria-label="Main navigation">
      <div className="navbar-brand">
        <div className="navbar-item brand">
          <span className="brand-icon">🎓</span> LearnHub
        </div>
      </div>
      <div className="navbar-menu is-active">
        <div className="navbar-end">
          <span className="navbar-item">Home</span>
          <span className="navbar-item selected">Courses</span>
          <span className="navbar-item">About</span>
        </div>
      </div>
    </nav>
  );
}

export function Banner() {
  return (
    <section className="hero catalog-hero">
      <div className="hero-body">
        <div className="columns is-vcentered">
          <div className="column">
            <h1 className="title">Find your next skill</h1>
            <p className="subtitle">
              Explore beginner-friendly courses built for real understanding.
            </p>
          </div>
          <div className="column is-narrow">
            <img
              className="banner-image"
              src={BannerImage}
              alt="Open book and plant"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CourseTile({ title, instructor, image }) {
  return (
    <article className="column is-half">
      <div className="box course-tile">
        <div className="media is-align-items-center">
          <div className="media-left">
            <figure className="image course-image">
              <img src={image} alt={title} />
            </figure>
          </div>
          <div className="media-content">
            <h2 className="title is-5 mb-2">{title}</h2>
            <p>instructor: {instructor}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

import logo from '../../src/assets/imges/avataaars.svg'
import './home.css'

export default function Home() {
  return (
    <main>
      <section className="portfolio-section d-flex align-items-center justify-content-center">
        <div className="container text-center py-5">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="portfolio-image-wrapper mb-4">
                <img src={logo} alt="avataaars" className="img-fluid rounded  mx-auto d-block portfolio-image w-25" />
              </div>

              <h1 className="display-6 fw-bold text-white text-uppercase">start Framework</h1>
                    <div className="decorative mx-auto mb-3" aria-hidden="true">
                <span className="line"></span>
                <i className="bi bi-star-fill mx-3 decorative-star"></i>
                <span className="line"></span>
              </div>
              <p className="lead text-white small">Graphic Artist - Web Designer - Illustrator</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

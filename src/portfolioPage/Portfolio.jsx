import { useState } from 'react'
import x from '../assets/imges/poert1.png'
import y from '../assets/imges/port2.png'
import z from '../assets/imges/port3.png'
import './portfolio.css'
export default function Portfolio() {
  const [isOpen, setIsOpen] = useState(null);  

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("overlay")) {
      setIsOpen(null);
    }
  };
  
  return (
<>
<section>
    {isOpen && (
        <div className="overlay" onClick={handleOverlayClick}>
          <img className="overlay-img" src={isOpen}  />
        </div>
      )}
  <div className="container py-5">
    <div className="row justify-content-center mb-3">
            <div className="col-md-8 text-center">
              <h1 className="display-6 fw-bold mb-3 text-uppercase">
                portfolio component
              </h1>

              <div className="decorative mx-auto " aria-hidden="true">
                <span className="line"></span>
                <i className="bi bi-star-fill mx-3 decorative-star"></i>
                <span className="line"></span>
              </div>
            </div>
          </div>
    <div className="row g-5">
      <div className="col-sm-12 col-md-6 col-lg-4">
         <div className="card-wrapper position-relative" onClick={() => setIsOpen(x)}>
      <img src={x} alt="Card Image" className="card-image w-100 rounded" />
      <div className="card-overlay">
        <i className="bi bi-plus-lg"></i>
      </div>
    </div>
      </div>
            <div className="col-sm-12 col-md-6 col-lg-4">
         <div className="card-wrapper position-relative" onClick={() => setIsOpen(y)}>
      <img src={y} alt="Card Image" className="card-image w-100 rounded" />
      <div className="card-overlay">
        <i className="bi bi-plus-lg"></i>
      </div>
    </div>
      </div>
            <div className="col-sm-12 col-md-6 col-lg-4">
         <div className="card-wrapper position-relative" onClick={() => setIsOpen(z)}>
      <img src={z} alt="Card Image" className="card-image w-100 rounded" />
      <div className="card-overlay">
        <i className="bi bi-plus-lg"></i>
      </div>
    </div>
      </div>
            <div className="col-sm-12 col-md-6 col-lg-4">
         <div className="card-wrapper position-relative" onClick={() => setIsOpen(x)}>
      <img src={x} alt="Card Image" className="card-image w-100 rounded" />
      <div className="card-overlay">
        <i className="bi bi-plus-lg"></i>
      </div>
    </div>
      </div>
            <div className="col-sm-12 col-md-6 col-lg-4">
         <div className="card-wrapper position-relative" onClick={() => setIsOpen(y)}>
      <img src={y} alt="Card Image" className="card-image w-100 rounded" />
      <div className="card-overlay">
        <i className="bi bi-plus-lg"></i>
      </div>
    </div>
      </div>
            <div className="col-sm-12 col-md-6 col-lg-4">
         <div className="card-wrapper position-relative" onClick={() => setIsOpen(z)}>
      <img src={z} alt="Card Image" className="card-image w-100 rounded" />
      <div className="card-overlay">
        <i className="bi bi-plus-lg"></i>
      </div>
    </div>
      </div>
    </div>
  </div>

</section>

</>
  )
}

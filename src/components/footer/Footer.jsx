import React from 'react'
import './footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="footer-top text-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-md-4 mb-4 mb-md-0 text-center">
              <h6 className="text-uppercase h3">Location</h6>
              <p className="mb-0">2215 John Daniel Drive</p><br/>
              <p className="mb-0">Clark, MO 65243</p>
            </div>

            <div className="col-md-4 mb-4 mb-md-0 text-center">
              <h6 className="text-uppercase h3">Around The Web</h6>
              <div className="mt-3 d-flex justify-content-center align-items-center">
                <a href="https://facebook.com" target='_blanck' className="btn btn-outline-light btn-social rounded-circle me-2" aria-label="Facebook">
                  <i className="bi bi-facebook" aria-hidden="true"></i>
                </a>
                <a href="https://twitter.com" target='_blanck' className="btn btn-outline-light btn-social rounded-circle me-2" aria-label="Twitter">
                  <i className="bi bi-twitter" aria-hidden="true"></i>
                </a>
                <a href="https://linkedin.com" target='_blanck' className="btn btn-outline-light btn-social rounded-circle me-2" aria-label="LinkedIn">
                  <i className="bi bi-linkedin" aria-hidden="true"></i>
                </a>
                <a href="https://github.com" target='_blanck' className="btn btn-outline-light btn-social rounded-circle" aria-label="GitHub">
                  <i className="bi bi-github" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            <div className="col-md-4 text-lg-end text-center">
              <h6 className="text-uppercase h3">About Freelancer</h6>
              <p className="mb-0">Freelance is a free-to-use, licensed Bootstrap theme created by Route.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom text-center text-white py-3">
        <div className="container">
          <small>Copyright © Your Website 2021</small>
        </div>
      </div>
    </footer>
  )
}

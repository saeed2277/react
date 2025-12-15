import "./contact.css";

export default function Contact() {
  return (
    <main>
      <section className="contact-section py-5">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-md-8 text-center">
              <h1 className="display-6 fw-bold  mb-4 text-uppercase">
                conatct section
              </h1>

              <div className="decorative mx-auto mb-5" aria-hidden="true">
                <span className="line"></span>
                <i className="bi bi-star-fill mx-3 decorative-star"></i>
                <span className="line"></span>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-md-8">
              <form className="contact-form">
                <div className="mb-4 input-group-wrapper">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Username"
                    name="username"
                  />
                </div>

                <div className="mb-4 input-group-wrapper">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Age"
                    name="userage"
                  />
                </div>

                <div className="mb-4 input-group-wrapper">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    name="useremail"
                  />
                </div>

                <div className="mb-4 input-group-wrapper">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    name="userpassword"
                  />
                </div>

                <button type="submit" className="btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

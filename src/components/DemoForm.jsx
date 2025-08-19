function DemoForm() {
  return (
    <section className="section alternate">
      <h2>Book a free 30-minute product demo</h2>
      <p>Experience a personalized product demo and get all your questions answered by our experts</p>
      <div className="image-placeholder">G2OrangeLogo-icon</div>
      <p>4.8/ 5 8840 reviews</p>
      <p>We respect your data. By submitting this form, you agree that we will contact you in relation to our products and services, in accordance with our privacy policy.</p>
      <p>Contractor or employee? Sign up here instead.</p>
      {/* Form would go here, but since no backend, placeholder */}
      <form>
        <input type="text" placeholder="Your name" />
        <input type="email" placeholder="Your email" />
        <button type="submit" className="cta-button">Submit</button>
      </form>
    </section>
  );
}

export default DemoForm;
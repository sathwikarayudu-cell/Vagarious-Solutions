function Services() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Web Designing and Development</h2>

      <p style={{ textAlign: 'justify' }}>
        At Vagarious Solutions Pvt.Ltd we strongly believe that web design should pay great dividends for itself.
        We at Vagarious don't just design websites that look great, but they also deliver significant benefits for your business.
        If your website is no longer converting, or if you are new and want to have an online presence then we can help.
      </p>

      {/* Image with text overlay */}
      <div style={{ position: 'relative', display: 'inline-block', width: '50%' }}>
        <img 
          src="img2.jpg" 
          alt="Web design preview" 
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          padding: '10px 20px',
          borderRadius: '8px',
          fontSize: '1.2em'
        }}>
          Web Design Preview
        </div>
      </div>

      <p style={{ textAlign: 'justify' }}>
        Our web design process is focused on working towards your commercial objectives,
        to ensure you achieve the highest levels of ROI. Whether it’s a web design refresh or creating, designing and developing a whole new website, 
        our team of award-winning web designers have all the necessary web design expertise required to achieve your goals.
        We make the web design process easy. We see ourselves very much as your web design partner not just some outside digital company.
        We work closely with our clients and take a very collaborative approach to ensure your business identity shines through — 
        we believe this is an essential part of designing a successful website.
        That’s why we at Vagarious are committed to providing websites that are as engaging as they are eye-catching.
      </p>

      <h2>Android & iOS Mobile Application Development</h2>
      <img src="./and-ios2.jpg" alt="io"/>
      <p>When it comes to our mobile app design and development process for iPhone and Android apps,
         we put the customer in the center of the experience. 
         Our startup and enterprise mobile apps are always stylish, refined and elegant.
          The future is here the future is mobile and portable. 
          Mobile Apps tap into the huge growth in mobile internet consumption and are predicted to overtake desktop by 2016.
           There were over 100 million smart phone users in 2010 and by 2013 there are predicted to be nearly 1 billion users worldwide. 
           Bespoke information can be available anywhere, anytime, boosting productivity and interacting with consumers and businesses through these Apps..
            Mobile Apps are now, and without doubt, the preferred way for people with mobile devices to interact with businesses and this will only increase. 
            KD Web are always at the cutting edge of technology and have transferred our considerable expertise in website design to the mobile App market. 
            We take our unrivalled design and web development experience and apply it to this fantastic new platform by employing specially trained professional App developers</p>
      
    </div>
  );
}

export default Services;



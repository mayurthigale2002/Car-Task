const ServicesIntro = () => {
  return (
    <>
      <section className="services mt-4 ">
        <div className="container">
          <h1 className="mt-5 mb-5 text-white pt-5 stack-sans-notch">
            Our <i className="text-warning stack-sans-notch">Services..!!</i>
          </h1>
          <p className="text-center text-white-50 mb-5">
            "Services" encompass more than just the beverages and food on the
            menu..
          </p>
        </div>
      </section>
    </>
  );
};

const Services = (Props) => {
  return (
    <>
      <div className=" prop_div">
        <img className="center-img" style={{borderRadius:'10px', boxShadow:'2px 2px 10px blue'}} src={Props.image} />
        <h2 className="mt-2" style={{color:'rgba(85, 145, 0, 1)'}}>{Props.service}</h2>
        <p>
          <h4 className="text-danger"> {Props.warranty}</h4>
          
          <p style={{textAlign:'justify', color:'white'}} className="bottom-0">{Props.description}</p> 
        </p>
      </div>
    </>
  );
};

export { ServicesIntro, Services };

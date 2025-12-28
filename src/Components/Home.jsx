const HomeIntro = () => (
   (
<>
  <h1 className="mt-5 mb-3 text-center text-white pt-5 stack-sans-notch">
    Car <i className="text-warning stack-sans-notch">Home..!!</i>
  </h1>
  <p className="text-center mb-5 mt-2 text-white-50  ">
    "Explore new cars, compare top brands, view premium images, and get the best
    deals—all in one simple, fast, and user-friendly platform..."
  </p>
</>
  )
)

const Home = (Props) => {
  return (
    <>
      <div className="prop_div bg-white  " >
        
        <img className="center-img" src={Props.img} />
        <h2 className="text-dark mt-2 text-warning pb-3 pt-3 text-center ">{Props.h1}</h2>
        <button className=" btn btn-secondary text-white border border-warning logo_btn   ">{Props.b}</button>
      </div>
    </>
  );
};

export { Home, HomeIntro };

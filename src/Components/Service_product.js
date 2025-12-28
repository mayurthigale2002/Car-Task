const servdata = [
  {
    id: 1,
    service: "Engine Oil Change",
    category: "Engine",
    price: 1200,
    image:
      "https://plus.unsplash.com/premium_photo-1682141708282-3a4f7023e1bb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Complete engine oil replacement with filter inspection to maintain smooth engine performance. Clean prevents overheating, and increases fuel efficiency. This service ensures long-lasting engine health and keeps your car running reliably in all conditions.",
    duration: "30 minutes",
    warranty: "No warranty",
  },
  {
    id: 2,
    service: "Brake Pad Replacement",
    category: "Brakes",
    price: 2500,
    image:
      "https://plus.unsplash.com/premium_photo-1677009540975-01b905eafb64?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Replacement of worn-out brake pads to improve braking response and driving safety. Technicians inspect brake discs, calipers, and fluid levels. Proper brake maintenance ensures smooth stopping, reduced noise, and reliable performance in all road conditions.",
    duration: "1 hour",
    warranty: "3 months warranty",
  },
  {
    id: 3,
    service: "Car Wash & Detailing",
    category: "Cleaning",
    price: 800,
    image:
      "https://plus.unsplash.com/premium_photo-1661501041641-3e731115e687?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Exterior wash, interior vacuuming, dashboard cleaning, and tyre shine for a fresh, polished look. Removes dirt, stains, and dust, helping maintain paint quality and interior hygiene. Ideal for keeping your car clean and presentable.",
    duration: "45 minutes",
    warranty: "No warranty",
  },
  {
    id: 4,
    service: "Battery Replacement",
    category: "Electrical",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1666148647370-8730124d1376?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhciUyMGJhdHRlcnl8ZW58MHx8MHx8fDA%3D",
    description:
      "Installation of a new battery with voltage testing and terminal cleaning. Ensures reliable engine starts, strong electrical support, and smooth functioning of lights, music systems, and sensors. Recommended when battery health drops or starting issues occur.",
    duration: "30 minutes",
    warranty: "1 year warranty",
  },
  {
    id: 5,
    service: "Wheel Alignment",
    category: "Tyres",
    price: 1000,
    image:
      "https://plus.unsplash.com/premium_photo-1750828974374-aa58cedef6b0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Corrects wheel angles to ensure smooth driving, better to the handle tyre life, and improved fuel efficiency. Prevents uneven tyre wear, vibration, and steering pull. Essential for maintaining balance and safe road handling.",
    duration: "40 minutes",
    warranty: "15 days warranty",
  },
  {
    id: 6,
    service: "Wheel Balancing",
    category: "Tyres",
    price: 700,
    image:
      "https://images.unsplash.com/photo-1583773192617-ff7374bc5844?q=80&w=1179&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Balances tyres to reduce vibration, improve ride comfort, and enhance control at high speeds. Increases tyre lifespan and ensures safer driving. Recommended during tyre replacement or when steering vibration occurs.",
    duration: "30 minutes",
    warranty: "15 days warranty",
  },
  {
    id: 7,
    service: "AC Gas Refill",
    category: "Air Conditioning",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Refills air conditioning gas and checks cooling coils, compressor, and airflow. Restores cooling performance and removes bad odours. Recommended when AC becomes weak or airflow feels warm.",
    duration: "45 minutes",
    warranty: "2 months warranty",
  },
  {
    id: 8,
    service: "Full Engine Service",
    category: "Engine",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwc2VydmljZXxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Complete engine check-up including oil, filters, plugs, belts, and coolant. Enhances engine life, performance, and fuel efficiency. Recommended every 10,000 km for long-term reliability.",
    duration: "2 hours",
    warranty: "1 month warranty",
  },
  {
    id: 9,
    service: "Car Scanning & Diagnostics",
    category: "Electrical",
    price: 600,
    image:
      "https://images.unsplash.com/photo-1727893380169-4dda123e19f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhciUyMHNlcnZpY2V8ZW58MHx8MHx8fDA%3D",
    description:
      "Computerized scanning to detect engine, sensor, or electrical faults. Helps identify issues early and avoid major breakdowns. Ideal when warning lights appear or performance feels unusual.",
    duration: "20 minutes",
    warranty: "No warranty",
  },
  {
    id: 10,
    service: "Air Filter Replacement",
    category: "Engine",
    price: 400,
    image:
      "https://images.unsplash.com/photo-1627828984312-0edb069fa988?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwYWlyJTIwZmlsdGVyfGVufDB8fDB8fHww",
    description:
      "Replacement of dirty air filter to improve airflow and engine performance. Cleaner air helps better fuel efficiency and smoother acceleration. Recommended every 10,000 km.",
    duration: "10 minutes",
    warranty: "No warranty",
  },
  {
    id: 11,
    service: "Coolant Flush",
    category: "Engine",
    price: 900,
    image:
      "https://plus.unsplash.com/premium_photo-1661411108831-94451e94a326?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FyJTIwY29vbGFudHxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Drains old coolant and refills fresh antifreeze to prevent overheating. Helps maintain engine temperature and protects internal components from rust. Important before summer or long trips.",
    duration: "30 minutes",
    warranty: "No warranty",
  },
  {
    id: 12,
    service: "Transmission Oil Change",
    category: "Transmission",
    price: 2200,
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Replaces transmission oil for smoother gear shifts and extended gearbox life. Reduces wear, prevents overheating, and ensures better driving comfort. Essential for maintaining transmission health.",
    duration: "1 hour",
    warranty: "No warranty",
  },
  {
    id: 13,
    service: "Spark Plug Replacement",
    category: "Engine",
    price: 500,
    image:
      "https://plus.unsplash.com/premium_photo-1758766936694-9d5734e46211?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNhciUyMHBsdWd8ZW58MHx8MHx8fDA%3D",
    description:
      "New spark plug installation to improve ignition, fuel efficiency, and engine power. Prevents misfires and rough starts. Recommended every 20,000 km or as per manufacturer.",
    duration: "20 minutes",
    warranty: "No warranty",
  },
  {
    id: 14,
    service: "Suspension Check",
    category: "Suspension",
    price: 700,
    image:
      "https://plus.unsplash.com/premium_photo-1661911925011-f130432243ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FyJTIwc3VzcGVuc2lvbnxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Inspection of shock absorbers, springs, and suspension joints for noise or damage. Ensures smoother rides and better handling on rough roads. Helps avoid costly repairs later.",
    duration: "30 minutes",
    warranty: "No warranty",
  },
  {
    id: 15,
    service: "Tyre Replacement",
    category: "Tyres",
    price: 3500,
    image:
      "https://plus.unsplash.com/premium_photo-1682141910340-ee4a74276b2b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FyJTIwdHlyZXxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Replacement of old or damaged tyres with balancing and pressure check. Ensures strong grip, safe braking, and better driving comfort. Important for long trips and safety.",
    duration: "1 hour",
    warranty: "Manufacturer warranty",
  },
  {
    id: 16,
    service: "Interior Sanitization",
    category: "Cleaning",
    price: 900,
    image:
      "https://images.unsplash.com/photo-1533630217389-3a5e4dff5683?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FyJTIwaW50ZXJpb3J8ZW58MHx8MHx8fDA%3D",
    description:
      "Deep sanitization of seats, dashboard, doors, and AC vents. Eliminates bacteria, odour, and dust. Ideal for maintaining hygiene and fresh interior air quality.",
    duration: "40 minutes",
    warranty: "No warranty",
  },
  {
    id: 17,
    service: "Headlight Restoration",
    category: "Lighting",
    price: 600,
    image:
      "https://images.unsplash.com/photo-1577903514522-a78357092dac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2FyJTIwaGVhZGxpZ2h0fGVufDB8fDB8fHww",
    description:
      "Restores faded or foggy headlights for better night visibility. Includes cleaning, polishing, and protective coating. Enhances safety and improves vehicle appearance.",
    duration: "30 minutes",
    warranty: "1 month warranty",
  },
  {
    id: 18,
    service: "Clutch Service",
    category: "Transmission",
    price: 2800,
    image:
      "https://plus.unsplash.com/premium_photo-1661750341564-bf45f1d1aef2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNhciUyMGNsdXRjaHxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Inspection and adjustment of clutch plates, cables, and hydraulic system. Ensures smooth gear shifting and prevents clutch slipping. Important for maintaining performance.",
    duration: "2 hours",
    warranty: "1 month warranty",
  },
  {
    id: 19,
    service: "Fuel System Cleaning",
    category: "Engine",
    price: 1500,
    image:
      "https://plus.unsplash.com/premium_photo-1663127022951-784a7339baee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FyJTIwZnVlbHxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Removes carbon and dirt from fuel injectors and lines. Improves fuel efficiency, throttle response, and engine power. Recommended for cars with low pickup.",
    duration: "1 hour",
    warranty: "No warranty",
  },
  {
    id: 20,
    service: "Wiper Blade Replacement",
    category: "Exterior",
    price: 300,
    image:
      "https://images.unsplash.com/photo-1609710804418-6c7a4aa84154?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwd2lwZXJ8ZW58MHx8MHx8fDA%3D",
    description:
      "Replaces worn wiper blades for clearer vision during rain. Ensures smooth wiping without noise or scratches. Important for safety during monsoon or foggy conditions.",
    duration: "10 minutes",
    warranty: "No warranty",
  },
];

export default servdata;

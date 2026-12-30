// Lucent's General Knowledge — Physics: 6-10. Floatation, Surface Tension, Viscosity, Elasticity & SHM
window.LUCENT_QUIZZES = window.LUCENT_QUIZZES || {};

window.LUCENT_QUIZZES["phy-properties"] = {
  title: "6-10. Floatation, Surface Tension, Viscosity, Elasticity & SHM",
  subject: "Physics",
  subtopics: [
    "Floatation, Buoyancy & Density",
    "Surface Tension & Capillarity",
    "Viscosity, Flow & Bernoulli's Theorem",
    "Elasticity, Stress, Strain & Hooke's Law",
    "Simple Harmonic Motion & Pendulum"
  ],
  questions: [
    // --- Subtopic 1: Floatation, Buoyancy & Density (1–16) ---
    {
      id: 1,
      subtopic: "Floatation, Buoyancy & Density",
      q: "Who first studied the upward buoyant force (upthrust) acting on a body immersed in a liquid, and at which point does this force act?",
      options: [
        "Pascal; at the geometric centre of the immersed body",
        "Archimedes; at the centre of gravity of the displaced liquid",
        "Newton; at the lowest point of the immersed body",
        "Bernoulli; at the free surface of the liquid"
      ],
      ans: 1,
      exp: "Buoyant force (upthrust) is the upward force exerted by a liquid on a partly or wholly immersed body. It equals the weight of the displaced liquid, acts at the centre of gravity of the displaced liquid, and was first studied by Archimedes."
    },
    {
      id: 2,
      subtopic: "Floatation, Buoyancy & Density",
      q: "According to Archimedes' Principle, when a body is immersed partly or wholly in a liquid, the apparent loss in its weight is equal to:",
      options: [
        "The weight of the liquid displaced by the body",
        "Half the weight of the body in air",
        "The volume of the remaining liquid in the container",
        "The difference between the densities of the solid and liquid"
      ],
      ans: 0,
      exp: "Archimedes' Principle states that when a body is immersed partly or wholly in a liquid, it experiences an apparent loss in weight equal to the weight of the liquid displaced by it."
    },
    {
      id: 3,
      subtopic: "Floatation, Buoyancy & Density",
      q: "When the density of the material of a body is equal to the density of the liquid in which it is placed, how does the body behave?",
      options: [
        "It sinks rapidly to the bottom of the vessel",
        "It floats with half its volume above the liquid surface",
        "It floats fully submerged in the liquid in neutral equilibrium",
        "It rises completely out of the liquid"
      ],
      ans: 2,
      exp: "By the Law of Floatation, if the density of a body equals the density of the liquid, it floats fully submerged in neutral equilibrium, with its weight equal to the weight of the displaced liquid."
    },
    {
      id: 4,
      subtopic: "Floatation, Buoyancy & Density",
      q: "Which geometrical alignment is required by the Law of Floatation for a body floating in equilibrium?",
      options: [
        "The centre of gravity of the body and that of the displaced liquid must lie in one horizontal plane",
        "The centre of gravity of the body must lie outside the vessel",
        "The centre of gravity of the displaced liquid must be at the bottom of the tank",
        "The centre of gravity of the body and that of the displaced liquid must be in one vertical line"
      ],
      ans: 3,
      exp: "For a floating body in equilibrium, the weight of the body equals the weight of the displaced liquid, and the centres of gravity of both the body and the displaced liquid must lie along the same vertical line."
    },
    {
      id: 5,
      subtopic: "Floatation, Buoyancy & Density",
      q: "What is the 'Centre of Buoyancy' of a body immersed in a fluid?",
      options: [
        "The geometric midpoint between the top and bottom of the container",
        "The point on the liquid surface directly above the immersed body",
        "The centre of gravity of the liquid displaced by the body",
        "The lowest point of contact between the body and the liquid"
      ],
      ans: 2,
      exp: "The centre of gravity of the liquid displaced by an immersed body is defined as its centre of buoyancy."
    },
    {
      id: 6,
      subtopic: "Floatation, Buoyancy & Density",
      q: "When a floating body is slightly tilted from its equilibrium position, the point where the vertical line through the new centre of buoyancy meets the initial vertical line is called the:",
      options: [
        "Meta centre",
        "Centre of mass",
        "Neutral point",
        "Centre of percussion"
      ],
      ans: 0,
      exp: "When a floating body is tilted slightly, the centre of buoyancy shifts; the intersection of the vertical line through the new centre of buoyancy with the initial vertical line is the meta centre."
    },
    {
      id: 7,
      subtopic: "Floatation, Buoyancy & Density",
      q: "Which condition must be satisfied for a floating body to remain in stable equilibrium?",
      options: [
        "The meta centre must lie below the centre of gravity of the body",
        "The density of the body must be greater than the density of the liquid",
        "The meta centre must coincide with the bottom of the liquid",
        "The meta centre must always be higher than the centre of gravity of the body"
      ],
      ans: 3,
      exp: "For stable equilibrium of a floating body, the meta centre must always be higher than the centre of gravity of the body, and the line joining the centre of gravity and the centre of flotation should be vertical."
    },
    {
      id: 8,
      subtopic: "Floatation, Buoyancy & Density",
      q: "A solid piece is dropped from a boat floating in water. If the density of the solid is greater than the density of water, what happens to the water level?",
      options: [
        "The water level rises",
        "The water level falls and the solid sinks",
        "The water level remains unchanged",
        "The water level first rises and then returns to normal"
      ],
      ans: 1,
      exp: "When a solid denser than water is in the boat, it displaces water equal to its weight (a larger volume than its own). Once dropped, it sinks and displaces water equal only to its volume, so the water level falls."
    },
    {
      id: 9,
      subtopic: "Floatation, Buoyancy & Density",
      q: "If a solid with density less than that of water is dropped from a boat floating in water, the water level will:",
      options: [
        "Fall sharply",
        "Rise slightly",
        "Remain unchanged",
        "Depend on the shape of the solid"
      ],
      ans: 2,
      exp: "If the solid has a density less than that of water, it continues to float after being dropped and still displaces water equal to its own weight, so the water level remains unchanged."
    },
    {
      id: 10,
      subtopic: "Floatation, Buoyancy & Density",
      q: "When a piece of ice floating in a liquid of density greater than that of water melts completely, what happens to the level of the liquid-water mixture?",
      options: [
        "It rises",
        "It falls",
        "It remains unchanged",
        "It rises first and then falls back"
      ],
      ans: 0,
      exp: "When ice floating in a liquid melts completely, the total level rises if the density of the liquid is greater than that of water, falls if the liquid is less dense than water, and remains unchanged if the liquid's density equals that of water."
    },
    {
      id: 11,
      subtopic: "Floatation, Buoyancy & Density",
      q: "A solid object is embedded inside an ice block floating in water. If the ice melts completely and the density of the solid is greater than that of water, the water level:",
      options: [
        "Rises",
        "Does not change",
        "Falls",
        "Becomes zero"
      ],
      ans: 2,
      exp: "When the embedded solid is denser than water, it sinks upon melting and displaces less water than when supported by the floating ice, causing the water level to fall. If the solid is less dense than water, the level does not change."
    },
    {
      id: 12,
      subtopic: "Floatation, Buoyancy & Density",
      q: "If passengers sitting in a boat floating in a water tank drink water from the tank, what happens to the water level in the tank?",
      options: [
        "It falls in proportion to the volume drunk",
        "It rises slightly",
        "It oscillates continuously",
        "It does not change"
      ],
      ans: 3,
      exp: "Drinking water from the tank increases the weight of the boat-and-passengers system by the exact weight of the water consumed, causing the boat to displace that same extra volume of water, so the tank level does not change."
    },
    {
      id: 13,
      subtopic: "Floatation, Buoyancy & Density",
      q: "Which statement accurately describes mass and density?",
      options: [
        "Mass changes with altitude, and the SI unit of density is N/m²",
        "Mass is measured in newtons, and density is a unitless ratio",
        "Mass is a constant quantity that does not change like weight, and the SI unit of density is kg/m³",
        "Mass is volume per unit weight, and the SI unit of density is kg/m²"
      ],
      ans: 2,
      exp: "Mass is the amount of substance contained in a body and remains constant everywhere, unlike weight. Density is mass per unit volume, with SI unit kg/m³."
    },
    {
      id: 14,
      subtopic: "Floatation, Buoyancy & Density",
      q: "Relative density of a material is defined as the ratio of its density to the density of water at which temperature, and what is its unit?",
      options: [
        "0°C; kg/m³",
        "4°C; it is unitless",
        "100°C; it is unitless",
        "4°C; N/m³"
      ],
      ans: 1,
      exp: "Relative density equals (density of material) / (density of water at 4°C). Because it is a ratio of two densities, it is unitless."
    },
    {
      id: 15,
      subtopic: "Floatation, Buoyancy & Density",
      q: "Which pair of instruments correctly measures the relative density of liquids and the purity of milk, respectively?",
      options: [
        "Barometer and Viscometer",
        "Hydrometer and Lactometer",
        "Lactometer and Venturimeter",
        "Anemometer and Hydrometer"
      ],
      ans: 1,
      exp: "A hydrometer is used to measure the relative density of liquids, while a lactometer is used to test the purity of milk."
    },
    {
      id: 16,
      subtopic: "Floatation, Buoyancy & Density",
      q: "When ice floats in pure water, what fraction of its volume remains outside the water, and why is it easier to swim in sea water?",
      options: [
        "1/10th remains outside; sea water has higher density than normal water",
        "1/4th remains outside; sea water has lower density",
        "1/2 remains outside; sea water has zero viscosity",
        "1/8th remains outside; sea water has higher surface tension"
      ],
      ans: 0,
      exp: "Floating ice keeps 1/10th of its volume outside water (and melting it does not alter the water level). Swimming is easier in sea water because dissolved salts make its density higher than normal water, providing greater upthrust."
    },

    // --- Subtopic 2: Surface Tension & Capillarity (17–31) ---
    {
      id: 17,
      subtopic: "Surface Tension & Capillarity",
      q: "The force of attraction between molecules of the same substance—which is maximum in solids and negligible in gases—is called:",
      options: [
        "Adhesive force",
        "Viscous force",
        "Restoring force",
        "Cohesive force"
      ],
      ans: 3,
      exp: "Cohesive force is the intermolecular attraction between molecules of the same substance. It is strongest in solids (giving them a fixed shape) and negligible in gases."
    },
    {
      id: 18,
      subtopic: "Surface Tension & Capillarity",
      q: "Why does one body stick to another (such as glue sticking to paper or water wetting glass)?",
      options: [
        "Due to cohesive force between identical molecules",
        "Due to adhesive force between molecules of different substances",
        "Due to elastic restoring forces",
        "Due to zero surface tension"
      ],
      ans: 1,
      exp: "Adhesive force is the force of attraction between molecules of different substances, which causes one material to stick to another."
    },
    {
      id: 19,
      subtopic: "Surface Tension & Capillarity",
      q: "Why does a small liquid drop naturally assume a spherical shape?",
      options: [
        "Because surface tension minimizes free surface area, and a sphere has minimum surface area for a given volume",
        "Because gravitational force pulls all liquid molecules toward the bottom",
        "Because a sphere has the maximum surface area for a given volume",
        "Because atmospheric pressure acts only along spherical surfaces"
      ],
      ans: 0,
      exp: "Surface tension causes a liquid to minimize its free surface area like a stretched elastic membrane; for a given volume, a sphere has the smallest possible surface area."
    },
    {
      id: 20,
      subtopic: "Surface Tension & Capillarity",
      q: "Under isothermal conditions, surface tension equals the work done in increasing the surface area of a liquid by unity. What is its unit according to this definition?",
      options: [
        "newton·metre",
        "kilogram/metre²",
        "joule/metre²",
        "watt/metre²"
      ],
      ans: 2,
      exp: "Since surface tension equals the isothermal work done per unit increase in surface area (and also force per unit length, T = F/l), its unit is joule/metre² (equivalent to N/m)."
    },
    {
      id: 21,
      subtopic: "Surface Tension & Capillarity",
      q: "How does the surface tension of a liquid behave as its temperature increases?",
      options: [
        "It increases steadily with temperature up to the critical temperature",
        "It decreases with increasing temperature and becomes zero at the critical temperature",
        "It remains unchanged at all temperatures",
        "It drops to zero at the freezing point"
      ],
      ans: 1,
      exp: "As temperature rises, molecular agitation weakens cohesive forces, so surface tension decreases and becomes zero at the critical temperature."
    },
    {
      id: 22,
      subtopic: "Surface Tension & Capillarity",
      q: "What happens when a clean glass capillary tube is dipped separately in water and in mercury?",
      options: [
        "Water rises with a concave meniscus; mercury descends with a convex meniscus",
        "Water descends with a convex meniscus; mercury rises with a concave meniscus",
        "Both water and mercury rise with a concave meniscus",
        "Both water and mercury descend with a convex meniscus"
      ],
      ans: 0,
      exp: "A liquid that wets the tube wall rises (water in glass rises with a concave meniscus), whereas a liquid that does not wet the wall descends (mercury in glass descends with a convex meniscus)."
    },
    {
      id: 23,
      subtopic: "Surface Tension & Capillarity",
      q: "Upon which factors does the ascent or descent of a liquid in a capillary tube depend?",
      options: [
        "Only on the atmospheric pressure outside",
        "Only on the total volume of liquid in the vessel",
        "On the radius of the tube and the nature of both the liquid and the solid",
        "Only on the density of the surrounding air"
      ],
      ans: 2,
      exp: "Capillary rise or fall depends on the bore radius of the capillary tube as well as the nature of both the liquid and the solid tube wall (whether the liquid wets the wall)."
    },
    {
      id: 24,
      subtopic: "Surface Tension & Capillarity",
      q: "If a capillary tube is dipped in water inside an artificial satellite orbiting the Earth, how far does the water rise?",
      options: [
        "It rises up to the other end of the tube regardless of the tube's length",
        "It does not rise at all",
        "It rises only half as high as on Earth",
        "It overflows and empties the vessel"
      ],
      ans: 0,
      exp: "Inside an artificial satellite, the apparent weight of water is zero, so capillary action pushes water all the way to the other end of the tube, no matter how long the tube is."
    },
    {
      id: 25,
      subtopic: "Surface Tension & Capillarity",
      q: "Why do farmers loosen and split the soil into pieces?",
      options: [
        "To increase the capillary rise of water to the surface",
        "To raise the surface tension of groundwater",
        "To eliminate adhesive forces between plant roots and water",
        "To prevent loss of soil water caused by capillary action"
      ],
      ans: 3,
      exp: "Loosening and breaking up the soil disrupts the fine capillary channels in the soil, preventing moisture from rising to the surface and evaporating."
    },
    {
      id: 26,
      subtopic: "Surface Tension & Capillarity",
      q: "Which of the following everyday phenomena is NOT an illustration of capillarity?",
      options: [
        "Blotting paper soaking up ink",
        "A clean, dry steel needle floating gently on water",
        "Oil rising in the wick of a lamp",
        "Root hairs of plants drawing water from the soil"
      ],
      ans: 1,
      exp: "Blotting paper absorbing ink, lamp wick oil rise, plant root water uptake, towel absorption, and candle wax rising up a wick are illustrations of capillarity. A dry needle floats due to surface tension supporting its weight on the surface film."
    },
    {
      id: 27,
      subtopic: "Surface Tension & Capillarity",
      q: "Adding detergent or soap to water enhances its cleaning power and produces large soap bubbles because soap:",
      options: [
        "Increases the density of water",
        "Increases the cohesive force of water molecules",
        "Decreases the surface tension of water",
        "Makes water completely non-wetting"
      ],
      ans: 2,
      exp: "Detergent or soap lowers the surface tension of water, allowing it to spread and penetrate fabric pores more easily for cleaning and enabling soap solution bubbles to expand larger."
    },
    {
      id: 28,
      subtopic: "Surface Tension & Capillarity",
      q: "When kerosene oil is sprinkled on stagnant water, mosquito larvae floating on the surface sink and die because kerosene:",
      options: [
        "Increases the density of the water",
        "Freezes the top layer of water",
        "Increases the viscosity of the water",
        "Decreases the surface tension of the water"
      ],
      ans: 3,
      exp: "Sprinkling kerosene oil reduces the surface tension of water, so the surface film can no longer support the mosquito larvae, causing them to sink and die."
    },
    {
      id: 29,
      subtopic: "Surface Tension & Capillarity",
      q: "Why does warm soup taste better than cold soup?",
      options: [
        "At high temperature its viscosity increases sharply",
        "At high temperature its surface tension is high, concentrating it in one spot",
        "At high temperature its surface tension is low, so it spreads over all parts of the tongue",
        "At high temperature its density increases above that of saliva"
      ],
      ans: 2,
      exp: "Because surface tension decreases with temperature, warm soup has lower surface tension and spreads smoothly across all taste buds on the tongue."
    },
    {
      id: 30,
      subtopic: "Surface Tension & Capillarity",
      q: "For a curved liquid surface, on which side does excess pressure always exist, and what is the excess pressure inside a liquid drop of radius R and surface tension T?",
      options: [
        "On the convex side; 2T/R",
        "On the concave side; 4T/R",
        "On the convex side; T/R",
        "On the concave side; 2T/R"
      ],
      ans: 3,
      exp: "Excess pressure on a curved liquid surface always acts on the concave side. Because a liquid drop has one free surface, its excess pressure is 2T/R."
    },
    {
      id: 31,
      subtopic: "Surface Tension & Capillarity",
      q: "What is the excess pressure inside a soap bubble of radius R and surface tension T?",
      options: [
        "4T/R",
        "T/R",
        "2T/R",
        "8T/R"
      ],
      ans: 0,
      exp: "A soap bubble has two free liquid-air surfaces (inner and outer), so the excess pressure inside a soap bubble is 4T/R, twice that of a liquid drop of the same radius."
    },

    // --- Subtopic 3: Viscosity, Flow & Bernoulli's Theorem (32–42) ---
    {
      id: 32,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "Which statement accurately describes the occurrence of viscosity across different states of matter and ideal fluids?",
      options: [
        "Only liquids possess viscosity; gases and solids have none",
        "Both liquids and gases possess viscosity, whereas solids and ideal fluids have zero viscosity",
        "Solids have maximum viscosity, while liquids have none",
        "Gases have greater viscosity than liquids, and ideal fluids have infinite viscosity"
      ],
      ans: 1,
      exp: "Viscosity is a property of fluids (both liquids and gases, though much less in gases than in liquids). There is no viscosity in solids, and the viscosity of an ideal fluid is zero."
    },
    {
      id: 33,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "What are the primary causes of viscosity in liquids and in gases, respectively?",
      options: [
        "Cohesive force between molecules in liquids; diffusion of molecules from one layer to another in gases",
        "Diffusion of molecules in liquids; cohesive force in gases",
        "Adhesive force in liquids; gravitational pull in gases",
        "Surface tension in liquids; magnetic attraction in gases"
      ],
      ans: 0,
      exp: "Liquid viscosity arises from cohesive forces between molecules, whereas gas viscosity arises from the diffusion of molecules moving between adjacent layers."
    },
    {
      id: 34,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "How does a rise in temperature affect the viscosity of liquids and gases?",
      options: [
        "Viscosity of liquids decreases, while that of gases increases",
        "Viscosity of both liquids and gases increases",
        "Viscosity of liquids increases, while that of gases decreases",
        "Viscosity of both liquids and gases decreases"
      ],
      ans: 0,
      exp: "With rising temperature, cohesive forces weaken so the viscosity of liquids decreases, whereas molecular diffusion intensifies so the viscosity of gases increases."
    },
    {
      id: 35,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "What is the SI unit of the coefficient of viscosity (η) of a fluid?",
      options: [
        "joule/m²",
        "newton/m²",
        "decapoise (kg/ms) or pascal second",
        "hertz"
      ],
      ans: 2,
      exp: "The viscosity of a fluid is measured by its coefficient of viscosity (η), whose SI unit is decapoise (kg/ms) or pascal second."
    },
    {
      id: 36,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "When a body falling through a viscous medium reaches terminal velocity, what is the balance of forces acting on it?",
      options: [
        "Buoyant force alone equals zero",
        "Viscous force drops to zero and acceleration equals g",
        "Buoyant force exceeds the weight of the body",
        "Weight of the body equals the sum of the viscous force and the buoyant force (net force is zero)"
      ],
      ans: 3,
      exp: "At terminal velocity, the downward weight of the falling body is balanced by the upward sum of viscous force and buoyant force, making the net force zero and the velocity constant."
    },
    {
      id: 37,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "How is the terminal velocity of a spherical body falling in a viscous medium related to its radius (r)?",
      options: [
        "Proportional to its radius (r)",
        "Inversely proportional to its radius (1/r)",
        "Proportional to the cube of its radius (r³)",
        "Proportional to the square of its radius (r²)"
      ],
      ans: 3,
      exp: "The terminal velocity of a spherical body falling in a viscous medium is directly proportional to the square of its radius (r²)."
    },
    {
      id: 38,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "What happens to fluid motion when the flow velocity exceeds the 'critical velocity'?",
      options: [
        "The flow remains strictly streamline",
        "The flow becomes turbulent",
        "The viscosity drops to zero",
        "Each particle stops moving forward"
      ],
      ans: 1,
      exp: "Critical velocity is the maximum speed up to which fluid flow remains streamline; below it the flow is streamline, and above it the flow becomes turbulent."
    },
    {
      id: 39,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "Why does volcanic lava erupting from a volcano flow very swiftly despite being extremely dense and highly viscous?",
      options: [
        "Because below critical velocity, rate of flow depends only on density",
        "Because volcanic lava behaves as an ideal non-viscous fluid",
        "Because above critical velocity, the rate of flow depends on the density of the fluid rather than its viscosity",
        "Because capillary forces pull the lava down the slope"
      ],
      ans: 2,
      exp: "When flow speed is below critical velocity, flow rate depends mainly on viscosity; above critical velocity, flow rate depends on fluid density rather than viscosity, allowing dense lava to flow swiftly."
    },
    {
      id: 40,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "According to Bernoulli's theorem, in streamline flow of an incompressible, non-viscous fluid through a tube, which quantity remains the same at all points?",
      options: [
        "Total energy (sum of pressure energy, potential energy, and kinetic energy) per unit volume",
        "Kinetic energy per unit mass only",
        "Pressure energy per unit area",
        "Sum of mass and velocity"
      ],
      ans: 0,
      exp: "Bernoulli's theorem states that for an ideal (incompressible, non-viscous) fluid in streamline flow, the total energy per unit volume—pressure energy + potential energy + kinetic energy—remains constant at every point."
    },
    {
      id: 41,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "Bernoulli's theorem is essentially an expression of which fundamental physical principle?",
      options: [
        "Principle of conservation of charge",
        "Principle of conservation of angular momentum",
        "Principle of conservation of energy",
        "Principle of superposition"
      ],
      ans: 2,
      exp: "Bernoulli's theorem directly expresses the principle of conservation of energy for a flowing ideal fluid."
    },
    {
      id: 42,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "Which device is used to measure the rate of flow of a fluid and operates on Bernoulli's theorem?",
      options: [
        "Hydrometer",
        "Venturimeter",
        "Lactometer",
        "Barometer"
      ],
      ans: 1,
      exp: "A Venturimeter measures the rate of flow of a fluid through a pipe and works on the principle of Bernoulli's theorem."
    },

    // --- Subtopic 4: Elasticity, Stress, Strain & Hooke's Law (43–48) ---
    {
      id: 43,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "What is meant by the 'Elastic Limit' of a material?",
      options: [
        "The minimum force required to break a rigid solid",
        "The ability of a gas to expand indefinitely",
        "The maximum value of deforming force up to which a material retains its elastic property",
        "The temperature at which a solid becomes a fluid"
      ],
      ans: 2,
      exp: "Elasticity is the property by which a body regains its original shape and size after removing a deforming force; the elastic limit is the maximum deforming force up to which the material exhibits this elastic property."
    },
    {
      id: 44,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "Which statement accurately defines stress and strain?",
      options: [
        "Stress is the relative change in shape; strain is the force per unit volume",
        "Both stress and strain are measured in pascals",
        "Strain is the restoring force per unit length; stress is unitless",
        "Stress is the restoring force per unit area inside a deformed body; strain is the relative change in dimension or shape"
      ],
      ans: 3,
      exp: "Stress is the internal restoring force per unit area set up inside a body under a deforming force, while strain is the relative change in dimension or shape (such as change in length/original length or change in volume/original volume)."
    },
    {
      id: 45,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "According to Hooke's law, within the elastic limit of a material:",
      options: [
        "Stress is directly proportional to strain",
        "Stress is inversely proportional to strain",
        "Stress is proportional to the square of strain",
        "Stress is independent of strain"
      ],
      ans: 0,
      exp: "Hooke's law states that under the elastic limit, stress is directly proportional to strain, so the ratio stress/strain = E (modulus of elasticity) is constant for a given material."
    },
    {
      id: 46,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "What is the SI unit of the modulus of elasticity (E)?",
      options: [
        "kg/ms",
        "N/m² (also called pascal)",
        "J/m²",
        "It is unitless"
      ],
      ans: 1,
      exp: "Because strain is a dimensionless ratio, the modulus of elasticity (E = stress/strain) has the same SI unit as stress, which is N/m² (pascal)."
    },
    {
      id: 47,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "Which pair correctly defines Young's modulus (Y) and Bulk modulus (K)?",
      options: [
        "Y = Longitudinal stress / Longitudinal strain; K = Volume stress / Volume strain",
        "Y = Volume stress / Volume strain; K = Longitudinal stress / Longitudinal strain",
        "Y = Tangential stress / Shear strain; K = Volume stress / Volume strain",
        "Y = Longitudinal strain / Longitudinal stress; K = Shear strain / Tangential stress"
      ],
      ans: 0,
      exp: "Young's modulus (Y) is the ratio of longitudinal stress to longitudinal strain, while Bulk modulus (K) is the ratio of volume stress to volume strain."
    },
    {
      id: 48,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "Which elastic constant is defined as the ratio of tangential (shear) stress to shear strain?",
      options: [
        "Young's modulus (Y)",
        "Bulk modulus (K)",
        "Hooke's ratio",
        "Rigidity modulus (η)"
      ],
      ans: 3,
      exp: "Rigidity modulus (η) is defined as tangential (or shear) stress divided by shear strain."
    },

    // --- Subtopic 5: Simple Harmonic Motion & Pendulum (49–58) ---
    {
      id: 49,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "Which example represents oscillatory (vibratory) motion—a constrained periodic motion between precisely fixed limits about a fixed point?",
      options: [
        "Motion of the Earth revolving around the Sun",
        "Motion of a piston in an automobile engine or the balance wheel of a watch",
        "Motion of the hands of a clock",
        "Uniform motion of a vehicle along a straight highway"
      ],
      ans: 1,
      exp: "While hands of a clock and Earth's revolution are periodic motions, the motion of an engine piston or a watch's balance wheel between fixed limits about a mean point is oscillatory (vibratory) motion."
    },
    {
      id: 50,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "What is the SI unit of frequency (n), and how is it related to the time period (T)?",
      options: [
        "Second; n / T = 1",
        "Pascal; n + T = 1",
        "Hertz; nT = 1",
        "Hertz; n = T²"
      ],
      ans: 2,
      exp: "Frequency is the number of oscillations completed in unit time; its SI unit is Hertz (Hz), and it satisfies nT = 1 with time period T."
    },
    {
      id: 51,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "In Simple Harmonic Motion (SHM), at any instant the acceleration of the oscillating particle is:",
      options: [
        "Inversely proportional to displacement and directed away from the mean point",
        "Constant in both magnitude and direction",
        "Directly proportional to displacement from the mean point and always directed towards it",
        "Directly proportional to the square of velocity"
      ],
      ans: 2,
      exp: "By definition, in SHM a particle repeats its motion about a fixed (mean) point such that its acceleration is directly proportional to its displacement from the mean point and always directed towards it."
    },
    {
      id: 52,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "When a particle executing SHM passes through its mean position, which pair of quantities reaches its maximum value?",
      options: [
        "Acceleration and potential energy",
        "Restoring force and displacement",
        "Potential energy and restoring force",
        "Velocity and kinetic energy"
      ],
      ans: 3,
      exp: "At the mean position in SHM, velocity and kinetic energy are maximum, whereas force, acceleration, and potential energy are zero."
    },
    {
      id: 53,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "Which quantities are all equal to zero when a particle executing SHM passes through its mean position?",
      options: [
        "Force acting on the particle, acceleration, and potential energy",
        "Velocity, kinetic energy, and frequency",
        "Mass, time period, and velocity",
        "Kinetic energy and amplitude"
      ],
      ans: 0,
      exp: "When an SHM particle passes through the mean position, no force acts on it, its acceleration is zero, and its potential energy is zero."
    },
    {
      id: 54,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "When a particle executing SHM is at an extreme end of its oscillation, which statement holds true?",
      options: [
        "Velocity and kinetic energy are maximum, while acceleration is zero",
        "Acceleration, restoring force, and potential energy are maximum, while velocity and kinetic energy are zero",
        "Potential energy is zero and restoring force is minimum",
        "Both velocity and acceleration are zero"
      ],
      ans: 1,
      exp: "At the extreme end in SHM, the particle momentarily stops (velocity = 0, kinetic energy = 0), while restoring force, acceleration, and potential energy reach their maximum values."
    },
    {
      id: 55,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "The time period (T) of a simple pendulum of effective length l at a place where acceleration due to gravity is g is given by:",
      options: [
        "T = 2π√(g/l)",
        "T = 2π√(l/g)",
        "T = (1/2π)√(l/g)",
        "T = 2π(l/g)²"
      ],
      ans: 1,
      exp: "When a simple pendulum's bob is slightly displaced and released, it executes SHM with time period T = 2π√(l/g)."
    },
    {
      id: 56,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "If a person sitting on a swing stands up while swinging, what happens to the time period of the swing?",
      options: [
        "It increases because the person moves higher",
        "It remains unchanged",
        "It becomes infinite",
        "It decreases because the centre of gravity rises and effective length decreases"
      ],
      ans: 3,
      exp: "Standing up raises the person's centre of gravity, shortening the effective length (l) of the pendulum; since T = 2π√(l/g), the time period of the swing decreases."
    },
    {
      id: 57,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "Since gravity on the Moon is 1/6th of Earth's gravity, if a pendulum clock keeping correct time on Earth is taken to the Moon, it will:",
      options: [
        "Run √6 times slower because its time period becomes √6 times greater",
        "Run √6 times faster because its time period shrinks",
        "Run 6 times slower",
        "Keep the exact same time as on Earth"
      ],
      ans: 0,
      exp: "Because g on the Moon is g/6 and T = 2π√(l/g), the pendulum's time period increases by a factor of √6, making the clock run √6 times slower."
    },
    {
      id: 58,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "What are the time period and approximate length of a seconds pendulum?",
      options: [
        "Time period = 1 s; length ≈ 2 m",
        "Time period = 4 s; length ≈ 1 m",
        "Time period = 1 s; length ≈ 0.5 m",
        "Time period = 2 s; length ≈ 1 m"
      ],
      ans: 3,
      exp: "A seconds pendulum is a simple pendulum with a time period of 2 seconds, and its effective length is approximately 1 metre."
    },

    // --- Additional Subtopic 1: Floatation, Buoyancy & Density (59–66) ---
    {
      id: 59,
      subtopic: "Floatation, Buoyancy & Density",
      q: "According to the Law of Floatation, under what condition on the density of its material does a body float in a liquid?",
      options: [
        "Only when the density of the body is strictly greater than that of the liquid",
        "When the density of the material of the body is less than or equal to the density of the liquid",
        "Only when the density of the body is exactly half the density of the liquid",
        "Regardless of density, whenever the body is hollow"
      ],
      ans: 1,
      exp: "By the Law of Floatation, a body floats in a liquid if the density of the material of the body is less than or equal to the density of the liquid."
    },
    {
      id: 60,
      subtopic: "Floatation, Buoyancy & Density",
      q: "When a body floats in neutral equilibrium in a liquid, how does the weight of the body compare with the weight of the displaced liquid?",
      options: [
        "The weight of the body is greater than the weight of the displaced liquid",
        "The weight of the body is half the weight of the displaced liquid",
        "The weight of the body is equal to the weight of the displaced liquid",
        "The weight of the displaced liquid is zero"
      ],
      ans: 2,
      exp: "When a body floats in neutral equilibrium, the weight of the body is equal to the weight of the liquid displaced by it."
    },
    {
      id: 61,
      subtopic: "Floatation, Buoyancy & Density",
      q: "If a piece of ice floating in a liquid whose density is less than that of water melts completely, what happens to the total level of the liquid-water mixture?",
      options: [
        "It falls",
        "It rises",
        "It remains unchanged",
        "It overflows immediately"
      ],
      ans: 0,
      exp: "When a floating piece of ice melts completely in a liquid, the level falls if the density of the liquid is less than that of water, rises if it is greater, and remains unchanged if it is equal."
    },
    {
      id: 62,
      subtopic: "Floatation, Buoyancy & Density",
      q: "If a block of ice floating in pure water in a vessel melts completely, what happens to the level of water in the vessel?",
      options: [
        "It rises by 1/10th of the ice's volume",
        "It falls slightly as the ice contracts",
        "It fluctuates before settling lower",
        "It does not change"
      ],
      ans: 3,
      exp: "When floating ice in water (or in a liquid whose density equals that of water) melts completely, the melted water occupies the exact volume previously displaced, so the water level does not change."
    },
    {
      id: 63,
      subtopic: "Floatation, Buoyancy & Density",
      q: "A solid object with a density less than that of water is embedded inside an ice block floating in water. When the ice melts completely, the water level:",
      options: [
        "Falls",
        "Does not change",
        "Rises",
        "Drops to half the original depth"
      ],
      ans: 1,
      exp: "When an embedded solid has density less than that of water, it continues to float after the ice melts and displaces the same weight of water, so the water level does not change."
    },
    {
      id: 64,
      subtopic: "Floatation, Buoyancy & Density",
      q: "For a floating body to be in stable equilibrium, besides the meta centre lying higher than its centre of gravity, what alignment condition must hold?",
      options: [
        "The line joining the centre of gravity of the body and the centre of flotation should be horizontal",
        "The meta centre and the bottom of the vessel must coincide",
        "The line joining the centre of gravity of the body and the centre of flotation should be vertical",
        "The centre of flotation must lie outside the body"
      ],
      ans: 2,
      exp: "Stable equilibrium of a floating body requires two conditions: the meta centre must always be higher than the centre of gravity, and the line joining the centre of gravity of the body and the centre of flotation must be vertical."
    },
    {
      id: 65,
      subtopic: "Floatation, Buoyancy & Density",
      q: "How is the 'mass' of a body defined in physics?",
      options: [
        "The downward gravitational pull acting on the body",
        "The volume occupied by the body per unit density",
        "The apparent weight of the body in a liquid",
        "The amount of substance contained in the body"
      ],
      ans: 3,
      exp: "Mass is defined as the amount of substance contained in a body; unlike weight, it is a constant quantity."
    },
    {
      id: 66,
      subtopic: "Floatation, Buoyancy & Density",
      q: "Which mathematical relation correctly defines the density of a substance?",
      options: [
        "Density = mass / volume",
        "Density = volume / mass",
        "Density = mass × volume",
        "Density = weight / area"
      ],
      ans: 0,
      exp: "Density is defined as mass per unit volume, expressed as Density = mass / volume, with SI unit kg/m³."
    },

    // --- Additional Subtopic 2: Surface Tension & Capillarity (67–78) ---
    {
      id: 67,
      subtopic: "Surface Tension & Capillarity",
      q: "Why do solids maintain a fixed shape, unlike liquids and gases?",
      options: [
        "Adhesive force is zero in solids",
        "Cohesive force between molecules is maximum in solids",
        "Surface tension is infinite in solids",
        "Atmospheric pressure compresses solids into fixed shapes"
      ],
      ans: 1,
      exp: "Cohesive force—the attraction between molecules of the same substance—is maximum in solids, which is why solids have a fixed shape."
    },
    {
      id: 68,
      subtopic: "Surface Tension & Capillarity",
      q: "Due to surface tension, the free surface of a liquid tends to minimize its area and behaves as if it were:",
      options: [
        "A rigid crystalline crust",
        "A frictionless solid block",
        "Under tension like a stretched elastic membrane",
        "Expanding outward indefinitely"
      ],
      ans: 2,
      exp: "Surface tension is the property by which a liquid tends to keep its free surface area minimum, behaving as if under tension like a stretched elastic membrane."
    },
    {
      id: 69,
      subtopic: "Surface Tension & Capillarity",
      q: "When surface tension is measured as T = F / l along an imaginary line of length l on a liquid's free surface, how does the force F act, and what is the resulting unit of T?",
      options: [
        "Normal to the line, tangential to the free surface, on either side; N/m",
        "Perpendicular to the free surface downward; N/m²",
        "Along the line at both ends; J/m",
        "Parallel to gravity at the bottom of the vessel; kg/m"
      ],
      ans: 0,
      exp: "Surface tension is measured by the normal force F acting per unit length l on either side of an imaginary line drawn on and tangential to the free surface (T = F/l), giving the SI unit N/m."
    },
    {
      id: 70,
      subtopic: "Surface Tension & Capillarity",
      q: "What kind of tube is defined as a 'capillary tube'?",
      options: [
        "A wide U-shaped glass tube filled with mercury",
        "A tube with a sealed conical bottom and graduated markings",
        "A metallic cylinder with perforated side walls",
        "A tube having a very narrow (fine) and uniform bore"
      ],
      ans: 3,
      exp: "A capillary tube is defined as a tube having a very narrow (fine) and uniform bore."
    },
    {
      id: 71,
      subtopic: "Surface Tension & Capillarity",
      q: "What is the phenomenon called when a liquid ascends or descends inside a capillary tube dipped into it?",
      options: [
        "Viscosity",
        "Capillarity",
        "Buoyancy",
        "Streamline flow"
      ],
      ans: 1,
      exp: "When a capillary tube is dipped in a liquid, the liquid ascends or descends in the tube; this phenomenon is known as capillarity."
    },
    {
      id: 72,
      subtopic: "Surface Tension & Capillarity",
      q: "In general, what determines whether a liquid rises or descends when a capillary tube is dipped in it?",
      options: [
        "Liquids with higher density always rise, while lighter liquids descend",
        "All transparent liquids rise, while opaque liquids descend",
        "A liquid that wets the tube wall rises, whereas a liquid that does not wet the wall descends",
        "Hot liquids always descend, whereas cold liquids always rise"
      ],
      ans: 2,
      exp: "Whether a liquid ascends or descends depends on the nature of the liquid and solid: a liquid that wets the tube wall rises, while one that does not wet the wall descends."
    },
    {
      id: 73,
      subtopic: "Surface Tension & Capillarity",
      q: "Why does a piece of blotting paper readily soak up ink?",
      options: [
        "Because the pores of the blotting paper serve as capillary tubes",
        "Because ink exerts greater atmospheric pressure on paper",
        "Because blotting paper increases the surface tension of ink",
        "Because ink has zero viscosity on paper surfaces"
      ],
      ans: 0,
      exp: "A piece of blotting paper absorbs ink because the fine pores in the blotting paper act as capillary tubes, drawing the ink in by capillary action."
    },
    {
      id: 74,
      subtopic: "Surface Tension & Capillarity",
      q: "How does oil rise upward through the wick of an oil lamp?",
      options: [
        "By thermal convection of the unburnt oil",
        "By Pascal's law of pressure transmission",
        "By gravitational buoyancy inside the reservoir",
        "Due to capillary action of the threads in the wick"
      ],
      ans: 3,
      exp: "Oil rises up the wick of a lamp due to capillary action through the fine spaces between the threads of the wick."
    },
    {
      id: 75,
      subtopic: "Surface Tension & Capillarity",
      q: "Through which physical mechanism do the root hairs of plants draw water from the soil?",
      options: [
        "Viscous drag",
        "Capillary action",
        "Elastic recovery",
        "Buoyant upthrust"
      ],
      ans: 1,
      exp: "The root hairs of plants draw water from the soil through capillary action."
    },
    {
      id: 76,
      subtopic: "Surface Tension & Capillarity",
      q: "A towel soaks up water from the body after a bath primarily because of:",
      options: [
        "High density of cotton relative to water",
        "Adhesive repulsion between cotton and water",
        "Capillary action of cotton in the towel",
        "Decrease in water temperature on the skin"
      ],
      ans: 2,
      exp: "The action of a towel in soaking up water from the body is a direct illustration of the capillary action of cotton fibres in the towel."
    },
    {
      id: 77,
      subtopic: "Surface Tension & Capillarity",
      q: "In a lighted candle, how does melted wax climb up the wick to keep the flame burning?",
      options: [
        "By capillary action",
        "By centrifugal force",
        "By turbulent diffusion",
        "By elastic rebound"
      ],
      ans: 0,
      exp: "Melted wax in a candle rises up the wick by capillary action."
    },
    {
      id: 78,
      subtopic: "Surface Tension & Capillarity",
      q: "If a clean and dry steel needle is placed slowly on the surface of water, it floats without sinking because of:",
      options: [
        "Low density of steel compared to water",
        "Capillary rise inside the needle",
        "Zero viscosity of still water",
        "Surface tension of water"
      ],
      ans: 3,
      exp: "Even though steel is denser than water, a clean and dry needle placed gently on the water surface is supported by the surface tension of the water film."
    },

    // --- Additional Subtopic 3: Viscosity, Flow & Bernoulli's Theorem (79–85) ---
    {
      id: 79,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "What is the force that opposes the relative motion between different layers of a liquid or gas called?",
      options: [
        "Buoyant force",
        "Viscous force",
        "Adhesive force",
        "Centripetal force"
      ],
      ans: 1,
      exp: "Viscous force is the internal resistive force that opposes the relative motion between adjacent layers of a flowing liquid or gas."
    },
    {
      id: 80,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "How is 'viscosity' defined for a fluid?",
      options: [
        "The tendency to minimize free surface area like a stretched membrane",
        "The upward thrust exerted on an immersed solid",
        "The property by virtue of which it opposes the relative motion between its different layers",
        "The ability to regain original shape after removal of a deforming force"
      ],
      ans: 2,
      exp: "Viscosity is the property of a fluid by virtue of which it opposes the relative motion between its different layers."
    },
    {
      id: 81,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "How does the magnitude of viscosity in gases compare with that in liquids?",
      options: [
        "Viscosity of gases is much less than that of liquids",
        "Viscosity of gases is much greater than that of liquids",
        "Both gases and liquids have the exact same viscosity",
        "Gases have infinite viscosity while liquids have zero viscosity"
      ],
      ans: 0,
      exp: "Although both liquids and gases exhibit viscosity, the viscosity of gases is much less than that of liquids."
    },
    {
      id: 82,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "When a small body is released to fall through a viscous medium, how does its velocity behave over time?",
      options: [
        "It decreases steadily until the body stops",
        "It increases indefinitely without limit",
        "It oscillates up and down about a fixed point",
        "It first increases and finally becomes constant"
      ],
      ans: 3,
      exp: "When a body falls in a viscous medium, its velocity initially increases and finally becomes constant once upward viscous and buoyant forces balance its weight; this constant speed is terminal velocity."
    },
    {
      id: 83,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "Which condition defines 'streamline flow' of a fluid?",
      options: [
        "Fluid particles cross each other's paths in random eddies",
        "The velocity of all fluid particles reaching a particular point is the same at all times",
        "The velocity at every point increases continuously with time",
        "The fluid flows only above its critical velocity"
      ],
      ans: 1,
      exp: "In streamline flow, the velocity of every fluid particle reaching a particular point remains the same at all times, so each particle follows the exact path of the preceding particle through that point."
    },
    {
      id: 84,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "When the velocity of a flowing fluid is less than its critical velocity, what property does the rate of flow basically depend on?",
      options: [
        "Surface tension of the fluid only",
        "Density of the fluid rather than its viscosity",
        "Viscosity of the fluid",
        "Elasticity of the container walls"
      ],
      ans: 2,
      exp: "Below critical velocity, the rate of flow depends basically on the viscosity of the fluid; only above critical velocity does it depend on density rather than viscosity."
    },
    {
      id: 85,
      subtopic: "Viscosity, Flow & Bernoulli's Theorem",
      q: "Bernoulli's theorem applies to the streamline flow of an 'ideal fluid', which is defined as a fluid that is:",
      options: [
        "Incompressible and non-viscous",
        "Highly viscous and compressible",
        "Turbulent and incompressible",
        "Dense and highly cohesive"
      ],
      ans: 0,
      exp: "Bernoulli's theorem holds for the streamline flow of an ideal fluid, meaning a fluid that is both incompressible and non-viscous (zero viscosity)."
    },

    // --- Additional Subtopic 4: Elasticity, Stress, Strain & Hooke's Law (86–90) ---
    {
      id: 86,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "What is 'elasticity' of a material?",
      options: [
        "The permanent change in shape caused by a small force",
        "The internal force opposing relative motion between fluid layers",
        "The tendency of a liquid surface to contract to minimum area",
        "The property by virtue of which a body acquires its original shape and size after removal of a deforming force"
      ],
      ans: 3,
      exp: "Elasticity is the property of the material of a body by virtue of which it regains its original shape and size once the deforming force is removed."
    },
    {
      id: 87,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "What happens to a body if the applied deforming force exceeds the material's elastic limit?",
      options: [
        "Its modulus of elasticity becomes infinite",
        "The material loses its elastic property",
        "Its strain drops to zero immediately",
        "Hooke's law becomes quadratic"
      ],
      ans: 1,
      exp: "The elastic limit is the maximum deforming force up to which a material remains elastic; above this limit, the material loses its elastic property."
    },
    {
      id: 88,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "How are longitudinal strain and volume strain measured, respectively?",
      options: [
        "Original length / change in length; original volume / change in volume",
        "Restoring force / area; restoring force / volume",
        "Change in length / original length; change in volume / original volume",
        "Change in length × area; change in volume × pressure"
      ],
      ans: 2,
      exp: "Strain is a dimensionless ratio measured as change in length divided by original length (longitudinal strain) or change in volume divided by original volume (volume strain)."
    },
    {
      id: 89,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "In Hooke's law (stress / strain = E), how does the elastic constant or modulus of elasticity (E) behave across different substances?",
      options: [
        "Its value is different for different materials",
        "It has the exact same universal value for all solids",
        "It is always equal to zero below the elastic limit",
        "It varies randomly with every measurement on the same wire"
      ],
      ans: 0,
      exp: "Within the elastic limit, stress/strain = E is constant for a given substance, and the value of this modulus of elasticity is different for different materials."
    },
    {
      id: 90,
      subtopic: "Elasticity, Stress, Strain & Hooke's Law",
      q: "What is the SI unit of stress, and what is the SI unit of strain?",
      options: [
        "Both are measured in N/m²",
        "Stress has no unit; strain is measured in metre",
        "Stress is measured in N·m; strain is measured in radian",
        "Stress is measured in N/m² (pascal); strain has no unit"
      ],
      ans: 3,
      exp: "Stress is restoring force per unit area, so its SI unit is N/m² (pascal), whereas strain is a ratio of two identical dimensions and is unitless."
    },

    // --- Additional Subtopic 5: Simple Harmonic Motion & Pendulum (91–96) ---
    {
      id: 91,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "Any motion that repeats itself after a regular interval of time is called periodic or harmonic motion. Which set consists solely of examples of periodic motion?",
      options: [
        "A car accelerating on a highway and a falling stone",
        "Motion of hands of a clock, Earth around the Sun, needle of a sewing machine, and a pendulum",
        "Turbulent river flow and a bursting balloon",
        "A projectile thrown upward and a sliding box stopping due to friction"
      ],
      ans: 1,
      exp: "Motion repeating at regular intervals is periodic (harmonic) motion; classic examples include the hands of a clock, Earth revolving around the Sun, the needle of a sewing machine, and a pendulum."
    },
    {
      id: 92,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "What is defined as the 'time period' (T) of an oscillating body?",
      options: [
        "The maximum displacement on either side of the mean position",
        "The number of oscillations completed per second",
        "The time taken to complete one oscillation (after which the motion repeats)",
        "The velocity of the particle at its extreme end"
      ],
      ans: 2,
      exp: "The time taken in one complete oscillation—or the time after which the motion repeats itself—is called the time period."
    },
    {
      id: 93,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "In Simple Harmonic Motion (SHM), what is the fixed point about which the particle repeats its motion and toward which its acceleration is always directed called?",
      options: [
        "Mean point",
        "Meta centre",
        "Extreme point",
        "Critical point"
      ],
      ans: 0,
      exp: "In SHM, the fixed equilibrium point about which the particle oscillates and toward which its acceleration is always directed is called the mean point."
    },
    {
      id: 94,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "In the ideal definition of a simple pendulum, what is suspended from a fixed support and by what kind of string?",
      options: [
        "A heavy iron cylinder suspended by an elastic rubber cord",
        "A hollow sphere suspended by a thick steel rod",
        "A point mass suspended by a thick extensible rope",
        "A point mass suspended by a massless and inextensible string"
      ],
      ans: 3,
      exp: "Ideally, a simple pendulum consists of a point mass suspended from a fixed support by a massless and inextensible string."
    },
    {
      id: 95,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "In a practical simple pendulum made with a light string attached to a fixed support, what is the suspended small ball called?",
      options: [
        "Float",
        "Bob",
        "Pivot",
        "Sleeve"
      ],
      ans: 1,
      exp: "Practically, a simple pendulum is constructed by suspending a small ball—called the bob—from a fixed support with a light string."
    },
    {
      id: 96,
      subtopic: "Simple Harmonic Motion & Pendulum",
      q: "In the simple pendulum formula T = 2π√(l/g), what does 'l' represent?",
      options: [
        "Only the radius of the suspended bob",
        "The total mass of the pendulum string",
        "The effective length of the pendulum",
        "The maximum horizontal amplitude of oscillation"
      ],
      ans: 2,
      exp: "In T = 2π√(l/g), l denotes the effective length of the simple pendulum and g denotes the acceleration due to gravity."
    }
  ]
};

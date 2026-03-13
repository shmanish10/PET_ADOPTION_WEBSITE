import './PetSc.css';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PageLoader from "./PageLoader";
import { supabase } from './lib/supabase';

function PetSc() {

  const [dogs, setDogs] = useState([]);
  const [cats, setCats] = useState([]);
  const [birds, setBirds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPets();
  }, []);

  async function fetchPets() {

    setLoading(true);

    const { data: dogData } = await supabase
      .from("pets")
      .select("*")
      .eq("species", "dog")
      .limit(3);

    const { data: catData } = await supabase
      .from("pets")
      .select("*")
      .eq("species", "cat")
      .limit(3);

    const { data: birdData } = await supabase
      .from("pets")
      .select("*")
      .eq("species", "bird")
      .limit(3);

    setDogs(dogData || []);
    setCats(catData || []);
    setBirds(birdData || []);
    setLoading(false);
  }

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div>

      <section className="pet-section">

        <h1>Meet Our Pets</h1>

        {/* DOGS */}
        <div className="pet-category">

          <h2>Dogs</h2>

          <div className="pet-cards">

            {dogs.map((pet) => (

              <div className="pet-card" key={pet.id}>

                <img
                  src={pet.image_url}
                  alt={pet.name}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "https://placehold.co/300x200?text=Pet+Image";
                  }}
                />

                <h3>{pet.name}</h3>

                <p><strong>Breed:</strong> {pet.breed}</p>
                <p><strong>Age:</strong> {pet.age}</p>

                <p className="tagline">{pet.description}</p>

                <div className="card-buttons">

                  <Link
                    to={`/adoption-form?petId=${pet.id}`}
                    className="btn adopt-btn"
                  >
                    Adopt Now
                  </Link>

                </div>

              </div>

            ))}

          </div>

          <div className="view-more">
            <Link to="/pets/dogs" className="btn view-more-btn">
              View More
            </Link>
          </div>

        </div>


        {/* CATS */}
        <div className="pet-category">

          <h2>Cats</h2>

          <div className="pet-cards">

            {cats.map((pet) => (

              <div className="pet-card" key={pet.id}>

                <img
                  src={pet.image_url}
                  alt={pet.name}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "https://placehold.co/300x200?text=Pet+Image";
                  }}
                />

                <h3>{pet.name}</h3>

                <p><strong>Breed:</strong> {pet.breed}</p>
                <p><strong>Age:</strong> {pet.age}</p>

                <p className="tagline">{pet.description}</p>

                <div className="card-buttons">

                  <Link
                    to={`/adoption-form?petId=${pet.id}`}
                    className="btn adopt-btn"
                  >
                    Adopt Now
                  </Link>

                </div>

              </div>

            ))}

          </div>

          <div className="view-more">
            <Link to="/pets/cats" className="btn view-more-btn">
              View More
            </Link>
          </div>

        </div>


        {/* BIRDS */}
        <div className="pet-category">

          <h2>Birds</h2>

          <div className="pet-cards">

            {birds.map((pet) => (

              <div className="pet-card" key={pet.id}>

                <img
                  src={pet.image_url}
                  alt={pet.name}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "https://placehold.co/300x200?text=Pet+Image";
                  }}
                />

                <h3>{pet.name}</h3>

                <p><strong>Breed:</strong> {pet.breed}</p>
                <p><strong>Age:</strong> {pet.age}</p>

                <p className="tagline">{pet.description}</p>

                <div className="card-buttons">

                  <Link
                    to={`/adoption-form?petId=${pet.id}`}
                    className="btn adopt-btn"
                  >
                    Adopt Now
                  </Link>

                </div>

              </div>

            ))}

          </div>

          <div className="view-more">
            <Link to="/pets/birds" className="btn view-more-btn">
              View More
            </Link>
          </div>

        </div>

      </section>

    </div>
  );
}

export default PetSc;
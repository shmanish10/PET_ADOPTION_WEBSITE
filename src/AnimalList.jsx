import { useEffect, useState } from "react";
import PageLoader from "./PageLoader";
import { supabase } from "./lib/supabase"; 
import { Link } from "react-router-dom";
import "./AnimalList.css";

const AnimalList = ({ species, title }) => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => { 
    fetchPets();
  }, [species]);

  async function fetchPets() {
    setLoading(true);
    const { data, error } = await supabase 
      .from("pets")
      .select("*")
      .eq("species", species);

    if (error) {
      console.error(error);
    } else {
      setPets(data);
    }
    setLoading(false);
  }
  if (loading) {
  return <PageLoader />;
  }
  
  return (
    <section className="animal-list">
      <h1>{title}</h1>

      <div className="animal-cards">
        {pets.map((pet) => (
          <div className="animal-card" key={pet.id}>
            <img src={pet.image_url} alt={pet.name} />
            <h3>{pet.name}</h3>

            <p><strong>Breed:</strong> {pet.breed}</p>
            <p><strong>Age:</strong> {pet.age}</p>

            <p className="tagline">{pet.description}</p>

            <div className="animal-card-buttons">
              <Link to={`/adoption-form?petId=${pet.id}`} className="btn adopt-btn"> 
                Adopt Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AnimalList; 
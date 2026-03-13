import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";
import { useSearchParams } from "react-router-dom";
import styles from "./AdoptionForm.module.css";

const PetAdoptionForm = () => {

  const [searchParams] = useSearchParams();
  const petId = searchParams.get("petId");

  const [pet, setPet] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    petType: "",
    petName: "",
    adoptionReason: "",
    experience: false,
    termsAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Fetch selected pet
  useEffect(() => {

    async function fetchPet() {

      if (!petId) return;

      const { data, error } = await supabase
        .from("pets")
        .select("*")
        .eq("id", petId)
        .single();

      if (!error) {
        setPet(data);
      }

    }

    fetchPet();

  }, [petId]);

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

  };

  const validateForm = () => {

    let formErrors = {};

    if (!formData.name) formErrors.name = "Name is required";
    if (!formData.email) formErrors.email = "Email is required";
    if (!formData.phone) formErrors.phone = "Phone number is required";
    if (!formData.address) formErrors.address = "Address is required";
    if (!formData.petType) formErrors.petType = "Preferred pet type is required";
    if (!formData.adoptionReason) formErrors.adoptionReason = "Reason for adoption is required";

    if (!formData.termsAccepted) {
      formErrors.termsAccepted = "You must accept the terms and conditions";
    }

    setErrors(formErrors);

    return Object.keys(formErrors).length === 0;

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!petId) {
      alert("No pet selected for adoption.");
      return;
    }

    if (!validateForm()) return;

    const { data } = await supabase.auth.getUser();
    const user = data.user;

    const { error } = await supabase
      .from("adoption_requests")
      .insert([
        {
          pet_id: petId,
          requester_id: user.id,
          status: "pending"
        }
      ]);

    if (error) {
      alert(error.message);
      return;
    }

    setIsSubmitted(true);

    setTimeout(() => {

      setIsSubmitted(false);

      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        petType: "",
        petName: "",
        adoptionReason: "",
        experience: false,
        termsAccepted: false,
      });

    }, 3000);

  };

  return (
    <div className={styles.formContainer}>

      {isSubmitted && (
        <div className={styles.successMessage}>
          Adoption request submitted successfully!
        </div>
      )}

      <h1>Pet Adoption Form</h1>

      {/* Selected Pet Display */}
      {pet && (
        <div className={styles.selectedPet}>
          <h3>
            Adopting: {pet.name} ({pet.breed})
          </h3>

          <img
            src={pet.image_url}
            alt={pet.name}
            width="120"
          />
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className={styles.error}>{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className={styles.error}>{errors.email}</p>}

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <p className={styles.error}>{errors.phone}</p>}

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
        {errors.address && <p className={styles.error}>{errors.address}</p>}

        <select
          name="petType"
          value={formData.petType}
          onChange={handleChange}
        >
          <option value="">Preferred Pet Type</option>
          <option value="dog">Dog</option>
          <option value="cat">Cat</option>
          <option value="bird">Bird</option>
        </select>
        {errors.petType && <p className={styles.error}>{errors.petType}</p>}

        <input
          type="text"
          name="petName"
          placeholder="Preferred Pet Name (optional)"
          value={formData.petName}
          onChange={handleChange}
        />

        <textarea
          name="adoptionReason"
          placeholder="Reason for Adoption"
          value={formData.adoptionReason}
          onChange={handleChange}
        />
        {errors.adoptionReason && <p className={styles.error}>{errors.adoptionReason}</p>}

        <label>
          <input
            type="checkbox"
            name="experience"
            checked={formData.experience}
            onChange={handleChange}
          />
          Do you have experience with pets?
        </label>

        <label>
          <input
            type="checkbox"
            name="termsAccepted"
            checked={formData.termsAccepted}
            onChange={handleChange}
          />
          I accept the terms and conditions
        </label>
        {errors.termsAccepted && <p className={styles.error}>{errors.termsAccepted}</p>}

        <button type="submit">Submit</button>

      </form>

    </div>
  );
};

export default PetAdoptionForm;
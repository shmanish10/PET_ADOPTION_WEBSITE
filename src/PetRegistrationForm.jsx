import { useState } from 'react';
import { supabase } from "./lib/supabase";
import styles from './PetRegistrationForm.module.css';

const PetRegistrationForm = () => {

  const [petData, setPetData] = useState({
    name: '',
    type: '',
    breed: '',
    age: '',
    description: '', 
    image: '',
    location: '',
    contactNumber: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPetData({
      ...petData,
      [name]: value
    });
  };

  const validate = () => {

    const newErrors = {};

    if (!petData.name) newErrors.name = 'Pet name is required';
    if (!petData.type) newErrors.type = 'Pet type is required';
    if (!petData.breed) newErrors.breed = 'Pet breed is required';
    if (!petData.age) newErrors.age = 'Pet age is required';
    if (!petData.description) newErrors.description = 'Description is required';
    if (!petData.location) newErrors.location = 'Location is required';
    if (!petData.contactNumber) newErrors.contactNumber = 'Contact number is required';

    if (petData.contactNumber && !/^\d{10}$/.test(petData.contactNumber)) {
      newErrors.contactNumber = 'Contact number must be 10 digits';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage('');
      return;
    }

    const { error } = await supabase.from("pets").insert([
      {
        name: petData.name,
        species: petData.type.toLowerCase(),
        breed: petData.breed,
        age: petData.age,
        description: petData.description,
        image_url: petData.image,
        status: "available"
      }
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    setSuccessMessage("Pet registered successfully!");

    setPetData({
      name: '',
      type: '',
      breed: '',
      age: '',
      description: '',
      image: '',
      location: '',
      contactNumber: '',
    });

    setErrors({});
  };

  return (
    <section className={styles.registrationSection}>
      <h1>Pet Registration</h1>

      <form className={styles.form} onSubmit={handleSubmit}>

        {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

        <label>Pet Name</label>
        <input type="text" name="name" value={petData.name} onChange={handleChange} />
        {errors.name && <p>{errors.name}</p>}

        <label>Pet Type</label>
        <select name="type" value={petData.type} onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
          <option value="Bird">Bird</option>
        </select>
        {errors.type && <p>{errors.type}</p>}

        <label>Breed</label>
        <input type="text" name="breed" value={petData.breed} onChange={handleChange} />
        {errors.breed && <p>{errors.breed}</p>}

        <label>Age</label>
        <input type="number" name="age" value={petData.age} onChange={handleChange} />
        {errors.age && <p>{errors.age}</p>}

        <label>Description</label>
        <textarea name="description" value={petData.description} onChange={handleChange} />
        {errors.description && <p>{errors.description}</p>}

        <label>Image URL</label>
        <input type="text" name="image" value={petData.image} onChange={handleChange} />

        <label>Location</label>
        <input type="text" name="location" value={petData.location} onChange={handleChange} />
        {errors.location && <p>{errors.location}</p>}

        <label>Contact Number</label>
        <input type="text" name="contactNumber" value={petData.contactNumber} onChange={handleChange} />
        {errors.contactNumber && <p>{errors.contactNumber}</p>}

        <button type="submit">Register Pet</button>

      </form>
    </section>
  );
};

export default PetRegistrationForm;
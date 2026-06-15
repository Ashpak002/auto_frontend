const CreateStaff = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const createStaff = async () => {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:5000/api/admin/create-staff', form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert('Staff created!');
  };

  return (
    <div>
      <h3>Create Staff User</h3>
      {/* Form inputs */}
      <button onClick={createStaff}>Create Staff</button>
    </div>
  );
};

export default CreateStaff;
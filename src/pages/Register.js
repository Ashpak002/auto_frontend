// Similar to login but with name and role (admin/customer only)
// Add { useState } inside the curly braces
import React, { useState } from 'react';
const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  // ... same axios call to /api/auth/register
};

export default Register;